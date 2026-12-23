'use client'

import { ArrowUp } from "lucide-react"
import { useState } from "react"

interface SearchInputSectionProps {
    onSearch: (prompt: string) => Promise<boolean>
    isAnalyzing: boolean
}

export function SearchInputSection({ onSearch, isAnalyzing }: SearchInputSectionProps) {
    const [inputValue, setInputValue] = useState<string>('')

    const handleSearch = async () => {
        const success = await onSearch(inputValue)

        if (success) {
            setInputValue('')
        }
    }
    return (
        <section>
            <div>
                <div className="flex items-center gap-2 rounded-[22px] border-2 border-transparent bg-card p-1.5 shadow-card transition-colors focus-within:border-ring">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key !== 'Enter' || e.nativeEvent.isComposing) return
                            e.preventDefault()
                            if (!isAnalyzing && inputValue.trim() && inputValue.trim().length <= 100) {
                                handleSearch()
                            }
                        }}
                        aria-label="음식 분석 또는 식단 추천 요청"
                        placeholder="음식이나 원하는 메뉴를 물어보세요"
                        className="h-12 min-w-0 flex-1 text-ellipsis bg-transparent pl-3.5 text-foreground outline-none placeholder:text-muted-foreground"
                    />
                    <button
                        type="button"
                        onClick={handleSearch}
                        disabled={isAnalyzing || !inputValue.trim() || inputValue.trim().length > 100}
                        aria-label={isAnalyzing ? '분석 중' : 'AI 검색'}
                        aria-busy={isAnalyzing}
                        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-all duration-200 enabled:hover:bg-primary/85 enabled:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
                    >
                        {isAnalyzing ? (
                            <div className="flex items-center gap-1" aria-hidden="true">
                                <span className="size-1.5 animate-bounce rounded-full bg-current motion-reduce:animate-none" />
                                <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:0.15s] motion-reduce:animate-none" />
                                <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:0.3s] motion-reduce:animate-none" />
                            </div>
                        ) : (
                            <ArrowUp className="size-5" strokeWidth={2.5} aria-hidden="true" />
                        )}
                    </button>
                </div>
            </div>

        </section>

    )
}