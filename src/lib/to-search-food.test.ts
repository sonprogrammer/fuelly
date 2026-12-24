import { describe, expect, it } from 'vitest'
import { findDish } from './find-dish'
import { findIngredient } from './find-ingredient'
import { toSearchFood } from './to-search-food'

const ai = { name: '김치찌개', calorie: 300, protein: 20, unit: '1그릇', weight: 350 }

describe('toSearchFood', () => {
    it('공식 자료에 있으면 그 값과 무게로 바꾸고 출처를 적는다', () => {
        expect(toSearchFood(ai, findDish('김치찌개'))).toEqual({
            name: '김치찌개', unit: '1그릇(400g)', calorie: 244, protein: 15.1,
            source: '식품의약품안전처에서 공개한 평균 영양성분'
        })
    })

    it('가게 메뉴에는 평균이라고 적지 않는다', () => {
        expect(toSearchFood({ ...ai, name: '맥도날드 빅맥', unit: '1개' }, findDish('맥도날드 빅맥'))).toMatchObject({
            unit: '1개(223g)', calorie: 582, source: '식품의약품안전처에서 공개한 영양성분'
        })
    })

    it('무게가 자료에 없으면 AI가 추정한 무게로 계산하고 약이라고 적는다', () => {
        expect(toSearchFood({ ...ai, name: '바나나', unit: '1개', weight: 100 }, findIngredient('바나나'))).toEqual({
            name: '바나나', unit: '1개(약 100g)', calorie: 77, protein: 1.1,
            source: '농촌진흥청에서 공개한 평균 영양성분'
        })
    })

    it('g으로 적은 양은 그대로 계산한다', () => {
        expect(toSearchFood({ ...ai, name: '닭가슴살', unit: '150g', weight: 100 }, findIngredient('닭가슴살'))).toMatchObject({ unit: '150g', calorie: 191, protein: 42.1 })
    })

    it('자료에 없거나 무게를 모르면 AI 값을 그대로 쓰고 출처를 비운다', () => {
        const estimated = { name: '김치찌개', calorie: 300, protein: 20, unit: '1그릇', source: null }
        expect(toSearchFood(ai, null)).toEqual(estimated)
        expect(toSearchFood({ ...ai, unit: '1인분', weight: null }, findDish('김치찌개'))).toEqual({ ...estimated, unit: '1인분' })
    })
})
