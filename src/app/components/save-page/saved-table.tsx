'use client'

import MenuItem from "@/app/components/MenuItem";
import useGetSavedFood from "@/hooks/useGetSavedFood";
import usePostFoodToDailyMeal from "@/hooks/usePostFoodToDailyMeal";
import useToggleSaveFood from "@/hooks/useToggleSaveFood";
import { Food, SavedFood } from "@/types/food";
import { cn } from "@/lib/utils";
import Image from "next/image";
import toast from "react-hot-toast";

export function SavedTable({ className }: { className?: string }){
    const { data: savedFoods, isPending } = useGetSavedFood()

    const { mutate: deleteSave } = useToggleSaveFood()
    const { mutate: addToDaily } = usePostFoodToDailyMeal()



    const deleteFood = (foodId: string) => {
        deleteSave(foodId, {
            onSuccess: () => {
                toast.success('음식이 삭제되었습니다!')
            }
        })
    }

    const addFood = (food: Food) => {
        addToDaily({
            foodId: food._id,
            name: food.name,
            calorie: food.calorie,
            protein: food.protein,
            unit: food.unit
        }, {
            onSuccess: () => {
                toast.success(`${food.name}이(가) 식단에 추가되었습니다!`)
            }
        })
    }

    if (isPending) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin" />
            </div>
        )
    }

    if (!savedFoods || savedFoods.length === 0) {
        return (
            <div className={cn("flex flex-col items-center rounded-card bg-card px-5 py-14 text-center shadow-card", className)}>
                <Image src="/food/red_heart.webp" alt="" width={192} height={192} unoptimized className="mb-4 size-24" />
                <p className="text-lg font-bold">즐겨찾기한 음식이 없어요</p>
                <p className="mt-0.5 text-sm text-muted-foreground">자주 먹는 음식을 즐겨찾기에 추가하고 간편하게 식단을 구성해 보세요</p>
            </div>
        )
    }
    
    
    return(
        <section className={cn("rounded-card bg-card p-5 shadow-card lg:p-6", className)}>
            <h2 className="text-[17px] font-bold">즐겨찾기 {savedFoods.length}개</h2>
            <p className="mb-2 text-sm text-muted-foreground">+ 버튼을 누르면 오늘 식단에 추가돼요</p>
            <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
                {savedFoods.map((f: SavedFood) => (
                    <MenuItem
                        key={f._id}
                        item={f.food}
                        type="add"
                        add={() => addFood(f.food)}
                        handleSaveToggle={() => deleteFood(f.food._id)}
                        isSaved
                    />
                ))}
            </div>
        </section>
    )
}
