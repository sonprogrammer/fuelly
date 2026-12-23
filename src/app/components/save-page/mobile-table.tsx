import { EachVersionProps } from "@/app/components/save-page/types";
import { SavedFood } from "@/types/food";
import { Calendar, Trash2 } from "lucide-react";

export function MobilVersion({savedFoods, addFood, deleteFood}: EachVersionProps){
    return(
        <div className="flex flex-col gap-2 md:hidden">
                {savedFoods?.map((f: SavedFood) => (
                    <div key={f.food._id || f.food.name} className="flex items-center justify-between px-4 py-3 bg-card border border-border rounded-xl hover:bg-muted transition-colors">
                        <div className="flex flex-col gap-1 min-w-0">
                            <span className="text-sm font-semibold text-foreground truncate">{f.food.name}</span>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <span>{f.food.unit}</span>
                                <span className="w-px h-3 bg-border" />
                                <span>{f.food.calorie} kcal</span>
                                <span className="w-px h-3 bg-border" />
                                <span>단백질 {f.food.protein}g</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-1 ml-3 shrink-0">
                            <button
                                onClick={() => addFood(f.food)}
                                aria-label='식단추가'
                                className="p-2 rounded-lg hover:bg-secondary transition-colors cursor-pointer"
                            >
                                <Calendar className="w-4 h-4 text-primary-text" />
                            </button>
                            <button
                                onClick={() => deleteFood(f.food._id)}
                                aria-label='저장삭제'
                                className="p-2 rounded-lg hover:bg-destructive/10 transition-colors cursor-pointer"
                            >
                                <Trash2 className="w-4 h-4 text-destructive" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
    )
}