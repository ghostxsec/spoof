'use strict';

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('message', event => {
  if (event.data !== 'navigate-safe-oppo-account') return;

  event.waitUntil((async () => {
    await new Promise(resolve => setTimeout(resolve, 500));

    const windows = await self.clients.matchAll({
      type: 'window',
      includeUncontrolled: true
    });

    for (const client of windows) {
      try {
        if (new URL(client.url).origin === self.location.origin) {
          await client.navigate(new URL('./safe-go-oppo-account', self.location.href).href);
        }
      } catch (_) {}
    }
  })());
});

self.addEventListener('fetch', event => {
  if (new URL(event.request.url).pathname.endsWith('/safe-go-oppo-account')) {
    event.respondWith(Response.redirect(
      'https://actimg.heytapimg.com/cdo-activity/static-page/channel188/index.html',
      302
    ));
  }
});
