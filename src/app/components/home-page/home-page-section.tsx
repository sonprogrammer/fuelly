'use client'

import BirthDateModal from "@/app/components/home-page/birth-modal";
import { HomeHeader } from "@/app/components/home-page/home-header";
import { MyAiSetting } from "@/app/components/Ai-setting";
import { HomeNutritionSummary } from "@/app/components/home-page/home-nutrition-section";
import { HomeReminder } from "@/app/components/home-page/home-reminder";
import { HomeTodayFoods } from "@/app/components/home-page/home-today-foods";
import { useUserStore } from "@/store/userStore";
import Link from "next/link";



export function HomePageSection() {
    const user = useUserStore(state => state.user)
    
    const showBirthModal = !!user && !user.birthDate

    return (
        <>
            <div className="mx-auto grid max-w-[1080px] grid-cols-1 gap-4 px-5 pb-10 pt-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start lg:pt-8">
                <HomeHeader />

                <div className="grid grid-cols-1 gap-4">
                    <HomeNutritionSummary />
                    <HomeTodayFoods />
                </div>

                <div className="grid grid-cols-1 gap-4">
                    <MyAiSetting />
                    <HomeReminder />
                </div>

                <Link href="/sources" className="flex min-h-11 items-center justify-self-center px-3 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground lg:col-span-2">
                    영양정보와 그림의 출처
                </Link>
            </div >
            {showBirthModal && <BirthDateModal />}
        </>
    )
}