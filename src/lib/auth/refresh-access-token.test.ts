import { refreshAccessToken, isRefreshRecoveryFailed } from "@/lib/auth/refresh-access-token";
import { queryClient } from "@/lib/query-client";
import { useUserStore } from "@/store/userStore";
import axios from "axios";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock('axios', () => ({
    default: {
        post: vi.fn(),
        isAxiosError: (error: unknown) => {
            return !!error && typeof error === 'object' && 'isAxiosError' in error && error.isAxiosError === true
        }
    }
}))

beforeAll(() => {
    for (const name of ['sessionStorage', 'localStorage']) {
        const storage = new Map<string, string>()

        vi.stubGlobal(name, {
            getItem: (key: string) => storage.get(key) ?? null,
            setItem: (key: string, value: string) => storage.set(key, value),
            removeItem: (key: string) => storage.delete(key),
            clear: () => storage.clear()
        })
    }
})

describe('refreshaccesstoken', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        sessionStorage.clear()
        localStorage.clear()
    })

    it('재발급 성공시 엑세스토큰을 저장한다', async () => {
        const post = vi.mocked(axios.post)
        post.mockResolvedValue({
            data: { accessToken: 'new-access-token' }
        })

        const token = await refreshAccessToken()

        expect(token).toBe('new-access-token')
        expect(useUserStore.getState().userAccessToken).toBe('new-access-token')
        expect(post).toHaveBeenCalledTimes(1)
    })

    it('동시에 재발급 요청해도 api는 한번만 호출된다', async () => {
        const post = vi.mocked(axios.post)
        post.mockResolvedValue({
            data: { accessToken: 'new-access-token' }
        })

        const first = refreshAccessToken()
        const second = refreshAccessToken()

        const res = await Promise.all([first, second])

        expect(res).toEqual(['new-access-token', 'new-access-token'])
        expect(post).toHaveBeenCalledTimes(1)
    })

    describe('답을 받기 전에 새로고침했을 때', () => {
        const getSentId = () => vi.mocked(axios.post).mock.calls[0][2]?.headers?.['Idempotency-Key']

        beforeEach(() => {
            vi.mocked(axios.post).mockResolvedValue({ data: { accessToken: 'new-access-token' } })
        })

        it('30초 안이면 앞선 요청 ID로 다시 보내고, 답을 받으면 지운다', async () => {
            localStorage.setItem('pending_refresh', `previous-id|${Date.now() - 29_000}`)
            await refreshAccessToken()

            expect(getSentId()).toBe('previous-id')
            expect(localStorage.getItem('pending_refresh')).toBeNull()
        })

        it('30초가 지났으면 새 ID를 쓴다', async () => {
            localStorage.setItem('pending_refresh', `previous-id|${Date.now() - 30_000}`)
            await refreshAccessToken()

            expect(getSentId()).not.toBe('previous-id')
        })
    })

    describe('첫 화면 데이터를 함께 받을 때', () => {
        const user = { _id: 'a'.repeat(24), nickName: 'son', weight: 70, createdAt: '2026-12-01T00:00:00.000Z' }

        beforeEach(() => {
            queryClient.clear()
            useUserStore.setState({ userAccessToken: null })
        })

        it('토큰을 넣기 전에 사용자 정보와 오늘 식단을 캐시에 채운다', async () => {
            vi.mocked(axios.post).mockResolvedValue({ data: { accessToken: 'new-access-token', home: { user, todayMeal: null } } })
            const cachedWhenTokenSet: unknown[] = []
            const unsubscribe = useUserStore.subscribe(() => cachedWhenTokenSet.push(queryClient.getQueryData(['user'])))

            await refreshAccessToken(true)
            unsubscribe()

            expect(vi.mocked(axios.post).mock.calls[0][1]).toEqual({ withHome: true })
            expect(cachedWhenTokenSet).toEqual([user])
            expect(queryClient.getQueryData(['todayMeal', user._id])).toBeNull()
        })

        it.each([null, undefined, { user: { _id: 'wrong' }, todayMeal: null }])('데이터가 없거나 잘못돼도(%o) 토큰은 저장한다', async home => {
            vi.mocked(axios.post).mockResolvedValue({ data: { accessToken: 'new-access-token', home } })

            await expect(refreshAccessToken(true)).resolves.toBe('new-access-token')

            expect(useUserStore.getState().userAccessToken).toBe('new-access-token')
            expect(queryClient.getQueryData(['user'])).toBeUndefined()
        })

        it('다른 요청의 재발급과 겹쳐도 재발급은 한 번만 한다', async () => {
            vi.mocked(axios.post).mockResolvedValue({ data: { accessToken: 'new-access-token', home: { user, todayMeal: null } } })

            await Promise.all([refreshAccessToken(true), refreshAccessToken(), refreshAccessToken()])

            expect(axios.post).toHaveBeenCalledTimes(1)
        })
    })

    it('네트워크 오류시 동일한 requestId로 재시도', async () => {
        const post = vi.mocked(axios.post)

        post.mockRejectedValueOnce({
            isAxiosError: true,
            response: undefined
        }).mockResolvedValue({
            data: { accessToken: 'new-access-token' }
        })

        const token = await refreshAccessToken()

        expect(token).toBe('new-access-token')
        expect(post).toHaveBeenCalledTimes(2)

        const firstRequestId = post.mock.calls[0][2]?.headers?.['Idempotency-Key']
        const secondRequestId = post.mock.calls[1][2]?.headers?.['Idempotency-Key']

        expect(firstRequestId).toBe(secondRequestId)
    })

    it('401시 재시도하지 않는다', async () => {
        const post = vi.mocked(axios.post)
        const error = {
            isAxiosError: true,
            response: { status: 401 }
        }

        post.mockRejectedValue(error)

        await expect(refreshAccessToken()).rejects.toBe(error)
        expect(post).toHaveBeenCalledTimes(1)
    })

    it('401시 재시도 하지 않고 복구 실패 기록을 남기지 않는다.', async () => {
        const post = vi.mocked(axios.post)
        const error = {
            isAxiosError: true,
            response: { status: 401 }
        }

        sessionStorage.removeItem('refreshRecoveryFailed')
        post.mockRejectedValue(error)

        await expect(refreshAccessToken()).rejects.toBe(error)

        expect(post).toHaveBeenCalledTimes(1)
        expect(isRefreshRecoveryFailed()).toBe(false)
        expect(sessionStorage.getItem('refreshRecoveryFailed')).toBeNull()
    })


    it('503 재시도 실패 시 복구 실패 기록을 남긴다', async () => {
        const post = vi.mocked(axios.post)
        const error = {
            isAxiosError: true,
            response: { status: 503 }
        }
        post.mockRejectedValue(error)

        await expect(refreshAccessToken()).rejects.toBe(error)

        expect(post).toHaveBeenCalledTimes(5)
        expect(isRefreshRecoveryFailed()).toBe(true)
        expect(sessionStorage.getItem('refreshRecoveryFailed')).toBe('true')
    }, 20000)

})