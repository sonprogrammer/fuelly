'use client'


import { useUserStore } from '@/store/userStore'
import { useState } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { setLogoutInProgress } from '@/lib/auth/refresh-access-token'
import { turnOffPush } from '@/lib/push/client'


export default function LogoutComponent() {
    const userAccessToken = useUserStore(state => state.userAccessToken)
    const clearUser = useUserStore(state => state.clearUser)
    const [isPending, setIsPending] = useState(false)

    const handleLogout = async () => {

        if (isPending) return
        setIsPending(true)
        // 로그아웃한 기기로는 알림을 보내지 않는다. 실패해도 로그아웃은 계속한다.
        await turnOffPush().catch(err => console.error('알림 끄기 실패', err))
        setLogoutInProgress(true)
        try {
            await axios.post('/api/Logout', {})
            clearUser()
            window.location.replace('/')
        } catch (error) {
            setLogoutInProgress(false)
            setIsPending(false)
            console.error('로그아웃 실패', error)
            toast.error('로그아웃 하지 못했습니다. 다시 시도해주세요')
        }
    }

        if (!userAccessToken) return null

    return (
        <button
            onClick={handleLogout}
            disabled={isPending}
            className="group flex min-h-11 cursor-pointer items-center disabled:cursor-wait disabled:opacity-60"
        >
            <span className="flex h-9 items-center rounded-full bg-header-foreground/10 px-3.5 text-sm font-semibold transition-colors group-hover:bg-header-foreground/20">
                로그아웃
            </span>
        </button>
    )
}