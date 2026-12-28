'use client'


import { GoalComponent } from "@/app/components/goal";
import useRemainNutrition from "@/hooks/useRemainNutrition";
import { useUser } from "@/hooks/useUser";

export function HomeHeader() {
    const user = useUser()
    const { consumed, remain, exceed, isPending } = useRemainNutrition(user)

    return (
        <header className="px-1 pb-1 lg:col-span-2">
            <div className="flex items-center justify-between gap-3">
                {user ? (
                    <>
                        <p className="min-w-0 truncate text-sm font-semibold min-[375px]:text-base text-muted-foreground">
                            {user.nickName || user.name}님, 안녕하세요
                        </p>
                        <GoalComponent
                            goal={user.goal}
                            weight={user.weight}
                            activity={user.activity}
                            height={user.height}
                        />
                    </>
                ) : (
                    <>
                        <span className="h-5 w-32 animate-pulse rounded-full bg-muted" />
                        <span className="h-11 w-28 animate-pulse rounded-full bg-muted" />
                    </>
                )}
            </div>
            <h1 className="mt-2 text-title font-bold tracking-tight">
                {isPending ? (
                    <>오늘도 한 끼씩<br />기록해볼까요?</>
                ) : consumed.dailyCalorie === 0 ? (
                    <>오늘 첫 끼,<br />같이 기록해볼까요?</>
                ) : exceed.calorie > 0 ? (
                    <>오늘은 목표보다<br /><span className="text-destructive">{exceed.calorie.toLocaleString()}kcal</span> 더 먹었어요</>
                ) : (
                    <>오늘은 <span className="text-primary-text">{remain.calorie.toLocaleString()}kcal</span><br />더 먹어도 돼요</>
                )}
            </h1>
        </header>
    )
}
