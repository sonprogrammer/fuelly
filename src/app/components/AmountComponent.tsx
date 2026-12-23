import React from "react";

interface Props {
    name: string;
    currentGrams: number;
    targetGrams: number;
    icon: React.ReactNode
    exceed: number
}

function AmountComponent({ currentGrams, targetGrams, name, icon }: Props) {
    const unit = name.includes("칼로리") ? "kcal" : "g"
    const current = Math.max(0, currentGrams)
    const percent = Math.min(100, Math.round((current / targetGrams) * 100))
    const remaining = targetGrams - currentGrams

    const barColor =
        percent >= 100 ? 'bg-destructive' :
            percent >= 75 ? 'bg-protein' :
                'bg-primary'

    return (
        <div className="rounded-2xl p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {icon}
                    <span className="text-sm font-semibold text-foreground">{name}</span>
                </div>
                <span className="text-xs text-muted-foreground">{percent}%</span>
            </div>

            <div className="flex items-baseline justify-between">
                <span className="text-2xl font-bold text-foreground">
                    {current.toLocaleString()}
                    <span className="text-sm font-normal text-muted-foreground ml-1">{unit}</span>
                </span>
                <span className="text-xs text-muted-foreground">
                    목표 {targetGrams.toLocaleString()}{unit}
                </span>
            </div>

            <div className="w-full bg-muted rounded-full h-2">
                <div
                    className={`h-2 rounded-full transition-all duration-500 ${barColor}`}
                    style={{ width: `${percent}%` }}
                />
            </div>

            <p className="text-xs text-muted-foreground">
                {remaining > 0
                    ? <>남은 {name}: <span className="text-primary-text font-semibold">{remaining.toLocaleString()}{unit}</span></>
                    : <>목표 초과: <span className="text-destructive font-semibold">+{Math.abs(remaining).toLocaleString()}{unit}</span></>
                }
            </p>
        </div>
    )
}

export default React.memo(AmountComponent);