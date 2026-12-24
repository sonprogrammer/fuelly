import { describe, expect, it } from 'vitest'
import { pickEatenFoods } from './get-eaten-foods'

const day = (date: string, ...names: string[]) => ({ date, meals: names.map(name => ({ name })) })

describe('pickEatenFoods', () => {
    it('많이 먹은 순서로 정렬하고 오늘 먹은 음식을 따로 고른다', () => {
        expect(pickEatenFoods([
            day('2026-12-22', '사과', '김치찌개'),
            day('2026-12-23', '김치찌개 ', '닭가슴살'),
            day('2026-12-24', '닭가슴살', '김치찌개', '김치찌개')
        ], '2026-12-24')).toEqual({
            recentFoods: ['김치찌개', '닭가슴살', '사과'],
            todayFoods: ['닭가슴살', '김치찌개']
        })
    })

    it('최근 음식은 10개까지만 고른다', () => {
        const names = Array.from({ length: 12 }, (_, i) => `음식${i}`)
        expect(pickEatenFoods([day('2026-12-23', ...names)], '2026-12-24')).toEqual({ recentFoods: names.slice(0, 10), todayFoods: [] })
    })

    it('기록이 없으면 비어 있다', () => {
        expect(pickEatenFoods([], '2026-12-24')).toEqual({ recentFoods: [], todayFoods: [] })
    })
})
