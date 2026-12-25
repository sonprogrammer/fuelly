import { compareFoods, withJosa } from '@/lib/compare-foods'
import { describe, expect, it } from 'vitest'

const food = (name: string, calorie: number, protein: number) => ({ name, calorie, protein, unit: '1인분' })
const pork = food('제육볶음', 570, 28), salad = food('연어 샐러드', 350, 30), mala = food('마라샹궈', 850, 32)
const today = { calorieLeft: 700, proteinLeft: 40 }

describe('compareFoods', () => {
    it('한쪽만 오늘 칼로리를 넘기면 단백질이 적어도 넘기지 않는 음식을 고른다', () => {
        expect(compareFoods([pork, mala], today)).toEqual({ better: 0, reason: '마라샹궈는 오늘 남은 양보다 150kcal 많아요' })
        expect(compareFoods([mala, food('흰쌀밥', 310, 6)], today).better).toBe(1)
    })

    it('모자란 단백질을 더 채우는 음식을 고른다', () => {
        expect(compareFoods([food('흰쌀밥', 310, 6), pork], today)).toEqual({ better: 1, reason: '모자란 단백질을 22g 더 채울 수 있어요' })
    })

    it('단백질을 이미 채웠으면 단백질이 많아도 칼로리로 고른다', () => {
        expect(compareFoods([food('흰쌀밥', 310, 6), pork], { ...today, proteinLeft: 0 })).toEqual({ better: 0, reason: '칼로리가 260kcal 적어요' })
    })

    it('단백질이 비슷하면 칼로리가 적은 음식을, 체중을 늘리는 중이면 많은 음식을 고른다', () => {
        expect(compareFoods([pork, salad], today)).toEqual({ better: 1, reason: '단백질은 비슷하고 칼로리가 220kcal 적어요' })
        expect(compareFoods([pork, salad], { ...today, goal: 'bulk' })).toEqual({ better: 0, reason: '남은 칼로리를 220kcal 더 채울 수 있어요' })
    })

    it('둘 다 넘기면 목표와 상관없이 칼로리가 적은 음식을 고른다', () => {
        expect(compareFoods([mala, salad], { calorieLeft: -100, proteinLeft: 40, goal: 'bulk' })).toEqual({ better: 1, reason: '둘 다 오늘 남은 양을 넘지만 칼로리가 500kcal 적어요' })
    })

    it('차이가 작으면 고르지 않는다', () => {
        expect(compareFoods([pork, food('불고기', 540, 27)], today).better).toBeNull()
    })
})

describe('withJosa', () => {
    it('받침에 맞는 조사를 붙이고, 한글로 끝나지 않으면 둘 다 적는다', () => {
        expect(withJosa('제육볶음', ['이', '가'])).toBe('제육볶음이')
        expect(withJosa('마라샹궈', ['이', '가'])).toBe('마라샹궈가')
        expect(withJosa('우유 200ml', ['이', '가'])).toBe('우유 200ml이(가)')
    })
})
