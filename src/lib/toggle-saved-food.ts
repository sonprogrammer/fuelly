import type { SavedFood } from '@/types/food'

// 즐겨찾기 목록에 있는 음식이면 빼고, 없는 음식이면 넣는다
export function toggleSavedFood(savedFoods: SavedFood[], target: SavedFood) {
    const isSaved = savedFoods.some(({ food }) => food._id === target.food._id)

    return isSaved
        ? savedFoods.filter(({ food }) => food._id !== target.food._id)
        : [...savedFoods, target]
}
