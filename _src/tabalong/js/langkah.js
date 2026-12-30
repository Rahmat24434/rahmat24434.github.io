// Langkah kaki yang wajar: mencari jalan di antara dinding, datang lewat jalan saat kegiatan mulai, pulang saat selesai, berteduh saat hujan.
// Tujuannya satu: tidak ada orang yang muncul atau lenyap di depan mata pemain, dan tidak ada yang menembus dinding.
import * as Jl from './jalan.js'; import { X0, Y0, UB } from './dunia.js'; import { batas } from './simpan.js'; import { titikS } from './mikro.js';
const PI = Math.PI, sdt = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));

/** benda padat yang menyentuh kotak itu, dikumpulkan sekali supaya pencarian jalan tidak membaca semua bangunan berulang-ulang; dinding dulu, lalu benda kegiatan */
function padat(K, x0, y0, x1, y1, lewati) {
  const L = [], tambah = (O, i) => { const r = O[i + 2] + O[i + 3]; if (O[i] + r > x0 && O[i] - r < x1 && O[i + 1] + r > y0 && O[i + 1] - r < y1) L.push(O[i], O[i + 1], O[i + 2], O[i + 3], O[i + 4] ?? 1, O[i + 5] ?? 0); };
  for (let a = Math.floor((x0 - 24 - X0) / UB); a <= Math.floor((x1 + 24 - X0) / UB); a++) for (let b = Math.floor((y0 - 24 - Y0) / UB); b <= Math.floor((y1 + 24 - Y0) / UB); b++) { const u = K.D.ub.get(a * 4096 + b); if (!u) continue; const O = K.aktif3 ? u.T3 : u.T; for (let i = 0; i < O.length; i += 6) tambah(O, i); }
  L.dinding = L.length; if (lewati !== true) for (const h of K.halang || []) if (!lewati?.includes(h)) tambah(h, 0); return L;
}
const kena = (L, x, y, r) => { for (let i = 0; i < L.length; i += 6) { const dx = x - L[i], dy = y - L[i + 1], m = L[i + 2] + L[i + 3] + r; if (dx > m || dx < -m || dy > m || dy < -m) continue; const c = L[i + 4], s = L[i + 5]; if (Math.abs(dx * c + dy * s) < L[i + 2] + r && Math.abs(dy * c - dx * s) < L[i + 3] + r) return true; } return false; };

