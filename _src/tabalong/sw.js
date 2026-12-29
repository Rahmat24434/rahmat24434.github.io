// Penyimpan berkas Keliling Tabalong. Alamat yang memakai ?v= tidak pernah berubah isinya, jadi cukup diambil sekali.
const N = 'tabalong-1', HAL = '/tabalong/main/';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('tabalong-') && k !== N) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || r.headers.has('range')) return; const u = new URL(r.url); if (u.origin !== location.origin || !u.pathname.startsWith('/tabalong/')) return;
  if (r.mode === 'navigate') { if (u.pathname === HAL) e.respondWith(halaman(r)); return; }
  if (u.searchParams.has('v') && !u.searchParams.has('ulang') && !/\.(mp3|apk)$/.test(u.pathname)) e.respondWith(tetap(e, r, u));
});
async function tetap(e, r, u) {
  let c = null; try { c = await caches.open(N); const a = await c.match(r.url); if (a) return a; } catch (x) { c = null; }
  const h = await fetch(r); if (c && h.status === 200 && h.type === 'basic') { const s = h.clone(); e.waitUntil(simpan(c, r.url, u, s).catch(() => { })); } return h;
}
/** simpan yang baru, buang versi lama berkas yang sama */
async function simpan(c, url, u, s) { const L = await c.keys(u.origin + u.pathname, { ignoreSearch: true }); for (const k of L) if (k.url !== url) await c.delete(k); await c.put(url, s); }
async function halaman(r) {
  let c = null; try { c = await caches.open(N); } catch (x) { }
  try { const h = await fetch(r); if (c && h.status === 200) c.put(HAL, h.clone()).catch(() => { }); return h; } catch (x) { const a = c && await c.match(HAL); if (a) return a; throw x; }
}
