// Держит загрузчик и значок в телефоне, чтобы игра открывалась без интернета. Сама игра лежит рядом в хранилище «game».
const C = 'shell', F = ['./', 'icon-180.png'];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(C).then(c => Promise.all(F.map(async f => { const r = await fetch(f, { cache: 'reload' }); if (r.ok) await c.put(f, r); })))); });
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => {
  const u = new URL(e.request.url), nav = e.request.mode === 'navigate'; if (e.request.method !== 'GET' || u.origin !== location.origin || !nav && !u.pathname.endsWith('/icon-180.png')) return; const k = nav ? './' : 'icon-180.png';
  const net = () => fetch(k, { cache: 'no-cache' }).then(async r => { if (r.ok) await (await caches.open(C)).put(k, r.clone()); return r; });
  e.respondWith(caches.open(C).then(c => c.match(k)).then(r => { if (!r) return net(); e.waitUntil(net().catch(() => { })); return r; }));
});
