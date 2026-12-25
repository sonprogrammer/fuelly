'use client'


import { AiChefIcon } from './AiChefIcon';
import AiRecommandMenu from './AiRecommendMenu'
import useRemainNutrition from '@/hooks/useRemainNutrition'
import { useUserStore } from '@/store/userStore'
import usePostAiRecommendFood from '@/hooks/usePostAiRecommendFood'
import { AiRecommendResultFood } from '@/types/ai'
import usePostAddCustomFood from '@/hooks/usePostAddCustomFood'
import usePostFoodToDailyMeal from '@/hooks/usePostFoodToDailyMeal'
import useToggleSaveFood from '@/hooks/useToggleSaveFood'
import useGetSavedFood from '@/hooks/useGetSavedFood'
import usePostAiFood from '@/hooks/usePostAiFood'
import { Heart } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { useState } from 'react';
import { useAiRecommendStore } from '@/store/aiRecommendMealsStore';
import { useShallow } from 'zustand/react/shallow';
import { SubmitBtn } from '@/app/components/submit-button';
import type { FoodInfo } from '@/types/food'

const getFoodKey = (food: FoodInfo) => JSON.stringify([
    food.name.trim(),
    food.unit.trim(),
    food.calorie,
    food.protein
])

const getRecommendFoodKey = (food: AiRecommendResultFood) => {
    return getFoodKey({
        name: food.name,
        unit: food.amount,
        calorie: food.calorie,
        protein: food.protein
    })
}

const categories = [
    { label: '전체', value: 'all' },
    { label: '배달', value: 'delivery' },
    { label: '편의점', value: 'convenience' },
    { label: '집밥', value: 'home' }
] as const

export default function AiMenu() {
    const user = useUserStore(state => state.user)
    const [category, setCategory] = useState<(typeof categories)[number]['value']>('all')
    const { remain } = useRemainNutrition(user)
    const { mutate: recommendFood, isPending: recommending } = usePostAiRecommendFood()
    const { recommendation, setRecommendation } = useAiRecommendStore(useShallow(state => ({
        recommendation: state.recommendation,
        setRecommendation: state.setRecommendation
    })))
    const { mutate: postCustomFood } = usePostAddCustomFood()
    const { mutate: dailyMutate } = usePostFoodToDailyMeal()
    const { mutate: toggleSave } = useToggleSaveFood()
    const { data: savedFoods } = useGetSavedFood()
    const { mutate: saveAiFood, isSavingFood } = usePostAiFood()

    const savedFoodMap = new Map<string, string>(
        (savedFoods ?? [])?.map((item) => [
            getFoodKey(item.food),
            item.food._id
        ])
    )




    const handleClickAi = () => {
        if (!user) return

        recommendFood({ remain, category }, {
            onSuccess: data => { setRecommendation(data) }
        })

    }
    const handleSaveToggle = (food: AiRecommendResultFood) => {
        const savedFoodId = savedFoodMap.get(getRecommendFoodKey(food))

        if (!savedFoodId) {
            saveAiFood({
                name: food.name,
                calorie: food.calorie,
                protein: food.protein,
                unit: food.amount
            }, {
                onSuccess: () => toast.success('즐겨찾기 저장')
            })
            return
        }
        toggleSave(savedFoodId, {
            onSuccess: () => {
                toast.success('즐겨찾기 삭제')
            }
        })
    }

    const handleAddCustom = (food: AiRecommendResultFood) => {
        postCustomFood({
            name: food.name,
            calorie: food.calorie,
            protein: food.protein,
            unit: food.amount
        }, {
            onSuccess: () => toast.success(`${food.name}이(가) 새로운 음식이 등록되었습니다!`)
        })
    }

    // *기존 음식 문서에 없는거임
    const handleAddDaily = (food: AiRecommendResultFood) => {
        dailyMutate({
            name: food.name,
            calorie: food.calorie,
            protein: food.protein,
            unit: food.amount
        }, {
            onSuccess: () => toast.success(`${food.name}이(가) 식단에 추가되었습니다!`)
        })
    }

    return (
        <>
            <h2 className="text-xl font-bold tracking-tight">뭐 먹을지 골라드릴까요?</h2>
            <p className="text-sm text-muted-foreground">오늘 남은 양에 맞춰 메뉴를 추천해요</p>

            <div className="my-5 grid grid-cols-2 gap-2">
                <div>
                    <p className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground"><i className="size-2 shrink-0 rounded-full bg-primary" />남은 칼로리</p>
                    <p className="mt-0.5 text-[22px] font-extrabold leading-tight tracking-tight">{remain.calorie.toLocaleString()}<span className="ml-0.5 text-sm font-semibold text-muted-foreground">kcal</span></p>
                </div>
                <div>
                    <p className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground"><i className="size-2 shrink-0 rounded-full bg-protein" />남은 단백질</p>
                    <p className="mt-0.5 text-[22px] font-extrabold leading-tight tracking-tight">{remain.protein.toLocaleString()}<span className="ml-0.5 text-sm font-semibold text-muted-foreground">g</span></p>
                </div>
            </div>

            <div>
                <p className="mb-2 text-sm font-semibold">어디서 먹을까요?</p>
                <div className="flex gap-2">
                    {categories.map((item) => {
                        const selected = category === item.value

                        return (
                            <button
                                key={item.value}
                                type="button"
                                onClick={() => setCategory(item.value)}
                                aria-pressed={selected}
                                className={`min-h-11 flex-1 cursor-pointer rounded-full text-sm font-semibold transition-colors ${selected
                                    ? 'bg-foreground text-card'
                                    : 'bg-background text-muted-foreground hover:text-foreground'
                                    }`}
                            >
                                {item.label}
                            </button>
                        )
                    })}
                </div>
            </div>
            <SubmitBtn
                submit={handleClickAi}
                isDisabled={recommending}
                isPending={recommending}
                pendingText='AI 분석 중...'
                defaultText={recommendation ? '다시 추천받기' : 'AI 맞춤 추천 받기'}
                icon={<AiChefIcon />}

            />

            {recommendation && (
                <div className="mt-5 grid grid-cols-1 gap-3">
                    {recommendation.meals.map((food) => {
                        const isSaved = savedFoodMap.has(getRecommendFoodKey(food)) || isSavingFood({ ...food, unit: food.amount })
                        const caloriePercent = remain.calorie > 0 ? Math.min((food.calorie / remain.calorie) * 100, 100) : 100
                        const proteinPercent = remain.protein > 0 ? Math.min((food.protein / remain.protein) * 100, 100) : 100
                        return (
                            <AiRecommandMenu
                                key={getRecommendFoodKey(food)}
                                data={food}
                                caloriePercent={caloriePercent}
                                proteinPercent={proteinPercent}
                                handleAddCustom={handleAddCustom}
                                handleAddDaily={handleAddDaily}
                                handleSaveToggle={handleSaveToggle}
                                icon={
                                    <Heart
                                        className="size-5"
                                        fill={isSaved ? "#EC4899" : "none"}
                                        color={isSaved ? "#EC4899" : "var(--muted-foreground)"}
                                    />
                                }
                            />
                        )
                    })}
                </div>
            )}


        </>

    )
}