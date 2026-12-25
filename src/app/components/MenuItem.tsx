import { Trash2, Plus, Minus, Heart, Check } from 'lucide-react'
import { EditableFoodImage } from '@/app/components/EditableFoodImage'
import { Food } from '../../types/food'


type MenuItemData = Pick<Food, 'name' | 'calorie' |'protein' | 'unit'>

interface MenuItemProps {
    item: MenuItemData
    type: 'add' | 'pick' | 'choose' | 'delete'
    add?: () => void
    dailyFoodDelete?: () => void
    handleSaveToggle?: () => void
    isSaved?: boolean
    isMine?: boolean
    foodDelete?: () => void
    count?: number;
    // 여러 개 고르기에서 고른 개수
    picked?: number
    onPick?: (picked: number) => void
    // 둘 중 고르기에서 고른 음식인지
    chosen?: boolean
    onChoose?: () => void
    chooseDisabled?: boolean
}

export default function MenuItem({ item, type, add, dailyFoodDelete, isSaved, handleSaveToggle, isMine, foodDelete, count, picked = 0, onPick, chosen, onChoose, chooseDisabled }: MenuItemProps) {

    return (
        <div className="group flex items-center gap-3.5 py-2.5">
            <EditableFoodImage name={item.name} />

            <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-x-1.5 font-bold">
                    <span className="line-clamp-2">{item.name}</span>
                    <span className="text-sm font-medium text-muted-foreground">{item.unit}</span>
                    {count && count > 1 && (
                        <span className="shrink-0 rounded-full bg-primary px-2 text-xs font-bold leading-5 text-primary-foreground">
                            x{count}
                        </span>
                    )}
                </p>
                <div className="flex flex-wrap gap-x-2.5 text-sm leading-snug text-muted-foreground">
                    <span>{item.calorie}kcal</span>
                    <span>단백질 {item.protein}g</span>
                </div>
            </div>

            <div className="flex shrink-0 items-center">
                {type === 'add' ? (
                    <>
                        {isMine && (
                            <button
                                aria-label='음식 삭제'
                                onClick={() => foodDelete?.()}
                                className='grid size-11 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive'
                            >
                                <Trash2 className='size-5' />
                            </button>
                        )}
                        <button
                            aria-label='좋아요 저장'
                            aria-pressed={!!isSaved}
                            onClick={handleSaveToggle}
                            className="grid size-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-muted"
                        >
                            <Heart
                                className='size-5'
                                fill={isSaved ? "#EC4899" : "none"}
                                color={isSaved ? "#EC4899" : "var(--muted-foreground)"}
                            />
                        </button>
                        <button
                            aria-label='식단추가'
                            onClick={add}
                            className='ml-1 grid size-11 cursor-pointer place-items-center rounded-full bg-secondary text-secondary-foreground transition hover:bg-primary hover:text-primary-foreground active:scale-95'
                        >
                            <Plus className="size-5" strokeWidth={2.5} />
                        </button>
                    </>
                ) : type === 'pick' ? (
                    <>
                        {picked > 0 && (
                            <>
                                <button
                                    type="button"
                                    aria-label={`${item.name} 하나 빼기`}
                                    onClick={() => onPick?.(picked - 1)}
                                    className='grid size-11 cursor-pointer place-items-center rounded-full bg-muted transition hover:bg-border active:scale-95'
                                >
                                    <Minus className="size-5" strokeWidth={2.5} />
                                </button>
                                <span className="min-w-8 text-center text-lg font-extrabold" aria-live="polite">{picked}</span>
                            </>
                        )}
                        <button
                            type="button"
                            aria-label={`${item.name} 담기`}
                            onClick={() => onPick?.(picked + 1)}
                            className={`grid size-11 cursor-pointer place-items-center rounded-full transition active:scale-95 ${picked > 0 ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground'}`}
                        >
                            <Plus className="size-5" strokeWidth={2.5} />
                        </button>
                    </>
                ) : type === 'choose' ? (
                    <button
                        type="button"
                        aria-label={`${item.name} 고르기`}
                        aria-pressed={!!chosen}
                        onClick={onChoose}
                        disabled={chooseDisabled}
                        className={`grid size-11 cursor-pointer place-items-center rounded-full transition active:scale-95 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground ${chosen ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground'}`}
                    >
                        {chosen ? <Check className="size-5" strokeWidth={2.5} /> : <Plus className="size-5" strokeWidth={2.5} />}
                    </button>
                ) : (
                    <button
                        aria-label='식단 삭제'
                        onClick={dailyFoodDelete}
                        className='grid size-11 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive'
                    >
                        <Trash2 className="size-5" />
                    </button>
                )}
            </div>
        </div>

    )
}
