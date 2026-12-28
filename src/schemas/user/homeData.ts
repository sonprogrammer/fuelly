import { dailyMealResSchema } from '@/schemas/food/dailyMealRes'
import { userResSchema } from '@/schemas/user/userInfo/userRes'
import { z } from 'zod'

// 앱을 새로 열 때 토큰과 함께 받는 데이터
export const homeDataSchema = z.object({
    user: userResSchema,
    todayMeal: dailyMealResSchema.nullable()
})

export type HomeData = z.infer<typeof homeDataSchema>
