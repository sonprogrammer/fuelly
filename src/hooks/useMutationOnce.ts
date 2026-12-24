import { isSameMutationRunning } from '@/lib/is-same-mutation-running'
import { MutationKey, useMutation, UseMutationOptions, useQueryClient } from '@tanstack/react-query'

// 같은 대상의 요청이 끝나기 전에 다시 누른 것을 무시하는 useMutation.
// onSuccess가 invalidateQueries를 return하면 화면이 새로 바뀔 때까지 무시한다.
const useMutationOnce = <TData, TVariables, TContext>(options: UseMutationOptions<TData, Error, TVariables, TContext> & { mutationKey: MutationKey }) => {
    const queryClient = useQueryClient()
    const mutation = useMutation(options)

    const mutate: typeof mutation.mutate = (variables, callbacks) => {
        if (isSameMutationRunning(queryClient, options.mutationKey, variables)) return
        mutation.mutate(variables, callbacks)
    }

    return { ...mutation, mutate }
}

export default useMutationOnce
