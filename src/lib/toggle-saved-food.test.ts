import type { SavedFood } from '@/types/food'
import { describe, expect, it } from 'vitest'
import { toggleSavedFood } from './toggle-saved-food'

const saved = (foodId: string, savedId = `saved-${foodId}`): SavedFood => ({
    _id: savedId,
    savedUser: 'user',
    food: { _id: foodId, name: foodId, calorie: 100, protein: 10, unit: '1개', createdAt: '2026-12-24T00:00:00.000Z' }
})

describe('toggleSavedFood', () => {
    it('즐겨찾기에 없는 음식은 넣는다', () => {
        expect(toggleSavedFood([saved('rice')], saved('egg'))).toEqual([saved('rice'), saved('egg')])
    })

    it('즐겨찾기에 있는 음식은 뺀다', () => {
        expect(toggleSavedFood([saved('rice'), saved('egg')], saved('rice'))).toEqual([saved('egg')])
    })

    it('예전에 중복으로 저장된 것도 함께 뺀다', () => {
        expect(toggleSavedFood([saved('rice', '1'), saved('rice', '2')], saved('rice', '1'))).toEqual([])
    })

    it('요청이 실패해 한 번 더 바꾸면 그 음식만 되돌리고, 그 사이에 바뀐 다른 음식은 그대로 둔다', () => {
        const afterRice = toggleSavedFood([saved('rice')], saved('rice'))
        const afterEgg = toggleSavedFood(afterRice, saved('egg'))

        expect(toggleSavedFood(afterEgg, saved('rice'))).toEqual([saved('egg'), saved('rice')])
    })

    it('받은 목록은 바꾸지 않는다', () => {
        const savedFoods = [saved('rice')]
        toggleSavedFood(savedFoods, saved('rice'))
        toggleSavedFood(savedFoods, saved('egg'))

        expect(savedFoods).toEqual([saved('rice')])
    })
})
