import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { findBarcodeFood, parseAmount } from './find-barcode-food'

type Reply = object | Error

const PRODUCT = { C005: { row: [
    { PRDLST_NM: '허니버터칩', PRDLST_REPORT_NO: '111' },
    { PRDLST_NM: '허니버터칩', PRDLST_REPORT_NO: '222' },
] } }
const NO_PRODUCT = { C005: { RESULT: { CODE: 'INFO-200' } } }
const BUSY = { C005: { RESULT: { CODE: 'INFO-500' } } }
const NO_OFF = { status: 0 }

const row = (more: object) => ({ foodNm: '허니버터칩', enerc: '542', prot: '5.00', nutConSrtrQua: '100g', foodSize: '60g', itemMnftrRptNo: '222', crtrYmd: '2025-04-18', ...more })
const nutrition = (...items: object[]) => ({ header: { resultCode: items.length ? '00' : '03' }, body: { items } })

// 주소에 따라 정해 둔 답을 차례로 준다. 마지막 답은 계속 쓴다.
const stub = ({ product, nutrition: nut = {}, off = [NO_OFF] }: { product: Reply[], nutrition?: Record<string, Reply>, off?: Reply[] }) => {
    const next = (list: Reply[]) => (list.length > 1 ? list.shift()! : list[0])
    const mock = vi.fn(async (url: string) => {
        const reply = url.includes('foodsafetykorea') ? next(product)
            : url.includes('data.go.kr') ? nut[new URL(url).searchParams.get('itemMnftrRptNo')!] ?? nutrition()
            : next(off)
        if (reply instanceof Error) throw reply
        return { json: async () => reply }
    })
    vi.stubGlobal('fetch', mock)
    return (part: string) => mock.mock.calls.filter(([url]) => url.includes(part)).length
}

beforeEach(() => {
    vi.stubEnv('FOOD_SAFETY_API_KEY', 'key-a')
    vi.stubEnv('DATA_GO_KR_API_KEY', 'key+b')
    vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
})

describe('parseAmount', () => {
    it.each([
        ['60g', 60, 'g'], ['355ml', 355, 'ml'], ['1.5L', 1500, 'ml'], ['1,000 mL', 1000, 'ml'], ['2kg', 2000, 'g'], ['250g(50g×5)', 250, 'g'],
    ])('%s', (value, amount, unit) => {
        expect(parseAmount(value)).toEqual({ amount, unit })
    })

    it.each(['', null, undefined, '1개', '0g'])('양을 알 수 없는 %s은(는) null이다', value => {
        expect(parseAmount(value)).toBeNull()
    })
})

describe('findBarcodeFood', () => {
    it('식약처 자료에서 제품의 영양정보를 찾고, 해외 자료는 조회하지 않는다', async () => {
        const count = stub({ product: [PRODUCT], nutrition: { 222: nutrition(row({})) } })

        expect((await findBarcodeFood('8801019606557')).food).toEqual({ name: '허니버터칩', unit: 'g', calorie: 542, protein: 5, total: 60, source: '식품의약품안전처' })
        expect(count('openfoodfacts')).toBe(0)
    })

    it('이름이 같은 제품을 먼저, 그중 최근 자료를 쓴다', async () => {
        stub({ product: [PRODUCT], nutrition: {
            111: nutrition(row({ itemMnftrRptNo: '111', enerc: '500', crtrYmd: '2021-06-30' }), row({ itemMnftrRptNo: '111', foodNm: '다른 과자', enerc: '1', crtrYmd: '2026-01-01' })),
            222: nutrition(row({})),
        } })

        expect((await findBarcodeFood('8801019606557')).food?.calorie).toBe(542)
    })

    it('칼로리가 비어 있는 자료는 건너뛰고, 단백질이 비어 있으면 null로 둔다', async () => {
        stub({ product: [PRODUCT], nutrition: {
            111: nutrition(row({ itemMnftrRptNo: '111', enerc: '', crtrYmd: '2026-01-01' })),
            222: nutrition(row({ prot: '' })),
        } })

        expect((await findBarcodeFood('8801019606557')).food).toMatchObject({ calorie: 542, protein: null })
    })

    it('인증키가 사용 중이면 잠시 뒤 다시 조회한다', async () => {
        const count = stub({ product: [BUSY, BUSY, PRODUCT], nutrition: { 222: nutrition(row({})) } })

        expect((await findBarcodeFood('8801019606557')).food?.name).toBe('허니버터칩')
        expect(count('foodsafetykorea')).toBe(3)
    })

    it('식약처 자료에 없으면 해외 자료에서 찾는다', async () => {
        stub({ product: [NO_PRODUCT], off: [{ product: { product_name: 'Nutella', nutriments: { 'energy-kcal_100g': 539, proteins_100g: 6.3 }, product_quantity: 400.4, product_quantity_unit: 'g' } }] })

        expect((await findBarcodeFood('3017620422003')).food).toEqual({ name: 'Nutella', unit: 'g', calorie: 539, protein: 6.3, total: 400, source: 'Open Food Facts' })
    })

    it('제품은 있지만 영양정보가 없으면 해외 자료도 찾아보고, 없으면 이름만 알려 준다', async () => {
        const count = stub({ product: [PRODUCT] })

        expect(await findBarcodeFood('8801019606557')).toEqual({ food: null, name: '허니버터칩' })
        expect(count('openfoodfacts')).toBe(1)
    })

    it('해외 자료에 칼로리나 이름이 없으면 없는 제품으로 본다', async () => {
        stub({ product: [NO_PRODUCT], off: [{ product: { product_name: '우유', nutriments: {} } }] })
        expect(await findBarcodeFood('8801115114031')).toEqual({ food: null, name: '우유' })

        stub({ product: [NO_PRODUCT], off: [{ product: { product_name: '', nutriments: { 'energy-kcal_100g': 348 } } }] })
        expect(await findBarcodeFood('4001686301555')).toEqual({ food: null, name: null })
    })

    it('조회에 실패해서 있는지 알 수 없으면 오류를 낸다', async () => {
        stub({ product: [new Error('fetch failed')] })
        await expect(findBarcodeFood('8801019606557')).rejects.toThrow()
    })

    it('식약처 조회에 실패해도 해외 자료에 있으면 쓴다', async () => {
        vi.stubEnv('FOOD_SAFETY_API_KEY', '')
        stub({ product: [PRODUCT], off: [{ product: { product_name: 'Shin Ramyun', nutriments: { 'energy-kcal_100g': 421, proteins_100g: 8.1 } } }] })

        expect((await findBarcodeFood('8801043014809')).food).toMatchObject({ name: 'Shin Ramyun', total: null })
    })
})
