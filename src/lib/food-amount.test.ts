import { describe, expect, it } from 'vitest'
import { getAmountWeight } from './food-amount'

const chicken = { whole: { weight: 650, estimated: true }, amount: { text: '1마리', weight: 650, estimated: true } }
const weight = (text: string, food: Parameters<typeof getAmountWeight>[1] = chicken) => getAmountWeight(text, food)?.weight ?? null

describe('getAmountWeight', () => {
    it('g과 ml은 적은 그대로 쓴다', () => {
        expect(getAmountWeight('250g', chicken)).toEqual({ weight: 250, estimated: false })
        expect(weight('1.5 kg')).toBe(1500)
        expect(weight('355ml', { whole: null })).toBe(355)
    })

    it('한 마리 무게로 마릿수를 계산한다', () => {
        expect(getAmountWeight('1마리', chicken)).toEqual({ weight: 650, estimated: true })
        expect(weight('2 마리')).toBe(1300)
        expect(weight('반 마리')).toBe(325)
        expect(weight('반마리')).toBe(325)
        expect(weight('한 마리')).toBe(650)
        expect(weight('0.5마리')).toBe(325)
    })

    it('무게를 받아 둔 단위는 개수만 바꿔도 계산한다', () => {
        const pieces = { ...chicken, amount: { text: '2조각', weight: 200, estimated: true } }
        expect(weight('2조각', pieces)).toBe(200)
        expect(weight('3조각', pieces)).toBe(300)
        expect(weight('1마리', pieces)).toBe(650)
    })

    it('무게를 모르는 단위와 읽을 수 없는 말은 계산하지 않는다', () => {
        expect(weight('2조각')).toBeNull()
        expect(weight('1컵')).toBeNull()
        expect(weight('조금')).toBeNull()
        expect(weight('0개')).toBeNull()
        expect(weight('25')).toBeNull()
        expect(weight('')).toBeNull()
        expect(weight('1개', { whole: null })).toBeNull()
    })

    it('읽을 수 없는 말도 채울 때 적혀 있던 그대로면 계산한다', () => {
        expect(weight('다리 두 개', { whole: null, amount: { text: '다리 두 개', weight: 180, estimated: true } })).toBe(180)
    })
})
