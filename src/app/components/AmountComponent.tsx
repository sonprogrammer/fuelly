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

    return (
        <div>
            <div className="flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-muted-foreground">
                {icon}
                <span>{name}</span>
                <span className="ml-auto">{percent}%</span>
            </div>

            <p className="flex flex-wrap items-baseline gap-x-1.5">
                <span className="text-[28px] font-extrabold leading-tight tracking-tight sm:text-[34px]">{current.toLocaleString()}</span>
                <span className="whitespace-nowrap text-sm text-muted-foreground">/ {targetGrams.toLocaleString()}{unit}</span>
            </p>

            <p className="text-sm font-semibold">
                {remaining > 0
                    ? <span className="text-muted-foreground">{remaining.toLocaleString()}{unit} 남았어요</span>
                    : <span className="text-destructive">목표 초과 +{Math.abs(remaining).toLocaleString()}{unit}</span>
                }
            </p>
        </div>
    )
}

export default React.memo(AmountComponent);