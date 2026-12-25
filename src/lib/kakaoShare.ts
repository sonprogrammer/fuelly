import { getMealDateLabel } from "@/lib/meal-date-label"

interface ShareDailyMealParams {
    shareId: string
    date: string
    totalCalorie: number
    totalProtein: number
}

export function shareMealToKakao({ shareId, date, totalCalorie, totalProtein }: ShareDailyMealParams) {
    if (typeof window === "undefined" || !window.Kakao) {
        throw new Error("Kakao SDK가 로드되지 않았습니다.")
    }

    const shareUrl = `${window.location.origin}/share/meal/${shareId}`
    const label = getMealDateLabel(date)



    window.Kakao.Share.sendDefault({
        objectType: "feed",
        content: {
            title: `${label === '오늘' ? '오늘의' : label} Fuelly 식단`,
            description: `${totalCalorie.toLocaleString()} kcal · 단백질 ${totalProtein}g`,
            imageUrl: `${window.location.origin}/fuelly-og.jpg`,
            link: {
                mobileWebUrl: shareUrl,
                webUrl: shareUrl
            }
        },
        buttons: [
            {
                title: "식단 자세히 보기",
                link: {
                    mobileWebUrl: shareUrl,
                    webUrl: shareUrl
                }
            }
        ]
    })
}