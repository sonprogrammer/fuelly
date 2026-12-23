// 저녁 알림을 받아서 보여 주는 서비스 워커. 화면이나 요청은 저장하지 않는다.
self.addEventListener('push', (event) => {
    const { title, body } = event.data.json()

    event.waitUntil(self.registration.showNotification(title, {
        body,
        icon: '/app-icon-192.png',
        tag: 'daily-reminder',
    }))
})

self.addEventListener('notificationclick', (event) => {
    event.notification.close()

    event.waitUntil((async () => {
        const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })

        if (windows.length > 0) {
            const client = await windows[0].focus()
            // 이 서비스 워커가 맡지 않은 창은 이동시킬 수 없어서 새로 연다
            return client.navigate('/meals').catch(() => self.clients.openWindow('/meals'))
        }
        return self.clients.openWindow('/meals')
    })())
})
