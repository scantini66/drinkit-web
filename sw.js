// One cache per build (stamped at build time): the app opens offline, a deploy never leaves a white screen.
const BUILD = '4ad4ed8b93';
const FILES = ["assets/Add-BOsfdDXp.js","assets/Frame-CKYGqA06.js","assets/Friends-C9TnM8WB.js","assets/GamesPart-1fOTPAOh.js","assets/Grid-BBu6E0KL.js","assets/Imposter-FXM4wVFR.js","assets/InviteCards-BhT7IE5e.js","assets/LastParty-DBgMV_-K.js","assets/Live-CRaEd4Za.js","assets/Match-BtB7s2wA.js","assets/Me-VqiNq7_6.js","assets/Profile-Dp_FAFvi.js","assets/Qr-CvC8dMga.js","assets/Ranking-Crn7XYqP.js","assets/Result-Btn0UWMk.js","assets/Share-DHVyKP_l.js","assets/StartForm-CZUBskn2.js","assets/Surface-CJAUAm-S.js","assets/Tod-BO9WWslh.js","assets/Verdict-CVc5VDqK.js","assets/actionsGames-CiKQwTJQ.js","assets/boards-V1KEtQqO.js","assets/bricolage-grotesque-latin-ext-wght-normal-CcLUaPy7.woff2","assets/bricolage-grotesque-latin-wght-normal-DLoelf7F.woff2","assets/bricolage-grotesque-vietnamese-wght-normal-BUzh504Q.woff2","assets/burst-BcAuL2ia.js","assets/ctx-BjTIn60f.js","assets/demoBots-HRr8rNLg.js","assets/demoInvites-BJOnJb4d.js","assets/dots-BaYYM5tZ.js","assets/index-Dx3gHb3s.css","assets/index-T7_2Zhnp.js","assets/manrope-cyrillic-500-normal-B1OEZity.woff2","assets/manrope-cyrillic-700-normal-Dw_fZAg2.woff2","assets/manrope-cyrillic-800-normal-AvdZ5mAV.woff2","assets/manrope-greek-500-normal-GeMIHyWm.woff2","assets/manrope-greek-700-normal-CHUG9PD8.woff2","assets/manrope-greek-800-normal-CDvU698_.woff2","assets/manrope-latin-500-normal-BYYD-dBL.woff2","assets/manrope-latin-700-normal-BZp_XxE4.woff2","assets/manrope-latin-800-normal-BfWYOv1c.woff2","assets/manrope-latin-ext-500-normal-dm74KBQw.woff2","assets/manrope-latin-ext-700-normal-DYOwVNan.woff2","assets/manrope-latin-ext-800-normal-DdFx7KEb.woff2","assets/manrope-vietnamese-500-normal-DCXiE_xi.woff2","assets/manrope-vietnamese-700-normal-CUqMx5-1.woff2","assets/manrope-vietnamese-800-normal-ClPWri-A.woff2","assets/memory-D7X6OO93.js","assets/parts-Dq3itmD4.js","assets/quick-BJUAqvPk.js","assets/sheet-BTRybNyT.js","assets/util-BrEATf_o.js","icon-180.png","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest","mark.svg","theme.js"];
const CACHE = 'drinkit-' + BUILD;
const WAIT = 4000;

// The network gets 4 s to answer, then the cached copy is served.
const timed = (p) => new Promise((ok, no) => {
  const t = setTimeout(() => no(new Error('timeout')), WAIT);
  p.then(ok, no).then(() => clearTimeout(t));
});
// Cached copy of a request, whatever its query string; else what the network said.
const back = (req, res) => caches.match(req, { ignoreSearch: true }).then((c) => c || res || Response.error());

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map((f) =>
  // Hashed files never change: a copy held by an older cache is reused, the rest is fetched.
  (f.includes('assets/') ? caches.match(f) : Promise.resolve()).then((old) => old || fetch(f, { cache: 'reload' }))
    .then((res) => { if (!res.ok) throw new Error(f + ' ' + res.status); return c.put(f, res); }))))));
// A waiting version only takes over when the page asks (the update banner).
self.addEventListener('message', (e) => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate', (e) => e.waitUntil(Promise.all([
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))),
  self.clients.claim(),
])));

self.addEventListener('fetch', (e) => {
  const r = e.request;
  const u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  // Other files are kept under their path alone: query variants leave one entry.
  const key = u.pathname.includes('/assets/') ? r : u.origin + u.pathname;
  const net = () => timed(fetch(r)).then(
    (res) => {
      if (!res.ok) return back(key, res);
      const copy = res.clone();
      e.waitUntil(caches.open(CACHE).then((c) => c.put(key, copy)));
      return res;
    },
    () => back(key),
  );
  if (r.mode === 'navigate') {
    // Always ask the server (not the HTTP cache), so a new deploy shows at once.
    e.respondWith(timed(fetch(r, { cache: 'no-cache' })).then((res) => (res.ok ? res : back('index.html', res)), () => back('index.html')));
  } else if (u.pathname.includes('/assets/')) {
    // Hashed files never change: the cache wins.
    e.respondWith(caches.match(r).then((c) => c || net()));
  } else {
    e.respondWith(net());
  }
});

// Notifications: the function sends { title, body, tag, url, n }. One is always shown, even when the message cannot be read.
self.addEventListener('push', (e) => {
  let m = {};
  try { m = e.data ? e.data.json() : {}; } catch { /* shown with the default words */ }
  const nav = self.navigator;
  const badge = typeof m.n === 'number' && nav.setAppBadge ? (m.n > 0 ? nav.setAppBadge(m.n) : nav.clearAppBadge()).catch(() => {}) : undefined;
  e.waitUntil(Promise.all([
    self.registration.showNotification(m.title || 'DrinkIt', { body: m.body || '', tag: m.tag, icon: 'icon-192.png', data: { url: m.url || './#party' } }),
    badge,
  ]));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  let u = new URL(e.notification.data?.url || './#party', self.registration.scope);
  if (u.origin !== location.origin) u = new URL('./#party', self.registration.scope);
  const url = u.href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    const open = list.find((c) => c.url.startsWith(self.registration.scope));
    if (!open) return self.clients.openWindow(url);
    return open.focus().then((c) => (c.url === url ? c : c.navigate(url)));
  }));
});
