import { DailyMealRes, GroupDailyMeal } from "@/types/dailyMeal";
import { Food } from "@/types/food";

export interface MealData {
    date: string;
    fullDate?: string;
    totalCalorie: number;
    totalProtein: number;
    meals: Food[];
    _id: string;
}

export interface GroupedMealData extends Omit<MealData, 'meals'> {
    meals: (Food & { quantity: number })[]
}



export interface StatsChartSectionProps{
    isPendingMeal: boolean;
    allMeal: DailyMealRes[] | undefined
    PRO_LIMIT: number;
    CAL_LIMIT: number
}

export interface StatsMealsSectionProps{
    filteredData:GroupDailyMeal[]
    PRO_LIMIT: number;
    CAL_LIMIT: number
    isPendingMeal: boolean
}