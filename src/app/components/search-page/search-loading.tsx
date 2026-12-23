import { AiBubble } from "@/app/components/search-page/ai-bubble";

export function SearchLoading() {
    return (
        <AiBubble>
            <div className="flex min-h-6 items-center gap-1.5">
                <span className="size-2 animate-bounce rounded-full bg-primary motion-reduce:animate-none" />
                <span className="size-2 animate-bounce rounded-full bg-primary [animation-delay:0.15s] motion-reduce:animate-none" />
                <span className="size-2 animate-bounce rounded-full bg-primary [animation-delay:0.3s] motion-reduce:animate-none" />
                <p className="ml-1.5">Fuelly AI가 분석하고 있어요</p>
            </div>
        </AiBubble>
    )
}
