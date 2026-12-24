import { cn } from "@/lib/utils"
import { Check } from "lucide-react"
import Image from "next/image"

interface SelectCardProps {
    selected: boolean
    title: string
    description?: string
    image?: string
    tileClassName?: string
    onClick: () => void
    className?: string
}

export function SelectCard({ selected, title, description, image, tileClassName, onClick, className }: SelectCardProps) {
    return (
        <button
            type="button"
            aria-pressed={selected}
            onClick={onClick}
            className={cn(
                "flex w-full cursor-pointer items-center gap-3.5 rounded-card border-[3px] bg-card text-left shadow-card transition-colors",
                image ? "p-3 pr-4" : "min-h-24 px-5",
                selected ? "border-primary bg-secondary" : "border-transparent hover:bg-muted",
                className
            )}
        >
            {image && (
                <span className={cn("grid size-14 shrink-0 place-items-center rounded-[18px]", selected ? "bg-card" : tileClassName)}>
                    <Image src={`/food/${image}.webp`} alt="" width={96} height={96} unoptimized className="size-10" />
                </span>
            )}
            <span className="min-w-0 flex-1">
                <span className={cn("block font-bold", !image && "text-xl", selected && "text-primary-text")}>{title}</span>
                {description && <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{description}</span>}
            </span>
            <span className={cn("grid size-6 shrink-0 place-items-center rounded-full border-2", selected ? "border-primary bg-primary" : "border-input")}>
                {selected && <Check className="size-4 text-primary-foreground" strokeWidth={3} />}
            </span>
        </button>
    )
}
