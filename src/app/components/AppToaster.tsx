'use client'

import { getRepeatedToastIds } from '@/lib/repeated-toast'
import { useLayoutEffect } from 'react'
import toast, { Toaster, useToasterStore } from 'react-hot-toast'

export default function AppToaster() {
    const { toasts } = useToasterStore()

    // 버튼을 여러 번 눌러 같은 알림이 쌓이면 화면에 그려지기 전에 새것만 남긴다
    useLayoutEffect(() => {
        getRepeatedToastIds(toasts).forEach(id => toast.remove(id))
    }, [toasts])

    return (
        <Toaster
            position="top-center"
            reverseOrder={false}
            toastOptions={{
                style: {
                    background: 'var(--foreground)',
                    color: 'var(--card)',
                    borderRadius: 18,
                    padding: '10px 16px',
                    fontWeight: 600,
                },
            }}
        />
    )
}
