import { z} from 'zod'

const weightSchema = z.number().positive()

// AI 답. 식약처 자료에 있는 음식이면 무게만 쓴다.
export const foodNutritionResSchema = z.discriminatedUnion('isFood',[
    z.object({
        isFood: z.literal(true),
        base: z.enum(['g', 'ml']),
        calorie: z.number().min(0),
        protein: z.number().min(0),
        // 반찬처럼 세는 단위가 없는 음식은 AI가 비워 보내기도 한다
        wholeWeight: weightSchema.nullable(),
        amount: z.string().trim().min(1).nullable(),
        amountWeight: weightSchema.nullable()
    }),
    z.object({
        isFood: z.literal(false)
    })
])

// 칼로리와 단백질은 100g(100ml) 기준이다
export const foodInfoResSchema = z.object({
    base: z.enum(['g', 'ml']),
    calorie: z.number().min(0),
    protein: z.number().min(0).nullable(),
    whole: z.object({ weight: weightSchema, estimated: z.boolean() }).nullable(),
    amount: z.object({ text: z.string().min(1), weight: weightSchema, estimated: z.boolean() }),
    source: z.string().nullable() // AI가 추정한 값이면 null
})

export type AiFoodNutrition = Extract<z.infer<typeof foodNutritionResSchema>, { isFood: true }>
export type FoodInfoRes = z.infer<typeof foodInfoResSchema>
