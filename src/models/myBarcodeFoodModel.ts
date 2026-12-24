import mongoose, { Schema } from 'mongoose'
import { FoodInfo } from '@/types/food'

// 자료에 없는 바코드 제품에 사용자가 직접 적은 값. 적은 사람에게만 보여 준다.
export interface IMyBarcodeFood extends FoodInfo {
    _id: string // 사용자 id:바코드 숫자
}

const MyBarcodeFoodSchema = new Schema<IMyBarcodeFood>({
    _id: { type: String, required: true },
    name: { type: String, required: true },
    calorie: { type: Number, required: true },
    protein: { type: Number, required: true },
    unit: { type: String, required: true }
}, { timestamps: true })

export default (mongoose.models.MyBarcodeFood as mongoose.Model<IMyBarcodeFood>) || mongoose.model<IMyBarcodeFood>('MyBarcodeFood', MyBarcodeFoodSchema)
