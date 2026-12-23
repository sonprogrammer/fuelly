'use client'

import { Button } from "@/components/ui/button"
import { TermBottomSheet } from '@/app/components/term-bottomsheet'
import { useAgreementStore } from '@/store/agreementsStore'
import { MoveRight } from 'lucide-react'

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
            <section className="h-full flex flex-col justify-center items-center text-center px-6 bg-background">
                <div className="max-w-md w-full flex flex-col items-center">

                    <p className="text-sm font-medium tracking-widest text-primary-text uppercase mb-8 animate-bounce">FUELLY</p>

                    <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-4">
                        건강한 식단,<br />
                        <span className="text-primary-text">쉽게 시작하세요</span>
                    </h1>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-10 max-w-xs">
                        맞춤 영양 목표와 AI 식단 추천으로<br />
                        체계적인 식단 관리를 시작해보세요
                    </p>

                    <div className="flex flex-col gap-3 w-full max-w-xs">
                        <Button asChild className="w-full">
                            <a
                            href="/signup"
                        >
                            지금 시작하기
                            <MoveRight />
                        </a>
                        </Button>

                        <Button asChild variant="secondary" className="w-full">
                            <a
                            href="/login"
                        >
                            로그인
                        </a>
                        </Button>
                        <Button
                            onClick={handleKakaoLogin}
                            className="mt-3 w-full bg-[#FEE500] text-[#191919] hover:bg-[#FEE500]/85"
                        >
                            카카오로 시작하기
                        </Button>
                    </div>

                    <div className="flex items-center gap-6 mt-12 text-xs text-muted-foreground">
                        <span>AI 식단 추천</span>
                        <span className="w-px h-3 bg-border inline-block" />
                        <span>영양 목표 관리</span>
                        <span className="w-px h-3 bg-border inline-block" />
                        <span>즐겨찾기</span>
                    </div>
                </div>
            </section>

            <TermBottomSheet open={termOpen} />

        </>
    )
}