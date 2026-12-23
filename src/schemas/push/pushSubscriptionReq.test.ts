import { describe, expect, it } from 'vitest'
import { pushEndpointSchema } from './pushSubscriptionReq'

describe('pushEndpointSchema', () => {
    it.each([
        ['https://web.push.apple.com/QABC'],
        ['https://fcm.googleapis.com/fcm/send/abc'],
        ['https://updates.push.services.mozilla.com/wpush/v2/abc'],
        ['https://wns2-par02p.notify.windows.com/w/?token=abc'],
    ])('푸시 서비스 주소를 받는다: %s', (endpoint) => {
        expect(pushEndpointSchema.safeParse(endpoint).success).toBe(true)
    })

    it.each([
        ['http://web.push.apple.com/QABC'],
        ['https://localhost:3000/api/Logout'],
        ['https://169.254.169.254/latest/meta-data'],
        ['https://push.apple.com.example.com/abc'],
        ['https://fcm.googleapis.com@example.com/abc'],
        ['https://example.com/fcm.googleapis.com'],
        ['아무 글자'],
    ])('다른 주소는 거절한다: %s', (endpoint) => {
        expect(pushEndpointSchema.safeParse(endpoint).success).toBe(false)
    })
})
