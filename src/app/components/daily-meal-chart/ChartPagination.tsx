import { ChevronLeft, ChevronRight } from "lucide-react"

import { ChartPaginationProps } from "./types"

export function ChartPagination({ page, totalPages, isFirst, isLast, onPrevious, onNext }: ChartPaginationProps) {
    return (
        <div className="-mx-2 mt-3 flex items-center justify-between">
            <button
                type="button"
                disabled={isFirst}
                onClick={onPrevious}
                className="flex min-h-11 cursor-pointer items-center gap-1 rounded-full px-3 text-sm font-semibold transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:text-muted-foreground disabled:opacity-50 disabled:hover:bg-transparent"
            >
                <ChevronLeft className="size-5" />
                이전 7일
            </button>

            <span className="text-sm text-muted-foreground">
                {totalPages - page} / {totalPages}
            </span>

            <button
                type="button"
                disabled={isLast}
                onClick={onNext}
                className="flex min-h-11 cursor-pointer items-center gap-1 rounded-full px-3 text-sm font-semibold transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:text-muted-foreground disabled:opacity-50 disabled:hover:bg-transparent"
            >
                다음 7일
                <ChevronRight className="size-5" />
            </button>
        </div>
    )
}
