import { SavedTable } from "@/app/components/save-page";


export default function FoodTable() {
    
    return (
        <div className="mx-auto max-w-[1080px] px-5 pb-10 pt-7 lg:pt-9">
            <header className="mb-5 px-1">
                <p className="text-sm font-semibold text-muted-foreground">즐겨찾기한 음식</p>
                <h1 className="mt-1 text-title font-bold tracking-tight">
                    좋아하는 음식을<br />오늘 식단에 담아보세요
                </h1>
            </header>

            <SavedTable />
        </div>
    );
}
