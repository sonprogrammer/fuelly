import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import {  Home } from "lucide-react"
import BackBtn from "@/app/components/BackBtn"

export default function NotFound() {
    return (
        <main className="min-h-dvh bg-background px-5 py-8 text-foreground">
            <div className="mx-auto flex min-h-[calc(100dvh-64px)] w-full max-w-lg flex-col items-center justify-center text-center">
                <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-secondary">
                    <Image
                        src="/fuelly-logo.png"
                        alt="Fuelly"
                        width={72}
                        height={72}
                        className="h-18 w-18"
                        priority
                    />
                </div>

                <p className="text-sm font-bold tracking-[0.25em] text-primary-text">
                    FUELLY
                </p>

                <h1 className="mt-4 text-7xl font-black tracking-tight text-foreground">
                    404
                </h1>

                <h2 className="mt-4 text-xl font-bold text-foreground">
                    이 페이지는 식단에서 빠졌나 봐요
                </h2>

                <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                    요청한 페이지를 찾을 수 없어요.
                    <br />
                    주소가 잘못되었거나 페이지가 이동되었을 수 있어요.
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

                <div className="mt-10 h-px w-full max-w-xs bg-linear-to-r from-transparent via-border to-transparent" />

                <p className="mt-4 text-xs text-muted-foreground">
                    Eat better, every day.
                </p>
            </div>
        </main>
    )
}