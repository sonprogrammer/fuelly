import dayjs from '@/lib/dayjs'
import DailyModel, { IDaily } from '@/models/dailyModel'

type DailyMeals = Pick<IDaily, 'date'> & { meals: Pick<IDaily['meals'][number], 'name'>[] }

const RECENT_DAYS = 30
const RECENT_LIMIT = 10

// 많이 먹은 순서로 정렬한 최근 음식과 오늘 먹은 음식의 이름
export function pickEatenFoods(dailies: DailyMeals[], today: string) {
    const counts = new Map<string, number>()
    for (const name of dailies.flatMap(({ meals }) => meals.map(meal => meal.name.trim()))) {
        counts.set(name, (counts.get(name) ?? 0) + 1)
    }

    const todayMeals = dailies.find(({ date }) => date === today)?.meals ?? []
    return {
        recentFoods: [...counts].sort((a, b) => b[1] - a[1]).slice(0, RECENT_LIMIT).map(([name]) => name),
        todayFoods: [...new Set(todayMeals.map(meal => meal.name.trim()))]
    }
}

// AI가 추천할 때 참고할 먹은 기록
export async function getEatenFoods(userId: unknown) {
    const now = dayjs().tz()
    const dailies = await DailyModel.find({
        userId,
        date: { $gte: now.subtract(RECENT_DAYS, 'day').format('YYYY-MM-DD') }
    }, 'date meals.name').lean<DailyMeals[]>()

    return pickEatenFoods(dailies, now.format('YYYY-MM-DD'))
}
