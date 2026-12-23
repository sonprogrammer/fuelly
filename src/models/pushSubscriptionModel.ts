import mongoose, { Schema, Document, Types } from "mongoose";

// 저녁 알림을 켠 기기. 한 사람이 여러 기기를 쓰면 기기마다 하나씩 생긴다.
export interface IPushSubscription extends Document {
    userId: Types.ObjectId
    endpoint: string
    keys: {
        p256dh: string
        auth: string
    }
    lastSentDate?: string //마지막으로 알림을 보낸 날(한국 날짜)
}

const PushSubscriptionSchema: Schema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    endpoint: {
        type: String,
        required: true,
        unique: true
    },
    keys: {
        p256dh: { type: String, required: true },
        auth: { type: String, required: true }
    },
    lastSentDate: {
        type: String
    }
}, { timestamps: true })

export default mongoose.models.PushSubscription || mongoose.model<IPushSubscription>('PushSubscription', PushSubscriptionSchema)
