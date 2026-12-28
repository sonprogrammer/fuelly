import { SignJWT } from 'jose'
import { NextRequest } from 'next/server'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => {
    process.env.JWT_SECRET = 'test-secret'
    return { rotate: vi.fn(), loadHome: vi.fn() }
})

vi.mock('@/lib/auth/rotate-refresh-token', () => ({ rotateRefreshToken: mocks.rotate }))
vi.mock('@/lib/auth/encrypt-token', () => ({ encryptToken: (token: string) => token, decryptToken: (token: string) => token }))
vi.mock('@/lib/load-home-data', () => ({ loadHomeData: mocks.loadHome }))

import { POST } from './route'

const userId = 'a'.repeat(24)

const refresh = async (body?: object) => {
    const token = await new SignJWT({ objectId: userId }).setProtectedHeader({ alg: 'HS256' })
        .setJti('session').setExpirationTime('7d').sign(new TextEncoder().encode('test-secret'))
    return POST(new NextRequest('http://localhost/api/refresh', {
        method: 'POST',
        headers: { cookie: `fuellyRefreshToken=${token}`, 'Idempotency-Key': 'request' },
        body: body && JSON.stringify(body)
    }))
}

describe('POST /api/refresh', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        vi.spyOn(console, 'error').mockImplementation(() => {})
        mocks.rotate.mockResolvedValue('SUCCESS')
        mocks.loadHome.mockResolvedValue({ user: { _id: userId }, todayMeal: null })
    })

    it('앱을 새로 열 때는 첫 화면 데이터를 함께 준다', async () => {
        const res = await refresh({ withHome: true })

        expect(res.status).toBe(200)
        expect(await res.json()).toMatchObject({ accessToken: expect.any(String), home: { user: { _id: userId } } })
        expect(mocks.loadHome).toHaveBeenCalledWith(userId)
    })

    it('토큰만 다시 받을 때는 DB를 조회하지 않는다', async () => {
        const res = await refresh()

        expect(await res.json()).toMatchObject({ accessToken: expect.any(String), home: null })
        expect(mocks.loadHome).not.toHaveBeenCalled()
    })

    it('첫 화면 데이터를 읽지 못해도 토큰은 준다', async () => {
        mocks.loadHome.mockResolvedValue(null)
        const res = await refresh({ withHome: true })

        expect(res.status).toBe(200)
        expect(await res.json()).toMatchObject({ accessToken: expect.any(String), home: null })
    })

    it('세션이 유효하지 않으면 읽어 둔 사용자 데이터를 내보내지 않는다', async () => {
        mocks.rotate.mockResolvedValue('INVALID')
        const res = await refresh({ withHome: true })

        expect(res.status).toBe(401)
        expect(await res.text()).not.toContain(userId)
    })

    it('Redis 오류는 503으로 답하고 로그인 쿠키를 지우지 않는다', async () => {
        mocks.rotate.mockRejectedValue(new Error('redis down'))
        const res = await refresh({ withHome: true })

        expect(res.status).toBe(503)
        expect(res.headers.get('set-cookie')).toBeNull()
    })
})
