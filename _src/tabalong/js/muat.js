// Memuat berkas dengan kemajuan yang terlihat: tiap berkas punya batas waktu, dicoba ulang sendiri, dan kegagalannya menyebut nama berkasnya.
import { vs } from './ui.js';
const MACET = 14000, ULANG = 3; let L = null;                                 // L = { h: jumlah berkas yang diharapkan, F: kemajuan tiap berkas 0..1, a, b: rentang persen }
const $ = s => document.querySelector(s), tunggu = ms => new Promise(r => setTimeout(r, ms));
export const kabar = { terakhir: 0 };
/** kemajuan 0..100 tidak pernah mundur selama satu layar memuat */
function tampil(p, t) { const w = window.TBmuat; if (w) w(p, t); }
function hitung() { if (!L) return; let s = 0; for (const f of L.F) s += f.p; const n = Math.max(L.h, L.F.length); tampil(L.a + (L.b - L.a) * Math.min(1, s / n), L.t); }
/** buka layar memuat. h = perkiraan jumlah berkas, a..b = bagian persen yang diisi tahap ini */
export function mulaiMuat(t, h = 1, a = 0, b = 100) { L = { h, F: [], a, b, t }; kabar.terakhir = performance.now(); if (a === 0) window.TBmuat?.(0, t, 1); else hitung(); }
export function majuMuat(p, t) { if (!L) return; kabar.terakhir = performance.now(); if (t) L.t = t; tampil(L.a + (L.b - L.a) * p, L.t); }
export function usaiMuat() { L = null; window.TBmuat?.(100); window.TBmuat?.(-1); }
export const sedangMuat = () => !!L;
/** satu berkas: 'json', 'bin', atau 'img' */
export async function ambil(u, j = 'json') {
  const f = L ? { p: 0 } : null, M = L; if (f) L.F.push(f); const kr = p => { if (!f) return; if (p > f.p) f.p = p; kabar.terakhir = performance.now(); if (M === L) hitung(); }; let salah;
  for (let k = 0; k < ULANG; k++) {
    if (k) await tunggu(500 * k); const A = new AbortController(); let jam = setTimeout(() => A.abort(), MACET); const hidup = () => { clearTimeout(jam); jam = setTimeout(() => A.abort(), MACET); };
    try {
      const a = vs(u), r = await fetch(k ? a + (a.includes('?') ? '&' : '?') + 'ulang=' + k : a, { signal: A.signal }); if (!r.ok) throw new Error('kode ' + r.status); hidup(); let isi;
      if (r.body && f) { const n = +r.headers.get('content-length') || 0, B = []; let d = 0; for (const q = r.body.getReader(); ;) { const { done, value } = await q.read(); if (done) break; hidup(); B.push(value); d += value.length; kr(n ? Math.min(.95, d / n * .95) : Math.min(.9, d / 4e5)); } isi = new Blob(B, { type: r.headers.get('content-type') || '' }); } else isi = await r.blob();
      clearTimeout(jam); const h = j === 'json' ? JSON.parse(await isi.text()) : j === 'bin' ? await isi.arrayBuffer() : await gambar(isi); kr(1); return h;
    } catch (e) { clearTimeout(jam); salah = e; if (navigator.onLine === false) await Promise.race([new Promise(r => addEventListener('online', r, { once: true })), tunggu(4000)]); }
  }
  throw Object.assign(new Error('gambar ' + u.split('/').slice(-2).join('/') + ' (' + (salah?.name === 'AbortError' ? 'waktu habis' : salah?.message || salah) + ')'), { berkas: u });
}
/** decode() kadang tidak pernah selesai saat tab di belakang, jadi dibatasi 3 detik */
const gambar = b => new Promise((r, j) => { const i = new Image(), u = URL.createObjectURL(b); i.onload = () => Promise.race([i.decode ? i.decode().catch(() => { }) : 0, tunggu(3000)]).then(() => { setTimeout(() => URL.revokeObjectURL(u), 2000); r(i); }); i.onerror = () => { URL.revokeObjectURL(u); j(new Error('rusak')); }; i.src = u; });
