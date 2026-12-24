import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { findProcessedFood } from './find-processed-food'

const row = (foodNm: string, mfrNm: string, enerc: string, foodSize: string) => ({ foodNm, mfrNm, distNm: '해당없음', enerc, prot: '5', nutConSrtrQua: '100g', foodSize })

// 이름이 정확히 같은 제품만 나온다
const stub = (...rows: ReturnType<typeof row>[]) => vi.stubGlobal('fetch', vi.fn(async (url: string) => {
    const items = rows.filter(item => item.foodNm === new URL(url).searchParams.get('foodNm'))
    return { json: async () => ({ header: { resultCode: items.length ? '00' : '03' }, body: { items } }) }
}))

beforeEach(() => vi.stubEnv('DATA_GO_KR_API_KEY', 'key'))
afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
})

describe('findProcessedFood', () => {
    it('공장과 포장만 다르면 같은 제품으로 보고, 가장 작은 포장을 한 개로 본다', async () => {
        stub(row('새우깡', '(주)농심', '515', '180g'), row('새우깡', '(주)농심 부산공장', '517', '90g'), row('새우깡', '농심', '2000', '400g'))
        expect(await findProcessedFood('새우깡')).toMatchObject({ name: '새우깡', calorie: 517, total: 90 })
    })

    it('여러 회사에 있는 제품은 브랜드를 적었을 때만 쓴다', async () => {
        stub(row('초코파이', '롯데웰푸드(주)', '436', '35g'), row('초코파이', '(주)새롬식품', '483', '240g'))
        expect(await findProcessedFood('초코파이')).toBeNull()
        expect(await findProcessedFood('롯데 초코파이')).toMatchObject({ name: '롯데 초코파이', calorie: 436, total: 35 })
        expect(await findProcessedFood('오리온 초코파이')).toBeNull()
    })

    it('재료 이름과 같은 제품 하나만 있으면 쓰지 않는다', async () => {
        stub(row('고구마', '어느빙과', '155', '70g'), row('비비고 왕교자', '씨제이제일제당㈜', '190', '1050g'))
        expect(await findProcessedFood('고구마')).toBeNull()
        expect((await findProcessedFood('비비고 왕교자'))?.calorie).toBe(190)
    })

    it('띄어쓰기가 달라도 찾는다', async () => {
        stub(row('불닭볶음면', '삼양식품(주)', '379', '140g'), row('불닭볶음면', '삼양식품(주)익산공장', '379', '140g'))
        expect((await findProcessedFood('불닭 볶음면'))?.total).toBe(140)
        expect((await findProcessedFood('삼양 불닭 볶음면'))?.name).toBe('삼양 불닭볶음면')
    })
})
