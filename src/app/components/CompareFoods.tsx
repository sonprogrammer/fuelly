'use client'

import { FoodImage } from '@/app/components/FoodImage'
import { Ring } from '@/app/components/Ring'
import { Button } from '@/components/ui/button'
import useRemainNutrition from '@/hooks/useRemainNutrition'
import { ComparedFood, compareFoods, withJosa } from '@/lib/compare-foods'
import { cn } from '@/lib/utils'
import { useUserStore } from '@/store/userStore'
import { motion } from 'framer-motion'
import { ChevronLeft, X } from 'lucide-react'

// 고민되는 음식 두 개가 하나씩 채워지는 칸
export function CompareSlots({ foods, onRemove }: { foods: ComparedFood[], onRemove: (index: number) => void }) {
    return (
        <div className="mb-3 grid grid-cols-2 gap-2.5">
            {[0, 1].map(index => {
                const food = foods[index]
                return food ? (
                    <button
                        key={index}
                        type="button"
                        aria-label={`${food.name} 빼기`}
                        onClick={() => onRemove(index)}
                        className="flex min-h-[60px] min-w-0 cursor-pointer items-center gap-2 rounded-control bg-secondary py-2 pl-2 pr-2.5 text-left transition active:scale-[0.98]"
                    >
                        <FoodImage name={food.name} className="w-10 rounded-[13px]" />
                        <span className="line-clamp-2 min-w-0 flex-1 text-sm font-bold leading-tight">{food.name}</span>
                        <X aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                    </button>
                ) : (
                    <p key={index} className="grid min-h-[60px] place-items-center rounded-control bg-background px-2 text-center text-sm text-muted-foreground">
                        {foods.length ? '하나 더 골라 주세요' : index ? '두 번째 음식' : '첫 번째 음식'}
                    </p>
                )
            })}
        </div>
    )
}

interface SheetProps {
    foods: ComparedFood[]
    onClose: () => void
    onEat: (food: ComparedFood) => void
    pending: boolean
}

