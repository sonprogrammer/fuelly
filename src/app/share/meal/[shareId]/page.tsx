import { Button } from "@/components/ui/button"
import dayjs from "@/lib/dayjs"
import { getMealDateLabel } from "@/lib/meal-date-label"
import dbConnect from "@/lib/mongoose"
import SharedMealModel from "@/models/sharedMealModel"
import { cookies } from "next/headers"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PlainFoodImage } from "@/app/components/FoodImage";
import Image from "next/image"
import { Home } from "lucide-react"

interface SharedMealPageProps {
    params: Promise<{
        shareId: string
    }>
}


export default async function SharedMealPage({ params }: SharedMealPageProps) {
    const { shareId } = await params

    await dbConnect()

    const sharedMeal = await SharedMealModel.findOne({ shareId }).lean()

    if (!sharedMeal) {
        notFound()
    }

    const isLoggedIn = (await cookies()).has('fuellyRefreshToken')
    const dateLabel = getMealDateLabel(sharedMeal.date ?? dayjs(sharedMeal.createdAt).tz().format('YYYY-MM-DD'))
    // 예전에 공유한 식단에는 개수가 저장되지 않았다
    const meals = sharedMeal.meals.map(food => ({ ...food, quantity: food.quantity ?? 1 }))

    return (
        <main className="mx-auto grid w-full max-w-[560px] grid-cols-1 gap-4 px-5 pb-[max(40px,env(safe-area-inset-bottom))] pt-7 lg:pt-9">
            <header className="px-1 pb-1">
                <p className="text-sm font-semibold text-muted-foreground">
                    Fuelly에서 기록한 하루 식단을 공유했어요
                </p>
                <h1 className="mt-1 text-title font-bold tracking-tight">
                    {sharedMeal.displayName}님의<br />{dateLabel} 식단
                </h1>
            </header>

            <section className="rounded-card bg-card p-5 shadow-card lg:p-6">
                <div className="grid grid-cols-2 gap-2">
                    <div>
                        <p className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
                            <i className="size-2.5 rounded-full bg-primary" />
                            총 칼로리
                        </p>
                        <p className="text-[28px] font-extrabold leading-tight tracking-tight">
                            {sharedMeal.totalCalorie.toLocaleString()}
                            <span className="ml-0.5 text-base font-bold">kcal</span>
                        </p>
                    </div>
                    <div>
                        <p className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
                            <i className="size-2.5 rounded-full bg-protein" />
                            총 단백질
                        </p>
                        <p className="text-[28px] font-extrabold leading-tight tracking-tight">
                            {sharedMeal.totalProtein.toLocaleString()}
                            <span className="ml-0.5 text-base font-bold">g</span>
                        </p>
                    </div>
                </div>

                <h2 className="mt-6 text-[17px] font-bold">{dateLabel} 먹은 음식 {meals.length}개</h2>
                <ul className="mt-1">
                    {meals.map(food => (
                        <li
                            key={`${food.name}-${food.unit}-${food.calorie}-${food.protein}`}
                            className="flex items-center gap-3.5 py-2.5"
                        >
                            <PlainFoodImage name={food.name} />
                            <div className="min-w-0 flex-1">
                                <p className="font-bold">
                                    {food.name}{' '}
                                    <span className="text-sm font-medium text-muted-foreground">
                                        {food.unit}
                                        {food.quantity > 1 && ` · ${food.quantity}회`}
                                    </span>
                                </p>
                                <p className="flex flex-wrap gap-x-2.5 text-sm leading-snug text-muted-foreground">
                                    <span>{(food.calorie * food.quantity).toLocaleString()}kcal</span>
                                    <span>단백질 {(food.protein * food.quantity).toLocaleString()}g</span>
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            {isLoggedIn ? (
                <Button asChild className="w-full">
                    <Link href="/home">
                        <Home />
                        홈으로
                    </Link>
                </Button>
            ) : (
                <section className="rounded-card bg-secondary p-5 lg:p-6">
                    <div className="mb-4 flex items-center gap-3">
                        <Image src="/fuelly-logo.png" alt="" width={128} height={128} className="size-16 shrink-0 object-contain" />
                        <div>
                            <p className="text-[17px] font-bold leading-snug">
                                나도 오늘 먹은 음식을 기록해볼까요?
                            </p>
                            <p className="mt-0.5 text-sm text-muted-foreground">
                                칼로리와 단백질을 간편하게 기록해보세요
                            </p>
                        </div>
                    </div>

                    <Button asChild className="w-full">
                        <Link href="/signup">
                            Fuelly 시작하기
                        </Link>
                    </Button>
                </section>
            )}
        </main>
    )
}
