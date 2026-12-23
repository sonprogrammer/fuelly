'use client'

import { Loader2 } from 'lucide-react'
import Image from 'next/image'



export function SubmitLoading() {
    return (
        <section
            role="status"
            aria-live="polite"
            className="flex w-full flex-1 flex-col items-center justify-center px-5 py-10 text-center"
        >
            <Image
                src="/fuelly-logo.png"
                alt="Fuelly 로고"
                width={320}
                height={320}
                className="size-40 object-contain"
            />
            <h2 className="mt-5 text-title font-bold tracking-tight">
                시작할 준비가 되었어요
            </h2>
            <p className="mt-2 text-muted-foreground">
                입력하신 정보가 저장되었어요.
                <br />
                Fuelly와 함께 나에게 맞는 식단을 시작해보세요.
            </p>
            <div className="mt-8 flex min-h-11 items-center gap-2 rounded-full bg-secondary px-5 text-sm font-semibold text-secondary-foreground">
                <Loader2
                    className="size-4 animate-spin motion-reduce:animate-none"
                    aria-hidden="true"
                />
                홈으로 이동하고 있어요
            </div>
        </section>
    )
}
