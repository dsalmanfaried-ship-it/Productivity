/* خطة د. سلمان — offline shell (shell-first, audio on demand) */
const CACHE = 'khotta-v63';

/* Only what is needed to open the app. Audio is cached the first time it plays. */
const SHELL = [
  './',
  './index.html',
  './data.js',
  './manifest.webmanifest',
  './lite.html',
  './tablet.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png'
];

/* Warm list: cached after the shell, so opening never waits for it. */
const WARM = ['./salawat-samir.mp3','./verse-sobhi-naml.mp3','./verse-sobhi-shuara.mp3','./verse-sobhi-imran.mp3','./verse-najm.mp3','./verse-baqarah-268.mp3','./verse-baqarah-269.mp3','./verse-sobhi-shuara2.mp3','./verse-sobhi-naml30.mp3','./verse-sobhi-naml19.mp3'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(WARM)).catch(() => {}));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* الحالة اللي بتيجي من تليجرام لازم تبقى طازة دايمًا */
  if (url.pathname.endsWith('/state.json')) {
    e.respondWith(fetch(req, { cache: 'no-store' }).catch(() => new Response('{}', { headers: { 'Content-Type': 'application/json' } })));
    return;
  }

  /* data.js: نجيب الجديد من الشبكة لو فيه نت، ونرجع للكاش لو مفيش */
  if (url.pathname.endsWith('/data.js')) {
    e.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true })
          .then((r) => r || caches.match('./index.html'))
          .then((r) => r || caches.match('./')))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
