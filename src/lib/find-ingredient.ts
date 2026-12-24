import ingredientNutrition from '@/data/ingredient-nutrition.json'
import { normalize, OfficialFood } from '@/lib/find-dish'

// 바나나, 닭가슴살 같은 재료를 이름으로 찾는다. 자료에 담은 이름과 똑같을 때만 찾는다.

type IngredientRow = [names: string[], official: string, calorie: number, protein: number, unit: 'g' | 'ml', source: string]

const INGREDIENTS = new Map((ingredientNutrition as IngredientRow[]).flatMap(row => row[0].map(name => [name, row] as const)))

// '삶은 달걀', '브로콜리(찐것)'처럼 재료 이름에 붙는 조리법
const COOKING = /^(구운|삶은|찐|데친|생)|(구이|찐것|삶은것|구운것|데친것|생것)$/g

export function findIngredient(foodName: string): OfficialFood | null {
    const name = normalize(foodName)
    const row = INGREDIENTS.get(name) ?? INGREDIENTS.get(name.replace(COOKING, ''))
    if (!row) return null

    const [, official, calorie, protein, unit, source] = row
    return { name: official, unit, calorie, protein, total: null, source, average: true }
}
