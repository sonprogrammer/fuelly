'use client'

import { StatsChartSection } from "@/app/components/stats-page/stats-chart-section";
import { StatsMealsSection } from "@/app/components/stats-page/stats-meal-section";
import useGetUserAllMeal from "@/hooks/useGetUserAllMeal";
import useRemainNutrition from "@/hooks/useRemainNutrition";
import { useUserStore } from "@/store/userStore";
import { DailyMealItem, GroupMealsArrayType } from "@/types/dailyMeal";
import { useState } from "react";

export function StatsPageSection() {
    const [range, setRange] = useState<7 | 30>(7);
    const { data: allMeal, isPending: pendingtoGetMeal } = useGetUserAllMeal(range)
    const user = useUserStore(state => state.user)
    const { recommended } = useRemainNutrition(user)

    const CAL_LIMIT = recommended.calorie
    const PRO_LIMIT = recommended.protein


    const groupFoods = (foodList: DailyMealItem[]) => {
        return foodList.reduce((acc: Record<string, GroupMealsArrayType>, cur) => {
            const key = JSON.stringify([
                cur.name.trim(),
                cur.unit.trim(),
                cur.calorie,
                cur.protein,
            ])
            if (acc[key]) {
                acc[key].quantity += 1
            } else {
                acc[key] = { ...cur, quantity: 1 }
            }
            return acc
        }, {})
    }

    // * 날짜별 식단 보기
    const filteredData = allMeal?.map(day => {
        const groupObj = groupFoods(day.meals)
        const groupMealsArray = Object.values(groupObj)
        return { ...day, meals: groupMealsArray }
    }) ?? []

    const recordedDays = filteredData.filter(day => day.meals.length > 0).length

    return (
        <>
            <header className="flex flex-wrap items-end justify-between gap-4 px-1 pb-1 lg:col-span-2">
                <div>
                    <p className="text-sm font-semibold text-muted-foreground">통계</p>
                    <h1 className="mt-1 text-title font-bold tracking-tight">
                        {pendingtoGetMeal ? (
                            <>최근 {range}일<br />기록이에요</>
                        ) : recordedDays === 0 ? (
                            <>최근 {range}일 동안<br />기록이 없어요</>
                        ) : (
                            <>최근 {range}일 중<br /><span className="text-primary-text">{recordedDays}일</span> 기록했어요</>
                        )}
                    </h1>
                </div>

                <div role="group" aria-label="기간" className="inline-flex rounded-control bg-muted p-1">
                    {([7, 30] as const).map(days => (
                        <button
                            key={days}
                            type="button"
                            aria-pressed={range === days}
                            onClick={() => setRange(days)}
                            className={`min-h-11 cursor-pointer rounded-[14px] px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${range === days
                                    ? "bg-card text-foreground"
                                    : "text-muted-foreground hover:text-foreground"
                                }`}
                        >
                            최근 {days}일
                        </button>
                    ))}
                </div>
            </header>

            <StatsChartSection key={range} isPendingMeal={pendingtoGetMeal} allMeal={allMeal} CAL_LIMIT={CAL_LIMIT} PRO_LIMIT={PRO_LIMIT} />
            <StatsMealsSection isPendingMeal={pendingtoGetMeal} CAL_LIMIT={CAL_LIMIT} PRO_LIMIT={PRO_LIMIT} filteredData={filteredData} />
        </>
    )
}
