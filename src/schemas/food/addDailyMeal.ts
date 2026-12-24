import { z} from 'zod'
import { createFoodRequestSchema } from '@/schemas/food/addNomalfood'

const dailyFoodSchema = createFoodRequestSchema.extend({
    foodId: z.hex().length(24).optional()
})

// 음식 하나 또는 한 번에 고른 여러 음식을 받아 언제나 배열로 바꾼다
export const addDailyReqSchema = z.preprocess(body => [body].flat(), z.array(dailyFoodSchema).min(1, '음식을 골라주세요.'))