import dishNutrition from '@/data/dish-nutrition.json'
import { BarcodeFood } from '@/schemas/food/barcodeFood'

// 식약처 음식 자료에서 이름으로 음식을 찾는다. 가게 메뉴는 이름에 가게가 있을 때만 찾는다.

type DishRow = [name: string, calorie: number, protein: number, unit: 'g' | 'ml', total: number]
interface Piece { text: string, optional: boolean }
interface Dish { brand: string, name: string, orders: Piece[][], row: DishRow }

// 가게를 흔히 부르는 다른 이름. '교촌치킨'의 '교촌'처럼 뒤의 업종만 뺀 이름은 저절로 찾는다.
const BRAND_NICKNAMES: Record<string, string[]> = {
    비비큐: ['bbq'],
    '제너시스 BBQ': ['bbq', '비비큐'],
    BHC: ['비에이치씨'],
    KFC: ['케이에프씨'],
    맥도날드: ['맥날'],
    스타벅스: ['스벅'],
    투썸플레이스: ['투썸'],
    이디야: ['이디야커피'],
    할리스: ['할리스커피'],
    메가MGC커피: ['메가커피', '메가'],
    매머드익스프레스: ['매머드커피', '매머드'],
    '매머드 익스프레스': ['매머드커피', '매머드'],
    파리바게뜨: ['파리바게트', '파바'],
    배스킨라빈스: ['베스킨라빈스', '배라', '베라'],
    던킨도너츠: ['던킨'],
    크리스피크림도넛: ['크리스피크림'],
    호식이두마리치킨: ['호식이'],
}

const KIND = /(치킨|버거|피자|커피)$/
// 이름에서 빠져도 같은 음식으로 보는 말
const OPTIONAL = ['치킨', '버거', '피자', '커피', '카페', '아이스크림', '오리지널', '오리지날', '아이스', '핫']
const SIZES: Record<string, string> = { tall: '톨', grande: '그란데', venti: '벤티' }

export const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9가-힣]/g, '').replaceAll('까스', '가스').replaceAll('계란', '달걀')

const required = (piece: Piece) => ({ ...piece, optional: false })

const toPieces = (text: string): Piece[] => text.split(/[\s_]+/).flatMap(word => {
    const piece = normalize(word)
    const kind = KIND.exec(piece)?.[0]
    if (OPTIONAL.includes(piece)) return { text: piece, optional: true }
    // '후라이드치킨'은 '후라이드'라고만 적어도 찾는다
    if (kind && piece.length >= kind.length + 2) return [{ text: piece.slice(0, -kind.length), optional: false }, { text: kind, optional: true }]
    return piece ? { text: piece, optional: false } : []
})

const toDish = (brand: string, row: DishRow): Dish => {
    // 이름은 '닭튀김_허니콤보 치킨', '커피_카페 아메리카노 아이스(ICED) (Tall)'처럼 되어 있다
    const [first, ...others] = row[0].replace(/_(간편조리세트|달걀만)/, '').replace(/아이스\(ICED\)/i, '아이스').replace(/핫\(HOT\)/i, '핫').split('_')
    const category = others.length > 0 ? first : ''
    const name = others.join(' ') || first

    const sizes = [...name.matchAll(/\(([^)]*)\)/g)].map(([, size]) => ({ text: SIZES[size.toLowerCase()] ?? normalize(size), optional: true }))
    const pieces = toPieces(name.replace(/\([^)]*\)/g, ' '))
    const kinds = toPieces(category)

    if (!brand) {
        // '볶음밥_김치'를 '김치'로, '치즈피자'를 '치즈'로 찾으면 안 되므로 이름을 모두 적어야 한다. 커피만 '아메리카노'로 찾는다.
        const isCoffee = category === '커피'
        const parts = pieces.map(required)
        return {
            brand,
            name: isCoffee || !category ? name : `${name} ${category}`,
            orders: isCoffee
                ? [[{ text: '아이스', optional: true }, { text: '핫', optional: true }, ...parts, ...kinds, ...sizes]]
                : [[...parts, ...kinds.map(required), ...sizes], [...kinds.map(required), ...parts, ...sizes]],
            row,
        }
    }

    const temperature = pieces.filter(piece => ['아이스', '핫'].includes(piece.text))
    const rest = pieces.filter(piece => !temperature.includes(piece))
    const optionalKinds = kinds.map(piece => ({ ...piece, optional: true }))

    return {
        brand,
        name,
        orders: [
            [...temperature, ...rest, ...optionalKinds, ...sizes],
            [...rest, ...optionalKinds, ...temperature, ...sizes],
        ],
        row,
    }
}

