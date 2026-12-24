import mongoose, { Schema } from 'mongoose'

// 사용자가 직접 고른 음식 그림. 이름이 같은 음식에는 모두 이 그림을 쓴다.
export interface IFoodImage {
    _id: string // 사용자 id:음식 이름
    userId: string
    name: string
    image: string
}

const FoodImageSchema = new Schema<IFoodImage>({
    _id: { type: String, required: true },
    userId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    image: { type: String, required: true }
})

export default (mongoose.models.FoodImage as mongoose.Model<IFoodImage>) || mongoose.model<IFoodImage>('FoodImage', FoodImageSchema)
