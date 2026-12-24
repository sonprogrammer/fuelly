import { FOOD_IMAGE_OPTIONS } from '@/lib/food-image'
import { z } from 'zod'

const imageSchema = z.string().refine(image => FOOD_IMAGE_OPTIONS.some(option => option.image === image), '고를 수 없는 그림입니다')

export const foodImageReqSchema = z.object({
    name: z.string().trim().min(1, '음식 이름을 입력해주세요.').max(200),
    image: imageSchema.nullable() // null이면 기본 그림으로 되돌린다
})

export const foodImagesResSchema = z.object({
    images: z.array(z.object({ name: z.string(), image: z.string() }))
})

export type FoodImageReq = z.infer<typeof foodImageReqSchema>
