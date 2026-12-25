import { getMealDateLabel } from '@/lib/meal-date-label'
import { afterEach, describe, expect, it, vi } from 'vitest'

describe('getMealDateLabel', () => {
    afterEach(() => {
        vi.useRealTimers()
    })

    it('한국 시간으로 오늘이면 오늘, 아니면 날짜를 보여준다', () => {
        // 한국 시간 12월 26일 0시 30분
        vi.useFakeTimers({ now: new Date('2026-12-25T15:30:00Z') })

        expect(getMealDateLabel('2026-12-26')).toBe('오늘')
        expect(getMealDateLabel('2026-12-25')).toBe('12월 25일')
        expect(getMealDateLabel('2026-12-03')).toBe('12월 3일')
    })
})
