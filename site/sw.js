// kadha.org used to host an installable app whose service worker cached the whole site.
// Browsers that still have it fetch this file as an update, which clears it out.
// Keep this file: removing it leaves those browsers stuck on the old app.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) await caches.delete(key);
      await self.registration.unregister();
      for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url);
    })(),
  );
});
