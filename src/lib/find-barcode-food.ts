import { BarcodeFood, BarcodeFoodRes, barcodeFoodSchema } from '@/schemas/food/barcodeFood'

// 바코드로 제품과 영양정보를 찾는다. 식약처 자료에 없으면 Open Food Facts에서 찾는다.

export type Row = Record<string, unknown>
type Found = Pick<BarcodeFoodRes, 'food' | 'name'>

const PRODUCT_URL = 'https://openapi.foodsafetykorea.go.kr/api'
const NUTRITION_URL = 'https://api.data.go.kr/openapi/tn_pubr_public_nutri_process_info_api'
const OPEN_FOOD_FACTS_URL = 'https://world.openfoodfacts.org/api/v2/product'

const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const getJson = async (url: string, headers?: HeadersInit) => {
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(6000) })
    return await res.json()
}

const toNumber = (value: unknown) => {
    const number = value === null || value === undefined || value === '' ? NaN : Number(value)
    return Number.isFinite(number) ? number : null
}

// '60g', '1.5L'처럼 적힌 양을 g이나 ml로 바꾼다
export function parseAmount(value: unknown): { amount: number, unit: 'g' | 'ml' } | null {
    const found = /^([\d,.]+)\s*(kg|g|ml|l)(?![a-z])/i.exec(String(value ?? '').trim())
    const amount = found && toNumber(found[1].replaceAll(',', ''))
    if (!found || !amount) return null

    const unit = found[2].toLowerCase()
    return {
        amount: unit === 'kg' || unit === 'l' ? amount * 1000 : amount,
        unit: unit === 'kg' || unit === 'g' ? 'g' : 'ml'
    }
}

const toBarcodeFood = (food: Record<keyof BarcodeFood, unknown>) => barcodeFoodSchema.safeParse(food).data ?? null

// 바코드에 연결된 제품. 인증키 하나로 동시에 조회할 수 없어서, 사용 중(INFO-500)이면 잠시 뒤 다시 묻는다.
const getProducts = async (code: string, key: string): Promise<Row[]> => {
    for (let attempt = 0; ; attempt++) {
        const { C005, RESULT } = await getJson(`${PRODUCT_URL}/${key}/C005/json/1/20/BAR_CD=${code}`)
        if (C005?.row) return C005.row

        const result = (C005?.RESULT ?? RESULT)?.CODE
        if (result === 'INFO-200') return [] // 자료 없음
        if (result !== 'INFO-500' || attempt >= 4) throw new Error(`바코드 자료 ${result}`)
        await sleep(500)
    }
}

export const getNutritionRows = async (query: Record<string, string>, limit: number): Promise<Row[]> => {
    const key = process.env.DATA_GO_KR_API_KEY
    if (!key) throw new Error('DATA_GO_KR_API_KEY가 필요합니다')
    // 인증키는 이미 인코딩된 것과 아닌 것 두 가지로 발급된다
    const serviceKey = key.includes('%') ? key : encodeURIComponent(key)
    const data = await getJson(`${NUTRITION_URL}?serviceKey=${serviceKey}&pageNo=1&numOfRows=${limit}&type=json&${new URLSearchParams(query)}`)
    const { header, body } = data.response ?? data

    if (header?.resultCode === '03') return [] // 자료 없음
    if (header?.resultCode !== '00') throw new Error(`영양성분 자료 ${header?.resultCode ?? data.OpenAPI_ServiceResponse?.cmmMsgHeader?.returnReasonCode}`)

    return [body?.items?.item ?? body?.items ?? []].flat()
}

export const toFoodFromRow = (row: Row) => {
    const base = parseAmount(row.nutConSrtrQua)
    const calorie = toNumber(row.enerc)
    if (!base || calorie === null) return null

    const protein = toNumber(row.prot)
    const total = parseAmount(row.foodSize)
    return toBarcodeFood({
        name: row.foodNm,
        unit: base.unit,
        calorie: (calorie * 100) / base.amount,
        protein: protein === null ? null : (protein * 100) / base.amount,
        total: total?.unit === base.unit ? total.amount : null,
        source: '식품의약품안전처'
    })
}

const findInFoodSafety = async (code: string): Promise<Found> => {
    const productKey = process.env.FOOD_SAFETY_API_KEY
    if (!productKey) throw new Error('FOOD_SAFETY_API_KEY가 필요합니다')

    const products = await getProducts(code, productKey)
    const names = products.map(product => product.PRDLST_NM)
    const reportNos = [...new Set(products.map(product => String(product.PRDLST_REPORT_NO)))]
    const rows = (await Promise.all(reportNos.map(async reportNo => {
        const found = await getNutritionRows({ itemMnftrRptNo: reportNo }, 20)
        // 신고번호가 '번호/번호'로 묶여 있는 자료도 있다
        return found.filter(row => String(row.itemMnftrRptNo).split('/').includes(reportNo))
    }))).flat()

    // 이름이 같은 제품을 먼저, 그중 가장 최근 자료를 쓴다
    const priority = (row: Row) => (names.includes(row.foodNm) ? '1' : '0') + String(row.crtrYmd ?? '')
    rows.sort((a, b) => priority(b).localeCompare(priority(a)))

    for (const row of rows) {
        const food = toFoodFromRow(row)
        if (food) return { food, name: food.name }
    }
    return { food: null, name: String(names[0] ?? '') || null }
}

const findInOpenFoodFacts = async (code: string): Promise<Found> => {
    // product_quantity는 quantity를 함께 요청해야 값이 온다
    const { product } = await getJson(
        `${OPEN_FOOD_FACTS_URL}/${code}?fields=product_name,product_name_ko,nutriments,quantity,product_quantity,product_quantity_unit`,
        { 'User-Agent': 'nutrition-app/1.0' }
    )
    const name = product?.product_name_ko || product?.product_name || null
    if (!name) return { food: null, name }

    const food = toBarcodeFood({
        name,
        unit: product.product_quantity_unit === 'ml' ? 'ml' : 'g',
        calorie: toNumber(product.nutriments?.['energy-kcal_100g']),
        protein: toNumber(product.nutriments?.proteins_100g),
        total: Math.round(toNumber(product.product_quantity) ?? 0) || null,
        source: 'Open Food Facts'
    })
    return { food, name }
}

// 영양정보가 없으면 food가 null이고, 제품 이름만이라도 알면 name에 담는다. 조회에 실패해서 있는지 알 수 없으면 오류를 낸다.
export async function findBarcodeFood(code: string): Promise<Found> {
    let failed = false
    let name: string | null = null

    for (const find of [findInFoodSafety, findInOpenFoodFacts]) {
        try {
            const found = await find(code)
            if (found.food) return found
            name ??= found.name
        } catch (err) {
            failed = true
            console.error('바코드 조회 실패', err instanceof Error ? err.message : err)
        }
    }

    if (failed) throw new Error('바코드 조회 실패')
    return { food: null, name }
}
