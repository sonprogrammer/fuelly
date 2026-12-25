import { getAiWaitSeconds, MAX_AI_REQUESTS } from '@/lib/ai/limit-ai-requests'
import { redis } from '@/lib/redis'
import { redisKeys } from '@/lib/redis-keys'
import { randomUUID } from 'crypto'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('getAiWaitSeconds', () => {
    let userId: string
    let otherUserId: string

    beforeEach(() => {
        userId = randomUUID()
        otherUserId = randomUUID()
    })

    afterEach(async () => {
        vi.restoreAllMocks()
        await redis.del(redisKeys.aiRequests(userId), redisKeys.aiRequests(otherUserId))
    })

    it('한꺼번에 보내도 정한 횟수까지만 통과하고, 다른 사용자는 막지 않는다', async () => {
        const waits = await Promise.all(Array.from({ length: MAX_AI_REQUESTS + 2 }, () => getAiWaitSeconds(userId)))
        const blocked = waits.filter(wait => wait > 0)

        expect(blocked).toHaveLength(2)
        blocked.forEach(wait => expect(wait).toBeLessThanOrEqual(60))
        expect(await getAiWaitSeconds(otherUserId)).toBe(0)
    })

    it('막힌 뒤에 계속 눌러도 기다리는 시간이 늘어나지 않는다', async () => {
        await redis.set(redisKeys.aiRequests(userId), MAX_AI_REQUESTS, { ex: 10 })

        expect(await getAiWaitSeconds(userId)).toBeLessThanOrEqual(10)
        expect(await getAiWaitSeconds(userId)).toBeLessThanOrEqual(10)
    })

    it('횟수를 셀 수 없으면 막지 않는다', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => {})
        vi.spyOn(redis, 'multi').mockImplementation(() => { throw new Error('redis down') })

        expect(await getAiWaitSeconds(userId)).toBe(0)
    })
})
