'use client'


import { useUserStore } from '@/store/userStore'
import { LogOut } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { setLogoutInProgress } from '@/lib/auth/refresh-access-token'


export default function LogoutComponent() {
    const userAccessToken = useUserStore(state => state.userAccessToken)
    const clearUser = useUserStore(state => state.clearUser)
    const [isPending, setIsPending] = useState(false)

    const handleLogout = async () => {

        if (isPending) return
        setIsPending(true)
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
            className="-mr-2.5 flex size-11 items-center justify-center rounded-full transition-colors hover:bg-card/25"
            aria-label="로그아웃"
        >
            <LogOut className="size-[22px]" strokeWidth={2.1} aria-hidden="true" />
        </button>
    )
}