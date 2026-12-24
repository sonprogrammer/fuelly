import { describe, expect, it } from 'vitest'
import { saveFoodReqSchema } from './saveFoodReq'

const isValid = (calorie: number, protein: number) => saveFoodReqSchema.safeParse({
    food: { name: '콜라', calorie, protein, unit: '1캔' }
}).success

describe('saveFoodReqSchema', () => {
    it('단백질이 없거나 1g보다 적은 음식도 저장할 수 있다', () => {
        expect(isValid(112, 0)).toBe(true)
        expect(isValid(112, 0.5)).toBe(true)
    })

    it('제로콜라처럼 0kcal인 음식도 저장할 수 있다', () => {
        expect(isValid(0, 0)).toBe(true)
    })

    it('칼로리나 단백질이 음수인 음식은 저장할 수 없다', () => {
        expect(isValid(-1, 0)).toBe(false)
        expect(isValid(0, -1)).toBe(false)
    })
})
