'use client'


import { Sparkles } from 'lucide-react';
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
    const { mutate: saveAiFood } = usePostAiFood()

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
            <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-secondary rounded-lg">
                    <Sparkles className="w-4 h-4 text-primary-text" />
                </div>
                <div>
                    <h2 className="text-sm font-semibold text-foreground">AI 맞춤 식단 추천</h2>
                    <p className="text-xs text-muted-foreground">남은 영양 목표에 맞춰 최적의 식사를 추천해드립니다</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-secondary rounded-xl p-3 text-center">
                    <p className="text-xs text-primary-text mb-1">남은 칼로리</p>
                    <p className="text-lg font-bold text-primary-text leading-tight">{remain.calorie.toLocaleString()}</p>
                    <p className="text-xs text-primary-text">kcal</p>
                </div>
                <div className="bg-secondary rounded-xl p-3 text-center">
                    <p className="text-xs text-primary-text mb-1">남은 단백질</p>
                    <p className="text-lg font-bold text-primary-text leading-tight">{remain.protein.toLocaleString()}</p>
                    <p className="text-xs text-primary-text">g</p>
                </div>
            </div>

            <div className="mb-4">
                <p className="text-xs font-medium text-muted-foreground mb-2">어디서 먹을까요?</p>
                <div className="flex gap-2">
                    {categories.map((item) => {
                        const selected = category === item.value

                        return (
                            <button
                                key={item.value}
                                type="button"
                                onClick={() => setCategory(item.value)}
                                className={`flex-1 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${selected
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted text-muted-foreground hover:bg-border hover:text-foreground'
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
                icon={<Sparkles className='w-4 h-4' />}

            />

            {recommendation && (
                <div className="border border-border rounded-xl overflow-hidden my-4">
                    {recommendation.meals.map((food) => {
                        const savedFoodId = savedFoodMap.get(getRecommendFoodKey(food))
                        const isSaved = Boolean(savedFoodId)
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
                                        className="w-4 h-4"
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