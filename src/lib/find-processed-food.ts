import { getNutritionRows, Row, toFoodFromRow } from '@/lib/find-barcode-food'
import { BarcodeFood } from '@/schemas/food/barcodeFood'

// 식약처 가공식품 자료에서 이름으로 제품을 찾는다. 이 자료는 이름이 정확히 같아야 조회된다.

const getMaker = (row: Row) => [row.mfrNm, row.distNm, row.imptNm]
    .filter(maker => maker && maker !== '해당없음')
    .map(maker => String(maker).replace(/\(주\)|㈜|주식회사|\s/g, '').toLowerCase())
    .join(' ')

const getRows = async (words: string[]) => {
    const names = [...new Set([words.join(' '), words.join('')])]
    return (await Promise.all(names.map(foodNm => getNutritionRows({ foodNm }, 100)))).flat()
}

// 공장이나 포장만 다른 같은 제품이 여러 개 나온다. 잘못 적힌 값을 피하려고 가운데 값을 쓴다.
const pick = (rows: Row[], brand = ''): BarcodeFood | null => {
    const foods = rows.map(toFoodFromRow).filter(food => food !== null).sort((a, b) => a.calorie - b.calorie)
    const food = foods[Math.floor(foods.length / 2)]
    if (!food) return null

    // 묶음 포장이 아닌 한 개의 무게
    const totals = foods.flatMap(({ unit, total }) => (total && unit === food.unit ? total : []))
    return { ...food, name: `${brand} ${food.name}`.trim(), total: totals.length > 0 ? Math.min(...totals) : null }
}

export async function findProcessedFood(foodName: string): Promise<BarcodeFood | null> {
    const words = foodName.trim().split(/\s+/)
    const [brand, ...rest] = words
    const [rows, brandRows] = await Promise.all([getRows(words), rest.length > 0 ? getRows(rest) : []])

    // '고구마'라는 아이스크림처럼 재료 이름과 같은 제품이 있어서, 한 회사 제품인 것이 분명할 때만 쓴다
    const makers = new Set(rows.map(row => getMaker(row).slice(0, 2)).filter(Boolean))
    if (makers.size <= 1 && (rows.length >= 2 || words.join('').length >= 5)) {
        const food = pick(rows)
        if (food) return food
    }

    const maker = brand.toLowerCase().replace('cj', '씨제이')
    return pick(brandRows.filter(row => getMaker(row).includes(maker)), brand)
}
