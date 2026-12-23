import { NextRequest, NextResponse } from "next/server"
import webpush, { WebPushError } from "web-push"
import dayjs from "@/lib/dayjs"
import dbConnect from "@/lib/mongoose"
import { getReminderMessage } from "@/lib/push/reminder-message"
import DailyModel, { IDaily } from "@/models/dailyModel"
import PushSubscriptionModel, { IPushSubscription } from "@/models/pushSubscriptionModel"
import UserModel, { IUser } from "@/models/userModel"
import amountCalculate from "@/utils/amountCalculate"

export const maxDuration = 60

function getProteinGoal(user: IUser) {
    const { height, weight, gender, activity, goal, birthDate } = user
    if (!height || !weight || !gender || !activity || !goal || !birthDate) return null

    return amountCalculate({ height, weight, gender, activity, goal, birthDate: birthDate.toISOString() }).recommendedProteins
}

// Vercel이 매일 저녁 8시대(한국 시간)에 부른다. 시간은 vercel.json에 있다.
export async function GET(req: NextRequest) {
    const { CRON_SECRET, NEXT_PUBLIC_VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY } = process.env

    if (!CRON_SECRET || req.headers.get('Authorization') !== `Bearer ${CRON_SECRET}`) {
        return NextResponse.json({ message: 'unauthorized' }, { status: 401 })
    }
    if (!NEXT_PUBLIC_VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY) {
        return NextResponse.json({ message: '알림 키가 없습니다' }, { status: 500 })
    }

    try {
        webpush.setVapidDetails('https://fuelly-mauve.vercel.app', NEXT_PUBLIC_VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY)

        const today = dayjs().tz().format('YYYY-MM-DD')

        await dbConnect()
        const subscriptions: IPushSubscription[] = await PushSubscriptionModel.find({ lastSentDate: { $ne: today } })
        const userIds = subscriptions.map(({ userId }) => userId)
        const [users, dailyMeals]: [IUser[], IDaily[]] = await Promise.all([
            UserModel.find({ _id: { $in: userIds } }),
            DailyModel.find({ userId: { $in: userIds }, date: today })
        ])
        const userById = new Map(users.map(user => [String(user._id), user]))
        const dailyByUserId = new Map(dailyMeals.map(daily => [String(daily.userId), daily]))

        const results = await Promise.all(subscriptions.map(async ({ _id, userId, endpoint, keys }) => {
            const user = userById.get(String(userId))
            if (!user) return 'skipped'

            const daily = dailyByUserId.get(String(userId))
            const message = getReminderMessage({
                mealCount: daily?.meals.length ?? 0,
                totalProtein: daily?.totalProtein ?? 0,
                proteinGoal: getProteinGoal(user)
            })
            if (!message) return 'skipped'

            // Vercel이 같은 시간에 두 번 부를 수 있어서, 보내기 전에 오늘 보냈다고 먼저 적는다
            const claimed = await PushSubscriptionModel.updateOne({ _id, lastSentDate: { $ne: today } }, { lastSentDate: today })
            if (claimed.modifiedCount === 0) return 'skipped'

            try {
                await webpush.sendNotification({ endpoint, keys: { p256dh: keys.p256dh, auth: keys.auth } }, JSON.stringify(message), { TTL: 60 * 60 * 3 })
                return 'sent'
            } catch (err) {
                // 앱을 지웠거나 알림을 끈 기기는 목록에서 뺀다
                if (err instanceof WebPushError && (err.statusCode === 404 || err.statusCode === 410)) {
                    await PushSubscriptionModel.deleteOne({ _id })
                    return 'expired'
                }
                console.error('알림 보내기 실패', err instanceof WebPushError ? err.statusCode : err)
                return 'failed'
            }
        }))

        const count = (result: string) => results.filter(item => item === result).length
        return NextResponse.json({ sent: count('sent'), skipped: count('skipped'), expired: count('expired'), failed: count('failed') })
    } catch (err) {
        console.error('저녁 알림 실패', err)
        return NextResponse.json({ message: 'internal server error' }, { status: 500 })
    }
}
