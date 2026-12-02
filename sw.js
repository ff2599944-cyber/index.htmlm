// Service Worker بسيط: يفعّل خيار التثبيت كتطبيق
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// لا يخزّن شيء مؤقتاً، كل الطلبات تروح للشبكة مباشرة
self.addEventListener('fetch', (event) => {});
