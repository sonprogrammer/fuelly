import { describe, expect, it } from 'vitest'
import { toFoodInfo } from './to-food-info'

const bigmac = { name: '맥도날드 빅맥 버거', unit: 'g' as const, calorie: 261, protein: 12.11, total: 223, source: '식품의약품안전처' }
const honey = { ...bigmac, name: '교촌치킨 허니콤보 치킨', calorie: 319, protein: 18.59, total: null }
const ai = { isFood: true as const, base: 'g' as const, calorie: 250, protein: 20, wholeWeight: 650, amount: '1마리', amountWeight: 640 }

describe('toFoodInfo', () => {
    it('식약처에 전체 무게까지 있으면 AI 없이 계산한다', () => {
        expect(toFoodInfo('2개', bigmac, null)).toEqual({
            base: 'g', calorie: 261, protein: 12.11,
            whole: { weight: 223, estimated: false },
            amount: { text: '2개', weight: 446, estimated: false },
            source: '식품의약품안전처에서 공개한 영양성분 (맥도날드 빅맥 버거)',
        })
        expect(toFoodInfo('', bigmac, null)?.amount).toEqual({ text: '223g', weight: 223, estimated: false })
    })

    it('식약처에 무게가 없으면 무게만 AI가 추정한다', () => {
        const info = toFoodInfo('반 마리', honey, ai)
        expect(info).toMatchObject({ calorie: 319, protein: 18.59, whole: { weight: 650, estimated: true }, amount: { weight: 325, estimated: true } })
        expect(info?.source).toContain('교촌치킨 허니콤보')
    })

    it('비슷한 메뉴의 무게를 알면 AI 없이 어림해서 계산한다', () => {
        expect(toFoodInfo('1마리', { ...honey, similarTotal: 624 }, null)).toMatchObject({ calorie: 319, amount: { weight: 624, estimated: true } })
    })

    it('조각처럼 모르는 단위는 AI가 추정한 무게를 쓰고, 전체 무게는 식약처 값을 지킨다', () => {
        const info = toFoodInfo('2조각', bigmac, { ...ai, amountWeight: 100 })
        expect(info?.whole).toEqual({ weight: 223, estimated: false })
        expect(info?.amount).toEqual({ text: '2조각', weight: 100, estimated: true })
    })

    it('식약처에 없으면 AI 값을 쓰고 출처를 비운다', () => {
        expect(toFoodInfo('250g', null, ai)).toMatchObject({ calorie: 250, protein: 20, amount: { weight: 250, estimated: false }, source: null })
        expect(toFoodInfo('', null, ai)?.amount).toEqual({ text: '1마리', weight: 650, estimated: true })
    })

    it('AI가 양을 비워도 전체 무게나 100g으로 계산한다', () => {
        const noAmount = { ...ai, amount: null, amountWeight: null }
        expect(toFoodInfo('', null, { ...noAmount, wholeWeight: 150 })).toMatchObject({ calorie: 250, amount: { text: '150g', weight: 150 } })
        expect(toFoodInfo('', null, { ...noAmount, wholeWeight: null })).toMatchObject({ calorie: 250, whole: null, amount: { text: '100g', weight: 100 } })
    })

    it('AI 답이 없으면 g으로 적었을 때만 계산한다', () => {
        expect(toFoodInfo('250g', honey, null)?.amount.weight).toBe(250)
        expect(toFoodInfo('1마리', honey, null)).toBeNull()
        expect(toFoodInfo('', honey, null)).toBeNull()
        expect(toFoodInfo('250g', null, null)).toBeNull()
    })
})
