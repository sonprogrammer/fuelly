import { EachVersionProps } from "@/app/components/save-page/types";
import { SavedFood } from "@/types/food";
import { Calendar, Trash2 } from "lucide-react";



export function DesktopVersion({savedFoods, addFood, deleteFood}: EachVersionProps){
    return(
        <div className="hidden md:block rounded-card bg-card overflow-hidden shadow-card">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-muted border-b border-border">
                            <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">음식</th>
                            <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">제공량</th>
                            <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground">칼로리</th>
                            <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground">단백질</th>
                            <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground w-16">식단추가</th>
                            <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground w-16">삭제</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {savedFoods?.map((f: SavedFood) => (
                            <tr key={f._id} className="hover:bg-muted transition-colors">
                                <td className="px-4 py-3 font-medium text-foreground">{f.food.name}</td>
                                <td className="px-4 py-3 text-muted-foreground text-xs">{f.food.unit}</td>
                                <td className="px-4 py-3 text-center text-foreground font-medium">{f.food.calorie} kcal</td>
                                <td className="px-4 py-3 text-center text-primary-text font-medium">{f.food.protein}g</td>
                                <td className="px-4 py-3 text-center">
                                    <button
                                        onClick={() => addFood(f.food)}
                                        aria-label='식단추가'
                                        className="p-2 rounded-lg hover:bg-secondary transition-colors cursor-pointer inline-flex"
                                    >
                                        <Calendar className="w-4 h-4 text-primary-text" />
                                    </button>
                                </td>
                                <td className="px-4 py-3 text-center">
                                    <button
                                        onClick={() => deleteFood(f.food._id)}
                                        aria-label='저장삭제'
                                        className="p-2 rounded-lg hover:bg-destructive/10 transition-colors cursor-pointer inline-flex"
                                    >
                                        <Trash2 className="w-4 h-4 text-destructive" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
    )
}