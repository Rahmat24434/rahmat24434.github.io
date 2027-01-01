// Krayon dan kulit robot: tekstur digambar di kanvas, sama persis antara kertas dan badan 3D.
import { CanvasTexture, SRGBColorSpace, LinearFilter, LinearMipmapLinearFilter } from 'three'; import { G, kontur, keliling } from './bentuk.js';
// nama, warna, jenis: 0 krayon, 1 lampu (menyala), 2 logam
export const KRAYON = [['merah', '#e2352b', 0], ['oranye', '#f5811f', 0], ['kuning', '#ffc71c', 0], ['hijau muda', '#86c440', 0], ['hijau', '#1f9d4d', 0], ['biru muda', '#3fb7e8', 0], ['biru', '#2259cf', 0], ['ungu', '#7a41c2', 0], ['merah muda', '#f4659f', 0], ['cokelat', '#8b4d2b', 0], ['hitam', '#25282e', 0], ['putih', '#f8f8f4', 0], ['lampu hijau', '#3dff7a', 1], ['lampu merah muda', '#ff4fc3', 1], ['lampu biru', '#38d6ff', 1], ['emas', '#f0b135', 2], ['perak', '#c3ccd4', 2]];
export const PELAT = '#d3dae0', RAPAT = 72, UB = 256;
export const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const kanvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(2, Math.round(w)); c.height = Math.max(2, Math.round(h)); return c; };
export const acak = b => { let s = b >>> 0 || 1; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };

// serat kertas yang bisa disambung tanpa batas
let SR; function serat() {
  if (SR) return SR; const r = acak(11), o = new Float32Array(UB * UB); for (const [n, a] of [[16, .16], [48, .3], [96, .34], [128, .2]]) { const g = Float32Array.from({ length: n * n }, r), s = n / UB; for (let y = 0; y < UB; y++) { const v = y * s, j = v | 0, b = v - j, B = b * b * (3 - 2 * b), j0 = j % n * n, j1 = (j + 1) % n * n; for (let x = 0; x < UB; x++) { const u = x * s, i = u | 0, c = u - i, C = c * c * (3 - 2 * c), i0 = i % n, i1 = (i + 1) % n; o[y * UB + x] += a * ((g[j0 + i0] * (1 - C) + g[j0 + i1] * C) * (1 - B) + (g[j1 + i0] * (1 - C) + g[j1 + i1] * C) * B); } } }
  return SR = o;
}
const UBIN = new Map();
function ubin(w, jenis, renggang) { // satu petak warna krayon; renggang = tepi yang kasar
  const k = w + jenis + renggang; if (UBIN.has(k)) return UBIN.get(k); const c = kanvas(UB, UB), x = c.getContext('2d'), I = x.createImageData(UB, UB), d = I.data, g = serat(), [R, B, L] = [rgb(w)[0], rgb(w)[1], rgb(w)[2]], r = acak(5);
  for (let i = 0; i < UB * UB; i++) { const v = g[i]; let t = 1, a; if (jenis === 2) { const b = Math.sin((i / UB | 0) * 1.7) * .5 + Math.sin((i / UB | 0) * .43 + 1) * .5; t = 1 + b * .07 + (r() - .5) * .05; a = renggang ? (v - .5) * 9 : 1; } else if (jenis === 1) a = renggang ? (v - .5) * 8 : 1; else { t = 1 + (v - .5) * .34; a = renggang ? (v - .53) * 11 : .34 + (v - .33) * 6.5; } a = Math.max(0, Math.min(1, a)); d[4 * i] = Math.min(255, R * t); d[4 * i + 1] = Math.min(255, B * t); d[4 * i + 2] = Math.min(255, L * t); d[4 * i + 3] = a * 255; }
  x.putImageData(I, 0, 0); UBIN.set(k, c); return c;
}
const pola = (x, w, j, r, S) => { const p = x.createPattern(ubin(w, j, r), 'repeat'); p.setTransform(new DOMMatrix().scale(S / RAPAT)); return p; };
export function jalur(x, p, S, X, Y, dari = 0) { // garis halus lewat titik tengah
  const n = p.length, px = i => (p[i] - X) * S, py = i => (Y - p[i + 1]) * S; x.beginPath(); if (n - dari < 4) { x.moveTo(px(n - 2), py(n - 2)); x.lineTo(px(n - 2) + .01, py(n - 2)); return; } if (dari) x.moveTo((px(dari) + px(dari + 2)) / 2, (py(dari) + py(dari + 2)) / 2); else x.moveTo(px(0), py(0));
  for (let i = dari + 2; i < n - 2; i += 2) x.quadraticCurveTo(px(i), py(i), (px(i) + px(i + 2)) / 2, (py(i) + py(i + 2)) / 2); x.lineTo(px(n - 2), py(n - 2));
}
// gambar satu coretan. (X, Y) = pojok kiri atas dalam satuan kertas, S = titik layar per satuan
export function lukis(x, s, S, X, Y, dari = 0, badan = false) {
  const [, w, j] = KRAYON[s.c]; x.save(); x.lineCap = x.lineJoin = 'round';
  if (j === 1 && badan) { jalur(x, s.p, S, X, Y, dari); x.strokeStyle = w; x.lineWidth = s.w * S; x.stroke(); }
  else if (j === 1) { jalur(x, s.p, S, X, Y, dari); x.globalAlpha = .5; x.shadowColor = w; x.shadowBlur = s.w * S * .9; x.strokeStyle = w; x.lineWidth = s.w * S; x.stroke(); x.shadowBlur = 0; x.globalAlpha = 1; x.stroke(); x.strokeStyle = '#ffffffcc'; x.lineWidth = s.w * S * .34; x.stroke(); }
  else { jalur(x, s.p, S, X, Y, dari); x.strokeStyle = pola(x, w, j, 1, S); x.lineWidth = s.w * S * 1.1; x.stroke(); x.strokeStyle = pola(x, w, j, 0, S); x.lineWidth = s.w * S * .94; x.stroke(); if (!j) { x.globalAlpha = .5; x.lineWidth = s.w * S * .62; x.stroke(); } }
  x.restore();
}
const tek = (c, warna) => { const t = new CanvasTexture(c); if (warna) t.colorSpace = SRGBColorSpace; t.anisotropy = 4; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; return t; };

