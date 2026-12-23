import { AISearchSection } from "@/app/components/search-page";

export default function AISearchPage() {
   
    return (
        <div className="mx-auto grid max-w-[680px] grid-cols-1 gap-4 px-5 pb-10 pt-7 lg:pt-9">
            <header className="px-1 pb-1">
                <p className="text-sm font-semibold text-muted-foreground">
                    AI가 영양 성분을 분석하고 메뉴를 추천해요
                </p>
                <h1 className="mt-1 text-title font-bold tracking-tight">
                    뭐 먹을지<br />같이 골라볼까요?
                </h1>
            </header>

            <AISearchSection />
        </div>

    )
}
