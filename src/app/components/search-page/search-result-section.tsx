
import { FoodImage } from "@/app/components/FoodImage";
import { AiBubble } from "@/app/components/search-page/ai-bubble";
import { Button } from "@/components/ui/button";
import { AiFood, AiSearchRes } from "@/types/ai";
import { Heart } from "lucide-react";

interface SearchResultSectionProps {
    result: AiSearchRes
    onToggleSave: (food: AiFood) => void
    onAddToDaily: (food: AiFood) => void
    onSaveNomal: (food: AiFood) => void
    isFoodSaved: (food: AiFood) => boolean
}


export function SearchResultSection({ result, onToggleSave, onAddToDaily, onSaveNomal, isFoodSaved }: SearchResultSectionProps) {
    return (
        <section className="grid grid-cols-1 gap-4">
            <AiBubble>
                <h2 className="text-sm font-bold text-primary-text">AI 영양 코멘트</h2>
                <p className="mt-0.5">{result.description}</p>
            </AiBubble>

            <ul className="divide-y divide-border rounded-card bg-card px-5 shadow-card lg:px-6">
                {result.foods.map((food, i) => {
                    const saved = isFoodSaved(food)
                    return (
                        <li key={`${food.name}-${i}`} className="py-4">
                            <div className="flex items-center gap-3.5">
                                <FoodImage name={food.name} />
                                <div className="min-w-0 flex-1">
                                    <h3 className="font-bold">
                                        {food.name} <span className="text-sm font-medium text-muted-foreground">{food.unit}</span>
                                    </h3>
                                    <div className="flex flex-wrap gap-x-2.5 text-sm leading-snug text-muted-foreground">
                                        <span>{food.calorie}kcal</span>
                                        <span>단백질 {food.protein}g</span>
                                    </div>
                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                        {food.source ? `${food.source}이에요` : 'AI가 추정한 값이에요'}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => onToggleSave(food)}
                                    aria-label={`${food.name} ${saved ? '취소' : '좋아요'}`}
                                    aria-pressed={saved}
                                    className="-mr-2 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full transition-colors hover:bg-muted"
                                >
                                    <Heart
                                        className="size-5"
                                        fill={saved ? "#EC4899" : "none"}
                                        color={saved ? "#EC4899" : "var(--muted-foreground)"}
                                    />
                                </button>
                            </div>

                            <div className="mt-3 grid grid-cols-2 gap-2">
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="secondary"
                                    onClick={() => onAddToDaily(food)}
                                    aria-label={`${food.name} 식단추가`}
                                    className="px-2"
                                >
                                    식단에 추가
                                </Button>
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="neutral"
                                    onClick={() => onSaveNomal(food)}
                                    aria-label={`${food.name} 음식저장`}
                                    className="px-2"
                                >
                                    내 음식에 저장
                                </Button>
                            </div>
                        </li>
                    )
                })}
            </ul>

            <p className="px-1 text-sm text-muted-foreground">
                AI 추천 정보는 참고용이며 실제 영양정보와 차이가 있을 수 있습니다.
            </p>
        </section>
    )
}
