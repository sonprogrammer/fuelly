'use client'

import { RotateCcw } from 'lucide-react'
import { useDeleteAiPreference } from '@/hooks/useDeleteAiPreference'
import { useState } from 'react'
import { ConfirmModalComponent } from '@/app/components/ConfirmModalComponent'

interface AiSettingResetBtnProps{
    disabled: boolean
}

export function AiSettingResetBtn({disabled}: AiSettingResetBtnProps) {
    const [modalOpen, setModalOpen] = useState(false)
    const { mutate: resetAiPreference, isPending } = useDeleteAiPreference()

    const handleClickResetBtn = () => {
        setModalOpen(true)
    }

    const handleReset = () => {
        
        resetAiPreference(undefined, {
            onSuccess: () => {
                setModalOpen(false)
                console.log('clicke')
            },
            onError: (error) => {
                console.log('error', error)
            }
        })
    }

    return (
        <>
            <button
                type="button"
                onClick={handleClickResetBtn}
                disabled={isPending || disabled}
                className="mx-auto mt-1 flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-muted-foreground transition hover:text-destructive disabled:cursor-not-allowed! disabled:opacity-50 disabled:hover:text-muted-foreground"
            >
                <RotateCcw className={`h-4 w-4 ${isPending ? 'animate-spin' : ''}`} />
                {isPending ? '초기화 중...' : 'AI 맞춤 설정 초기화'}
            </button>

            {modalOpen && (
                <ConfirmModalComponent
                    image="/fuelly-expert.webp"
                    confirmLabel="초기화"
                    pendingLabel="초기화 중..."
                    title="AI 맞춤 설정 초기화"
                    content="알레르기, 먹지 않는 음식, 선호 음식, 추가 요청사항을 모두 초기화할까요?"
                    onConfirm={handleReset}
                    onClose={() => setModalOpen(false)}
                    isPending={isPending}
                />
            )}
        </>
    )
}