'use client'

import { StatsChartSectionProps } from '@/app/components/stats-page/types'
import dynamic from 'next/dynamic'


const DailyMealChart = dynamic(() => import('@/app/components/daily-meal-chart/DailyMealChart').then((mod) => mod.DailyMealChart), {
    ssr: false,
    loading: () => (
        <div className="flex h-[420px] animate-pulse items-center justify-center rounded-card bg-card text-muted-foreground shadow-card">
            차트 로딩 중...
        </div>
    )
})


export function StatsChartSection({ isPendingMeal, allMeal, PRO_LIMIT, CAL_LIMIT }: StatsChartSectionProps) {

    if (isPendingMeal) return (
        <div className="flex h-[420px] animate-pulse items-center justify-center rounded-card bg-card text-muted-foreground shadow-card">
            데이터 불러오는 중...
        </div>
    )

    return (
        <div className="lg:sticky lg:top-9">
            <DailyMealChart sortedMeals={allMeal ?? []} CAL_LIMIT={CAL_LIMIT} PRO_LIMIT={PRO_LIMIT} />
        </div>
    )
}
