import { hashKey, MutationKey, QueryClient } from '@tanstack/react-query'

// 같은 대상(variables)의 요청이 아직 처리 중인지 확인한다
export function isSameMutationRunning(queryClient: QueryClient, mutationKey: MutationKey, variables: unknown) {
    return queryClient.isMutating({
        mutationKey,
        predicate: ({ state }) => hashKey([state.variables]) === hashKey([variables])
    }) > 0
}
