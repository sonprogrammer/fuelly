'use client'

import MenuItem from './MenuItem'
import useGetDailyMeal from '@/hooks/useGetDailyMeal'
import useDeleteDailyFood from '@/hooks/useDeleteDailyFood'
import { useUser } from '@/hooks/useUser'
import useRemainNutrition from '@/hooks/useRemainNutrition'
import { ChevronDown, Loader2, Share2 } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { FrequentFood, useGetFrequentFoods } from '@/hooks/useGetFrequentFoods'
import usePostFoodToDailyMeal from '@/hooks/usePostFoodToDailyMeal'
import toast from 'react-hot-toast'
import { FoodImage } from '@/app/components/FoodImage'
import { FrequentFoodList } from '@/app/components/FrequentFoodList'
import { useCreateSharedMeal } from '@/hooks/useCreateSharedMeal'
import { shareDailyMeal } from '@/lib/shareDailyMeal'
import { DailyMealItem, GroupMealsArrayType } from '@/types/dailyMeal'


export default function TodayMenuComponent() {
    const [isOpen, setIsOpen] = useState(false)
    const user = useUser()
    const { data: dailyFoods, isPending } = useGetDailyMeal()
    const { consumed, remain } = useRemainNutrition(user)

    const { mutate: addToDaily } = usePostFoodToDailyMeal()
    const { mutate: deleteFood } = useDeleteDailyFood()
    const dailyMeals = dailyFoods?.meals ?? []

    const groupMeals = dailyMeals.reduce((acc: Record<string, DailyMealItem & { quantity: number }>, cur: DailyMealItem) => {
        const key = cur.foodId || cur.name

        if (acc[key]) {
            acc[key].quantity += 1
        } else {
            acc[key] = { ...cur, quantity: 1 }
        }
        return acc
    }, {})

    //* 카카오톡 공유
    const { mutate: createSharedMeal, isPending: isSharing } = useCreateSharedMeal()


    const { data: frequentFoods = [], isPending: isFrequentFoodsPending } = useGetFrequentFoods()

    const grouopMealsArray:GroupMealsArrayType[] = Object.values(groupMeals)


    const handleShareMeal = () => {
        if (!dailyFoods) return
        shareDailyMeal({
            date: dailyFoods.date,
            foods: grouopMealsArray,
            totalCalorie: consumed.dailyCalorie,
            totalProtein: consumed.dailyProtein,
            createSharedMeal,
            onError: message => toast.error(message)
        })
    }

    // 식단에서 음식 삭제
    const handleDeleteBtnClick = (meal: DailyMealItem) => {
        deleteFood(meal._id, {
            onSuccess: () => {
                toast.success(`${meal.name} 삭제`)
            },
            onError: () => {
                toast.error('다시 시도해주세요')
            }
        },
        )
    }

    // 많이 먹음 음식 추가니깐
    const handleAddToToday = (food: FrequentFood) => {
        addToDaily({
            foodId: food.foodId ?? undefined,
            name: food.name,
            calorie: food.calorie,
            protein: food.protein,
            unit: food.unit
        }, {
        onSuccess: () => {
                toast.success(`${food.name} 등록`)
            },
            onError: () => {
                toast.error('다시 시도해주세요')
            }
        })
    }

    // 값을 받기 전에 0kcal로 보이지 않게 자리만 비워 둔다
    const blank = <span className="my-1 block h-5 w-14 animate-pulse rounded-full bg-muted" />

    return (
        <>
            <header className="px-1 pb-1 lg:col-span-2">
                <p className="text-sm font-semibold text-muted-foreground">
                    {/* 미리 만들어 둔 화면에 빌드한 날짜가 남지 않도록, 데이터를 받은 뒤에 적는다 */}
                    {isPending ? '오늘' : new Date().toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'short' })}
                </p>
                <h1 className="mt-1 text-title font-bold tracking-tight">
                    {isPending ? '오늘 먹은 음식' : dailyMeals.length === 0 ? '아직 비어 있어요' : (
                        <>
                            오늘 {dailyMeals.length}개,<br />
                            <span className="text-primary-text">{consumed.dailyCalorie.toLocaleString()}kcal</span> 먹었어요
                        </>
                    )}
                </h1>
            </header>

            <div className="grid grid-cols-1 gap-4">
                <section className="rounded-card bg-card p-5 shadow-card lg:p-6">
                    <div className="flex min-h-11 items-center justify-between">
                        <h2 className="text-[17px] font-bold">먹은 음식</h2>

                        {dailyMeals.length > 0 && (
                            <button
                                type="button"
                                onClick={handleShareMeal}
                                disabled={isSharing}
                                aria-label="오늘 식단 공유"
                                title="카카오톡 식단 공유"
                                className="flex min-h-11 items-center gap-1.5 rounded-full bg-muted px-4 text-sm font-semibold text-muted-foreground transition hover:bg-border hover:text-foreground active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100"
                            >
                                {isSharing ? (
                                    <Loader2 className="size-4 animate-spin" />
                                ) : (
                                    <Share2 className="size-4" />
                                )}
                                공유
                            </button>
                        )}
                    </div>

                    <div className="mb-5 mt-3 grid grid-cols-3 gap-2">
                        <div>
                            <p className="whitespace-nowrap text-[13px] font-semibold text-muted-foreground min-[375px]:text-sm">먹은 칼로리</p>
                            <p className="mt-0.5 whitespace-nowrap text-[18px] font-extrabold min-[375px]:text-[22px] leading-tight tracking-tight">
                                {isPending ? blank : <>{consumed.dailyCalorie.toLocaleString()}<span className="ml-0.5 text-xs font-semibold min-[375px]:text-sm text-muted-foreground">kcal</span></>}
                            </p>
                        </div>
                        <div>
                            <p className="flex items-center gap-1 whitespace-nowrap text-[13px] font-semibold min-[375px]:gap-1.5 min-[375px]:text-sm text-muted-foreground"><i className="size-2 shrink-0 rounded-full bg-primary" />남은 칼로리</p>
                            <p className={`mt-0.5 whitespace-nowrap text-[18px] font-extrabold min-[375px]:text-[22px] leading-tight tracking-tight ${remain.calorie < 0 ? 'text-destructive' : ''}`}>
                                {isPending ? blank : <>{remain.calorie.toLocaleString()}<span className="ml-0.5 text-xs font-semibold min-[375px]:text-sm text-muted-foreground">kcal</span></>}
                            </p>
                        </div>
                        <div>
                            <p className="flex items-center gap-1 whitespace-nowrap text-[13px] font-semibold min-[375px]:gap-1.5 min-[375px]:text-sm text-muted-foreground"><i className="size-2 shrink-0 rounded-full bg-protein" />남은 단백질</p>
                            <p className={`mt-0.5 whitespace-nowrap text-[18px] font-extrabold min-[375px]:text-[22px] leading-tight tracking-tight ${remain.protein < 0 ? 'text-destructive' : ''}`}>
                                {isPending ? blank : <>{remain.protein.toLocaleString()}<span className="ml-0.5 text-xs font-semibold min-[375px]:text-sm text-muted-foreground">g</span></>}
                            </p>
                        </div>
                    </div>

                    {isPending ? (
                        <div className='w-full flex justify-center py-10'>
                            <Loader2 className="w-8 h-8 text-primary-text animate-spin" />
                        </div>
                    ) : dailyMeals.length === 0 ? (
                        <div className="flex flex-col items-center pb-4 pt-2 text-center">
                            <Image src="/food/fork_and_knife_with_plate.webp" alt="" width={192} height={192} unoptimized className="mb-3 size-24" />
                            <p className="text-lg font-bold">첫 끼를 기다리고 있어요</p>
                            <p className="mt-0.5 text-sm text-muted-foreground">먹은 음식을 추가하면 여기에 모여요</p>
                        </div>
                    ) : (
                        <div>
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                aria-expanded={isOpen}
                                className="flex min-h-16 w-full items-center gap-3 rounded-control bg-background py-2 pl-2.5 pr-4 transition-colors hover:bg-muted"
                            >
                                <span className="flex">
                                    {grouopMealsArray.slice(0, 4).map(meal => (
                                        <FoodImage key={meal._id} name={meal.name} className="-ml-3 w-12 rounded-2xl ring-2 ring-background first:ml-0" />
                                    ))}
                                </span>
                                <span className="ml-auto text-sm font-semibold">{dailyMeals.length}개 목록 보기</span>
                                <ChevronDown className={`size-5 shrink-0 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {isOpen && (
                                <div className="mt-2 flex max-h-96 flex-col overflow-y-auto">
                                    {grouopMealsArray.map((meal: GroupMealsArrayType) => (

                                        <div key={meal._id} >
                                            <MenuItem item={meal} type='delete' dailyFoodDelete={() =>handleDeleteBtnClick(meal)} count={meal.quantity} />
                                        </div>

                                    ))}
                                </div>
                            )}
                        </div>


                    )}
                </section>

                <FrequentFoodList
                    frequentFoods={frequentFoods}
                    isPending={isFrequentFoodsPending}
                    onAddToToday={handleAddToToday}
                />
            </div>
        </>

    )
}
