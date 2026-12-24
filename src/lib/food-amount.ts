// '250g', '1마리', '반 마리'처럼 적은 제공량을 무게로 바꾼다. 서버와 화면에서 같이 쓴다.

export interface FoodWeights {
    // 한 개(한 마리, 한 판) 전체의 무게
    whole: { weight: number, estimated: boolean } | null
    // 자동으로 채울 때 적혀 있던 제공량과 그 무게
    amount: { text: string, weight: number, estimated: boolean }
}

const COUNTS: Record<string, number> = { 반: 0.5, 한: 1, 두: 2, 세: 3, 네: 4 }
const WEIGHTS: Record<string, number> = { g: 1, 그램: 1, kg: 1000, ml: 1, l: 1000 }
const WHOLE_UNITS = ['마리', '개', '판', '그릇', '잔', '봉지', '봉', '캔', '병', '팩', '줄', '접시', '세트']

const parse = (text: string) => {
    const found = /^(\d+(?:\.\d+)?|반|한|두|세|네)\s*([a-z가-힣]+)$/i.exec(text.trim())
    if (!found) return null
    const count = COUNTS[found[1]] ?? Number(found[1])
    return count > 0 ? { count, unit: found[2].toLowerCase() } : null
}

// 무게를 알 수 없는 제공량이면 null
export function getAmountWeight(text: string, { whole, amount }: { whole: FoodWeights['whole'], amount?: FoodWeights['amount'] }) {
    if (amount && text.trim() === amount.text) return { weight: amount.weight, estimated: amount.estimated }

    const parsed = parse(text)
    if (!parsed) return null
    const { count, unit } = parsed

    if (unit in WEIGHTS) return { weight: count * WEIGHTS[unit], estimated: false }

    const known = amount && parse(amount.text)
    if (known && known.unit === unit) return { weight: (amount.weight / known.count) * count, estimated: amount.estimated }

    if (whole && WHOLE_UNITS.includes(unit)) return { weight: whole.weight * count, estimated: whole.estimated }
    return null
}

export const isGrams = (text: string) => (parse(text)?.unit ?? '') in WEIGHTS
