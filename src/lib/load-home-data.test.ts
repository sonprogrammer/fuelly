import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { loadHomeData } from './load-home-data'

const mocks = vi.hoisted(() => ({ connect: vi.fn(), findUser: vi.fn(), findMeal: vi.fn() }))

vi.mock('@/lib/mongoose', () => ({ default: mocks.connect }))
vi.mock('@/models/userModel', () => ({ default: { findById: mocks.findUser } }))
vi.mock('@/models/dailyModel', () => ({ default: { findOne: mocks.findMeal } }))

const userId = 'a'.repeat(24)
const user = { _id: userId, nickName: 'son', password: 'hashed', createdAt: new Date('2026-12-01') }

describe('loadHomeData', () => {
    beforeEach(() => {
        vi.useFakeTimers({ now: new Date('2026-12-28T16:00:00Z') })
        vi.spyOn(console, 'error').mockImplementation(() => {})
        mocks.connect.mockResolvedValue(undefined)
        mocks.findUser.mockResolvedValue(user)
        mocks.findMeal.mockResolvedValue(null)
    })

    afterEach(() => {
        vi.useRealTimers()
        vi.restoreAllMocks()
    })

    it('사용자 정보와 한국 날짜의 오늘 식단을 주고, 비밀번호는 뺀다', async () => {
        const home = await loadHomeData(userId)

        expect(home).toEqual({ user: { _id: userId, nickName: 'son', createdAt: '2026-12-01T00:00:00.000Z' }, todayMeal: null })
        expect(mocks.findMeal).toHaveBeenCalledWith({ userId, date: '2026-12-29' })
    })

    it('DB가 1.5초 안에 답하지 않으면 기다리지 않고 null을 준다', async () => {
        mocks.connect.mockReturnValue(new Promise(() => {}))
        const home = loadHomeData(userId)

        await vi.advanceTimersByTimeAsync(1500)
        await expect(home).resolves.toBeNull()
    })

    it('DB 오류가 나거나 사용자가 없으면 null을 준다', async () => {
        mocks.connect.mockRejectedValueOnce(new Error('db down'))
        await expect(loadHomeData(userId)).resolves.toBeNull()

        mocks.findUser.mockResolvedValue(null)
        await expect(loadHomeData(userId)).resolves.toBeNull()
    })
})
