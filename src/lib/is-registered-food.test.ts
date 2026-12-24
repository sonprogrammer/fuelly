import { describe, expect, it } from 'vitest'
import { isRegisteredFood } from './is-registered-food'

const foods = [{ name: '바나나', unit: '1개' }, { name: '참치 통조림', unit: '100g' }]

describe('isRegisteredFood', () => {
    it('이름과 제공량이 같으면 이미 있는 음식이다', () => {
        expect(isRegisteredFood(foods, { name: '바나나', unit: '1개' })).toBe(true)
        expect(isRegisteredFood(foods, { name: '참치통조림 ', unit: '100 G' })).toBe(true)
    })

    it('제공량이나 이름이 다르면 새 음식이다', () => {
        expect(isRegisteredFood(foods, { name: '바나나', unit: '100g' })).toBe(false)
        expect(isRegisteredFood(foods, { name: '바나나우유', unit: '1개' })).toBe(false)
        expect(isRegisteredFood([], { name: '바나나', unit: '1개' })).toBe(false)
    })
})
