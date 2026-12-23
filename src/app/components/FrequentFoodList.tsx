'use client'
import { FoodImage } from '@/app/components/FoodImage'
import { FrequentFood } from '@/hooks/useGetFrequentFoods'
import { ChevronDown, Loader2, Plus } from 'lucide-react'
import { useState } from 'react'



interface FrequentFoodListProps {
    frequentFoods: FrequentFood[]
    isPending: boolean
    onAddToToday: (food: FrequentFood) => void
}


export function FrequentFoodList({ frequentFoods, isPending, onAddToToday }: FrequentFoodListProps) {
    const [frequentOpen, setFrequentOpen] = useState(false)

    return (
        <section className="overflow-hidden rounded-card bg-card shadow-card">
            <button
                type="button"
                onClick={() => setFrequentOpen(!frequentOpen)}
                aria-expanded={frequentOpen}
                className="flex w-full items-center gap-2 p-5 text-left transition-colors hover:bg-muted lg:px-6"
            >
                <span className="flex-1">
                    <span className="block text-[17px] font-bold">자주 먹는 음식</span>
                    <span className="block text-sm text-muted-foreground">최근 30일 기록에서 바로 추가해요</span>
                </span>
                <ChevronDown className={`size-5 shrink-0 text-muted-foreground transition-transform duration-200 ${frequentOpen ? 'rotate-180' : ''}`} />
            </button>

            {frequentOpen && (
                <div className="pb-5">
                    {isPending ? (
                        <div className="flex justify-center py-4">
                            <Loader2 className="size-6 text-primary-text animate-spin" />
                        </div>
                    ) : frequentFoods.length > 0 ? (
                        <div className="flex gap-3 overflow-x-auto px-5 py-1 [scrollbar-width:none] lg:px-6">
                            {frequentFoods.map(food => (
                                <div
                                    key={food.foodId || food.name}
                                    className="relative w-20 shrink-0 text-center"
                                >
                                    <FoodImage name={food.name} className="w-full rounded-[22px]" />
                                    <span className="absolute right-0 top-[50px] grid size-7 place-items-center rounded-full border-2 border-card bg-primary text-primary-foreground">
                                        <Plus className="size-4" strokeWidth={3} />
                                    </span>
                                    <p className="mt-2 line-clamp-2 text-sm font-semibold leading-tight">
                                        {food.name}
                                    </p>
                                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                                        {food.unit}
                                    </p>
                                    <button
                                        type="button"
                                        aria-label={`${food.name} 추가`}
                                        onClick={() => onAddToToday(food)}
                                        className="absolute inset-0 rounded-[22px] transition active:bg-card/40"
                                    />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="px-5 py-4 text-center text-sm text-muted-foreground">
                            아직 등록된 자주 먹는 음식이 없어요
                        </p>
                    )}
                </div>
            )}
        </section>
    )
}
