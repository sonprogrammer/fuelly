import type { QueryClient } from '@tanstack/react-query'

// 하트 요청의 mutationKey는 모두 이 값으로 시작한다
export const HEART_KEY = 'heart'

// 하트 요청이 끝날 때마다 부르면, 마지막 요청이 끝났을 때만 즐겨찾기 목록을 새로 불러온다.
// 처리 중에 불러오면 서버에 아직 반영되지 않은 하트가 잠깐 되돌아가 보인다.
export function refetchSavedFoods(queryClient: QueryClient, userId?: string) {
    // 지금 끝나는 요청도 아직 처리 중으로 세기 때문에 1이면 마지막이다
    if (queryClient.isMutating({ mutationKey: [HEART_KEY] }) === 1) {
        queryClient.invalidateQueries({ queryKey: ['savedFoods', userId] })
    }
}
