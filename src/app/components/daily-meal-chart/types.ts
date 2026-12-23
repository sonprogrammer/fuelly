import { DailyMealRes } from "@/types/dailyMeal"
import { Food } from "@/types/food"

export interface MealData {
  date: string
  fullDate?: string
  totalCalorie: number
  totalProtein: number
  meals: Food[]
  _id: string
}

export interface DailyMealChartProps {
  sortedMeals: DailyMealRes[] | undefined
  CAL_LIMIT: number
  PRO_LIMIT: number
}

export type Metric = "calorie" | "protein"

export interface ChartHeaderProps {
  metric: Metric
  summaries: {
    key: Metric
    label: string
    average: number
    unit: string
    percentage: number
    barColor: string
  }[]
  onMetricChange: (metric: Metric) => void
}

export interface TooltipProps {
  active?: boolean
  payload?: {
    value: number
  }[]
  label?: string
  unit: string
}

export interface ChartPaginationProps {
  page: number
  totalPages: number
  isFirst: boolean
  isLast: boolean
  onPrevious: () => void
  onNext: () => void
}