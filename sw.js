// Lean-To Staff App service worker (12/7/2026). Its only job is to make the app installable
// from a computer's browser (the install icon in the address bar). It caches nothing:
// every request goes straight to the network, so staff always get the live app and data.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  // Only this site's own pages pass through here; calls to the app server (Google) are left alone.
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request));
});
