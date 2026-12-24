import type { FoodInfo } from '@/types/food'

type NameAndUnit = Pick<FoodInfo, 'name' | 'unit'>

const normalize = (value: string) => value.replace(/\s/g, '').toLowerCase()

// 이름과 제공량이 같으면 이미 있는 음식으로 본다. 띄어쓰기와 대소문자는 구분하지 않는다.
export function isRegisteredFood(foods: NameAndUnit[], food: NameAndUnit) {
    return foods.some(({ name, unit }) => normalize(name) === normalize(food.name) && normalize(unit) === normalize(food.unit))
}