export function CompareFoodSheet({ foods, onClose, onEat, pending }: SheetProps) {
    const user = useUserStore(state => state.user)
    const { recommended, consumed, remain } = useRemainNutrition(user)
    const calorieLeft = Math.round(recommended.calorie - consumed.dailyCalorie)
    const { better, reason } = compareFoods(foods, { calorieLeft, proteinLeft: remain.protein, goal: user?.goal })

    const after = foods.map(food => calorieLeft - Math.round(food.calorie))
    const [a, b] = foods
    const rows = [
        {
            label: '칼로리',
            dot: 'bg-primary',
            values: foods.map(food => Math.round(food.calorie)),
            unit: () => 'kcal',
            // 체중을 늘리는 중이면 칼로리가 적다고 더 좋은 것은 아니다
            good: (index: number) => user?.goal !== 'bulk' && foods[index].calorie < foods[1 - index].calorie
        },
        {
            label: '단백질',
            dot: 'bg-protein',
            values: [a.protein, b.protein],
            unit: () => 'g',
            good: (index: number) => foods[index].protein > foods[1 - index].protein
        },
        {
            label: '먹고 나면',
            values: after.map(Math.abs),
            unit: (index: number) => after[index] < 0 ? 'kcal 초과' : 'kcal 남음',
            good: (index: number) => after[index] >= 0,
            bad: (index: number) => after[index] < 0
        }
    ]

    return (
        <div
            data-vaul-no-drag
            onClick={(e) => e.target === e.currentTarget && onClose()}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 lg:items-center lg:p-4"
        >
            <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="compare-title"
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-h-full w-full max-w-[480px] flex-col overflow-y-auto rounded-t-sheet bg-card px-5 pt-4 shadow-2xl lg:rounded-sheet"
            >
                <button
                    type="button"
                    onClick={onClose}
                    className="-ml-1 mb-3 flex min-h-11 w-fit shrink-0 cursor-pointer items-center gap-1 rounded-full bg-muted pl-2.5 pr-4 text-sm font-semibold transition-colors hover:bg-border"
                >
                    <ChevronLeft aria-hidden="true" className="size-5" />
                    다시 고르기
                </button>

                <p className="text-sm text-muted-foreground">
                    {calorieLeft >= 0 ? `오늘 ${calorieLeft.toLocaleString()}kcal` : `오늘 ${Math.abs(calorieLeft).toLocaleString()}kcal 넘게 먹었고`}
                    {remain.protein > 0 ? `, 단백질 ${remain.protein.toLocaleString()}g 남았어요` : calorieLeft >= 0 ? ' 남았어요' : ', 단백질은 다 채웠어요'}
                </p>
                <h2 id="compare-title" className="text-title font-bold tracking-tight">
                    {better === null ? '둘 다 괜찮아요' : <>{withJosa(foods[better].name, ['이', '가'])}<br />오늘 더 잘 맞아요</>}
                </h2>
                <p className="mt-3 rounded-2xl bg-secondary px-4 py-3 text-sm font-semibold text-secondary-foreground">{reason}</p>

                <div className="mt-3.5 grid grid-cols-[minmax(0,1fr)_76px_minmax(0,1fr)] text-center">
                    {foods.map((food, index) => (
                        <div key={index} className={cn('min-w-0', index === 1 && 'col-start-3')}>
                            <span className={cn('inline-block whitespace-nowrap rounded-full bg-primary px-3 py-0.5 text-xs font-bold text-primary-foreground', better !== index && 'invisible')}>오늘 추천</span>
                            <div className="relative mx-auto my-2 aspect-square w-full max-w-[116px]">
                                <svg viewBox="0 0 160 160" aria-hidden="true" className="size-full -rotate-90 overflow-visible">
                                    <Ring
                                        radius={70}
                                        percent={(consumed.dailyCalorie + food.calorie) / recommended.calorie * 100}
                                        className={after[index] < 0 ? 'text-destructive' : 'text-primary'}
                                    />
                                    <Ring
                                        radius={50}
                                        percent={(consumed.dailyProtein + food.protein) / recommended.protein * 100}
                                        className="text-protein"
                                    />
                                </svg>
                                <FoodImage name={food.name} className="absolute inset-0 m-auto w-[52%] bg-transparent" />
                            </div>
                            <p className="line-clamp-2 font-bold leading-snug">{food.name}</p>
                            <p className="text-sm text-muted-foreground">{food.unit}</p>
                        </div>
                    ))}
                </div>

                <dl className="mt-3">
                    {rows.map(({ label, dot, values, unit, good, bad }) => (
                        <div key={label} className="grid grid-cols-[minmax(0,1fr)_76px_minmax(0,1fr)] items-center border-t py-2.5 text-center">
                            <dt className="order-2 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
                                {dot && <i className={cn('size-2.5 rounded-full', dot)} />}
                                {label}
                            </dt>
                            {values.map((value, index) => (
                                <dd
                                    key={index}
                                    className={cn('whitespace-nowrap text-[19px] font-extrabold tracking-tight min-[375px]:text-[21px]', index ? 'order-3' : 'order-1', good(index) && 'text-primary-text', bad?.(index) && 'text-destructive')}
                                >
                                    {value.toLocaleString()}<span className="ml-px text-xs font-bold min-[375px]:text-sm">{unit(index)}</span>
                                </dd>
                            ))}
                        </div>
                    ))}
                </dl>

                {foods.map((food, index) => food.source && (
                    <p key={index} className="text-sm text-muted-foreground">*{food.name}: {food.source}</p>
                ))}

                <div className="sticky bottom-0 -mx-5 mt-3 grid shrink-0 grid-cols-2 gap-3 border-t bg-card px-5 pb-[calc(20px+env(safe-area-inset-bottom))] pt-3.5">
                    {foods.map((food, index) => (
                        <Button
                            key={index}
                            aria-label={`${food.name} 먹기`}
                            onClick={() => onEat(food)}
                            disabled={pending}
                            variant={better === null || better === index ? 'default' : 'secondary'}
                            className="px-2"
                        >
                            이걸로 먹기
                        </Button>
                    ))}
                </div>
            </motion.div>
        </div>
    )
}
