'use client'

import { queryClient } from "@/lib/query-client"
import { create } from "zustand"

interface UserState{
    clearUser: () => void;
    userAccessToken: string | null;
    setUserAccessToken: (token: string | null ) => void

}

// 토큰은 메모리에만 둔다. 사용자 정보는 서버 상태라 useUser로 읽는다.
export const useUserStore = create<UserState>()((set) => ({
    clearUser: () => {
        set({ userAccessToken: null })
        queryClient.clear()
        if (typeof window !== 'undefined') {
            localStorage.removeItem('message')
            localStorage.removeItem('message_date')
        }
    },
    userAccessToken: null,
    setUserAccessToken: (token: string | null) => set({ userAccessToken: token }),
}))
