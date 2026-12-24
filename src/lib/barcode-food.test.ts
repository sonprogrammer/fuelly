import { describe, expect, it } from 'vitest'
import { getAmountOptions, getNutrition } from './barcode-food'

const chips = { name: '허니버터칩', unit: 'g' as const, calorie: 542, protein: 5, total: 60, source: '식품의약품안전처' }

describe('getNutrition', () => {
    it('먹은 양에 맞게 계산한다', () => {
        expect(getNutrition(chips, 60)).toEqual({ calorie: 325, protein: 3 })
        expect(getNutrition(chips, 30)).toEqual({ calorie: 163, protein: 1.5 })
        expect(getNutrition(chips, 0)).toEqual({ calorie: 0, protein: 0 })
    })

    it('단백질 자료가 없으면 0이 아니라 비워 둔다', () => {
        expect(getNutrition({ ...chips, protein: null }, 60)).toEqual({ calorie: 325, protein: null })
    })
})

describe('getAmountOptions', () => {
    it('전체 양을 알면 전부와 절반을 고를 수 있다', () => {
        expect(getAmountOptions(chips)).toEqual([{ label: '전부', amount: 60 }, { label: '절반', amount: 30 }])
        expect(getAmountOptions({ ...chips, total: 355 })[1].amount).toBe(177.5)
    })

    it('전체 양을 모르면 100g을 고를 수 있다', () => {
        expect(getAmountOptions({ ...chips, total: null })).toEqual([{ label: '100g', amount: 100 }])
    })
})
