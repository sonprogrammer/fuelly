'use client'

import { useEffect, useState } from 'react'
import { useUserStore } from '@/store/userStore'
import axios from 'axios'
import { queryClient } from '@/lib/query-client'
import { userQueryOptions } from '@/hooks/useUser'
import { handleAuthExpired, isRefreshRecoveryFailed, refreshAccessToken } from '@/lib/auth/refresh-access-token'
import toast from 'react-hot-toast'
import { LoginError } from '@/app/components/auth/LoginError'

type AuthStatus = 'checking' | 'authenticated' | 'error'


export default function ProtectUser({ children }: { children: React.ReactNode }) {
    const [status, setStatus] = useState<AuthStatus>('checking')
    const [retryCount, setRetryCount] = useState(0)


    useEffect(() => {
        let active = true
        const initToken = async () => {
            if (isRefreshRecoveryFailed()) {
                setStatus('error')
                return
            }
            try {
                if (!useUserStore.getState().userAccessToken) {
                    await refreshAccessToken(true)
                }
                // 토큰과 함께 받지 못했으면 따로 받는다
                if (!queryClient.getQueryData(userQueryOptions.queryKey)) {
                    await queryClient.fetchQuery(userQueryOptions)
                }
                if (active) setStatus('authenticated')

            } catch (err) {
                if (!active) return
                const status = axios.isAxiosError(err) ? err.response?.status : undefined

                if (status === 401) {
                    handleAuthExpired()
                    return
                }
                console.error('failed to authenticate', err)
                toast.error('서버 연결 문제 발생 ')
                setStatus('error')

            }
        }
        initToken()
        return () => {
            active = false
        }

    }, [retryCount])

    useEffect(() => {
        if (status !== 'error' || isRefreshRecoveryFailed()) return
        let retrying = false

        const retryAuth = () => {
            if (retrying || !navigator.onLine) return
            retrying = true
            setStatus('checking')
            setRetryCount(prev => prev + 1)
        }

        const handleVisibility = () => {
            if (document.visibilityState === 'visible') {
                retryAuth()
            }
        }
        window.addEventListener('online', retryAuth)
        document.addEventListener('visibilitychange', handleVisibility)
        const timer = window.setTimeout(retryAuth, 10000)

        return () => {
            window.removeEventListener('online', retryAuth)
            document.removeEventListener('visibilitychange', handleVisibility)
            window.clearTimeout(timer)
        }
    }, [status])

    // 다시 연결하는 동안에는 오류 화면을 그대로 둔다
    if (status === 'error' || (status === 'checking' && retryCount > 0)) {
        return <LoginError requiresRelogin={isRefreshRecoveryFailed()} />
    }


    // 데이터를 기다리지 않고 화면부터 보여 준다. 아직 없는 값은 각 화면이 자리만 비워 둔다.
    return <>{children}</>
}
