import { describe, expect, it } from 'vitest'
import { addDailyReqSchema } from './addDailyMeal'

const food = { name: '사과', calorie: 57, protein: 0.2, unit: '100g' }

describe('addDailyReqSchema', () => {
    it('음식 하나와 여러 개를 모두 배열로 받는다', () => {
        expect(addDailyReqSchema.parse(food)).toEqual([food])
        expect(addDailyReqSchema.parse([food, food])).toEqual([food, food])
    })

    it.each([
        [[], '음식을 골라주세요.'],
        [{ ...food, name: '' }, '음식 이름을 입력해주세요.'],
        [[food, { ...food, calorie: -1 }], '0이상의 숫자를 입력하세요']
    ])('잘못된 요청은 이유를 알려 준다', (body, message) => {
        expect(addDailyReqSchema.safeParse(body).error?.issues[0].message).toBe(message)
    })
})
