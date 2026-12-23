'use client'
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
        <div className="border border-border rounded-xl overflow-hidden bg-card">
            <button
                type="button"
                onClick={() => setFrequentOpen(!frequentOpen)}
                className="w-full flex justify-between items-center px-4 py-3 bg-muted hover:bg-muted transition-colors"
            >
                <div className="flex items-center flex-1 justify-between gap-2">
                    <span className="text-left text-sm font-medium text-foreground">자주 먹는 음식에서 바로 추가하기</span>
                    <span className='mr-2 shrink-0 text-muted-foreground text-xs'>최근 30일</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${frequentOpen ? 'rotate-180' : ''}`} />
            </button>

            {frequentOpen && (
                <div className="p-4 border-t border-border">
                    {isPending ? (
                        <div className="flex justify-center py-4">
                            <Loader2 className="w-5 h-5 text-primary-text animate-spin" />
                        </div>
                    ) : frequentFoods.length > 0 ? (
                        <div className="flex overflow-x-auto whitespace-nowrap gap-3 pb-2 scrollbar-hide">
                            {frequentFoods.map(food => (
                                <div
                                    key={food.foodId || food.name}
                                    className="group shrink-0 relative rounded-xl border border-border bg-muted p-3.5 transition-all hover:border-border hover:bg-muted min-w-[140px]"
                                >
                                    <button
                                        type="button"
                                        aria-label={`${food.name} 추가`}
                                        onClick={() => onAddToToday(food)}
                                        className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-transparent bg-secondary text-primary-text transition-all hover:bg-secondary hover:text-primary-text active:scale-90"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </button>

                                    <div className="pr-6">
                                        <p className="truncate text-sm font-semibold text-foreground">
                                            {food.name}
                                        </p>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            {food.unit}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-xs text-center text-muted-foreground py-4">
                            아직 등록된 자주 먹는 음식이 없어요
                        </p>
                    )}
                </div>
            )}
        </div>
    )
}