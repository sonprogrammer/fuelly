interface RingProps {
    radius: number
    percent: number
    className: string
}

// viewBox="0 0 160 160"인 svg 안에서 쓴다
export function Ring({ radius, percent, className }: RingProps) {
    return (
        <g className={className} fill="none" stroke="currentColor" strokeWidth={17} strokeLinecap="round">
            <circle cx={80} cy={80} r={radius} opacity={0.16} />
            <circle
                cx={80}
                cy={80}
                r={radius}
                pathLength={100}
                strokeDasharray={`${Math.min(100, percent)} 200`}
                opacity={percent > 0 ? 1 : 0}
                className="transition-[stroke-dasharray] duration-700 motion-reduce:transition-none"
            />
        </g>
    )
}
