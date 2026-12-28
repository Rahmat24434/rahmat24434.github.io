/* Pekerja layanan Toko Buku: kerangka pembaca dan rak tetap bisa dibuka tanpa internet. Isi bukunya disimpan sendiri oleh pembaca di "buku-isi". */
const NAMA = 'buku-kerangka-2', INTI = ['/buku/baca/', '/buku/rak/', '/buku/aset/sumber.json', '/buku/aset/katalog.json'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAMA).then(c => Promise.all(INTI.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('buku-kerangka-') && n !== NAMA).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !/^\/(buku|baca\/aset|aset)\//.test(u.pathname)) return;
  if (/^\/buku\/(gambar|data|sampul)\//.test(u.pathname)) { e.respondWith(caches.open('buku-isi').then(c => c.match(u.pathname)).then(m => m || fetch(e.request))); return; }
  const tetap = /\?v=/.test(u.search) || /\.woff2$/.test(u.pathname), kunci = e.request.mode === 'navigate' ? u.pathname : u.pathname + (tetap ? u.search : '');
  if (e.request.mode === 'navigate' && !/^\/buku\/(baca|rak)\/$/.test(u.pathname)) return;
  e.respondWith((async () => {
    const c = await caches.open(NAMA), ada = await c.match(kunci);
    if (tetap && ada) return ada;
    try { const r = await fetch(e.request); if (r.ok) c.put(kunci, r.clone()); return r; } catch (x) { if (ada) return ada; const m = await c.match(kunci, { ignoreSearch: true }); if (m) return m; throw x; }
  })());
});
