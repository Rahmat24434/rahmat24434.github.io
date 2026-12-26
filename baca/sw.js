/* Ruang Baca tanpa internet: halaman yang pernah dibuka tetap bisa dibaca. Buku pembaca disimpan terpisah di IndexedDB. */
const V = 'baca-6bfbb2afe5', ISI = 'baca-isi', INTI = ["/baca/", "/baca/cerita/", "/baca/pembaca/", "/baca/favicon.svg", "/baca/aset/baca.css?v=6feaeed8e9", "/baca/aset/beranda.js?v=0f27fa5a60", "/baca/aset/buka.js?v=bfa92023f1", "/baca/aset/cerita.js?v=b48cae5c1f", "/baca/aset/daftar.js?v=f0fce13d8c", "/baca/aset/pembaca.css?v=579ab00c37", "/baca/aset/pembaca.js?v=1c6ebfff73", "/baca/aset/umum.js?v=e76d71888c", "/baca/aset/literata-latin-wght-normal.woff2", "/baca/aset/figtree-latin-wght-normal.woff2"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(INTI)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('baca-') && n !== V && n !== ISI).map(n => caches.delete(n)))).then(() => self.clients.claim())));
const simpan = (nama, q, r) => { if (r && r.ok && r.type === 'basic') { const s = r.clone(); caches.open(nama).then(c => c.put(q, s)); } return r; };
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith('/baca/')) return;
  if (q.mode === 'navigate') { // jaringan dulu, lalu simpanan bila lambat atau terputus
    const kunci = u.pathname, jar = fetch(q).then(r => simpan(ISI, kunci, r)), ada = () => caches.match(kunci, { ignoreSearch: true });
    e.respondWith(Promise.race([jar, new Promise(ya => setTimeout(() => ada().then(x => x && ya(x)), 3500))]).catch(() => ada().then(x => x || new Response('<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Sedang luring</title><body style="font:18px/1.6 system-ui;max-width:34em;margin:15vh auto;padding:0 20px"><h1>Halaman ini belum tersimpan</h1><p>Sambungan internet terputus, dan halaman ini belum pernah dibuka di perangkatmu.</p><p><a href="/baca/pembaca/">Buka rak bukumu</a> atau <a href="/baca/">kembali ke Ruang Baca</a>.</p>', { headers: { 'content-type': 'text/html; charset=utf-8' } }))));
    return;
  }
  if (u.search.startsWith('?v=') || /\.woff2$/.test(u.pathname)) { e.respondWith(caches.match(q).then(x => x || fetch(q).then(r => simpan(V, q, r)))); return; }
  e.respondWith(caches.match(q).then(x => { const jar = fetch(q).then(r => simpan(ISI, q, r)); if (x) { jar.catch(() => {}); return x; } return jar; }));
});
