import { findDish, OfficialFood } from '@/lib/find-dish'
import { findIngredient } from '@/lib/find-ingredient'
import { findProcessedFood } from '@/lib/find-processed-food'

// 공공기관이 공개한 자료에서 음식을 찾는다. 자료에 없거나 조회하지 못하면 null
export const findOfficialFood = async (foodName: string): Promise<OfficialFood | null> => {
    try {
        return findDish(foodName) ?? findIngredient(foodName) ?? await findProcessedFood(foodName)
    } catch (error) {
        console.error('식약처 자료 조회 실패', error instanceof Error ? error.message : error)
        return null
    }
}
