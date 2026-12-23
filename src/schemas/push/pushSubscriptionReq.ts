import { z } from 'zod'

// 서버가 이 주소로 요청을 보내므로 브라우저의 푸시 서비스 주소만 받는다
const PUSH_SERVICE_HOST = /^(fcm\.googleapis\.com|[\w.-]+\.push\.apple\.com|[\w.-]+\.push\.services\.mozilla\.com|[\w.-]+\.notify\.windows\.com)$/

export const pushEndpointSchema = z.url({ protocol: /^https$/, hostname: PUSH_SERVICE_HOST, error: '알림을 받을 수 없는 주소입니다' })

export const pushSubscriptionReqSchema = z.object({
    endpoint: pushEndpointSchema,
    keys: z.object({
        p256dh: z.string().min(1),
        auth: z.string().min(1)
    })
})
