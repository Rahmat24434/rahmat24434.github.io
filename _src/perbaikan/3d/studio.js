// Dipakai pemotret tanpa layar: window.S.potret({model, g}) -> gambar WebP dan letak nomor.
import { Panggung } from './mesin.js';
import { MODEL, ALAT } from './semua.js';
const kit = new Map(); let P, H;
const ambil = m => kit.get(m) || (kit.set(m, MODEL[m]()), kit.get(m));
window.S = {
  nama: () => Object.keys(MODEL), alat: () => Object.keys(ALAT), bagian: m => { const k = ambil(m); return { bagian: Object.keys(k.bagian), titik: Object.keys(k.titik) }; },
  async potret({ model, g, w = 960, h = 720, mutu = .84, jenis = 'image/webp', bersih = 0, maju = 1 }) {
    await document.fonts.load('700 20px Atkinson'); if (!P) { P = new Panggung(document.getElementById('k'), { alat: ALAT }); H = document.createElement('canvas'); } if (P.w !== w || P.h !== h) P.ukur(w, h, w > 1300 ? 1.5 : 2);
    P.pasang(ambil(model)); P.tata(g); if (maju < 1) { const { az, el, jarak, pusat } = P, t = pusat.clone(); P.tata(g, maju); Object.assign(P, { az, el, jarak }); P.pusat = t; P.arahkan(); } P.potret(); H.width = w; H.height = h; const x = H.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(P.r.domElement, 0, 0, w, h); if (!bersih && maju > .98) P.hias(x);
    const J = P.jangkar(), let_ = taruh(x, w, h, J); return { url: H.toDataURL(jenis, mutu), no: let_, p3: J.map(j => j[2].toArray().map(v => +v.toFixed(2))), gelap: J.map((j, i) => j[3] ? 0 : i + 1).filter(Boolean) };
  },
};
/** Cari tempat kosong untuk lingkaran nomor di dekat yang ditunjuk. */
function taruh(x, w, h, no) {
  if (!no.length) return []; const d = x.getImageData(0, 0, w, h).data, q = 8, W = Math.ceil(w / q), Hh = Math.ceil(h / q), R = new Float32Array(W * Hh);
  for (let y = 0; y < Hh; y++) for (let i = 0; i < W; i++) { let a = 0, mn = 255, mx = 0, mr = 0, n = 0; for (let v = 0; v < q; v += 2) for (let u = 0; u < q; u += 2) { const p = ((Math.min(h - 1, y * q + v)) * w + Math.min(w - 1, i * q + u)) * 4, l = d[p + 1]; a += d[p + 3]; n++; if (d[p + 3] > 60) { mn = Math.min(mn, l); mx = Math.max(mx, l); } if (d[p] > 215 && d[p + 1] < 90 && d[p + 2] < 80 && d[p + 3] > 200) mr++; } R[y * W + i] = (a / n / 255) * .5 + (mx > mn ? (mx - mn) / 255 : 0) * 1.4 + mr * .9; }
  const biaya = (cx, cy, r) => { let s = 0, n = 0; for (let y = Math.floor((cy - r) / q); y <= (cy + r) / q; y++) for (let i = Math.floor((cx - r) / q); i <= (cx + r) / q; i++) { n++; if (y < 0 || i < 0 || y >= Hh || i >= W) { s += 4; continue; } s += R[y * W + i]; } return s / n; };
  const sah = []; const L = w / 960, urut = no.map((p, i) => [p, i]);
  for (const [p, i] of urut) { let t = null; for (const j of [74, 98, 126, 160, 200]) for (let k = 0; k < 20; k++) { const a = k / 20 * Math.PI * 2, cx = p[0] + Math.cos(a) * j * L, cy = p[1] + Math.sin(a) * j * L; if (cx < 44 * L || cy < 44 * L || cx > w - 44 * L || cy > h - 44 * L) continue; let b = biaya(cx, cy, 34 * L) * 2 + (j - 74) / 130; for (const s of sah) { const e = Math.hypot(s[0] - cx, s[1] - cy); if (e < 92 * L) b += 8 * (1 - e / (92 * L)) + 1.5; const f = jarakRuas(p, [cx, cy], s); if (f < 40 * L) b += 2; const g = jarakRuas([s[2], s[3]], s, [cx, cy]); if (g < 40 * L) b += 2; } for (const o of no) if (o !== p && Math.hypot(o[0] - cx, o[1] - cy) < 46 * L) b += 2; if (!t || b < t[0]) t = [b, cx, cy]; } t = t || [0, Math.min(w - 44, Math.max(44, p[0])), Math.min(h - 44, Math.max(44, p[1]))]; sah.push([t[1], t[2], p[0], p[1]]); }
  return sah.map(s => s.map((v, i) => +(v / (i % 2 ? h : w) * 100).toFixed(1)));
}
const jarakRuas = (a, b, p) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]); };
