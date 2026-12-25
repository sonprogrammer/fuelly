// 요리사 모자를 쓴 로봇. lucide 아이콘과 같은 24칸, 선 굵기 2로 그렸다.
export function AiChefIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
            <path d="M7.5 11V8.7a2.7 2.7 0 0 1 .3-5.2 5.2 5.2 0 0 1 8.4 0 2.7 2.7 0 0 1 .3 5.2V11" />
            <rect x="5" y="11" width="14" height="10.5" rx="3" />
            <path d="M9.5 15.5V17M14.5 15.5V17M2 15.5v2M22 15.5v2" />
        </svg>
    )
}