// 적은 이름과 메뉴 이름이 같으면 빠진 말의 수를, 다르면 null을 준다
const countMissing = (text: string, pieces: Piece[]) => {
    let rest = text
    let missing = 0
    for (const piece of pieces) {
        if (rest.startsWith(piece.text)) rest = rest.slice(piece.text.length)
        else if (piece.optional) missing++
        else return null
    }
    return rest ? null : missing
}

const { '': commonRows, ...brandRows } = dishNutrition as unknown as Record<string, DishRow[]>
const COMMON_DISHES = commonRows.map(row => toDish('', row))
const BRANDS = Object.entries(brandRows).map(([brand, rows]) => {
    const name = normalize(brand)
    const short = name.replace(KIND, '')
    return { dishes: rows.map(row => toDish(brand, row)), aliases: [name, ...(short.length >= 2 ? [short] : []), ...(BRAND_NICKNAMES[brand] ?? [])] }
})

const findBest = (names: string[], dishes: Dish[]) => {
    let best: { dish: Dish, score: number } | null = null
    for (const dish of dishes) {
        for (const name of names) {
            for (const order of dish.orders) {
                const missing = countMissing(name, order)
                if (missing === null) continue
                // 빠진 말이 적은 메뉴를 먼저, 그다음 전체 무게를 아는 메뉴를 고른다
                const score = missing + (dish.row[4] ? 0 : 0.5)
                if (!best || score < best.score) best = { dish, score }
            }
        }
    }
    return best?.dish ?? null
}

// 이름에 적힌 가게의 메뉴들. names는 그 가게에서 찾아볼 메뉴 이름이다.
const findBrand = (name: string) => {
    const matches = BRANDS.flatMap(({ aliases, dishes }) => aliases.flatMap(alias => {
        const rest = name.startsWith(alias) ? name.slice(alias.length) : name.endsWith(alias) ? name.slice(0, -alias.length) : ''
        return rest ? { alias, rest, dishes } : []
    }))
    const alias = matches.reduce((longest, match) => (match.alias.length > longest.length ? match.alias : longest), '')
    const brands = matches.filter(match => match.alias === alias)
    // 메뉴 이름에 가게 이름이 들어 있기도 하다('교촌오리지날 치킨')
    return brands.length > 0 ? { names: [brands[0].rest, name], dishes: brands.flatMap(({ dishes }) => dishes) } : null
}

const getKind = ({ row }: Dish) => row[0].split('_')[0]

// '(4조각)'의 전체 무게는 한 개의 무게가 아니다
const getTotal = ({ name, row }: Dish) => (Number(/\((\d+)\s*(조각|개)/.exec(name)?.[1] ?? 1) > 1 ? 0 : row[4])

const getMedian = (values: number[]) => values.sort((a, b) => a - b)[Math.floor(values.length / 2)]

// 같은 가게에서 종류가 같은 메뉴들의 가운데 무게
const getSimilarTotal = (dish: Dish, dishes: Dish[]) => {
    const totals = dishes.filter(other => getKind(other) === getKind(dish)).map(getTotal).filter(Boolean)
    return totals.length >= 3 ? getMedian(totals) : null
}

export interface OfficialFood extends BarcodeFood {
    // 전체 무게가 자료에 없을 때 대신 쓰는, 비슷한 메뉴의 무게
    similarTotal?: number | null
    // 업체가 낸 제품 값이 아니라 일반적인 음식의 값
    average?: boolean
}

export function findDish(foodName: string): OfficialFood | null {
    const name = normalize(foodName)
    if (!name) return null

    const brand = findBrand(name)
    const brandDish = brand && findBest(brand.names, brand.dishes)
    const dish = brandDish ?? findBest([name], COMMON_DISHES)
    if (!dish) return null

    const [, calorie, protein, unit] = dish.row
    const total = getTotal(dish) || null
    return {
        name: `${dish.brand} ${dish.name}`.trim(),
        unit,
        calorie,
        protein,
        total,
        similarTotal: brandDish && !total ? getSimilarTotal(brandDish, brand.dishes) : null,
        source: '식품의약품안전처',
        average: !dish.brand,
    }
}

// 가게는 있는데 메뉴가 없을 때 AI가 참고할, 그 가게 대표 메뉴의 가운데 값
export function getBrandHint(foodName: string) {
    const known = findBrand(normalize(foodName))?.dishes.filter(getTotal) ?? []
    if (known.length === 0) return null

    const groups = [...new Set(known.map(getKind))].map(kind => known.filter(dish => getKind(dish) === kind))
    const dishes = groups.reduce((largest, group) => (group.length > largest.length ? group : largest))
    const [calorie, protein] = [getMedian(dishes.map(({ row }) => row[1])), getMedian(dishes.map(({ row }) => row[2]))]
    const unit = dishes[0].row[3]
    return `${getKind(dishes[0])} 100${unit}당 ${calorie}kcal, 단백질 ${protein}g, 한 개 전체 ${getMedian(dishes.map(getTotal))}${unit}`
}
