'use client'

import usePushReminder from "@/hooks/usePushReminder"
import Image from "next/image"

const GUIDES = {
    needsInstall: '아이폰은 홈 화면에 추가한 앱에서만 받을 수 있어요. 공유 버튼을 누르고 "홈 화면에 추가"를 선택해주세요.',
    blocked: '알림이 막혀 있어요. 휴대폰이나 브라우저 설정에서 Fuelly 알림을 허용해주세요.'
}

export function HomeReminder() {
    const { status, toggle, isPending } = usePushReminder()

    if (!status || status === 'unsupported') return null

    const isOn = status === 'on'

    return (
        <section className="flex items-center gap-3.5 rounded-card bg-card p-5 shadow-card lg:px-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-food-lemon">
                <Image src="/food/bell.webp" alt="" width={72} height={72} unoptimized className="size-8" />
            </span>
            <div className="min-w-0 flex-1">
                <h2 id="reminder-title" className="text-[17px] font-bold">저녁 알림 받기</h2>
                <p className="text-sm leading-snug text-muted-foreground">
                    {status === 'needsInstall' || status === 'blocked'
                        ? GUIDES[status]
                        : '기록이 없거나 단백질이 모자란 날, 저녁 8시쯤 알려드려요'}
                </p>
            </div>
            {(status === 'on' || status === 'off') && (
                <button
                    type="button"
                    role="switch"
                    aria-checked={isOn}
                    aria-labelledby="reminder-title"
                    disabled={isPending}
                    onClick={() => toggle()}
                    className="-m-1.5 shrink-0 cursor-pointer p-1.5 disabled:cursor-wait disabled:opacity-60"
                >
                    <span className={`block h-8 w-[52px] rounded-full p-1 transition-colors ${isOn ? 'bg-primary' : 'bg-input'}`}>
                        <span className={`block size-6 rounded-full bg-white shadow-sm transition-transform motion-reduce:transition-none ${isOn ? 'translate-x-5' : ''}`} />
                    </span>
                </button>
            )}
        </section>
    )
}
