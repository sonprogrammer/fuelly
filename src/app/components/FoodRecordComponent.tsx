'use client'
import dayjs from "dayjs";
import "dayjs/locale/ko"

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { GroupDailyMeal } from "@/types/dailyMeal";


interface FoodRecordProps {
  dailyData: GroupDailyMeal[];
  PRO_LIMIT: number;
  CAL_LIMIT: number;
}

dayjs.locale("ko")
export default function FoodRecordComponent({ dailyData, PRO_LIMIT, CAL_LIMIT }: FoodRecordProps) {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggleOpen = (id: string) => {
    setOpenIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 space-y-3">
      {dailyData.map((day) => {
        const isOpen = openIds.includes(day.date);

        return (
          <div key={day.date} className="bg-card rounded-card overflow-hidden">

            <div
              className="p-5 flex items-center justify-between cursor-pointer hover:bg-muted transition-colors"
              onClick={() => toggleOpen(day.date)}
            >
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-xs font-bold text-muted-foreground uppercase">{dayjs(day.date).format("MMM")}</p>
                  <p className="text-xl font-black text-foreground">{dayjs(day.date).format("D")}</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">{dayjs(day.date).format("dddd")}</p>
                  <div className="flex gap-3 text-xs text-muted-foreground font-medium">
                    <span>{day.meals.length}개 음식</span>
                  </div>
                </div>
                <div className="flex flex-col text-muted-foreground text-xs font-medium justify-center">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold">
                      <span className={day.totalCalorie > CAL_LIMIT ? "text-destructive" : "text-muted-foreground"}>
                        {day.totalCalorie.toLocaleString()}
                      </span>
                      <span className="text-muted-foreground mx-1">/</span>
                      <span className="text-muted-foreground">{CAL_LIMIT} kcal</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold">
                      <span className={day.totalProtein >= PRO_LIMIT ? "text-primary-text" : "text-muted-foreground"}>
                        {day.totalProtein.toLocaleString()}
                      </span>
                      <span className="text-muted-foreground mx-1">/</span>
                      <span className="text-muted-foreground">{PRO_LIMIT} g</span>
                    </span>
                  </div>
                </div>
              </div>


              <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${openIds ? '' : 'rotate-180'}`} />
              </motion.div>
            </div>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="bg-background border-t border-border"
                >
                  <div className="p-4 space-y-2">
                    {day.meals.map(meal => (
                      <div key={meal._id} className="flex justify-between items-center p-3 bg-card rounded-xl">
                        <div className="flex gap-2">
                          <span className="text-sm text-foreground">{meal.name}</span>
                          {meal.quantity && meal.quantity > 1 && (
                             <span className="flex items-center justify-center h-5 px-1.5 rounded-full bg-primary text-xs font-bold text-primary-foreground">
                                x{meal.quantity}
                            </span>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-bold text-foreground">{meal.calorie}kcal</p>
                          <p className="text-xs text-primary-text">P {meal.protein}g</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  )
}