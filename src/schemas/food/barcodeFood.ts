import { createFoodRequestSchema } from '@/schemas/food/addNomalfood'
import { z } from 'zod'

export const barcodeSchema = z.string().regex(/^(\d{8}|\d{13})$/, '바코드 숫자가 올바르지 않습니다')

// 칼로리와 단백질은 100g(100ml) 기준이다. 자료에 없는 값은 null로 둔다.
export const barcodeFoodSchema = z.object({
    name: z.string().min(1),
    unit: z.enum(['g', 'ml']),
    calorie: z.number().min(0),
    protein: z.number().min(0).nullable(),
    total: z.number().positive().nullable(),
    source: z.string()
})

export const barcodeFoodResSchema = z.object({
    food: barcodeFoodSchema.nullable(),
    name: z.string().nullable(), // 영양정보는 없지만 제품 이름은 아는 경우
    mine: createFoodRequestSchema.nullable() // 지난번에 사용자가 직접 적은 값
})

export const myBarcodeFoodReqSchema = createFoodRequestSchema.extend({ code: barcodeSchema })

export type BarcodeFood = z.infer<typeof barcodeFoodSchema>
export type BarcodeFoodRes = z.infer<typeof barcodeFoodResSchema>
export type MyBarcodeFoodReq = z.infer<typeof myBarcodeFoodReqSchema>
