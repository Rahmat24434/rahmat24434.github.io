// Membuka, memotong, dan mengecilkan gambar di pekerja latar, supaya gerak permainan tidak tersela saat gambar baru datang.
import { vs } from './ui.js'; import { sedangMuat } from './muat.js';
/* isi pekerja; ditulis sebagai fungsi biasa lalu dijalankan di utas lain */
function isi() {
  const ambil = async (u, o) => { const r = await fetch(u); if (!r.ok) throw new Error('kode ' + r.status); return createImageBitmap(await r.blob(), o); };
  let K = null, X = null; const kanvas = (w, h) => { if (!K || K.width !== w || K.height !== h) { K = new OffscreenCanvas(w, h); X = K.getContext('2d', { willReadFrequently: true }); X.globalCompositeOperation = 'copy'; X.imageSmoothingQuality = 'medium'; } return X; };
  const kerja = {
    /** satu halaman gambar papan: warna per tingkat (dipotong mendatar) dan bahan abu-abu per petak */
    async hal(d, T) {
      const PA = { premultiplyAlpha: 'premultiply' }, [a, b] = await Promise.all([ambil(d.a, PA), ambil(d.b)]), uk = d.uk, n = Math.log2(uk) - 4, W = [], B = [], h = uk / 2;
      for (let t = 0; t < n; t++) { const w = uk >> t, s = w > 1024 ? 4 : w > 512 ? 2 : 1, th = w / s, ta = uk / s; for (let q = 0; q < s; q++) { const m = await createImageBitmap(a, 0, q * ta, uk, ta, w === uk ? PA : { ...PA, resizeWidth: w, resizeHeight: th, resizeQuality: 'medium' }); W.push([t, q * th, w, th, m]); T.push(m); } }
      for (let t = 0; t < n - 1; t++) { const w = h >> t; for (let q = 0; q < d.p; q++) { const x = kanvas(w, w); x.drawImage(b, 0, q * h, h, h, 0, 0, w, w); const s = x.getImageData(0, 0, w, w).data, o = new Uint8Array(w * w); for (let i = 0, j = 0; i < o.length; i++, j += 4) o[i] = s[j]; B.push([t, q, w, o]); T.push(o.buffer); } }
      a.close(); b.close(); return { W, B };
    },
    /** gambar bersusun ke bawah menjadi lapisan persegi; balik = atas jadi bawah */
    async larik(d, T) {
      const g = await ambil(d.u, d.mentah ? { premultiplyAlpha: 'none' } : undefined), sz = g.width, L = Math.round(g.height / sz), th = sz > 1024 ? 512 : sz, P = [];
      for (let i = 0; i < L; i++) for (let y = 0; y < sz; y += th) { if (d.mentah) { const m = await createImageBitmap(g, 0, i * sz + y, sz, th, { premultiplyAlpha: 'none' }); P.push([i, y, th, m]); T.push(m); continue; } const x = kanvas(sz, th); if (d.balik) x.setTransform(1, 0, 0, -1, 0, th); x.drawImage(g, 0, i * sz + y, sz, th, 0, 0, sz, th); x.setTransform(1, 0, 0, 1, 0, 0); const s = x.getImageData(0, 0, sz, th).data.buffer; P.push([i, y, th, new Uint8Array(s)]); T.push(s); }
      g.close(); return { sz, L, P };
    }
  };
  self.onmessage = async ({ data: d }) => { const T = []; try { const h = await kerja[d.j](d, T); self.postMessage({ id: d.id, h }, T); } catch (e) { self.postMessage({ id: d.id, e: String(e && e.message || e) }); } };
}
const W = [], N = Math.max(1, Math.min(3, Math.floor((navigator.hardwareConcurrency || 4) / 2) - 1)); let mati = false, no = 0, alamat = null; const tunggu = new Map();
function baru() {
  try { if (!self.OffscreenCanvas || !self.createImageBitmap) throw new Error('tidak didukung'); alamat ||= URL.createObjectURL(new Blob(['(' + isi + ')()'], { type: 'text/javascript' })); const w = new Worker(alamat), q = { w, n: 0 }; w.onmessage = ({ data: d }) => { q.n--; const t = tunggu.get(d.id); if (!t) return; tunggu.delete(d.id); clearTimeout(t.jam); if (d.e) t.j(new Error(d.e)); else t.r(d.h); }; w.onerror = e => { e.preventDefault?.(); mati = true; W.length = 0; for (const t of tunggu.values()) { clearTimeout(t.jam); t.j(new Error('pekerja')); } tunggu.clear(); }; W.push(q); return q; } catch (e) { mati = true; return null; }
}
/** pekerja yang paling sedikit antreannya; yang baru dibuka hanya bila semuanya sibuk */
function pekerja() { if (mati) return null; let q = null; for (const x of W) if (!q || x.n < q.n) q = x; return !q || (q.n && W.length < N) ? baru() || q : q; }
const suruh = (d, ms = 25000) => new Promise((r, j) => { const q = pekerja(); if (!q) return j(new Error('tanpa pekerja')); const id = ++no; q.n++; tunggu.set(id, { r, j, jam: setTimeout(() => { tunggu.delete(id); j(new Error('waktu habis')); }, ms) }); q.w.postMessage({ ...d, id }); });
const penuh = u => new URL(vs(u), document.baseURI).href;
export const halaman = (a, b, uk, p) => suruh({ j: 'hal', a: penuh(a), b: penuh(b), uk, p });
export const larik = (u, o = {}) => suruh({ j: 'larik', u: penuh(u), ...o }, 60000);
/** jatah unggah ke kartu gambar: sekitar 4,5 MB tiap 17 milidetik; tanpa batas selama layar memuat masih terbuka */
let fr = 0, sisa = 0, jatah = 4.5e6;
export async function giliran(b) { if (sedangMuat()) return new Promise(r => setTimeout(r)); for (; ;) { const t = await new Promise(r => document.hidden ? setTimeout(() => r(performance.now()), 16) : requestAnimationFrame(r)); if (t !== fr) { jatah = 4.5e6 * Math.min(6, Math.max(1, (t - fr) / 17)); fr = t; sisa = 0; } if (!sisa || sisa + b <= jatah) { sisa += b; return; } } }
