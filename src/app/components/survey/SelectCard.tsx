import { Check } from "lucide-react"

interface SelectCardProps {
    selected: boolean
    title: string
    description?: string
    onClick: () => void
}

export function SelectCard({ selected, title, description, onClick }: SelectCardProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`flex w-full items-center justify-between rounded-2xl border px-4 py-4 text-left transition-all ${selected ? "border-primary bg-secondary" : "border-border bg-muted hover:border-border"}`}
        >
            <div>
                <p className={`text-sm font-semibold ${selected ? "text-primary-text" : "text-foreground"}`}>{title}</p>
                {description && <p className="mt-1 text-xs text-muted-foreground">{description}</p>}
            </div>
            <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${selected ? "border-primary bg-primary" : "border-input"}`}>
                {selected && <Check className="h-3 w-3 text-primary-foreground" />}
            </div>
        </button>
    )
}