'use client'

import { AiSearchHistory } from "@/types/ai"

interface AiSearchChipsProps {
    histories: AiSearchHistory[]
    onSelect: (id: string) => void
    onOpenAll: () => void
}


export function AiSearchHistoryChips({ histories, onSelect, onOpenAll }: AiSearchChipsProps) {
    if (histories.length === 0) return null

    const visibleHistories = histories.slice(0, 3)
    const hiddenCount = histories.length - visibleHistories.length

    return (
        <div className="-mx-5 min-w-0">
            <div className="flex items-center gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none]">
                <button
                    type="button"
                    onClick={onOpenAll}
                    className="min-h-11 shrink-0 cursor-pointer px-1 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
                >
                    최근 검색
                </button>

                {visibleHistories.map(history => (
                    <button
                        key={history._id}
                        type="button"
                        onClick={() => onSelect(history._id)}
                        className="min-h-11 max-w-44 shrink-0 cursor-pointer truncate rounded-full bg-card px-4 text-sm font-semibold transition-colors hover:bg-muted"
                    >
                        {history.prompt}
                    </button>
                ))}

                {hiddenCount > 0 && (
                    <button
                        type="button"
                        onClick={onOpenAll}
                        className="min-h-11 shrink-0 cursor-pointer rounded-full bg-card px-4 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted"
                    >
                        +{hiddenCount}
                    </button>
                )}
            </div>
        </div>
    )
}