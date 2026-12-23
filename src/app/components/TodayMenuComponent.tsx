'use client'

import MenuItem from './MenuItem'
import useGetDailyMeal from '@/hooks/useGetDailyMeal'
import useDeleteDailyFood from '@/hooks/useDeleteDailyFood'
import { useUserStore } from '@/store/userStore'
import useRemainNutrition from '@/hooks/useRemainNutrition'
import { ChevronDown, Loader2, UtensilsCrossed, Share2 } from 'lucide-react'
import { useState } from 'react'
import { FrequentFood, useGetFrequentFoods } from '@/hooks/useGetFrequentFoods'
import usePostFoodToDailyMeal from '@/hooks/usePostFoodToDailyMeal'
import toast from 'react-hot-toast'
import { FrequentFoodList } from '@/app/components/FrequentFoodList'
import { useCreateSharedMeal } from '@/hooks/useCreateSharedMeal'
import { shareDailyMeal } from '@/lib/shareDailyMeal'
import { DailyMealItem, GroupMealsArrayType } from '@/types/dailyMeal'


export default function TodayMenuComponent() {
    const [isOpen, setIsOpen] = useState(false)
    const user = useUserStore(state => state.user)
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
        shareDailyMeal({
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

    return (
        <div className="rounded-card bg-card overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                <div>
                    <h2 className="text-base font-semibold text-foreground">오늘 먹은 음식</h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                        {new Date().toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'short' })}
                    </p>
                </div>

                {dailyMeals.length > 0 && (
                    <button
                        type="button"
                        onClick={handleShareMeal}
                        disabled={isSharing}
                        aria-label="오늘 식단 공유"
                        title="카카오톡 식단 공유"
                        className="size-11 flex items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-border hover:text-foreground transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100"
                    >
                        {isSharing ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                            <Share2 className="w-4 h-4" />
                        )}
                    </button>
                )}
            </div>

            <div className="p-5 space-y-3">
                <div className="grid grid-cols-3 gap-3 mb-5">
                    <div className="bg-background rounded-xl p-3 text-center">
                        <p className="text-xs text-muted-foreground mb-1">섭취 칼로리</p>
                        <p className="text-lg font-bold leading-tight">{consumed.dailyCalorie.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">kcal</p>
                    </div>
                    <div className={`rounded-xl p-3 text-center ${remain.calorie < 0 ? 'bg-destructive/10' : 'bg-secondary'}`}>
                        <p className={`text-xs mb-1 ${remain.calorie < 0 ? 'text-destructive' : 'text-primary-text'}`}>남은 칼로리</p>
                        <p className={`text-lg font-bold leading-tight ${remain.calorie < 0 ? 'text-destructive' : 'text-primary-text'}`}>{remain.calorie.toLocaleString()}</p>
                        <p className={`text-xs ${remain.calorie < 0 ? 'text-destructive' : 'text-primary-text'}`}>kcal</p>
                    </div>
                    <div className={`rounded-xl p-3 text-center ${remain.protein < 0 ? 'bg-destructive/10' : 'bg-secondary'}`}>
                        <p className={`text-xs mb-1 ${remain.protein < 0 ? 'text-destructive' : 'text-primary-text'}`}>남은 단백질</p>
                        <p className={`text-lg font-bold leading-tight ${remain.protein < 0 ? 'text-destructive' : 'text-primary-text'}`}>{remain.protein.toLocaleString()}</p>
                        <p className={`text-xs ${remain.protein < 0 ? 'text-destructive' : 'text-primary-text'}`}>g</p>
                    </div>
                </div>

                {isPending ? (
                    <div className='w-full flex justify-center py-10'>
                        <Loader2 className="w-8 h-8 text-primary-text animate-spin" />
                    </div>
                ) : dailyMeals.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-6 text-center">
                        <UtensilsCrossed className="w-10 h-10 text-muted-foreground mb-3" />
                        <p className="text-sm text-muted-foreground">아직 기록된 음식이 없어요</p>
                        <p className="text-xs text-muted-foreground mt-1">자주 먹는 음식에서 빠르게 추가해보세요</p>
                    </div>
                ) : (
                    <div className="border border-border rounded-xl overflow-hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="w-full flex justify-between items-center px-4 py-3 bg-muted hover:bg-border transition-colors"
                        >
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-foreground">목록 보기</span>
                                <span className="text-xs bg-card text-muted-foreground rounded-full px-2 py-0.5">{dailyMeals.length}개</span>
                            </div>
                            <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {isOpen && (
                            <div className="flex flex-col divide-y divide-border max-h-80 overflow-y-auto">
                                {grouopMealsArray.map((meal: GroupMealsArrayType) => (

                                    <div key={meal._id} >
                                        <MenuItem item={meal} type='delete' dailyFoodDelete={() =>handleDeleteBtnClick(meal)} count={meal.quantity} />
                                    </div>

                                ))}
                            </div>
                        )}
                    </div>


                )}
                <FrequentFoodList
                    frequentFoods={frequentFoods}
                    isPending={isFrequentFoodsPending}
                    onAddToToday={handleAddToToday}
                />
            </div>
        </div>

    )
}