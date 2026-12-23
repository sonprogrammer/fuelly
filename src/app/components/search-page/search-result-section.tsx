
import { AiFood, AiSearchRes } from "@/types/ai";
import { Calendar, Database, Heart, Sparkles } from "lucide-react";

interface SearchResultSectionProps {
    result: AiSearchRes
    onToggleSave: (food: AiFood) => void
    onAddToDaily: (food: AiFood) => void
    onSaveNomal: (food: AiFood) => void
    isFoodSaved: (food: AiFood) => boolean
}


export function SearchResultSection({ result, onToggleSave, onAddToDaily, onSaveNomal, isFoodSaved }: SearchResultSectionProps) {
    return (
        <section className="mb-6 flex flex-col min-w-[90%]">
            <div className="backdrop-blur-md bg-card rounded-card shadow-xl overflow-hidden flex flex-col">
                <div className="p-4 sm:p-8 custom-scrollbar">

                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <div className="bg-secondary p-5 rounded-2xl border border-transparent">
                            <h2 className="text-lg font-bold mb-2 flex items-center gap-2 text-primary-text">
                                <Sparkles className="w-5 h-5" /> AI 영양 코멘트
                            </h2>
                            <p className="text-foreground leading-relaxed text-sm sm:text-base">
                                {result.description}
                            </p>
                        </div>

                        <div className="grid gap-4">
                            {result.foods.map((food, i) => {
                                const saved = isFoodSaved(food)
                                const actions = [
                                    {
                                        key: 'liked',
                                        icon: Heart,
                                        label: saved ? '취소' : '좋아요',
                                        color: 'text-pink-500',
                                        bg: 'hover:bg-muted',
                                        onClick: () => onToggleSave(food)
                                    },
                                    {
                                        key: 'daily',
                                        icon: Calendar,
                                        label: '식단추가',
                                        color: 'text-primary-text',
                                        bg: 'hover:bg-secondary',
                                        onClick: () => onAddToDaily(food)
                                    },
                                    {
                                        key: 'nomal',
                                        icon: Database,
                                        label: '음식저장',
                                        color: 'text-primary-text',
                                        bg: 'hover:bg-muted',
                                        onClick: () => onSaveNomal(food)
                                    }
                                ]
                                return (
                                    <div
                                        key={`${food.name}-${i}`}
                                        className="bg-card p-4 sm:p-5 rounded-2xl shadow-sm border border-border hover:border-primary transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                                    >
                                        <div className="space-y-1">
                                            <h3 className="font-bold text-foreground text-lg">{food.name}</h3>
                                            <div className="flex flex-wrap gap-2">
                                                <span className="px-2 py-0.5 bg-muted text-muted-foreground rounded text-xs font-medium">{food.unit}</span>
                                                <span className="px-2 py-0.5 bg-muted text-foreground rounded text-xs font-bold">{food.calorie}kcal</span>
                                                <span className="px-2 py-0.5 bg-secondary text-primary-text rounded text-xs font-bold">단백질 {food.protein}g</span>
                                            </div>
                                        </div>

                                        <div className="flex w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 gap-1 justify-between sm:justify-end">
                                            {actions.map(action => (
                                                <button
                                                    key={action.key}
                                                    type="button"
                                                    onClick={action.onClick}
                                                    aria-label={`${food.name} ${action.label}`}
                                                    aria-pressed={action.key === 'liked' ? saved : undefined}
                                                    className={`flex-1 sm:flex-none flex flex-col items-center p-2 px-3 ${action.bg} rounded-xl transition-all active:scale-90 group`}
                                                >
                                                    <action.icon
                                                        className={`w-5 h-5 ${action.color}`}
                                                        fill={action.key === 'liked' && saved ? 'currentColor' : 'none'}
                                                    />
                                                    <span className="text-xs mt-1 font-medium text-muted-foreground">
                                                        {action.label}
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                    <p className="mt-3 text-center text-xs text-muted-foreground">
                        * AI 추천 정보는 참고용이며 실제 영양정보와 차이가 있을 수 있습니다.
                    </p>
                </div>
            </div>
        </section>
    )
}