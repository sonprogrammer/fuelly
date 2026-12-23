import { FoodImage } from '@/app/components/FoodImage'

export default function SearchGuide() {
    return (
        <section className="rounded-card bg-card p-5 shadow-card lg:p-6">
            <h2 className="text-[17px] font-bold">이렇게 답해드려요</h2>
            <p className="text-sm text-muted-foreground">음식 이름을 물어본 예시예요</p>

            <div className="mt-4 grid gap-3">
                <p className="max-w-[85%] justify-self-end rounded-[22px] rounded-br-md bg-secondary px-[18px] py-3 font-semibold text-secondary-foreground">
                    BBQ 황금올리브 치킨 1마리
                </p>
                <div className="max-w-[92%] justify-self-start rounded-[22px] rounded-tl-md bg-background px-[18px] py-3.5">
                    <p>요청하신 메뉴의 총 칼로리와 주요 영양 성분 분석 결과입니다. 균형 잡힌 식단을 위해 단백질 섭취를 권장합니다.</p>
                    <div className="mt-3 flex items-center gap-3.5">
                        <FoodImage name="치킨" />
                        <div>
                            <p className="font-bold">치킨 <span className="text-sm font-medium text-muted-foreground">100g</span></p>
                            <p className="text-sm text-muted-foreground">253kcal&ensp;단백질 19g</p>
                        </div>
                    </div>
                </div>
            </div>

            <p className="mt-4 text-sm text-muted-foreground">
                답변에 나온 음식은 바로 식단에 추가하거나 저장할 수 있어요. AI 분석 결과는 실제와 차이가 있을 수 있습니다.
            </p>
        </section>
    )
}
