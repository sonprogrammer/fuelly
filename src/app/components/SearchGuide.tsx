import { PlainFoodImage } from '@/app/components/FoodImage'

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
                    <p>황금올리브치킨은 100g에 253kcal, 단백질 18g이에요. 한 마리를 뼈 빼고 736g으로 보면 약 1,860kcal라서, 여럿이 나눠 드시는 것을 추천해요.</p>
                    <div className="mt-3 flex items-center gap-3.5">
                        <PlainFoodImage name="치킨" />
                        <div>
                            <p className="font-bold">황금올리브치킨 <span className="text-sm font-medium text-muted-foreground">1마리</span></p>
                            <p className="flex flex-wrap gap-x-2.5 text-sm leading-snug text-muted-foreground">
                                <span>약 1,860kcal</span>
                                <span>단백질 약 132g</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                예시 수치 출처: BBQ 공식 홈페이지(100g당 열량, 단백질), 한국소비자원 2022년 조사(치킨 한 마리의 뼈를 뺀 평균 중량 736g)
            </p>

            <p className="mt-4 text-sm text-muted-foreground">
                답변에 나온 음식은 바로 식단에 추가하거나 저장할 수 있어요. AI 분석 결과는 실제와 차이가 있을 수 있습니다.
            </p>
        </section>
    )
}