/** jalur jalan kaki dari (x0,y0) ke (x1,y1) di antara dinding, batang, dan air; `lewati` = benda kegiatan sendiri yang boleh dilewati. Balik daftar titik, atau null bila buntu */
export function jalur(K, x0, y0, x1, y1, lewati) {
  const g = .7, m = 9, ax = Math.min(x0, x1) - m, ay = Math.min(y0, y1) - m, w = Math.ceil((Math.abs(x1 - x0) + m * 2) / g) + 1, h = Math.ceil((Math.abs(y1 - y0) + m * 2) / g) + 1, n = w * h; if (n > 40000) return null;
  const L = padat(K, ax, ay, ax + w * g, ay + h * g, lewati), D = K.D, pd = (x, y) => kena(L, x, y, .3) || K.adaBatang(x, y, .22), r0 = pd(x0, y0) ? 1.2 : 0, r1 = pd(x1, y1) ? .9 : 0 /* titik awal atau tujuan yang menempel pada benda diberi sedikit kelonggaran */, tutup = (x, y) => (Math.hypot(x - x0, y - y0) >= r0 && Math.hypot(x - x1, y - y1) >= r1 && pd(x, y)) || D.air(x, y) > -.5;
  const lurus = (a, b, c, d) => { const q = Math.ceil(Math.hypot(c - a, d - b) / .3); for (let i = 1; i < q; i++) if (tutup(a + (c - a) * i / q, b + (d - b) * i / q)) return false; return true; }; if (lurus(x0, y0, x1, y1)) return [[x1, y1]];
  const B = new Float32Array(n).fill(1e9), dari = new Int32Array(n).fill(-1), st = new Uint8Array(n) /* 1 bebas, 2 tertutup, 4 selesai */, H = [], id = (x, y) => Math.round((y - ay) / g) * w + Math.round((x - ax) / g), s = id(x0, y0), t = id(x1, y1), tx = t % w, ty = (t / w) | 0;
  const taksir = i => { const dx = Math.abs(i % w - tx), dy = Math.abs(((i / w) | 0) - ty); return (dx + dy - .586 * Math.min(dx, dy)) * 1.25; }, masuk = (f, i) => { let k = H.push([f, i]) - 1; while (k) { const p = (k - 1) >> 1; if (H[p][0] <= f) break; [H[p], H[k]] = [H[k], H[p]]; k = p; } }, ambil = () => { const a = H[0], z = H.pop(); if (H.length) { H[0] = z; let k = 0; for (; ;) { let c = k * 2 + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (H[c][0] >= H[k][0]) break; [H[c], H[k]] = [H[k], H[c]]; k = c; } } return a[1]; };
  B[s] = 0; masuk(taksir(s), s); let sisa = 5000; while (H.length && sisa--) {
    const i = ambil(); if (st[i] & 4) continue; st[i] |= 4; if (i === t) { const P = []; for (let k = t; k !== s && k >= 0; k = dari[k]) P.push([ax + (k % w) * g, ay + ((k / w) | 0) * g]); P.reverse(); P[P.length - 1] = [x1, y1]; const Q = []; let a = [x0, y0]; for (let q = 0; q < P.length;) { let j = Math.min(P.length - 1, q + 14); while (j > q && !lurus(a[0], a[1], P[j][0], P[j][1])) j--; Q.push(P[j]); a = P[j]; q = j + 1; } return Q; }
    const cx = i % w, cy = (i / w) | 0, buntu = (x, y) => { const j = y * w + x; if (j === t) return 0; /* titik tujuannya sendiri bebas, walaupun tengah kotaknya menempel dinding */ if (!(st[j] & 3)) st[j] |= tutup(ax + x * g, ay + y * g) ? 2 : 1; return st[j] & 2; }; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { if (!a && !b) continue; const nx = cx + a, ny = cy + b; if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue; const j = ny * w + nx; if (st[j] & 4 || buntu(nx, ny) || (a && b && (buntu(cx + a, cy) || buntu(cx, cy + b)))) continue; const c = B[i] + (a && b ? 1.414 : 1); if (c < B[j]) { B[j] = c; dari[j] = i; masuk(c + taksir(j), j); } }
  } return null;
}
/** titik di kaki dinding bangunan terdekat, tempat orang masuk rumah atau berteduh */
export function teduh(K, x, y, R = 45) {
  const L = padat(K, x - R, y - R, x + R, y + R, true); let b = null, bd = R; for (let i = 0; i < L.dinding; i += 6) { if (L[i + 2] < 1.4 || L[i + 3] < 1.2) continue; /* tiang dan tugu kecil tidak bisa untuk berteduh */ const c = L[i + 4], s = L[i + 5], dx = x - L[i], dy = y - L[i + 1], u = dx * c + dy * s, v = dy * c - dx * s, l = L[i + 2] + .42, w = L[i + 3] + .42; let p = batas(u, -l, l), q = batas(v, -w, w); if (Math.abs(u) < l && Math.abs(v) < w) { if (l - Math.abs(u) < w - Math.abs(v)) p = u < 0 ? -l : l; else q = v < 0 ? -w : w; } const d = Math.hypot(u - p, v - q); if (d >= bd) continue; const X = L[i] + p * c - q * s, Y = L[i + 1] + p * s + q * c; if (kena(L, X, Y, .2) || K.D.air(X, Y) > -.6) continue; bd = d; b = [X, Y]; } return b;
}
const lega = (K, x, y) => !K.tabrak(x, y, .32) && !K.adaBatang(x, y, .24) /* sedikit lebih longgar daripada yang dipakai jalur(), jadi titiknya tidak pernah menempel pada dinding */, GESER = [.95, .5, 1.45, .1, 2, -.45, -1];
/** titik acak paling jauh r meter dari (x, y) yang tidak menempel pada dinding */
export function sekitar(K, x, y, r) { for (let i = 0; i < 5; i++) { const a = x + (Math.random() * 2 - 1) * r, b = y + (Math.random() * 2 - 1) * r; if (lega(K, a, b)) return [a, b]; } return [x, y]; }
/** titik di tepi jalan pada jarak s di sisi sd, digeser kalau ada benda di situ */
export function diTepi(K, e, s, sd) { const E = K.J.E[e], [x, y, h] = titikS(E, s); for (const o of GESER) { const l = (Jl.LEBAR[E.k] / 2 + o) * sd, X = x - Math.sin(h) * l, Y = y + Math.cos(h) * l; if (lega(K, X, Y)) return [X, Y, o]; } return null; }
/** tempat keluar-masuk di tepi jalan terdekat, di sisi yang sama dengan (x, y) */
export function bahu(K, x, y, maks = 80) { const j = Jl.terdekat(K.J, x, y, maks, 7); if (!j || K.J.E[j.e].jb) return null; const E = K.J.E[j.e], a = Math.sign((x - j.x) * -Math.sin(j.h) + (y - j.y) * Math.cos(j.h)) || 1; for (const d of [0, 4, -4, 8, -8, 13, -13]) { const s = batas(j.s + d, 0, E.L), q = diTepi(K, j.e, s, a); if (q) return { e: j.e, s, a, x: q[0], y: q[1], o: q[2] }; } return null; }
/** menyusuri tepi jalan sejauh `jarak` meter dari ruas e, jarak s, ke arah a, di sisi sd; di persimpangan memilih yang paling lurus. mula = titik berangkatnya */
export function susur(K, e, s, a, sd, jarak, mula) {
  const J = K.J, P = [], t = sd * a; let E = J.E[e], l = 0, n = 70; while (l < jarak && n--) {
    s += a * 3.5; if (s < 0 || s > E.L) { const u = a > 0 ? E.b : E.a, h = titikS(E, a > 0 ? E.L : 0)[2] + (a > 0 ? 0 : PI); let b = null, bn = -.6; for (const i of J.T[u]) { const F = J.E[i]; if (i === e || F.k > 7 || F.jb || F.L < 4) continue; const q = F.a === u ? 1 : -1, c = Math.cos(titikS(F, q > 0 ? 0 : F.L)[2] + (q > 0 ? 0 : PI) - h); if (c > bn) { bn = c; b = [i, q, F]; } } if (!b) break; [e, a, E] = b; s = a > 0 ? 0 : E.L; continue; }
    l += 3.5; const q = diTepi(K, e, s, t * a), z = P.at(-1) || mula; if (q) P.push(...(z && jalur(K, z[0], z[1], q[0], q[1]) || [[q[0], q[1]]]));
  } return P;
}
/** berjalan mengikuti titik-titik o.jp; balik true bila sampai di ujungnya */
export function ikuti(K, o, v, dt) {
  const P = o.jp; if (!P || !P.length) { o.v = 0; return true; } let dx = P[0][0] - o.x, dy = P[0][1] - o.y, l = Math.hypot(dx, dy); while (l < .2 && P.length > 1) { P.shift(); dx = P[0][0] - o.x; dy = P[0][1] - o.y; l = Math.hypot(dx, dy); } if (l < .1) { P.length = 0; o.v = 0; return true; }
  const p = K.p, h = Math.atan2(dy, dx); if (!p.intip) { /* pemain menghalangi: menunggu sebentar, lalu lewat di sampingnya */ const a = p.x - o.x, b = p.y - o.y, d = Math.hypot(a, b); if (d < 1.2 && Math.cos(h - Math.atan2(b, a)) > .5 && (o.sabar_ = (o.sabar_ || 0) + dt) < 1.5) { o.v = 0; return false; } if (d > 2.4) o.sabar_ = 0; }
  const b = sdt(o.h, h), s = Math.min(l, v * dt * (Math.abs(b) > 1.2 ? .4 : 1)); o.h += b * Math.min(1, dt * 8); o.x += dx / l * s; o.y += dy / l * s; o.v = o.cp = v; o.f += s / .24; return false;
}
/** pejalan kaki di tepi jalan menggeser langkahnya sebelum sampai di gerobak, tiang, atau pojok rumah. Balik jarak dari tepi jalan */
export function sisi(K, o, E, s, dt) {
  if ((o.tls = (o.tls ?? Math.random() * .3) - dt) < 0) {
    o.tls = .26; const a = o.rj.a, W = Jl.LEBAR[E.k] / 2, T = [-.7, .5, 1.5, 2.5].map(d => titikS(E, batas(s + a * d, 0, E.L))), kena_ = q => { const l = (W + q) * a; let n = 0; for (const [x, y, h] of T) if (!lega(K, x - Math.sin(h) * l, y + Math.cos(h) * l)) n++; return n; };
    if (o.lt !== undefined || kena_(.95)) { let b = -.45, bn = 99; for (const q of GESER) { let c = Math.abs(q - .95) + Math.abs(q - (o.lt ?? .95)) * .6; if (c >= bn) continue; c += kena_(q) * 4; /* semuanya terhalang: pilih yang paling sedikit */ if (c < bn) { bn = c; b = q; } } o.lm = b; }
  }
  if (o.lm !== undefined) { const l = o.lt ?? .95; o.lt = l + batas(o.lm - l, -1.7 * dt, 1.7 * dt); if (Math.abs(o.lt - .95) < .02 && o.lm === .95) o.lt = o.lm = undefined; } return o.lt ?? .95;
}
