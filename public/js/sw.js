// sw.js - Service Worker for Push Notifications
self.addEventListener('push', event => {
    const data = event.data ? event.data.json() : {};
    const title = data.title || 'New Message';
    const options = {
        body: data.body || '',
        icon: data.icon || '/avatar1.png',
        badge: '/avatar1.png',
        tag: 'chat-message',
        data: data.data || {}
    };

    event.waitUntil(
        self.registration.showNotification(title, options)
    );
});

self.addEventListener('notificationclick', event => {
    event.notification.close();
    
    event.waitUntil(
        clients.matchAll({ type: 'window' }).then(clientList => {
            // Focus on existing window if available
            for (const client of clientList) {
                if (client.url.includes('/') && 'focus' in client) {
                    return client.focus();
                }
            }
            // Open new window if none exists
            if (clients.openWindow) {
                return clients.openWindow('/');
            }
        })
    );
});

// Background sync for offline messages
self.addEventListener('sync', event => {
    if (event.tag === 'background-sync-messages') {
        event.waitUntil(
            // In a real app, you would sync pending messages here
            console.log('Background sync for messages')
        );
    }
});