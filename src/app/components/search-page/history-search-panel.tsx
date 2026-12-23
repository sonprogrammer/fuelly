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
                className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-card p-5 shadow-2xl"
            >
                <div className="mb-5 flex shrink-0 items-center justify-between">
                    <div>
                        <h2 className="text-base font-bold text-foreground">
                            최근 AI 검색
                        </h2>
                        <p className="mt-1 text-xs text-muted-foreground">
                            최근 10개의 검색 기록입니다
                        </p>
                    </div>

                    <button
                        type="button"
                        aria-label="검색 기록 닫기"
                        onClick={onClose}
                        className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
                    >
                        <X className="h-5 w-5" />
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
                                    className="flex items-center gap-2 rounded-xl border border-border p-3 hover:bg-muted"
                                >
                                    <button
                                        type="button"
                                        onClick={() => {
                                            onSelect(item._id)
                                            onClose()
                                        }}
                                        className="min-w-0 flex-1 text-left"
                                    >
                                        <p className="truncate text-sm font-medium text-foreground">
                                            {item.prompt}
                                        </p>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            {new Date(item.createdAt).toLocaleString('ko-KR')}
                                        </p>
                                    </button>

                                    <button
                                        type="button"
                                        aria-label={`${item.prompt} 기록 삭제`}
                                        disabled={isDeleting}
                                        onClick={() => onDelete(item._id)}
                                        className="shrink-0 rounded-lg p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <Trash2 className="h-4 w-4" />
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