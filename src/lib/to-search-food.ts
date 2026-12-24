import { OfficialFood } from '@/lib/find-dish'
import { getAmountWeight, isGrams } from '@/lib/food-amount'
import { getSourceText, getWhole } from '@/lib/to-food-info'
import { AiSearchAnswer } from '@/lib/ai/validation/aiSearchRes'
import { AiFood } from '@/types/ai'

// AI가 추천한 음식이 공식 자료에 있으면 칼로리와 단백질을 그 값으로 바꾸고 출처를 적는다
export function toSearchFood({ weight: aiWeight, ...food }: AiSearchAnswer['foods'][number], official: OfficialFood | null): AiFood {
    const amount = official && (getAmountWeight(food.unit, { whole: getWhole(official) }) ?? (aiWeight ? { weight: aiWeight, estimated: true } : null))
    if (!official || official.protein === null || !amount) return { ...food, source: null }

    const { weight, estimated } = amount
    return {
        name: food.name,
        // 몇 g으로 계산했는지 함께 보여 준다
        unit: isGrams(food.unit) ? food.unit : `${food.unit}(${estimated ? '약 ' : ''}${Math.round(weight)}${official.unit})`,
        calorie: Math.round(official.calorie * weight / 100),
        protein: Math.round(official.protein * weight / 10) / 10,
        source: getSourceText(official)
    }
}
