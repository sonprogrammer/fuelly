// 단백질이 이보다 조금 모자란 날에는 알리지 않는다
const PROTEIN_GAP_TO_NOTIFY = 10

interface TodayRecord {
    mealCount: number
    totalProtein: number
    proteinGoal: number | null
}

export function getReminderMessage({ mealCount, totalProtein, proteinGoal }: TodayRecord) {
    if (mealCount === 0) {
        return { title: '오늘 뭐 드셨어요?', body: '잊기 전에 기록해요' }
    }

    const proteinGap = Math.round((proteinGoal ?? 0) - totalProtein)

    if (proteinGap > PROTEIN_GAP_TO_NOTIFY) {
        return { title: `단백질 ${proteinGap}g만 더 채우면 오늘 목표 달성!`, body: '눌러서 음식을 추가해보세요' }
    }

    return null
}
