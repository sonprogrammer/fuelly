'use client'

import Image from 'next/image'
import { useState } from 'react'

const FOODS = [
    { name: '계란', calorie: 78, image: 'egg' },
    { name: '바나나', calorie: 89, image: 'banana' },
    { name: '흰쌀밥', calorie: 310, image: 'cooked_rice' },
    { name: '고구마', calorie: 86, image: 'roasted_sweet_potato' },
    { name: '우유', calorie: 122, image: 'glass_of_milk' },
    { name: '소고기', calorie: 250, image: 'cut_of_meat' },
    { name: '샐러드', calorie: 95, image: 'green_salad' },
]

const LAST_REMAIN = 640
const DAY_TOTAL = LAST_REMAIN + FOODS.reduce((sum, food) => sum + food.calorie, 0)
// i번째 음식까지 먹었을 때 남은 칼로리
const REMAINS = FOODS.map((_, i) =>
    FOODS.slice(0, i + 1).reduce((remain, food) => remain - food.calorie, DAY_TOTAL)
)

// 트랙은 반지름 1400px인 큰 원의 윗부분이다. 음식은 원을 따라 34도에서 4도까지 온다. (globals.css의 hero-food)
const RADIUS = 1400
const DURATION = 10.5
const STEP = DURATION / FOODS.length

export function LandingHero() {
    const [remain, setRemain] = useState(LAST_REMAIN)

    return (
        <div
            aria-hidden="true"
            className="relative min-h-[224px] flex-1 overflow-hidden min-[900px]:absolute min-[900px]:inset-0 [--runner:clamp(140px,min(54vw,100dvh-500px),300px)] min-[900px]:[--runner:clamp(220px,24vw,340px)]"
        >
            {/* 발이 닿는 지점. 트랙, 음식, 캐릭터의 위치 기준 */}
            <div className="absolute bottom-[74px] left-[34%] min-[900px]:bottom-[27%] min-[900px]:left-[22%]">
                <Image
                    src="/landing-track.svg"
                    alt=""
                    width={1960}
                    height={1160}
                    priority
                    className="absolute -left-[500px] -top-[60px] h-[1160px] w-[1960px] max-w-none origin-[500px_1460px] animate-hero-ground will-change-[rotate] motion-reduce:animate-none dark:brightness-[0.55]"
                />
                {/* 바닥 조명: 캐릭터 주변은 밝고 멀어질수록 어둡다 */}
                <div className="absolute -left-[1430px] -top-[30px] size-[2860px] rounded-full bg-[radial-gradient(760px_420px_at_1430px_20px,rgb(255_255_255/0.2),transparent_55%,rgb(6_41_26/0.2))] dark:opacity-40" />

                <div className="absolute -left-[calc(var(--runner)*0.42)] -top-3 h-6 w-[calc(var(--runner)*0.84)] bg-[radial-gradient(closest-side,rgb(60_20_4/0.5),rgb(60_20_4/0.28)_55%,transparent)]" />

                {/* 움직이는 그림이라 "동작 줄이기"에서는 멈춘 그림으로 바꾼다 */}
                <picture>
                    <source srcSet="/fuelly-run-still.webp" media="(prefers-reduced-motion: reduce)" />
                    <img
                        src="/fuelly-run.webp"
                        alt=""
                        width={446}
                        height={419}
                        fetchPriority="high"
                        className="absolute -bottom-1 -left-[calc(var(--runner)*0.54)] h-auto w-[calc(var(--runner)*1.08)] max-w-none"
                    />
                </picture>

                {FOODS.map((food, i) => (
                    <div
                        key={food.name}
                        onAnimationIteration={() => setRemain(REMAINS[i])}
                        className="absolute bottom-0 left-0 animate-hero-food motion-reduce:animate-none"
                        style={{
                            rotate: `${8 + i * 4.3}deg`,
                            transformOrigin: `0 calc(100% + ${RADIUS}px)`,
                            animationDelay: `${(i + 1) * STEP - DURATION}s`,
                        }}
                    >
                        <div
                            className="relative flex w-24 -translate-x-1/2 flex-col items-center animate-hero-eat motion-reduce:animate-none"
                            style={{ animationDelay: `${(i + 1) * STEP - DURATION}s` }}
                        >
                            <p className="rounded-xl bg-card px-2.5 py-1 text-center text-xs font-bold leading-tight text-foreground dark:bg-muted max-[359px]:hidden">
                                {food.name}
                                <span className="block font-semibold text-muted-foreground">{food.calorie}kcal</span>
                            </p>
                            <div className="absolute -bottom-1 h-3.5 w-16 bg-[radial-gradient(closest-side,rgb(60_20_4/0.45),transparent)]" />
                            <Image src={`/food/${food.image}.webp`} alt="" width={64} height={64} unoptimized className="relative mt-1 size-14 min-[900px]:size-16" />
                        </div>
                    </div>
                ))}
            </div>

            <p className="absolute left-[calc(34%+var(--runner)*0.54)] top-[max(8px,calc(100%-74px-var(--runner)*1.2))] rounded-2xl rounded-bl-md bg-card px-4 py-2.5 text-sm font-bold tabular-nums text-foreground dark:bg-muted min-[900px]:left-[calc(22%+var(--runner)*0.54)] min-[900px]:top-[max(8px,calc(73%-var(--runner)*1.2))] min-[900px]:px-5 min-[900px]:py-3.5 min-[900px]:text-xl">
                <span className="text-primary-text">{remain.toLocaleString()}kcal</span> 더<br />
                먹어도 돼요!
            </p>
        </div>
    )
}
