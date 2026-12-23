'use client'

import { Button } from "@/components/ui/button"
import { LandingHero } from '@/app/components/LandingHero'
import { TermBottomSheet } from '@/app/components/term-bottomsheet'
import { useAgreementStore } from '@/store/agreementsStore'
import { MessageCircle } from 'lucide-react'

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

                <div className="relative -mt-7 flex flex-col justify-center rounded-t-sheet bg-card px-6 dark:bg-background pb-6 pt-8 min-[900px]:mt-0 min-[900px]:w-[44%] min-[900px]:rounded-t-none min-[900px]:rounded-tl-[36px] min-[900px]:px-8 xl:px-12 min-[900px]:pb-20">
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
                                <MessageCircle className="fill-current" />
                                카카오로 시작하기
                            </Button>
                            <Button asChild variant="secondary" className="w-full">
                                <a href="/signup">닉네임으로 가입하기</a>
                            </Button>
                            <a
                                href="/login"
                                className="flex min-h-12 items-center justify-center gap-1 font-semibold text-muted-foreground"
                            >
                                이미 쓰고 있어요, <span className="font-bold text-primary-text">로그인</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <TermBottomSheet open={termOpen} />

        </>
    )
}