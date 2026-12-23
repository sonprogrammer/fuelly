import { AiRecommendResultFood } from '@/types/ai'
import AiRecommendProgressBar from './AiRecommendProgressBar'
import { FoodImage } from '@/app/components/FoodImage'
import { Button } from '@/components/ui/button'

interface AiRecommendMenuProps {
    data: AiRecommendResultFood
    caloriePercent: number
    proteinPercent: number
    handleAddCustom: (food: AiRecommendResultFood) => void
    handleAddDaily: (food: AiRecommendResultFood) => void
    handleSaveToggle: (food: AiRecommendResultFood) => void
    icon: React.ReactNode
}

export default function AiRecommendMenu({ 
    data, 
    proteinPercent, 
    icon, 
    handleSaveToggle, 
    caloriePercent, 
    handleAddCustom, 
    handleAddDaily 
}: AiRecommendMenuProps) {

    return (
        <div className="rounded-[22px] bg-background p-4">
            <div className="flex items-center gap-3.5">
                <FoodImage name={data.name} />
                <div className="min-w-0 flex-1">
                    <h3 className="font-bold">{data.name}</h3>
                    <div className="flex flex-wrap gap-x-2.5 text-sm leading-snug text-muted-foreground">
                        <span>{data.calorie}kcal</span>
                        <span>단백질 {data.protein}g</span>
                    </div>
                </div>
                <button
                    aria-label='즐겨찾기'
                    onClick={() => handleSaveToggle(data)}
                    className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full transition-colors hover:bg-muted"
                >
                    {icon}
                </button>
            </div>

            <p className="mt-3 text-sm text-muted-foreground">{data.amount} 기준</p>

            <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold text-muted-foreground">
                        <span>남은 칼로리의</span>
                        <span>{Math.round(caloriePercent)}%</span>
                    </div>
                    <AiRecommendProgressBar percent={caloriePercent} type='calorie' />
                </div>
                <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold text-muted-foreground">
                        <span>남은 단백질의</span>
                        <span>{Math.round(proteinPercent)}%</span>
                    </div>
                    <AiRecommendProgressBar percent={proteinPercent} type='protein'/>
                </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
                <Button
                    onClick={() => handleAddDaily(data)}
                    size="sm"
                    className="px-2"
                >
                    오늘 식단에 추가
                </Button>
                <Button
                    onClick={() => handleAddCustom(data)}
                    size="sm"
                    variant="neutral"
                    className="px-2"
                >
                    내 음식에 저장
                </Button>
            </div>
        </div>

    )
}
