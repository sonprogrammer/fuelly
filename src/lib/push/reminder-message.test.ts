import { describe, expect, it } from 'vitest'
import { getReminderMessage } from './reminder-message'

describe('getReminderMessage', () => {
    it('오늘 기록이 없으면 기록하라고 알린다', () => {
        expect(getReminderMessage({ mealCount: 0, totalProtein: 0, proteinGoal: 117 })?.title).toBe('오늘 뭐 드셨어요?')
    })

    it('단백질이 10g 넘게 모자라면 남은 양을 알린다', () => {
        expect(getReminderMessage({ mealCount: 3, totalProtein: 79, proteinGoal: 117 })?.title).toBe('단백질 38g만 더 채우면 오늘 목표 달성!')
    })

    it.each([
        [77, '단백질 40g만 더 채우면 오늘 목표 달성!'],
        [76, '오늘 단백질이 41g 남았어요'],
        [9, '오늘 단백질이 108g 남았어요']
    ])('단백질을 %sg 먹었으면 "%s"라고 알린다', (totalProtein, title) => {
        expect(getReminderMessage({ mealCount: 1, totalProtein, proteinGoal: 117 })?.title).toBe(title)
    })

    it.each([[107], [117], [150]])('단백질을 %sg 먹어 목표 117g에 거의 닿았거나 넘었으면 알리지 않는다', (totalProtein) => {
        expect(getReminderMessage({ mealCount: 3, totalProtein, proteinGoal: 117 })).toBeNull()
    })

    it('목표를 계산할 정보가 없으면 기록이 있는 날에는 알리지 않는다', () => {
        expect(getReminderMessage({ mealCount: 1, totalProtein: 5, proteinGoal: null })).toBeNull()
    })
})
