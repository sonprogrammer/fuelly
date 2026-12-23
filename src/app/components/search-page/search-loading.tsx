
export function SearchLoading() {
    return (
        <section className=" mb-6 flex flex-col min-w-[90%]">
            <div className="py-10 bg-card rounded-card shadow-xl flex items-center justify-center animate-pulse">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 border-4 border-transparent border-t-primary rounded-full animate-spin" />
                    <p className="font-medium text-muted-foreground ">
                        Fuelly AI가 분석 중입니다...
                    </p>
                </div>
            </div>
        </section>
    )
}