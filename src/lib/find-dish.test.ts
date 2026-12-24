import { describe, expect, it } from 'vitest'
import { findDish, getBrandHint } from './find-dish'

describe('findDish', () => {
    it.each(['교촌치킨 허니콤보', '교촌 허니콤보', '허니콤보 교촌치킨', '교촌허니콤보 치킨'])('%s', name => {
        expect(findDish(name)).toMatchObject({ name: '교촌치킨 허니콤보 치킨', calorie: 319, protein: 18.59, unit: 'g', total: null })
    })

    it.each([
        ['맥도날드 빅맥', '맥도날드 빅맥 버거', 223],
        ['BHC 후라이드', 'BHC 후라이드치킨', 976],
        ['bbq 황금올리브', '비비큐 황금올리브 치킨', null],
        ['교촌 오리지날', '교촌치킨 교촌오리지날 치킨', null],
        ['스타벅스 아이스 아메리카노', '스타벅스 카페 아메리카노 아이스 (Tall)', 355],
        ['메가커피 아메리카노', '메가MGC커피 아메리카노 아이스', 710],
    ])('가게 메뉴 %s', (name, found, total) => {
        expect(findDish(name)).toMatchObject({ name: found, total })
    })

    it.each([['김치찌개', '김치찌개'], ['김치볶음밥', '김치 볶음밥'], ['참치김밥', '참치 김밥'], ['아이스 아메리카노', '아메리카노'], ['돈까스', '돈가스'], ['계란찜', '달걀찜'], ['계란말이', '달걀말이']])('가게가 없는 음식 %s', (name, found) => {
        expect(findDish(name)?.name).toBe(found)
    })

    it('무게가 없으면 같은 가게의 비슷한 메뉴 무게를 알려 준다', () => {
        expect(findDish('교촌 허니콤보')?.similarTotal).toBe(624)
        expect(findDish('bbq 황금올리브')?.similarTotal).toBe(709)
        expect(findDish('굽네 고추바사삭')?.similarTotal).toBeNull()
        expect(findDish('맥도날드 빅맥')?.similarTotal).toBeNull()
    })

    it('메뉴가 없으면 그 가게 대표 메뉴의 값을 참고로 알려 준다', () => {
        expect(getBrandHint('BHC 뿌링클')).toBe('닭튀김 100g당 292kcal, 단백질 20.75g, 한 개 전체 791g')
        expect(getBrandHint('메가커피 없는메뉴')).toContain('100ml당')
        expect(getBrandHint('뿌링클')).toBeNull()
    })

    it('여러 조각의 전체 무게를 한 개의 무게로 쓰지 않는다', () => {
        expect(findDish('롯데리아 치킨휠레')?.total).toBeNull()
    })

    it.each(['허니콤보', '빅맥', '김치', '치즈', '불고기', '소보로', '교촌치킨', 'BHC 뿌링클', '교촌 콜라', '', '!!'])('분명하지 않은 %s은(는) 찾지 않는다', name => {
        expect(findDish(name)).toBeNull()
    })
})
