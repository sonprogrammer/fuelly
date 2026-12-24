import type { Toast } from 'react-hot-toast'

// 같은 내용의 알림이 여러 개 떠 있으면 가장 새것만 남기도록, 지울 알림의 id를 고른다.
// toasts는 새것이 앞에 온다.
export function getRepeatedToastIds(toasts: Pick<Toast, 'id' | 'type' | 'message' | 'visible'>[]) {
    const seen = new Set<string>()

    return toasts.filter(({ type, message, visible }) => {
        if (!visible || typeof message !== 'string') return false

        const key = `${type}:${message}`
        if (seen.has(key)) return true

        seen.add(key)
        return false
    }).map(({ id }) => id)
}
