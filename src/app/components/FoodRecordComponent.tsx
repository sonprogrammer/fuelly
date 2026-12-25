'use client'
import dayjs from "dayjs";
import "dayjs/locale/ko"

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Loader2, Share2 } from "lucide-react";
import toast from "react-hot-toast";
import { FoodImage } from "@/app/components/FoodImage";
import { Ring } from "@/app/components/Ring";
import { useCreateSharedMeal } from "@/hooks/useCreateSharedMeal";
import { shareDailyMeal } from "@/lib/shareDailyMeal";
import { GroupDailyMeal } from "@/types/dailyMeal";


interface FoodRecordProps {
  dailyData: GroupDailyMeal[];
  PRO_LIMIT: number;
  CAL_LIMIT: number;
}

dayjs.locale("ko")
export default function FoodRecordComponent({ dailyData, PRO_LIMIT, CAL_LIMIT }: FoodRecordProps) {
  const [openIds, setOpenIds] = useState<string[]>([]);
  const { mutate: createSharedMeal, isPending: isSharing } = useCreateSharedMeal()

  const toggleOpen = (id: string) => {
    setOpenIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleShareMeal = (day: GroupDailyMeal) => {
    shareDailyMeal({
      date: day.date,
      foods: day.meals,
      totalCalorie: day.totalCalorie,
      totalProtein: day.totalProtein,
      createSharedMeal,
      onError: message => toast.error(message)
    })
  }

  return (
    <>
      {dailyData.map((day) => {
        const isOpen = openIds.includes(day.date);

        return (
          <div key={day.date}>
            <button
              type="button"
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center gap-3.5 py-3.5 text-left"
              onClick={() => toggleOpen(day.date)}
            >
              <span className="relative grid size-14 shrink-0 place-items-center">
                <svg viewBox="0 0 160 160" aria-hidden="true" className="absolute inset-0 -rotate-90">
                  <Ring
                    radius={70}
                    percent={CAL_LIMIT > 0 ? day.totalCalorie / CAL_LIMIT * 100 : 0}
                    className={day.totalCalorie > CAL_LIMIT ? "text-destructive" : "text-primary"}
                  />
                  <Ring
                    radius={50}
                    percent={PRO_LIMIT > 0 ? day.totalProtein / PRO_LIMIT * 100 : 0}
                    className="text-protein"
                  />
                </svg>
                <span aria-hidden="true" className="text-sm font-extrabold">{dayjs(day.date).format("D")}</span>
              </span>

              <span className="min-w-0 flex-1">
                <span className="block font-bold">{dayjs(day.date).format("M월 D일 dddd")}</span>
                <span className="flex flex-wrap gap-x-3 text-sm leading-snug text-muted-foreground">
                  <span>
                    <span className={`font-semibold ${day.totalCalorie > CAL_LIMIT ? "text-destructive" : "text-foreground"}`}>
                      {day.totalCalorie.toLocaleString()}
                    </span>
                    {" "}/ {CAL_LIMIT.toLocaleString()}kcal
                  </span>
                  <span>
                    단백질{" "}
                    <span className={`font-semibold ${day.totalProtein >= PRO_LIMIT ? "text-primary-text" : "text-foreground"}`}>
                      {day.totalProtein.toLocaleString()}
                    </span>
                    {" "}/ {PRO_LIMIT}g
                  </span>
                  <span>음식 {day.meals.length}가지</span>
                </span>
              </span>

              <ChevronDown className={`size-5 shrink-0 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mb-4 rounded-[22px] bg-background px-4 py-2">
                    {day.meals.length === 0 && (
                      <p className="py-2 text-sm text-muted-foreground">기록된 음식이 없어요</p>
                    )}
                    {day.meals.map(meal => (
                      <div key={meal._id} className="flex items-center gap-3 py-2">
                        <FoodImage name={meal.name} className="w-11 rounded-[14px]" />
                        <div className="min-w-0 flex-1">
                          <p className="flex flex-wrap items-center gap-x-1.5 font-semibold">
                            {meal.name}
                            {meal.quantity && meal.quantity > 1 && (
                              <span className="shrink-0 rounded-full bg-primary px-2 text-xs font-bold leading-5 text-primary-foreground">
                                x{meal.quantity}
                              </span>
                            )}
                          </p>
                          <p className="flex flex-wrap gap-x-2.5 text-sm leading-snug text-muted-foreground">
                            <span>{meal.calorie}kcal</span>
                            <span>단백질 {meal.protein}g</span>
                          </p>
                        </div>
                      </div>
                    ))}
                    {day.meals.length > 0 && (
                      <button
                        type="button"
                        onClick={() => handleShareMeal(day)}
                        disabled={isSharing}
                        aria-label={`${dayjs(day.date).format("M월 D일")} 식단 공유`}
                        title="카카오톡 식단 공유"
                        className="my-2 flex min-h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-card px-4 text-sm font-semibold transition hover:bg-muted active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100"
                      >
                        {isSharing ? (
                          <Loader2 className="size-4 animate-spin" />
                        ) : (
                          <Share2 className="size-4" />
                        )}
                        공유
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </>
  )
}
