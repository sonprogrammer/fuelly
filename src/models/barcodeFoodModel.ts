import mongoose, { Schema } from 'mongoose'
import { BarcodeFood } from '@/schemas/food/barcodeFood'

// 한 번 찾은 바코드 제품을 담아 둔다. 다음에는 바깥 자료를 다시 조회하지 않는다.
export interface IBarcodeFood extends BarcodeFood {
    _id: string // 바코드 숫자
}

const BarcodeFoodSchema = new Schema<IBarcodeFood>({
    _id: { type: String, required: true },
    name: { type: String, required: true },
    unit: { type: String, enum: ['g', 'ml'], required: true },
    calorie: { type: Number, required: true },
    protein: { type: Number, default: null },
    total: { type: Number, default: null },
    source: { type: String, required: true }
}, { timestamps: true })

export default (mongoose.models.BarcodeFood as mongoose.Model<IBarcodeFood>) || mongoose.model<IBarcodeFood>('BarcodeFood', BarcodeFoodSchema)
