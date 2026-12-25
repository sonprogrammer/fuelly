'use client'

import AmountComponent from "@/app/components/AmountComponent"
import { FoodImage } from "@/app/components/FoodImage"
import { ProgressBarSkeleton } from "@/app/components/ProgressBarSkeleton"
import { Ring } from "@/app/components/Ring"
import useGetDailyMeal from "@/hooks/useGetDailyMeal"
import useRemainNutrition from "@/hooks/useRemainNutrition"
import { getProteinGapText } from "@/lib/push/reminder-message"
import { useUserStore } from "@/store/userStore"
import Image from "next/image"

export function HomeNutritionSummary() {
    const user = useUserStore(state => state.user)
    const { recommended, consumed, remain, exceed, isPending } = useRemainNutrition(user)
    const { data: dailyFoods } = useGetDailyMeal()
    const lastFood = dailyFoods?.meals.at(-1)

    return (
        <section aria-label="오늘 섭취량" className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-5 min-[375px]:gap-x-5 rounded-card bg-card p-5 shadow-card sm:gap-x-8 lg:p-6">
            <div className="relative size-[104px] min-[375px]:size-[152px] sm:size-[196px]">
                <svg viewBox="0 0 160 160" aria-hidden="true" className="size-full -rotate-90 overflow-visible">
                    <Ring
                        radius={70}
                        percent={isPending ? 0 : consumed.dailyCalorie / recommended.calorie * 100}
                        className={exceed.calorie > 0 ? 'text-destructive' : 'text-primary'}
                    />
                    <Ring
                        radius={50}
                        percent={isPending ? 0 : consumed.dailyProtein / recommended.protein * 100}
                        className="text-protein"
                    />
                </svg>
                {exceed.calorie > 0 ? (
                    <Image src="/fuelly-full.webp" alt="" width={200} height={200} className="absolute inset-0 m-auto w-[46%]" />
                ) : (
                    <FoodImage name={lastFood?.name ?? ''} className="absolute inset-0 m-auto w-[52%] bg-transparent" />
                )}
            </div>

            <div className="grid gap-4 sm:gap-6">
                {isPending ? (
                    <>
                        <ProgressBarSkeleton />
                        <ProgressBarSkeleton />
                    </>
                )
                    : (
                        <>
                            <AmountComponent
                                name='칼로리'
                                targetGrams={recommended.calorie ?? 0}
                                icon={<i className={`size-2.5 rounded-full ${exceed.calorie > 0 ? 'bg-destructive' : 'bg-primary'}`} />}
                                currentGrams={consumed.dailyCalorie}
                                exceed={exceed.calorie}
                            />
                            <AmountComponent
                                name='단백질'
                                targetGrams={recommended.protein ?? 0}
                                icon={<i className="size-2.5 rounded-full bg-protein" />}
                                currentGrams={consumed.dailyProtein}
                                exceed={exceed.protein}
                            />
                        </>
                    )
                }
            </div>

            {!isPending && (
                <p className="relative col-span-2 rounded-2xl bg-secondary px-4 py-3 font-semibold text-secondary-foreground before:absolute before:-top-1.5 before:left-[45px] before:size-3.5 before:rotate-45 before:rounded-[3px] before:bg-secondary min-[375px]:before:left-[70px] sm:before:left-[91px]">
                    {consumed.dailyCalorie === 0
                        ? '먹은 음식을 추가하면 동그라미가 채워져요'
                        : exceed.calorie > 0
                            ? '오늘은 넉넉히 먹었네요. 내일은 가볍게 시작해봐요'
                            : remain.protein > 0
                                ? getProteinGapText(remain.protein)
                                : '오늘 단백질 목표 달성! 잘하셨어요'}
                </p>
            )}
        </section>
    )
}
