// Network-first without storing private game pages or authentication responses.
// The app stays up-to-date on every online launch; offline play is not enabled.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || event.request.mode !== 'navigate') return;
  if (new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).catch(() => new Response(
    '<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Dungeon-Labor – Offline</title><style>body{background:#10171d;color:#f2f1e9;font:17px/1.5 system-ui,sans-serif;padding:24px;max-width:560px;margin:12vh auto}a{color:#eac67e}</style></head><body><h1>Keine Internetverbindung</h1><p>Verbinde dich mit dem Internet und starte Dungeon-Labor erneut.</p><p><a href="./">Erneut versuchen</a></p></body></html>',
    {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )));
});
