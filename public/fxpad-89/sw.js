// FXPAD-89 service worker: keeps the converter working offline.
// The app shell is precached; flags are cached the first time they show up.
// Rates are not cached here: the page keeps the last rates in localStorage.
const VERSION = 'fxpad89-v3'
const SHELL = [
  '/fxpad-89/',
  '/fxpad-89/manifest.webmanifest',
  '/fxpad-89/fonts/dm-sans-wght.woff2',
  '/fxpad-89/fonts/dm-mono-400.woff2',
  '/fxpad-89/fonts/dm-mono-500.woff2',
  '/fxpad-89/icons/icon-192.png',
  '/fxpad-89/nameplate-n1.svg',
  '/fxpad-89/flags/european_union.svg',
  '/fxpad-89/flags/kg.svg',
  '/fxpad-89/flags/ru.svg',
  '/fxpad-89/flags/kz.svg',
  '/fxpad-89/flags/us.svg',
]

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('fxpad89-') && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  const url = new URL(req.url)
  if (req.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith('/fxpad-89')) return

  // Page: network first so updates arrive, cached copy when offline.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone()
          caches.open(VERSION).then((c) => c.put('/fxpad-89/', copy))
          return res
        })
        .catch(() => caches.match('/fxpad-89/')),
    )
    return
  }

  // Static files: cache first, then network (and remember it).
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone()
        caches.open(VERSION).then((c) => c.put(req, copy))
      }
      return res
    })),
  )
})
