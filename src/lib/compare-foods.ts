import { FoodInfo } from '@/types/food'
import { GoalLabel } from '@/types/goal'

// 목록에 없는 음식은 _id가 없고, 값을 어디서 가져왔는지 source에 적는다
export interface ComparedFood extends FoodInfo {
    _id?: string
    source?: string
}

interface Today {
    calorieLeft: number // 이미 넘게 먹었으면 음수
    proteinLeft: number
    goal?: GoalLabel
}

const PROTEIN_GAP = 5
const CALORIE_GAP = 50

// 받침에 맞는 조사를 붙인다. 한글로 끝나지 않으면 둘 다 적는다.
export function withJosa(word: string, [withFinal, withoutFinal]: [string, string]) {
    const code = word.charCodeAt(word.length - 1) - 0xac00
    if (code < 0 || code > 11171) return `${word}${withFinal}(${withoutFinal})`
    return word + (code % 28 ? withFinal : withoutFinal)
}

// 오늘 더 잘 맞는 음식의 순서와 이유. 차이가 작으면 better가 null이다.
export function compareFoods(foods: FoodInfo[], { calorieLeft, proteinLeft, goal }: Today): { better: number | null, reason: string } {
    const [a, b] = foods
    const over = foods.map(food => Math.round(food.calorie - calorieLeft))
    const calorieGap = Math.round(Math.abs(a.calorie - b.calorie))
    const lighter = a.calorie < b.calorie ? 0 : 1
    const bothOver = over[0] > 0 && over[1] > 0

    if (!bothOver && (over[0] > 0 || over[1] > 0)) {
        const heavier = over[0] > 0 ? 0 : 1
        return { better: 1 - heavier, reason: `${withJosa(foods[heavier].name, ['은', '는'])} 오늘 남은 양보다 ${over[heavier].toLocaleString()}kcal 많아요` }
    }

    // 모자란 만큼만 센다. 이미 채운 단백질은 더 많아도 차이가 없다.
    const [filledA, filledB] = foods.map(food => Math.min(food.protein, proteinLeft))
    const filledGap = Math.round(Math.abs(filledA - filledB))
    if (!bothOver && filledGap >= PROTEIN_GAP) {
        return { better: filledA > filledB ? 0 : 1, reason: `모자란 단백질을 ${filledGap}g 더 채울 수 있어요` }
    }

    if (calorieGap >= CALORIE_GAP) {
        if (bothOver) return { better: lighter, reason: `둘 다 오늘 남은 양을 넘지만 칼로리가 ${calorieGap.toLocaleString()}kcal 적어요` }
        if (goal === 'bulk') return { better: 1 - lighter, reason: `남은 칼로리를 ${calorieGap.toLocaleString()}kcal 더 채울 수 있어요` }
        return { better: lighter, reason: `${Math.abs(a.protein - b.protein) < PROTEIN_GAP ? '단백질은 비슷하고 ' : ''}칼로리가 ${calorieGap.toLocaleString()}kcal 적어요` }
    }

    return { better: null, reason: '오늘은 큰 차이가 없어요. 더 끌리는 걸로 드세요' }
}
