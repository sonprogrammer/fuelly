'use client'

import { Button } from "@/components/ui/button"
import { LandingHero } from '@/app/components/LandingHero'
import { TermBottomSheet } from '@/app/components/term-bottomsheet'
import { useAgreementStore } from '@/store/agreementsStore'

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
            <section data-hero className="flex min-h-full flex-col bg-header min-[900px]:flex-row">
                <LandingHero />

                <div className="relative -mt-7 flex flex-col justify-center rounded-t-sheet bg-card px-6 dark:bg-background pb-[max(24px,env(safe-area-inset-bottom))] pt-8 min-[900px]:mt-0 min-[900px]:w-[44%] min-[900px]:rounded-t-none min-[900px]:rounded-tl-[36px] min-[900px]:px-8 xl:px-12 min-[900px]:pb-20">
                    <div className="mx-auto w-full max-w-[440px]">
                        <h1 className="text-[clamp(1.6875rem,3.4vw,2.125rem)] font-bold leading-[1.32] tracking-tight">
                            먹은 것만 알려주세요<br />
                            계산은 저희가 할게요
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
                            <Button asChild variant="secondary" className="w-full">
                                <a href="/login">닉네임으로 로그인</a>
                            </Button>
                            <a
                                href="/signup"
                                className="flex min-h-12 items-center justify-center gap-1 font-semibold text-muted-foreground"
                            >
                                처음 오셨나요? <span className="font-bold text-primary-text underline underline-offset-4">회원가입</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <TermBottomSheet open={termOpen} />

        </>
    )
}