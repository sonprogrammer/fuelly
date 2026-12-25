import dayjs from '@/lib/dayjs'

// '2026-12-20' → '12월 20일', 한국 시간으로 오늘이면 '오늘'
export const getMealDateLabel = (date: string) => {
    return date === dayjs().tz().format('YYYY-MM-DD') ? '오늘' : dayjs(date).format('M월 D일')
}
