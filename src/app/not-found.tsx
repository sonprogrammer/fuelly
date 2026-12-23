import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import {  Home } from "lucide-react"
import BackBtn from "@/app/components/BackBtn"

export default function NotFound() {
    return (
        <main className="mx-auto flex min-h-full w-full max-w-[440px] flex-col items-center justify-center px-5 py-10 text-center">
            <Image
                src="/fuelly-logo.png"
                alt=""
                width={288}
                height={288}
                className="size-36 object-contain"
                priority
            />

            <p className="mt-4 font-bold text-primary-text">404</p>
            <h1 className="mt-1 text-title font-bold tracking-tight">
                이 페이지는<br />식단에서 빠졌나 봐요
            </h1>

            <p className="mt-2 text-muted-foreground">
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
        </main>
    )
}
