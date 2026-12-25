'use client'

import { useEffect, useRef, useState } from 'react'

const LAST_LOADING_KEY = 'last_loading_ms'
// 지난 기록이 없을 때 예상하는 시간. globals.css의 --animate-loading-bar는 이 시간에 90%까지 찬다.
const DEFAULT_MS = 2000
const MAX_MS = 5000
const FILL_MS = 200
// 이보다 빨리 끝나면 바를 채우지 않고 바로 들어간다
const BRIEF_MS = 300

interface LoadingProps {
  isDone: boolean
  description?: string
}

// 서버가 언제 답할지 알 수 없어서, 바는 지난번에 걸린 시간에 맞춰 채우는 예상값이다
export default function Loading({ isDone, description = '사용자 정보를 불러오고 있습니다...' }: LoadingProps) {
  const barRef = useRef<HTMLSpanElement>(null)
  const shownAtRef = useRef(0)
  const [isHidden, setIsHidden] = useState(false)

  useEffect(() => {
    // 바는 앱 코드가 켜지기 전부터 움직이므로, 그동안 지난 시간도 더한다
    const animation = barRef.current?.getAnimations()[0]
    shownAtRef.current = performance.now() - Number(animation?.currentTime ?? 0)

    const lastMs = Number(localStorage.getItem(LAST_LOADING_KEY))
    if (lastMs > 0) animation?.updatePlaybackRate(DEFAULT_MS / lastMs)
  }, [])

  useEffect(() => {
    if (!isDone) return

    const shownMs = performance.now() - shownAtRef.current
    const isBrief = shownMs < BRIEF_MS
    if (!isBrief) {
      localStorage.setItem(LAST_LOADING_KEY, String(Math.round(Math.min(shownMs, MAX_MS))))
      barRef.current?.animate({ transform: 'none' }, { duration: FILL_MS, easing: 'ease-out', fill: 'forwards' })
    }

    const timer = setTimeout(() => setIsHidden(true), isBrief ? 0 : FILL_MS)
    return () => clearTimeout(timer)
  }, [isDone])

  if (isHidden) return null

  return (
    <div role="status" className="fixed inset-0 z-100 flex flex-col items-center justify-center gap-4 bg-background">
      {/* 움직이는 그림이라 "동작 줄이기"에서는 멈춘 그림으로 바꾼다 */}
      <picture>
        <source srcSet="/fuelly-run-still.webp" media="(prefers-reduced-motion: reduce)" />
        <img src="/fuelly-run.webp" alt="" width={446} height={419} fetchPriority="high" className="h-auto w-36" />
      </picture>
      <p className="text-sm font-semibold text-muted-foreground">{description}</p>
      <span aria-hidden="true" className="h-1.5 w-40 overflow-hidden rounded-full bg-primary/16 motion-reduce:hidden">
        <span ref={barRef} className="block h-full animate-loading-bar rounded-full bg-primary" />
      </span>
    </div>
  );
}
