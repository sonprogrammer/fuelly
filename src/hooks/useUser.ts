import { axiosInstance } from '@/lib/axios'
import { retryRequest } from '@/lib/auth/retry-request'
import { getUserResSchema } from '@/schemas/user/userInfo/getUser'
import { useUserStore } from '@/store/userStore'
import { queryOptions, useQuery } from '@tanstack/react-query'

const getUser = async (signal: AbortSignal) => {
    const res = await retryRequest(() => axiosInstance.get<unknown>('/me', { signal }))
    return getUserResSchema.parse(res.data).user
}

export const userQueryOptions = queryOptions({
    queryKey: ['user'],
    queryFn: ({ signal }) => getUser(signal),
    staleTime: 1000 * 60 * 10,
    retry: false // 다시 시도할지 retryRequest가 정한다
})

// 로그인한 사용자.  아직 받지 못했으면 null
export function useUser() {
    const isLoggedIn = useUserStore(state => !!state.userAccessToken)
    const { data } = useQuery({ ...userQueryOptions, enabled: isLoggedIn })
    return data ?? null
}
