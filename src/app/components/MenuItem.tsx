import { Trash2, Calendar, Heart } from 'lucide-react'
import { Food } from '../../types/food'


type MenuItemData = Pick<Food, 'name' | 'calorie' |'protein' | 'unit'>

interface MenuItemProps {
    item: MenuItemData
    type: 'add' | 'delete'
    add?: () => void
    dailyFoodDelete?: () => void
    handleSaveToggle?: () => void
    isSaved?: boolean
    isMine?: boolean
    foodDelete?: () => void
    count?: number;
}

export default function MenuItem({ item, type, add, dailyFoodDelete, isSaved, handleSaveToggle, isMine, foodDelete, count }: MenuItemProps) {

    return (
        <div className="group flex items-center justify-between px-4 py-3 hover:bg-muted transition-colors">
            <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-2">
                    <p className={`truncate ${type === 'add' ? 'text-sm font-semibold text-foreground' : 'text-sm text-foreground'} flex gap-2 items-center`}>
                        <span>{item.name}</span>
                        {count && count > 1 && (
                            <span className="flex items-center justify-center h-5 px-1.5 rounded-full bg-primary text-xs font-bold text-primary-foreground">
                                x{count}
                            </span>
                        )}
                    </p>
                    {type === 'add' && (
                        <button
                            aria-label='좋아요 저장'
                            onClick={handleSaveToggle}
                            className="p-1 rounded-md hover:bg-muted transition-colors cursor-pointer"
                        >
                            <Heart
                                className='w-3.5 h-3.5'
                                fill={isSaved ? "#EC4899" : "none"}
                                color={isSaved ? "#EC4899" : "var(--muted-foreground)"}
                            />
                        </button>
                    )}
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{item.unit}</span>
                    <span className="w-px h-3 bg-border" />
                    <span>{item.calorie} kcal</span>
                    <span className="w-px h-3 bg-border" />
                    <span>단백질 {item.protein}g</span>
                </div>
            </div>

            <div className="flex items-center gap-1 ml-3 shrink-0">
                {type === 'add' ? (
                    <>
                        <button
                            aria-label='식단추가'
                            onClick={add}
                            className='p-2 cursor-pointer rounded-lg hover:bg-secondary transition-colors'
                        >
                            <Calendar className="h-5 w-5 text-primary-text" />
                        </button>
                        {isMine && (
                            <button
                                aria-label='음식 삭제'
                                onClick={() => foodDelete?.()}
                                className='p-2 cursor-pointer rounded-lg hover:bg-destructive/10 transition-colors'
                            >
                                <Trash2 className='h-5 w-5 text-destructive' />
                            </button>
                        )}
                    </>
                ) : (
                    <button
                        aria-label='식단 삭제'
                        onClick={dailyFoodDelete}
                        className='p-2 cursor-pointer rounded-lg hover:bg-destructive/10 transition-colors'
                    >
                        <Trash2 className="text-destructive h-5 w-5" />
                    </button>
                )}
            </div>
        </div>

    )
}