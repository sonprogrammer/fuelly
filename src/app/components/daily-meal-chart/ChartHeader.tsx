import { ChartHeaderProps } from "./types"

export function ChartHeader({ metric, summaries, onMetricChange }: ChartHeaderProps) {
    return (
        <div role="group" aria-label="그래프로 볼 항목" className="mt-4 grid grid-cols-2 gap-2">
            {summaries.map(({ key, label, average, unit, percentage, barColor }) => (
                <button
                    key={key}
                    type="button"
                    aria-pressed={metric === key}
                    onClick={() => onMetricChange(key)}
                    style={metric === key ? { borderColor: barColor } : undefined}
                    className={`cursor-pointer rounded-control border-[3px] px-3 py-3 text-left min-[375px]:px-3.5 transition-colors ${metric === key
                        ? "bg-card"
                        : "border-transparent bg-background hover:bg-muted"
                        }`}
                >
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
                        <i className="size-2.5 rounded-full" style={{ background: barColor }} />
                        {label}
                    </span>
                    <span className="mt-0.5 flex flex-wrap items-baseline gap-x-0.5 min-[375px]:gap-x-1">
                        <strong className="text-[22px] font-extrabold min-[375px]:text-[26px] leading-tight tracking-tight">
                            {average.toLocaleString()}
                        </strong>
                        <span className="text-sm font-bold min-[375px]:text-base">{unit}</span>
                    </span>
                    <span className="block text-sm text-muted-foreground">
                        목표의{" "}
                        <span className={`font-semibold ${key === "calorie" && percentage > 100 ? "text-destructive" : "text-primary-text"}`}>
                            {percentage}%
                        </span>
                    </span>
                </button>
            ))}
        </div>
    )
}
