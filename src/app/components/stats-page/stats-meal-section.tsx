import FoodRecordComponent from "@/app/components/FoodRecordComponent";
import { StatsMealsSectionProps } from "@/app/components/stats-page/types";
import Image from "next/image";

export function StatsMealsSection({ isPendingMeal, filteredData, CAL_LIMIT, PRO_LIMIT }: StatsMealsSectionProps) {
    return (
        <section className="rounded-card bg-card p-5 shadow-card lg:p-6">
            <h2 className="text-[17px] font-bold">날짜별 기록</h2>

            {isPendingMeal ? (
                <div className="animate-pulse py-12 text-center text-muted-foreground">
                    식단 기록 불러오는 중...
                </div>
            ) : filteredData.length > 0 ? (
                <div className="mt-1 divide-y divide-border">
                    {filteredData.map(dailyData => (
                        <FoodRecordComponent
                            key={dailyData.date}
                            dailyData={[dailyData]}
                            CAL_LIMIT={CAL_LIMIT}
                            PRO_LIMIT={PRO_LIMIT}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center py-8 text-center">
                    <Image src="/food/fork_and_knife_with_plate.webp" alt="" width={192} height={192} unoptimized className="mb-3 size-24" />
                    <p className="text-muted-foreground">해당 날짜 기록이 없습니다.</p>
                </div>
            )}
        </section>
    )
}
