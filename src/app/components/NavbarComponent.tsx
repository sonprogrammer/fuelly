'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Utensils, Heart, Search, ChartColumn } from 'lucide-react'
import { useUserStore } from '@/store/userStore'

const navItems = [
    { path: '/home', icon: House, label: '홈' },
    { path: '/meals', icon: Utensils, label: '식단' },
    { path: '/saved', icon: Heart, label: '즐겨찾기' },
    { path: '/search', icon: Search, label: 'AI 검색' },
    { path: '/stats', icon: ChartColumn, label: '통계' },
]

const HIDDEN_PATHS = ['/', '/login', '/signup', '/survey', '/callback']

// 900px 이상에서는 상단(top), 그보다 좁으면 하단(bottom) 메뉴를 보여준다.
export default function NavbarComponent({ position }: { position: 'top' | 'bottom' }) {
    const userAccessToken = useUserStore(state => state.userAccessToken)
    const pathname = usePathname()

    if (!userAccessToken || HIDDEN_PATHS.includes(pathname)) return null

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

    return (
        <nav aria-label="주 메뉴" className="flex flex-none border-t bg-card px-2 py-1.5 min-[900px]:hidden">
            {navItems.map(({ path, icon: Icon, label }) => {
                const isActive = pathname === path
                return (
                    <Link
                        key={path}
                        href={path}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl text-xs font-semibold transition-colors
                        ${isActive ? 'text-primary-text' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                        <Icon aria-hidden="true" strokeWidth={2.1} className={`size-6 ${isActive ? 'fill-primary/30' : ''}`} />
                        {label}
                    </Link>
                )
            })}
        </nav>
    )
}
