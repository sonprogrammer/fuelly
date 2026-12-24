import { BarcodeFood } from '@/schemas/food/barcodeFood'

const round = (value: number) => Math.round(value * 10) / 10

// 100g(100ml) 기준 영양정보를 먹은 양에 맞게 바꾼다
export function getNutrition(food: Pick<BarcodeFood, 'calorie' | 'protein'>, amount: number) {
    return {
        calorie: Math.round((food.calorie * amount) / 100),
        protein: food.protein === null ? null : round((food.protein * amount) / 100)
    }
}

// 전체 양을 알면 전부와 절반을, 모르면 100g(100ml)을 고를 수 있게 한다
export function getAmountOptions({ total, unit }: BarcodeFood) {
    return total
        ? [{ label: '전부', amount: total }, { label: '절반', amount: round(total / 2) }]
        : [{ label: `100${unit}`, amount: 100 }]
}
