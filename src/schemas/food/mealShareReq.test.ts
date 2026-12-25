import { mealShareReqSchema } from '@/schemas/food/mealShareReq'
import { describe, expect, it } from 'vitest'

const egg = { _id: 'a', name: '계란', calorie: 78, protein: 6, unit: '1개', quantity: 3 }
const req = { date: '2026-12-20', meals: [egg], totalCalorie: 234, totalProtein: 18 }

describe('mealShareReqSchema', () => {
    it('같은 음식을 먹은 개수와 날짜를 그대로 남긴다', () => {
        expect(mealShareReqSchema.parse(req)).toEqual(req)
    })

    it('날짜가 없는 요청도 받는다', () => {
        expect(mealShareReqSchema.safeParse({ ...req, date: undefined }).success).toBe(true)
    })

    it('없는 날짜는 거절한다', () => {
        expect(mealShareReqSchema.safeParse({ ...req, date: '2026-13-40' }).success).toBe(false)
    })
})
