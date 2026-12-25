import { axiosInstance } from '@/lib/axios'
import { AxiosError, InternalAxiosRequestConfig } from 'axios'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({ toastError: vi.fn(), refresh: vi.fn(), expire: vi.fn() }))

vi.mock('react-hot-toast', () => ({ toast: { error: mocks.toastError } }))
vi.mock('@/lib/auth/refresh-access-token', () => ({ refreshAccessToken: mocks.refresh, handleAuthExpired: mocks.expire }))

type Reply = number | 'network'

const reply = (config: InternalAxiosRequestConfig, result: Reply) => {
    const response = { status: Number(result), data: 'ok', statusText: '', headers: {}, config }
    if (result === 200) return response
    throw result === 'network'
        ? new AxiosError('network', 'ERR_NETWORK', config)
        : new AxiosError('fail', undefined, config, null, response)
}

// 액세스 토큰이 만료돼 첫 요청은 401이고, 재발급 뒤 다시 보낸 요청은 result로 끝난다
const requestWithExpiredToken = (result: Reply, signal?: AbortSignal) => {
    const adapter = vi.fn(async (config: InternalAxiosRequestConfig) => reply(config, adapter.mock.calls.length === 1 ? 401 : result))
    return axiosInstance.get('/test', { adapter, signal })
}

describe('액세스 토큰 만료 뒤 다시 보낸 요청', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        mocks.refresh.mockResolvedValue('new-token')
    })

    it('재발급에 성공하면 알림 없이 이어진다', async () => {
        const res = await requestWithExpiredToken(200)

        expect(res.data).toBe('ok')
        expect(res.config.headers.get('Authorization')).toBe('Bearer new-token')
        expect(mocks.toastError).not.toHaveBeenCalled()
    })

    it.each([500, 503, 'network'] as const)('재발급은 됐고 원래 요청만 실패하면(%s) 인증 오류로 알리지 않는다', async result => {
        await expect(requestWithExpiredToken(result)).rejects.toThrow()

        expect(mocks.toastError).not.toHaveBeenCalled()
        expect(mocks.expire).not.toHaveBeenCalled()
    })

    it('재발급 도중 화면을 옮겨 취소된 요청은 알리지 않는다', async () => {
        const controller = new AbortController()
        mocks.refresh.mockImplementation(async () => {
            controller.abort()
            return 'new-token'
        })

        await expect(requestWithExpiredToken(200, controller.signal)).rejects.toMatchObject({ code: 'ERR_CANCELED' })
        expect(mocks.toastError).not.toHaveBeenCalled()
    })

    it('재발급 서버에 연결하지 못하면 인증 오류로 알린다', async () => {
        mocks.refresh.mockRejectedValue(new AxiosError('network', 'ERR_NETWORK'))

        await expect(requestWithExpiredToken(200)).rejects.toThrow()
        expect(mocks.toastError).toHaveBeenCalledExactlyOnceWith('인증 서버에 연결 할 수 없습니다')
    })

    it('새 토큰으로도 401이면 한 번만 로그아웃한다', async () => {
        await expect(requestWithExpiredToken(401)).rejects.toThrow()

        expect(mocks.refresh).toHaveBeenCalledOnce()
        expect(mocks.expire).toHaveBeenCalledOnce()
        expect(mocks.toastError).toHaveBeenCalledExactlyOnceWith('세션이 만료되었습니다. 다시 로그인 해주세요')
    })
})
