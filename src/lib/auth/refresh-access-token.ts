
import axios from "axios";
import { useUserStore } from "@/store/userStore";
import { retryRequest } from "@/lib/auth/retry-request";
import { queryClient } from "@/lib/query-client";
import { homeDataSchema } from "@/schemas/user/homeData";

let refreshPromise: Promise<string> | null = null
let isLoggingOut = false
let isSessionExpired = false

let refreshRecoveryFailed = false

export const isRefreshRecoveryFailed = () => {
    return refreshRecoveryFailed || sessionStorage.getItem('refreshRecoveryFailed') === 'true'
}


export const setLogoutInProgress = (value: boolean) => {
    isLoggingOut = value
}



const PENDING_KEY = 'pending_refresh'
const PENDING_MS = 30_000 // 서버가 앞선 결과를 보관하는 시간

// 답을 받기 전에 새로고침하면 서버는 토큰을 바꿨는데 브라우저에는 예전 토큰만 남는다.
// 그때 같은 ID로 다시 보내면 서버가 앞선 결과를 돌려주므로, 답을 받을 때까지 ID를 적어 둔다.
const getRequestId = () => {
    const [savedId, savedAt] = (localStorage.getItem(PENDING_KEY) ?? '').split('|')
    if (savedId && Date.now() - Number(savedAt) < PENDING_MS) return savedId

    const requestId = crypto.randomUUID()
    localStorage.setItem(PENDING_KEY, `${requestId}|${Date.now()}`)
    return requestId
}

// withHome이면 첫 화면에 필요한 사용자 정보와 오늘 식단도 함께 받아 캐시에 넣는다
export const refreshAccessToken = (withHome = false): Promise<string> => {
    if (isLoggingOut) {
        return Promise.reject(new Error('progressing logout'))
    }
    if (refreshPromise) {
        return refreshPromise
    }

    const requestId = getRequestId()

    refreshPromise = retryRequest(() => axios.post('/api/refresh', withHome ? { withHome } : null, {
        headers: {
            'Idempotency-Key': requestId
        }, timeout: 3000
    }), 4
    ).then(res => {
        localStorage.removeItem(PENDING_KEY)
        if (isLoggingOut) {
            throw new Error('progressing logout')
        }
        const token = res.data.accessToken
        if (typeof token !== 'string' || !token) {
            throw new Error('there is no accessToken')
        }
        // 토큰을 넣으면 화면이 데이터를 요청하므로 캐시부터 채운다
        const home = homeDataSchema.safeParse(res.data.home)
        if (home.success) {
            const { user, todayMeal } = home.data
            queryClient.setQueryData(['user'], user)
            queryClient.setQueryData(['todayMeal', user._id], todayMeal)
        }
        useUserStore.getState().setUserAccessToken(token)
        refreshRecoveryFailed = false
        sessionStorage.removeItem('refreshRecoveryFailed')
        return token
    }).catch(err => {
        const status = axios.isAxiosError(err) ? err.response?.status : undefined

        if (status === 401) {
            localStorage.removeItem(PENDING_KEY)
            refreshRecoveryFailed = false
            sessionStorage.removeItem('refreshRecoveryFailed')
            throw err
        }
        
        refreshRecoveryFailed = true
        sessionStorage.setItem('refreshRecoveryFailed', 'true')
        throw err
    }).finally(() => {
        refreshPromise = null
    })

    return refreshPromise
}

export const handleAuthExpired = () => {
    if (isLoggingOut || isSessionExpired) return

    isSessionExpired = true
    useUserStore.getState().clearUser()

    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
        window.location.replace('/')
    }
}