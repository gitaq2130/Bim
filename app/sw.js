// 빌더 서비스 워커 — 앱 셸·라이브러리 오프라인 캐시 (독립 웹앱/PWA 전용, Claude 아티팩트에서는 등록되지 않음)
// precache.json(scripts/build-pwa.mjs가 생성)의 version이 바뀌면 새 캐시로 교체한다.
const APP = 'builder-app-', CDN = 'builder-cdn-v1';
let VERSION = null;
async function manifest() { const r = await fetch('./precache.json', { cache: 'no-store' }); return r.json(); }
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const m = await manifest(); VERSION = m.version; const c = await caches.open(APP + m.version);
    await c.addAll(m.files.map(f => './' + f));
    const cdn = await caches.open(CDN); await Promise.all(m.cdn.map(u => cdn.match(u).then(hit => hit || fetch(u, { mode: 'cors' }).then(r => r.ok && cdn.put(u, r)).catch(() => { }))));
  })());
});
self.addEventListener('message', (e) => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => { const m = await manifest().catch(() => null); const keep = m ? APP + m.version : null; for (const k of await caches.keys()) if (k.startsWith(APP) && k !== keep) await caches.delete(k); await self.clients.claim(); })());
});
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return; const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (url.pathname.endsWith('/precache.json')) return; // 항상 네트워크
    if (req.mode === 'navigate') { e.respondWith(fetch(req).catch(() => caches.match('./index.html', { ignoreSearch: true }))); return; }
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req))); return;
  }
  // 버전 고정 CDN(jsdelivr·cdnjs·unpkg)은 캐시 우선, 글꼴은 캐시 후 갱신
  if (/cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|unpkg\.com/.test(url.host)) { e.respondWith(caches.open(CDN).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; })))); return; }
  if (/fonts\.(googleapis|gstatic)\.com/.test(url.host)) { e.respondWith(caches.open(CDN).then(c => c.match(req).then(hit => { const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit); return hit || net; }))); }
});
