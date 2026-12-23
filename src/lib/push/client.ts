import { axiosInstance } from '@/lib/axios'

// unsupported: 알림을 쓸 수 없는 브라우저, needsInstall: 홈 화면에 추가해야 하는 아이폰, blocked: 휴대폰에서 알림을 막아 둠
export type PushStatus = 'unsupported' | 'needsInstall' | 'blocked' | 'off' | 'on'

const VAPID_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY

const isIos = () => /iPhone|iPad|iPod/.test(navigator.userAgent)
    || (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1)

const isPushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window

const getSubscription = async () => {
    const registration = await navigator.serviceWorker.getRegistration('/')
    return registration?.pushManager.getSubscription() ?? null
}

// applicationServerKey에 글자를 그대로 받지 않는 브라우저가 있어 바이트로 바꾼다
const toBytes = (base64Url: string) =>
    Uint8Array.from(atob(base64Url.replace(/-/g, '+').replace(/_/g, '/')), char => char.charCodeAt(0))

export const getPushStatus = async (): Promise<PushStatus> => {
    if (!VAPID_PUBLIC_KEY) return 'unsupported'
    if (!isPushSupported()) return isIos() ? 'needsInstall' : 'unsupported'
    if (Notification.permission === 'denied') return 'blocked'

    const subscription = await getSubscription()
    if (!subscription) return 'off'

    const res = await axiosInstance.get<{ subscribed: boolean }>('/push-subscription', { params: { endpoint: subscription.endpoint } })
    return res.data.subscribed ? 'on' : 'off'
}

export const turnOnPush = async (): Promise<PushStatus> => {
    // 아이폰은 버튼을 누른 직후에만 허용 창을 띄울 수 있어서 가장 먼저 묻는다
    const permission = await Notification.requestPermission()
    if (permission !== 'granted') return permission === 'denied' ? 'blocked' : 'off'

    await navigator.serviceWorker.register('/push-sw.js')
    const registration = await navigator.serviceWorker.ready
    const subscription = await registration.pushManager.getSubscription()
        ?? await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: toBytes(VAPID_PUBLIC_KEY!)
        })

    await axiosInstance.post('/push-subscription', subscription.toJSON())
    return 'on'
}

export const turnOffPush = async (): Promise<PushStatus> => {
    if (!isPushSupported()) return 'unsupported'

    const subscription = await getSubscription()
    if (subscription) {
        await axiosInstance.delete('/push-subscription', { data: { endpoint: subscription.endpoint } })
        await subscription.unsubscribe()
    }
    return 'off'
}
