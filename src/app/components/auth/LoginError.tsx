'use client'

import { Button } from "@/components/ui/button"
import { useState } from 'react'
import { useUserStore } from '@/store/userStore'
import axios from 'axios'
import toast from 'react-hot-toast'
import Image from 'next/image'

export function LoginError({ requiresRelogin }: { requiresRelogin: boolean }) {
    const [isPending, setIsPending] = useState(false)

    const handleRelogin = async () => {
        if (isPending) return

        setIsPending(true)

        try {
            await axios.post('/api/clear-refresh')
            useUserStore.getState().clearUser()
            sessionStorage.removeItem('refreshRecoveryFailed')
            window.location.replace('/')
        } catch (err) {
            console.error('쿠키 삭제 실패', err)
            toast.error('연결을 확인한 후 다시 시도해 주세요.')
            setIsPending(false)
        }
    }
    return (
        <div className="fixed inset-0 z-100 flex flex-col items-center justify-center gap-2 bg-background px-5 text-center">
            <Image src="/fuelly-logo.png" width={224} height={224} alt="" className="mb-2 size-28 object-contain" />
            <p className='text-title font-bold tracking-tight'>{requiresRelogin ? '로그인 상태를 복구하지 못했습니다.' : '일시적으로 연결에 문제가 발생했습니다.'}</p>
            <p className="text-muted-foreground">
                {requiresRelogin ? <span>다시 로그인해 주세요.</span>  : <span className='animate-pulse'>자동으로 연결을 다시 확인하고 있습니다.</span>}
            </p>
            {requiresRelogin && (
                <Button
                    onClick={handleRelogin}
                    disabled={isPending}
                    className="mt-4"
                >
                    {isPending ? '처리 중...' : '다시 로그인'}
                </Button>
            )}
        </div>
    )
}