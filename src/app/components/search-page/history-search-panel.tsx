'use client'

import { createPortal } from 'react-dom'
import type { AiSearchHistory } from '@/types/ai'
import { Trash2, X } from 'lucide-react'

interface AiSearchHistoryPanelProps {
    histories: AiSearchHistory[]
    isLoading: boolean
    isDeleting: boolean
    onDelete: (id: string) => void
    onSelect: (id: string) => void
    open: boolean
    onClose: () => void
}

export function AiSearchHistoryPanel({ histories, isLoading, isDeleting, onDelete, onSelect, open, onClose }: AiSearchHistoryPanelProps) {
    if (!open || typeof document === 'undefined') return null

    const container = document.getElementById('page-overlay-root')
    if (!container) return null

    return createPortal(
        <div className="pointer-events-auto absolute inset-0">
            <button
                type="button"
                aria-label="검색 기록 닫기"
                onClick={onClose}
                className="absolute inset-0 bg-black/50"
            />

            <aside
                aria-label="최근 AI 검색 기록"
                className="absolute inset-y-0 right-0 flex w-full flex-col bg-card p-5 sm:max-w-sm sm:rounded-l-sheet"
            >
                <div className="mb-4 flex shrink-0 items-center justify-between gap-2">
                    <div>
                        <h2 className="text-xl font-bold tracking-tight">
                            최근 AI 검색
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            최근 10개의 검색 기록입니다
                        </p>
                    </div>

                    <button
                        type="button"
                        aria-label="검색 기록 닫기"
                        onClick={onClose}
                        className="-mr-2 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
                    >
                        <X className="size-6" />
                    </button>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                    {isLoading ? (
                        <div className="flex h-40 items-center justify-center">
                            <div className="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-primary" />
                        </div>
                    ) : histories.length === 0 ? (
                        <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
                            아직 검색 기록이 없습니다
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {histories.map(item => (
                                <div
                                    key={item._id}
                                    className="flex items-center gap-1 rounded-[22px] bg-background pr-2 transition-colors hover:bg-muted"
                                >
                                    <button
                                        type="button"
                                        onClick={() => {
                                            onSelect(item._id)
                                            onClose()
                                        }}
                                        className="min-h-16 min-w-0 flex-1 cursor-pointer py-3 pl-4 text-left"
                                    >
                                        <p className="truncate font-semibold">
                                            {item.prompt}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {new Date(item.createdAt).toLocaleString('ko-KR')}
                                        </p>
                                    </button>

                                    <button
                                        type="button"
                                        aria-label={`${item.prompt} 기록 삭제`}
                                        disabled={isDeleting}
                                        onClick={() => onDelete(item._id)}
                                        className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <Trash2 className="size-5" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </aside>
        </div>,
        container
    )
}