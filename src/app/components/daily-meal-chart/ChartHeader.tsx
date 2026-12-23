import { ChartHeaderProps } from "./types"

export function ChartHeader({ metric, average, target, unit, percentage, onMetricChange }: ChartHeaderProps) {
    return (
        <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
                <p className="text-xs font-medium text-muted-foreground">
                    평균 섭취량
                </p>

                <div className="mt-1 flex items-end gap-2">
                    <strong className="text-3xl font-bold text-foreground">
                        {average.toLocaleString()}
                    </strong>

                    <span className="pb-1 text-sm font-medium text-muted-foreground">
                        {unit}
                    </span>
                </div>

                <p className="mt-1 text-xs text-muted-foreground">
                    목표 {target.toLocaleString()}
                    {unit} 대비{" "}
                    <span className={percentage > 100 ? "font-semibold text-destructive" : "font-semibold text-primary-text"}>
                        {percentage}%
                    </span>
                </p>
            </div>

            <div className="flex w-fit rounded-2xl bg-muted p-1">
                <button
                    type="button"
                    onClick={() => onMetricChange("calorie")}
                    className={`min-h-11 rounded-xl px-4 text-sm font-semibold transition-all ${metric === "calorie"
                            ? "bg-card text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                >
                    칼로리
                </button>

                <button
                    type="button"
                    onClick={() => onMetricChange("protein")}
                    className={`min-h-11 rounded-xl px-4 text-sm font-semibold transition-all ${metric === "protein"
                            ? "bg-card text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                >
                    단백질
                </button>
            </div>
        </div>
    )
}