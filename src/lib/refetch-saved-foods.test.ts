import { QueryClient } from '@tanstack/react-query'
import { describe, expect, it, vi } from 'vitest'
import { HEART_KEY, refetchSavedFoods } from './refetch-saved-foods'

const start = (queryClient: QueryClient, key: string[]) => {
    let finish = () => { }
    const response = new Promise<void>(resolve => { finish = resolve })
    const done = queryClient.getMutationCache().build(queryClient, {
        mutationKey: key,
        mutationFn: () => response,
        onSettled: () => refetchSavedFoods(queryClient, 'user')
    }).execute(undefined)

    return { done, finish }
}

describe('refetchSavedFoods', () => {
    it('하트 요청이 겹치면 마지막 요청이 끝났을 때 한 번만 새로 불러온다', async () => {
        const queryClient = new QueryClient()
        const invalidate = vi.spyOn(queryClient, 'invalidateQueries')
        const save = start(queryClient, [HEART_KEY, 'save'])
        const toggle = start(queryClient, [HEART_KEY, 'toggle'])

        toggle.finish()
        await toggle.done
        expect(invalidate).not.toHaveBeenCalled()

        save.finish()
        await save.done
        expect(invalidate).toHaveBeenCalledExactlyOnceWith({ queryKey: ['savedFoods', 'user'] })
    })

    it('하트가 아닌 요청은 기다리지 않는다', async () => {
        const queryClient = new QueryClient()
        const invalidate = vi.spyOn(queryClient, 'invalidateQueries')
        start(queryClient, ['deleteDailyFood'])
        const toggle = start(queryClient, [HEART_KEY, 'toggle'])

        toggle.finish()
        await toggle.done
        expect(invalidate).toHaveBeenCalledOnce()
    })
})
