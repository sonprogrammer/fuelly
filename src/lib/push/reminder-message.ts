// 단백질이 이보다 조금 모자란 날에는 알리지 않는다
const PROTEIN_GAP_TO_NOTIFY = 10
// 이보다 많이 모자라면 한 끼로 채우기 어려워서 "만 더 채우면"이라고 하지 않는다
const LARGE_PROTEIN_GAP = 40

interface TodayRecord {
    mealCount: number
    totalProtein: number
    proteinGoal: number | null
}

// 홈 화면 말풍선과 알림이 같이 쓴다
export const getProteinGapText = (gap: number) => gap > LARGE_PROTEIN_GAP
    ? `오늘 단백질이 ${gap.toLocaleString()}g 남았어요`
    : `단백질 ${gap.toLocaleString()}g만 더 채우면 오늘 목표 달성!`

export function getReminderMessage({ mealCount, totalProtein, proteinGoal }: TodayRecord) {
    if (mealCount === 0) {
        return { title: '오늘 뭐 드셨어요?', body: '잊기 전에 기록해요' }
    }

    const proteinGap = Math.round((proteinGoal ?? 0) - totalProtein)

    if (proteinGap > PROTEIN_GAP_TO_NOTIFY) {
        return { title: getProteinGapText(proteinGap), body: '눌러서 음식을 추가해보세요' }
    }

    return null
}
