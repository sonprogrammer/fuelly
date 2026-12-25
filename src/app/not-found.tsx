import { Button } from "@/components/ui/button"
import Link from "next/link"
import {  Home } from "lucide-react"
import BackBtn from "@/app/components/BackBtn"
import localFont from "next/font/local"

// 주아(OFL)에서 아래 404와 제목에 쓰는 글자만 담은 파일이다. 문구를 바꾸면 글꼴 파일도 다시 만들어야 한다.
// preload를 켜 두면 다른 모든 화면에서도 이 글꼴을 미리 받는다.
const titleFont = localFont({ src: "./fonts/jua-not-found.woff2", weight: "400", preload: false })

export default function NotFound() {
    return (
        <main className="mx-auto flex min-h-full w-full max-w-[440px] flex-col items-center justify-center px-5 py-10 text-center">
            {/* 움직이는 그림이라 "동작 줄이기"에서는 멈춘 그림으로 바꾼다 */}
            <picture>
                <source srcSet="/fuelly-dizzy-still.webp" media="(prefers-reduced-motion: reduce)" />
                <img
                    src="/fuelly-dizzy.webp"
                    alt=""
                    width={421}
                    height={415}
                    fetchPriority="high"
                    className="h-auto w-48"
                />
            </picture>

            <p className={`${titleFont.className} mt-1 text-[56px] leading-[1.1] text-primary-text`}>404</p>
            <h1 className={`${titleFont.className} mt-1 text-title`}>
                앗, 길을 잃었어요
            </h1>

            <p className="mt-2 text-muted-foreground">
                요청한 페이지를 찾을 수 없어요.
                <br />
                주소를 다시 확인해 주세요.
            </p>

            <div className="mt-8 flex w-full max-w-sm gap-3">
                <Button asChild className="flex-1">
                    <Link
                    href="/"
                >
                    <Home />
                    홈으로
                </Link>
                </Button>

                <BackBtn />
            </div>
        </main>
    )
}
