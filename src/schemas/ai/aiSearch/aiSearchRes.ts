import { z} from 'zod'

export const aiFoodSchema = z.object({
    name: z.string(),
    protein: z.number(),
    calorie: z.number(),
    unit: z.string(),
    source: z.string().nullish() // AI가 추정한 값이거나 출처를 적기 전의 기록이면 비어 있다
})

export const aiSearchResponseSchema = z.object({
    description: z.string(),
    foods: z.array(aiFoodSchema).length(3)
})

// AI의 답. 공식 자료의 100g 값에 곱할 무게를 함께 받는다.
export const aiSearchAnswerSchema = z.object({
    description: z.string(),
    foods: z.array(aiFoodSchema.omit({ source: true }).extend({ weight: z.number().nullish() })).length(3)
})

export const aiSearchApiResSchema = z.object({
    message: z.string(),
    answer: aiSearchResponseSchema
})