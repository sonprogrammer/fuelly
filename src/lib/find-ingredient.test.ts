import { describe, expect, it } from 'vitest'
import ingredientNutrition from '@/data/ingredient-nutrition.json'
import { findDish } from './find-dish'
import { findIngredient } from './find-ingredient'

describe('findIngredient', () => {
    it.each([
        ['바나나', '바나나 생것', 77],
        ['닭가슴살', '닭고기 가슴(껍질 제거) 삶은것', 127],
        ['닭가슴살(구이)', '닭고기 가슴(껍질 제거) 구운것(팬)', 164],
        ['삶은 계란', '달걀 삶은것', 145],
        ['찐 브로콜리', '브로콜리 데친것', 28],
    ])('%s', (name, official, calorie) => {
        expect(findIngredient(name)).toMatchObject({ name: official, calorie, unit: 'g', total: null, source: '농촌진흥청', average: true })
    })

    it('수산물은 국립수산과학원 자료로 적는다', () => {
        expect(findIngredient('새우')?.source).toBe('국립수산과학원')
    })

    it.each(['바나나 우유', '고구마줄기', '닭가슴살 샐러드', '감자튀김', '생크림', '생강', ''])('재료 이름과 다른 %s은(는) 찾지 않는다', name => {
        expect(findIngredient(name)).toBeNull()
    })

    it('재료 이름이 음식 자료에 먼저 잡히지 않는다', () => {
        const names = ingredientNutrition.flatMap(row => row[0] as string[])
        expect(names.filter(name => findDish(name))).toEqual([])
    })
})
