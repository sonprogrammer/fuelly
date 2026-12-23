import { Calendar, Heart, Database } from 'lucide-react'

export default function SearchGuide() {
    return (
        <section className="flex-1 min-h-0 mb-6 flex flex-col ">

            <div className="flex-1 backdrop-blur-md bg-card rounded-card shadow-xl overflow-hidden flex flex-col">
                <div className="flex-1 overflow-y-auto p-4 sm:p-8 custom-scrollbar">


                    <section className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <h2 className="text-sm w-fit font-semibold text-primary-text bg-secondary self-start px-3 py-1 rounded-full">
                                AI 분석 예시
                            </h2>
                            <p className='mt-2 text-foreground leading-relaxed'>요청하신 메뉴의 총 칼로리와 주요 영양 성분 분석 결과입니다. 균형 잡힌 식단을 위해 단백질 섭취를 권장합니다.</p>
                        </div>


                        <section className="grid gap-4">

                            <div>
                                <p className="text-sm text-muted-foreground ">AI는 이렇게 답변해드려요:</p>
                                <h3 className="font-bold text-lg">BBQ 황금올리브 치킨 1마리</h3>
                            </div>

                            <div className="bg-card p-4 rounded-xl shadow-sm border border-border flex flex-col md:flex-row justify-between items-center gap-4">
                                <div>
                                    <h3 className='font-bold text-lg'>치킨 100g 기준</h3>
                                    <p className="text-sm text-muted-foreground">253kcal | 단백질 19g</p>

                                </div>
                                <div className="flex gap-2">
                                    <button
                                        aria-label='좋아요 저장'
                                        className="flex flex-col items-center p-2 cursor-pointer hover:bg-muted rounded-lg transition-colors group"
                                    >
                                        <Heart className="w-5 h-5 text-pink-500 group-hover:fill-pink-500" />
                                        <span className="text-xs mt-1">저장하기</span>
                                    </button>
                                    <button
                                        aria-label='식단추가'
                                        className="flex flex-col items-center p-2 cursor-pointer hover:bg-secondary rounded-lg transition-colors"
                                    >
                                        <Calendar className="w-5 h-5 text-primary-text" />
                                        <span className="text-xs mt-1">식단추가</span>
                                    </button>
                                    <button
                                        aria-label='일반음식 저장'
                                        className="flex flex-col items-center p-2 cursor-pointer hover:bg-muted rounded-lg transition-colors"
                                    >
                                        <Database className="w-5 h-5 text-primary-text" />
                                        <span className="text-xs mt-1">음식저장</span>
                                    </button>
                                </div>
                            </div>

                            <p className="text-xs text-muted-foreground mt-3">
                                * 위 데이터는 예시이며 AI 분석 결과는 실제와 차이가 있을 수 있습니다.
                            </p>
                        </section>
                    </section>
                </div>
            </div>
        </section>
    )
}