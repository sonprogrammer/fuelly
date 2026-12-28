'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Utensils, Heart, Search, ChartColumn } from 'lucide-react'
import { useUserStore } from '@/store/userStore'
import AddFoodSheet from '@/app/components/AddFoodSheet'

const navItems = [
    { path: '/home', icon: House, label: '홈' },
    { path: '/meals', icon: Utensils, label: '식단' },
    { path: '/saved', icon: Heart, label: '즐겨찾기' },
    { path: '/search', icon: Search, label: 'AI 검색' },
    { path: '/stats', icon: ChartColumn, label: '통계' },
]

const HIDDEN_PATHS = ['/', '/login', '/signup', '/survey', '/callback']
const APP_PATHS = navItems.map(({ path }) => path)

// 900px 이상에서는 상단(top), 그보다 좁으면 하단(bottom) 메뉴를 보여준다.
export default function NavbarComponent({ position }: { position: 'top' | 'bottom' }) {
    const userAccessToken = useUserStore(state => state.userAccessToken)
    const pathname = usePathname()

    // 로그인해야 보는 화면에서는 토큰을 받기 전에도 메뉴를 보여 준다
    if ((!userAccessToken && !APP_PATHS.includes(pathname)) || HIDDEN_PATHS.includes(pathname)) return null

    if (position === 'top') {
        return (
            <nav aria-label="주 메뉴" className="hidden gap-1 min-[900px]:flex">
                {navItems.map(({ path, label }) => {
                    const isActive = pathname === path
                    return (
                        <Link
                            key={path}
                            href={path}
                            aria-current={isActive ? 'page' : undefined}
                            className={`flex min-h-11 items-center rounded-[14px] px-4 font-semibold transition-colors
                            ${isActive ? 'bg-card text-foreground' : 'hover:bg-card/25'}`}
                        >
                            {label}
                        </Link>
                    )
                })}
            </nav>
        )
    }

    // 가운데 + 버튼 자리를 내려고 즐겨찾기는 음식 추가 창 안으로 옮긴다.
    const tabs = navItems.filter(({ path }) => path !== '/saved').map(({ path, icon: Icon, label }) => {
        const isActive = pathname === path
        return (
            <Link
                key={path}
                href={path}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex min-h-14 flex-1 flex-col items-center justify-center gap-1 whitespace-nowrap text-[13px] leading-none transition-colors
                ${isActive ? 'font-bold text-primary-text' : 'font-semibold text-muted-foreground hover:text-foreground'}`}
            >
                <span className={`grid h-8 w-14 place-items-center rounded-full transition group-active:scale-90 motion-reduce:transition-none ${isActive ? 'bg-secondary' : ''}`}>
                    <Icon aria-hidden="true" strokeWidth={2.1} className={`size-6 ${isActive ? 'fill-primary/30' : ''}`} />
                </span>
                {label}
            </Link>
        )
    })

    return (
        <nav aria-label="주 메뉴" className="relative z-10 flex flex-none rounded-t-card bg-card px-2 pb-[max(8px,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-4px_24px_rgb(20_20_25/0.07)] min-[900px]:hidden">
            {tabs.slice(0, 2)}
            <div className="flex flex-1 justify-center">
                <AddFoodSheet />
            </div>
            {tabs.slice(2)}
        </nav>
    )
}
