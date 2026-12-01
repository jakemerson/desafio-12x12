const version = "8e0864022db270c0"
const assets = ["assets/dm-sans-latin-wght-normal-Xz1IZZA0.woff2","assets/html2canvas-BRuT5ypI.js","assets/index-D_N_p1Mv.css","assets/index-Dw6Y-Dky.js","assets/index.es--j1k8W_K.js","assets/manrope-latin-wght-normal-DHIcAJRg.woff2","assets/pdf-7QvEe57_.js","assets/pdf-font-DD-wP1GE.js","assets/purify.es-BQJV6A36.js","assets/tecnico-em-campo-ESJnwUTP.webp","index.html","marca.svg","relatorio-dejavu-LICENSE.txt"]
const prefix = 'fecha-visita:' + self.registration.scope + ':'
const name = prefix + version
const scope = new URL(self.registration.scope)
const index = new URL('index.html', scope).href
const urls = new Set(assets.map(asset => new URL(asset, scope).href))

self.addEventListener('install', event => {
  event.waitUntil(caches.open(name).then(cache => cache.addAll([...urls])))
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== name).map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return
  const url = new URL(event.request.url)
  const root = url.origin === scope.origin && url.pathname === scope.pathname
  const target = root && event.request.mode === 'navigate' ? index : url.href
  if (!urls.has(target)) return
  event.respondWith(caches.open(name).then(async cache => (await cache.match(target)) ?? fetch(event.request)))
})
