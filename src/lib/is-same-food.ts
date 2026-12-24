import type { FoodInfo } from '@/types/food'

// AI가 알려 준 음식은 id가 없어서 내용으로 비교한다
export function isSameFood(a: FoodInfo, b: FoodInfo) {
    return a.name.trim() === b.name.trim()
        && a.unit.trim() === b.unit.trim()
        && a.calorie === b.calorie
        && a.protein === b.protein
}
