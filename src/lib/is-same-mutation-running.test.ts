import { QueryClient } from '@tanstack/react-query'
import { describe, expect, it } from 'vitest'
import { isSameMutationRunning } from './is-same-mutation-running'

const start = (queryClient: QueryClient, key: string, variables: unknown) => {
    let finish = () => { }
    const response = new Promise<void>(resolve => { finish = resolve })
    const done = queryClient.getMutationCache().build(queryClient, {
        mutationKey: [key],
        mutationFn: () => response
    }).execute(variables as void)

    return { done, finish }
}

describe('isSameMutationRunning', () => {
    it('누른 바로 그 순간부터 같은 음식의 요청을 처리 중으로 본다', async () => {
        const queryClient = new QueryClient()
        expect(isSameMutationRunning(queryClient, ['heart'], 'rice')).toBe(false)

        const { done, finish } = start(queryClient, 'heart', 'rice')
        expect(isSameMutationRunning(queryClient, ['heart'], 'rice')).toBe(true)

        finish()
        await done
        expect(isSameMutationRunning(queryClient, ['heart'], 'rice')).toBe(false)
    })

    it('다른 음식이나 다른 버튼은 막지 않는다', () => {
        const queryClient = new QueryClient()
        start(queryClient, 'heart', 'rice')

        expect(isSameMutationRunning(queryClient, ['heart'], 'egg')).toBe(false)
        expect(isSameMutationRunning(queryClient, ['delete'], 'rice')).toBe(false)
    })

    it('음식 정보가 통째로 넘어와도 내용이 같으면 같은 음식으로 본다', () => {
        const queryClient = new QueryClient()
        start(queryClient, 'save', { name: '피자', calorie: 300 })

        expect(isSameMutationRunning(queryClient, ['save'], { calorie: 300, name: '피자' })).toBe(true)
        expect(isSameMutationRunning(queryClient, ['save'], { name: '피자', calorie: 500 })).toBe(false)
    })
})
