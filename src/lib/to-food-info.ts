import { OfficialFood } from '@/lib/find-dish'
import { getAmountWeight } from '@/lib/food-amount'
import { AiFoodNutrition, FoodInfoRes } from '@/schemas/ai/foodNutrition/foodNutritionRes'

export const getWhole = (food: OfficialFood | null) => {
    if (food?.total) return { weight: food.total, estimated: false }
    if (food?.similarTotal) return { weight: food.similarTotal, estimated: true }
    return null
}

export const getSourceText = ({ source, average }: OfficialFood) => `${source}에서 공개한 ${average ? '평균 ' : ''}영양성분`

// 식약처 자료에 있으면 그 칼로리를 쓰고, AI 답에서는 모르는 무게만 가져온다
export function toFoodInfo(amount: string, official: OfficialFood | null, ai: AiFoodNutrition | null): FoodInfoRes | null {
    const nutrition = official ?? (ai && { unit: ai.base, calorie: ai.calorie, protein: ai.protein })
    if (!nutrition) return null

    const whole = getWhole(official) ?? (ai?.wholeWeight ? { weight: ai.wholeWeight, estimated: true } : null)
    const text = amount || ai?.amount || (whole && `${whole.weight}${nutrition.unit}`) || (ai && `100${nutrition.unit}`)
    if (!text) return null

    const weight = getAmountWeight(text, { whole }) ?? (ai?.amountWeight ? { weight: ai.amountWeight, estimated: true } : null)
    if (!weight) return null

    return {
        base: nutrition.unit,
        calorie: nutrition.calorie,
        protein: nutrition.protein,
        whole,
        amount: { text, ...weight },
        source: official && `${getSourceText(official)} (${official.name})`
    }
}
