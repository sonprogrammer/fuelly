import { redis } from '@/lib/redis'
import { redisKeys } from '@/lib/redis-keys'

export const MAX_AI_REQUESTS = 5
const WINDOW_SECONDS = 60

// AI에 요청해도 되면 0, 1분에 5번을 넘었으면 기다려야 할 시간(초)을 돌려준다.
export async function getAiWaitSeconds(userId: string): Promise<number> {
    const key = redisKeys.aiRequests(userId)
    try {
        const [, count, ttl] = await redis.multi()
            .set(key, 0, { ex: WINDOW_SECONDS, nx: true })
            .incr(key)
            .ttl(key)
            .exec<[unknown, number, number]>()
        return count > MAX_AI_REQUESTS ? Math.max(ttl, 1) : 0
    } catch (error) {
        // 횟수를 세지 못했다고 AI 기능까지 멈추지는 않는다
        console.error('AI 요청 횟수 확인 실패', error)
        return 0
    }
}

export const getAiLimitMessage = (seconds: number) => `AI 요청이 너무 잦습니다. ${seconds}초 뒤에 다시 시도해주세요.`
