'use client'

import { FoodImage } from "@/app/components/FoodImage"
import useGetDailyMeal from "@/hooks/useGetDailyMeal"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

export function HomeTodayFoods() {
    const { data: dailyFoods, isPending } = useGetDailyMeal()
    const meals = dailyFoods?.meals ?? []

    const foods = new Map<string, { name: string, calorie: number, count: number }>()
    meals.forEach(({ foodId, name, calorie }) => {
        const key = foodId || name
        const food = foods.get(key)
        foods.set(key, { name, calorie: (food?.calorie ?? 0) + calorie, count: (food?.count ?? 0) + 1 })
    })

    return (
        <section className="rounded-card bg-card p-5 shadow-card lg:p-6">
            <div className="flex items-center justify-between">
                <h2 className="text-[17px] font-bold">오늘 먹은 음식 {meals.length > 0 && `${meals.length}개`}</h2>
                <Link href="/meals" className="-my-2 -mr-1 flex min-h-11 items-center text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
                    {meals.length > 0 ? '자세히' : '추가하러 가기'}
                    <ChevronRight className="size-[18px]" />
                </Link>
            </div>

            {isPending ? (
                <div className="mt-2 h-5 w-40 animate-pulse rounded-full bg-muted" />
            ) : meals.length === 0 ? (
                <p className="mt-2 text-sm text-muted-foreground">아직 기록된 음식이 없어요</p>
            ) : (
                <ul className="-mx-5 mt-3 flex gap-3 overflow-x-auto px-5 py-1.5 [scrollbar-width:none] lg:-mx-6 lg:px-6">
                    {[...foods].map(([key, food]) => (
                        <li key={key} className="relative w-[76px] shrink-0 text-center">
                            <FoodImage name={food.name} className="w-full rounded-[22px]" />
                            {food.count > 1 && (
                                <span className="absolute -right-1.5 -top-1.5 grid h-[26px] min-w-[26px] place-items-center rounded-full border-2 border-card bg-foreground px-1.5 text-xs font-bold text-card">
                                    {food.count}
                                </span>
                            )}
                            <p className="mt-2 line-clamp-2 text-sm font-semibold leading-tight">{food.name}</p>
                            <p className="mt-0.5 text-xs text-muted-foreground">{food.calorie.toLocaleString()}kcal</p>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}
