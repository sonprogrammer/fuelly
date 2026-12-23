import { TooltipProps } from "./types"
import { format, parseISO } from "date-fns"

export function NutritionTooltip({ active, payload, label, unit }: TooltipProps) {
    if (!active || !payload || payload.length === 0 || !label) {
        return null
    }

    const value = payload[0]?.value

    const formattedDate = format(parseISO(label), "yyyy년 M월 d일")

    return (
        <div className="rounded-2xl bg-foreground px-4 py-2.5 text-card">
            <p className="text-xs opacity-80">
                {formattedDate}
            </p>

            <p className="font-bold">
                {value?.toLocaleString()}
                {unit}
            </p>
        </div>
    )
}