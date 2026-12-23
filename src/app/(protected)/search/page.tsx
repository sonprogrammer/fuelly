import { AISearchSection } from "@/app/components/search-page";

export default function AISearchPage() {
   
    return (
        <div className="relative min-h-full  flex flex-col items-center">
            <div className="p-5 sm:p-6 lg:px-8 flex flex-col h-full gap-3 w-full  items-center relative z-10 mx-auto">
                <header className="">
                    <h1 className="text-title font-bold tracking-tight text-center">
                        AI 식단 가이드
                    </h1>
                    <p className="text-center text-muted-foreground mt-2">
                        AI가 영양 성분을 분석 및 추천을 도와드립니다.
                    </p>
                </header>

                <AISearchSection />

                
                
            </div>
        </div>

    )
}
