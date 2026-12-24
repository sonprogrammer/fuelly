'use client'

import { Button } from "@/components/ui/button"
import { LandingHero } from '@/app/components/LandingHero'
import { TermBottomSheet } from '@/app/components/term-bottomsheet'
import { useAgreementStore } from '@/store/agreementsStore'
import { ChevronRight } from 'lucide-react'
import localFont from 'next/font/local'

// 주아(OFL)에서 아래 제목에 쓰는 글자만 담은 파일이다. 제목을 바꾸면 글꼴 파일도 다시 만들어야 한다.
const titleFont = localFont({ src: '../fonts/jua-title.woff2', weight: '400' })

export function LoginSection() {

    const termOpen = useAgreementStore(state => state.termOpen)

    const handleKakaoLogin = () => {
        if (!window.Kakao.isInitialized()) return


        window.Kakao.Auth.authorize({
            redirectUri: `${window.location.origin}/callback`,
            throughTalk: false
        })
    }

    return (
        <>
            <section data-hero className="relative flex min-h-full flex-col bg-header min-[900px]:justify-center min-[900px]:py-8">
                <LandingHero />

                {/* 데스크톱에서는 달리는 장면 위에 뜬 카드. 오른쪽 끝을 상단 메뉴와 맞춘다 */}
                <div className="relative -mt-7 rounded-t-sheet bg-card px-6 pb-[max(16px,env(safe-area-inset-bottom))] pt-8 dark:bg-background min-[900px]:mb-16 min-[900px]:ml-auto min-[900px]:mr-[max(24px,calc((100%-1040px)/2))] min-[900px]:mt-0 min-[900px]:w-[min(42%,440px)] min-[900px]:rounded-[32px] min-[900px]:px-9 min-[900px]:pb-5 min-[900px]:pt-10 min-[900px]:shadow-2xl">
                    <div className="mx-auto w-full max-w-[440px]">
                        <h1 className={`${titleFont.className} text-[clamp(1.9375rem,2.8vw,2.375rem)] leading-[1.35]`}>
                            맛있게 드세요<br />
                            <span className="text-primary-text">칼로리</span>는 저희가 셀게요
                        </h1>

                        <p className="mt-2.5 text-[17px] text-muted-foreground">
                            오늘 더 먹어도 되는 양을 바로 알려드려요.
                        </p>

                        <div className="mt-8 grid gap-2.5">
                            <Button
                                onClick={handleKakaoLogin}
                                className="w-full bg-[#FEE500] text-[#191919] hover:bg-[#FEE500]/85"
                            >
                                {/* 카카오 공식 로그인 버튼의 심볼. 디자인 가이드에 따라 모양과 비율을 바꾸지 않는다 */}
                                <svg viewBox="27 16.5 13 13" aria-hidden="true" className="size-4 fill-current">
                                    <path d="m33.501 16.5225c-3.5788 0-6.4785 2.4812-6.4785 5.5416 0 1.9671 1.1994 3.6955 3.0067 4.6782l-.6111 2.469c-.0227.0737-.0049.1527.0438.2071.0356.0386.0842.0596.1312.0596.0406 0 .0811-.014.1151-.0439l2.6258-1.9197c.3777.0579.7667.0895 1.1654.0895 3.5773 0 6.4786-2.4813 6.4786-5.5416s-2.8997-5.5398-6.477-5.5398z" />
                                </svg>
                                카카오로 시작하기
                            </Button>
                            <Button asChild className="w-full">
                                <a href="/login">로그인</a>
                            </Button>
                        </div>

                        <a
                            href="/signup"
                            className="mt-5 flex min-h-14 items-center justify-between border-t font-semibold text-muted-foreground"
                        >
                            처음 오셨나요?
                            <span className="flex items-center gap-0.5 font-bold text-primary-text">
                                회원가입
                                <ChevronRight aria-hidden="true" className="size-5" />
                            </span>
                        </a>
                    </div>
                </div>
            </section>

            <TermBottomSheet open={termOpen} />

        </>
    )
}