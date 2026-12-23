import { AiRecommendResultFood } from '@/types/ai'
import AiRecommendProgressBar from './AiRecommendProgressBar'
import { PlusCircle, BookmarkPlus } from 'lucide-react'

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
        <div className="flex flex-col gap-4 px-4 py-4 border-b border-border last:border-b-0 hover:bg-muted transition-colors">
        <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-foreground">{data.name}</h3>
                    <button
                        aria-label='즐겨찾기'
                        onClick={() => handleSaveToggle(data)}
                        className="p-1 rounded-md hover:bg-muted transition-colors cursor-pointer"
                    >
                        {icon}
                    </button>
                </div>
                <span className="text-xs text-muted-foreground">{data.amount} 기준</span>
            </div>
            <div className="flex items-center gap-3 text-right">
                <div>
                    <p className="text-xs text-muted-foreground">칼로리</p>
                    <p className="text-sm font-semibold text-foreground">{data.calorie} kcal</p>
                </div>
                <div>
                    <p className="text-xs text-muted-foreground">단백질</p>
                    <p className="text-sm font-semibold text-primary-text">{data.protein}g</p>
                </div>
            </div>
        </div>

        <div className="space-y-2">
            <div className="space-y-1">
                <div className="flex justify-between text-xs text-muted-foreground">
                    <span>남은 칼로리 대비</span>
                    <span>{Math.round(caloriePercent)}%</span>
                </div>
                <AiRecommendProgressBar percent={caloriePercent} type='calorie' />
            </div>
            <div className="space-y-1">
                <div className="flex justify-between text-xs text-muted-foreground">
                    <span>남은 단백질 대비</span>
                    <span>{Math.round(proteinPercent)}%</span>
                </div>
                <AiRecommendProgressBar percent={proteinPercent} type='protein'/>
            </div>
        </div>

        <div className="flex gap-2">
            <button
                onClick={() => handleAddDaily(data)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-primary text-primary-foreground text-xs font-medium rounded-lg hover:bg-primary/85 active:scale-[0.98] transition-all cursor-pointer"
            >
                <PlusCircle className="w-3.5 h-3.5" />
                오늘 식단에 추가
            </button>
            <button
                onClick={() => handleAddCustom(data)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 border border-border text-muted-foreground text-xs font-medium rounded-lg hover:bg-border active:scale-[0.98] transition-all cursor-pointer"
            >
                <BookmarkPlus className="w-3.5 h-3.5" />
                내 음식함에 저장
            </button>
        </div>
    </div>
  
    )
}