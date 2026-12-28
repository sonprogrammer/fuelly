import dayjs from '@/lib/dayjs'
import dbConnect from '@/lib/mongoose'
import dailyMeal from '@/models/dailyModel'
import userModel from '@/models/userModel'
import { HomeData, homeDataSchema } from '@/schemas/user/homeData'

const TIMEOUT_MS = 1500

const readHomeData = async (userId: string): Promise<HomeData> => {
    await dbConnect()
    const [user, todayMeal] = await Promise.all([
        userModel.findById(userId),
        dailyMeal.findOne({ userId, date: dayjs().tz().format('YYYY-MM-DD') })
    ])
    return homeDataSchema.parse(JSON.parse(JSON.stringify({ user, todayMeal })))
}

// 토큰 재발급에 얹어 보내는 데이터라 DB가 느리거나 멈춰도 재발급은 되도록 기다리지 않고 null을 준다
export async function loadHomeData(userId: string): Promise<HomeData | null> {
    let timer: NodeJS.Timeout | undefined
    try {
        return await Promise.race([
            readHomeData(userId),
            new Promise<null>(resolve => { timer = setTimeout(() => resolve(null), TIMEOUT_MS) })
        ])
    } catch (error) {
        console.error('첫 화면 데이터 조회 실패', error)
        return null
    } finally {
        clearTimeout(timer)
    }
}