// kulit satu bagian: warna, kasar+logam, timbul, dan cahaya. M = petak bentuk, D = jarak ke tepi
export function kulit(b, M, D, R) {
  const W = (M.w - 1) / G, H = (M.h - 1) / G, S = Math.min(RAPAT * 1.1, 560 / Math.max(W, H)), X = M.x0, Y = M.y0 + H, w = W * S, h = H * S, a = kanvas(w, h), o = kanvas(w * .6, h * .6), t = kanvas(w, h), x = a.getContext('2d'), y = o.getContext('2d'), z = t.getContext('2d'), So = S * .6; let e = null, q = null;
  const dasar = b.warna || PELAT, [r, g, l] = rgb(dasar); x.fillStyle = dasar; x.fillRect(0, 0, w, h); x.globalAlpha = .1; x.fillStyle = pola(x, '#5b6b7a', 0, 0, S * 1.4); x.fillRect(0, 0, w, h); x.globalAlpha = 1; y.fillStyle = b.warna ? 'rgb(0,104,70)' : 'rgb(0,96,150)'; y.fillRect(0, 0, o.width, o.height); z.fillStyle = '#808080'; z.fillRect(0, 0, w, h);
  // alur pelat mengikuti tepi
  const garis = d => { const f = new Float32Array(D.length); for (let i = 0; i < D.length; i++) f[i] = d - D[i]; return kontur(M.salin(f)).filter(p => keliling(p) > 2); }; if (R > .95) for (const p of garis(.46)) { jalur(x, [...p, p[0], p[1]], S, X, Y); x.lineWidth = .05 * S; x.strokeStyle = `rgba(${r * .35 | 0},${g * .35 | 0},${l * .4 | 0},.55)`; x.stroke(); jalur(z, [...p, p[0], p[1]], S, X, Y); z.lineWidth = .07 * S; z.strokeStyle = '#3a3a3a'; z.stroke(); }
  for (const s of b.cat) { const j = KRAYON[s.c][2]; lukis(x, s, S, X, Y, 0, true); y.save(); y.lineCap = y.lineJoin = 'round'; jalur(y, s.p, So, X, Y); y.lineWidth = s.w * So; y.strokeStyle = j === 2 ? 'rgb(0,66,255)' : j ? 'rgb(0,90,0)' : 'rgb(0,205,0)'; y.stroke(); y.restore(); z.save(); z.lineCap = z.lineJoin = 'round'; jalur(z, s.p, S, X, Y); z.lineWidth = s.w * S * .95; z.strokeStyle = j ? '#909090' : pola(z, '#b4b4b4', 0, 0, S); z.stroke(); z.restore(); if (j === 1 || q) { if (!q) { e = kanvas(w * .6, h * .6); q = e.getContext('2d'); q.fillStyle = '#000'; q.fillRect(0, 0, e.width, e.height); } q.save(); q.lineCap = q.lineJoin = 'round'; jalur(q, s.p, So, X, Y); q.lineWidth = s.w * So; q.strokeStyle = j === 1 ? KRAYON[s.c][1] : '#000'; q.stroke(); q.restore(); } }
  // paku keling berjajar di tepi
  const PK = []; if (R > .58) for (const p of garis(.25)) { const K = keliling(p), n = Math.max(4, Math.round(K / .68)), L = K / n; let jl = 0, i = 0, m = L / 2; const N = p.length; for (let k = 0; k < n; k++) { for (; ;) { const c = (i + 2) % N, d = Math.hypot(p[c] - p[i], p[c + 1] - p[i + 1]); if (jl + d >= m || i >= N - 2) { const u = d ? Math.min(1, (m - jl) / d) : 0, cx = (p[i] + (p[c] - p[i]) * u - X) * S, cy = (Y - p[i + 1] - (p[c + 1] - p[i + 1]) * u) * S, rr = .078 * S; if (PK.some(q => Math.hypot(q[0] - cx, q[1] - cy) < .4 * S)) break; PK.push([cx, cy]); x.fillStyle = 'rgba(20,24,30,.42)'; x.beginPath(); x.arc(cx + rr * .15, cy + rr * .22, rr * 1.22, 0, 7); x.fill(); const gr = x.createRadialGradient(cx - rr * .35, cy - rr * .4, rr * .1, cx, cy, rr); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.5, '#c4ccd3'); gr.addColorStop(1, '#8b959e'); x.fillStyle = gr; x.beginPath(); x.arc(cx, cy, rr, 0, 7); x.fill(); y.fillStyle = 'rgb(0,70,235)'; y.beginPath(); y.arc(cx * .6, cy * .6, rr * .6, 0, 7); y.fill(); const gz = z.createRadialGradient(cx, cy, 0, cx, cy, rr * 1.15); gz.addColorStop(0, '#ffffff'); gz.addColorStop(.6, '#d8d8d8'); gz.addColorStop(1, '#808080'); z.fillStyle = gz; z.beginPath(); z.arc(cx, cy, rr * 1.15, 0, 7); z.fill(); break; } jl += d; i += 2; } m += L; } }
  const nyala = b.cat.reduce((n, s) => { if (KRAYON[s.c][2] !== 1) return n; let L = .1; for (let i = 2; i < s.p.length; i += 2) L += Math.hypot(s.p[i] - s.p[i - 2], s.p[i + 1] - s.p[i - 1]); return n + L * s.w; }, 0);
  return { map: tek(a, 1), orm: tek(o), bump: tek(t), emis: e && tek(e, 1), nyala, warnaNyala: nyala ? KRAYON[b.cat.filter(s => KRAYON[s.c][2] === 1).pop().c][1] : null };
}
