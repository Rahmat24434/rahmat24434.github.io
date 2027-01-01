// Dari coretan menjadi bentuk. Hitungan murni (tanpa layar), jadi bisa diuji di node.
// Satuan: 1 = kira-kira 1,5 cm di kertas. Coretan: { c: nomor krayon, w: tebal, p: [x, y, x, y, ...] }, y ke atas.
export const G = 24; // sel per satuan
const SD = .18; // jarak bertanda dihitung sampai sejauh ini dari tepi

export function kotakCoret(S) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const s of S) { const r = s.w / 2; for (let i = 0; i < s.p.length; i += 2) { const x = s.p[i], y = s.p[i + 1]; if (x - r < a) a = x - r; if (x + r > c) c = x + r; if (y - r < b) b = y - r; if (y + r > d) d = y + r; } } return [a, b, c, d]; }
export function kotakPoli(P) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const q of P) for (let i = 0; i < q.length; i += 2) { const x = q[i], y = q[i + 1]; if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; } return [a, b, c, d]; }

// petak jarak bertanda: negatif = di dalam bentuk
export class Medan {
  constructor(k, tepi = .4) { this.x0 = Math.floor((k[0] - tepi) * G) / G; this.y0 = Math.floor((k[1] - tepi) * G) / G; this.w = Math.ceil((k[2] + tepi - this.x0) * G) + 1; this.h = Math.ceil((k[3] + tepi - this.y0) * G) + 1; this.f = new Float32Array(this.w * this.h).fill(9); }
  salin(f) { const m = Object.create(Medan.prototype); m.x0 = this.x0; m.y0 = this.y0; m.w = this.w; m.h = this.h; m.f = f || this.f.slice(); return m; }
  garis(x1, y1, x2, y2, r) { // gabungkan satu kapsul
    const f = this.f, w = this.w, m = r + SD, i0 = Math.max(0, Math.ceil((Math.min(x1, x2) - m - this.x0) * G)), i1 = Math.min(w - 1, Math.floor((Math.max(x1, x2) + m - this.x0) * G)), j0 = Math.max(0, Math.ceil((Math.min(y1, y2) - m - this.y0) * G)), j1 = Math.min(this.h - 1, Math.floor((Math.max(y1, y2) + m - this.y0) * G)), dx = x2 - x1, dy = y2 - y1, q = dx * dx + dy * dy || 1e-9;
    for (let j = j0; j <= j1; j++) { const y = this.y0 + j / G - y1; for (let i = i0; i <= i1; i++) { const x = this.x0 + i / G - x1; let t = (x * dx + y * dy) / q; t = t < 0 ? 0 : t > 1 ? 1 : t; const d = Math.hypot(x - dx * t, y - dy * t) - r, k = j * w + i; if (d < f[k]) f[k] = d; } }
  }
  coret(s, tambah = 0) { const p = s.p, r = s.w / 2 + tambah; if (p.length === 2) this.garis(p[0], p[1], p[0], p[1], r); for (let i = 2; i < p.length; i += 2) this.garis(p[i - 2], p[i - 1], p[i], p[i + 1], r); }
  di(x, y) { const u = (x - this.x0) * G, v = (y - this.y0) * G, i = Math.floor(u), j = Math.floor(v); if (i < 0 || j < 0 || i >= this.w - 1 || j >= this.h - 1) return 9; const a = u - i, b = v - j, k = j * this.w + i, f = this.f; return (f[k] * (1 - a) + f[k + 1] * a) * (1 - b) + (f[k + this.w] * (1 - a) + f[k + this.w + 1] * a) * b; }
  luas() { let n = 0; for (const v of this.f) if (v < 0) n++; return n / G / G; }
}

// jarak (dalam satuan) tiap sel ke sel terdekat yang memenuhi syarat
export function jarak(w, h, syarat) {
  const B = 1e12, n = Math.max(w, h), g = new Float64Array(w * h), d = new Float64Array(n), e = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1);
  for (let k = 0; k < w * h; k++) g[k] = syarat(k) ? 0 : B;
  const satu = (m) => { let k = 0; v[0] = 0; z[0] = -B; z[1] = B; for (let q = 1; q < m; q++) { let s; for (; ;) { const r = v[k]; s = ((d[q] + q * q) - (d[r] + r * r)) / (2 * q - 2 * r); if (s <= z[k] && k > 0) k--; else break; } if (s > z[k]) k++; else k = 0; v[k] = q; z[k] = s; z[k + 1] = B; } k = 0; for (let q = 0; q < m; q++) { while (z[k + 1] < q) k++; e[q] = (q - v[k]) * (q - v[k]) + d[v[k]]; } };
  for (let i = 0; i < w; i++) { for (let j = 0; j < h; j++) d[j] = g[j * w + i]; satu(h); for (let j = 0; j < h; j++) g[j * w + i] = e[j]; }
  for (let j = 0; j < h; j++) { for (let i = 0; i < w; i++) d[i] = g[j * w + i]; satu(w); for (let i = 0; i < w; i++) g[j * w + i] = e[i]; }
  const o = new Float32Array(w * h); for (let k = 0; k < w * h; k++) o[k] = Math.sqrt(Math.min(g[k], 1e9)) / G; return o;
}

// beri nomor pada sel yang bersambung; kembalikan { no, n, luas }
export function kelompok(w, h, syarat, delapan = true) {
  const no = new Int32Array(w * h), T = new Int32Array(w * h), luas = [0]; let n = 0;
  for (let s = 0; s < w * h; s++) { if (no[s] || !syarat(s)) continue; n++; let a = 0, b = 0, c = 0; T[b++] = s; no[s] = n; while (a < b) { const k = T[a++], i = k % w; c++; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { if (!di && !dj || !delapan && di && dj) continue; const ii = i + di, kk = k + dj * w + di; if (ii < 0 || ii >= w || kk < 0 || kk >= w * h || no[kk] || !syarat(kk)) continue; no[kk] = n; T[b++] = kk; } } luas.push(c / G / G); }
  return { no, n, luas };
}

const panjang = p => { let L = 0; for (let i = 2; i < p.length; i += 2) L += Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]); return L; };

// isi bagian dalam garis tepi. Celah kecil di garis dianggap tertutup.
export function isiLubang(M, S) {
  const { w, h, f } = M, CEL = .13, t = f;
  const T = S.filter(s => { const p = s.p, n = p.length; if (n < 8) return false; const L = panjang(p), d = Math.hypot(p[0] - p[n - 2], p[1] - p[n - 1]); return L > 2.2 && d > .05 && d < .3 * L && d < 2.6; });
  for (const s of T) { const p = s.p, n = p.length; M.garis(p[0], p[1], p[n - 2], p[n - 1], .05); } // garis tepi yang hampir bertemu disambung
  const luar = new Uint8Array(w * h), A = new Int32Array(w * h); let a = 0, b = 0; const masuk = k => { if (!luar[k] && t[k] >= CEL) { luar[k] = 1; A[b++] = k; } };
  for (let i = 0; i < w; i++) { masuk(i); masuk((h - 1) * w + i); } for (let j = 0; j < h; j++) { masuk(j * w); masuk(j * w + w - 1); }
  while (a < b) { const k = A[a++], i = k % w; if (i) masuk(k - 1); if (i < w - 1) masuk(k + 1); if (k >= w) masuk(k - w); if (k < w * (h - 1)) masuk(k + w); }
  // kembalikan sabuk selebar celah di sisi luar (tetapi tidak menembus garis)
  for (let r = 0; r < Math.ceil(CEL * G) + 1; r++) { const B = []; for (let k = 0; k < w * h; k++) if (!luar[k] && t[k] > 0 && ((k % w && luar[k - 1]) || (k % w < w - 1 && luar[k + 1]) || (k >= w && luar[k - w]) || (k < w * (h - 1) && luar[k + w]))) B.push(k); for (const k of B) luar[k] = 1; }
  let isi = 0; for (let k = 0; k < w * h; k++) if (!luar[k] && f[k] > -.02) { if (f[k] > 0) isi++; f[k] = -.25; }
  return isi / G / G;
}

// garis tepi bentuk (marching squares) -> daftar poligon [x, y, ...], berlawanan arah jarum jam untuk tepi luar
export function kontur(M, batas = 0) {
  const { w, h, f, x0, y0 } = M, S = new Map(), P = []; const tk = (i, j, s) => s === 0 ? j * w + i : s === 1 ? w * h + j * w + i : 0; // 0: sisi mendatar (i,j)-(i+1,j), 1: sisi tegak (i,j)-(i,j+1)
  const titik = new Map(), T = (i, j, s) => { const k = tk(i, j, s); if (!titik.has(k)) { const a = f[j * w + i] - batas, b = (s ? f[(j + 1) * w + i] : f[j * w + i + 1]) - batas, t = Math.min(.98, Math.max(.02, a / (a - b))); titik.set(k, s ? [x0 + i / G, y0 + (j + t) / G] : [x0 + (i + t) / G, y0 + j / G]); } return k; };
  const hub = (a, b) => { S.set(a, b); };
  for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) {
    const a = f[j * w + i] < batas, b = f[j * w + i + 1] < batas, c = f[(j + 1) * w + i + 1] < batas, d = f[(j + 1) * w + i] < batas, n = a | b << 1 | c << 2 | d << 3; if (!n || n === 15) continue; const B = () => T(i, j, 0), R = () => T(i + 1, j, 1), A = () => T(i, j + 1, 0), L = () => T(i, j, 1); // bagian dalam di sebelah kiri arah jalan
    switch (n) { case 1: hub(B(), L()); break; case 2: hub(R(), B()); break; case 3: hub(R(), L()); break; case 4: hub(A(), R()); break; case 5: hub(B(), R()); hub(A(), L()); break; case 6: hub(A(), B()); break; case 7: hub(A(), L()); break; case 8: hub(L(), A()); break; case 9: hub(B(), A()); break; case 10: hub(R(), A()); hub(L(), B()); break; case 11: hub(R(), A()); break; case 12: hub(L(), R()); break; case 13: hub(B(), R()); break; case 14: hub(L(), B()); break; }
  }
  while (S.size) { const [s] = S.keys(); let k = s; const q = []; while (S.has(k)) { const p = titik.get(k); q.push(p[0], p[1]); const n = S.get(k); S.delete(k); k = n; } if (q.length >= 8) P.push(q); }
  return P;
}
export function luasPoli(p) { let A = 0; for (let i = 0, n = p.length; i < n; i += 2) { const j = (i + 2) % n; A += p[i] * p[j + 1] - p[j] * p[i + 1]; } return A / 2; }
export function keliling(p) { let L = 0; for (let i = 0, n = p.length; i < n; i += 2) { const j = (i + 2) % n; L += Math.hypot(p[j] - p[i], p[j + 1] - p[i + 1]); } return L; }
export function pusat(P) { let A = 0, X = 0, Y = 0; for (const p of P) for (let i = 0, n = p.length; i < n; i += 2) { const j = (i + 2) % n, c = p[i] * p[j + 1] - p[j] * p[i + 1]; A += c; X += (p[i] + p[j]) * c; Y += (p[i + 1] + p[j + 1]) * c; } return Math.abs(A) < 1e-6 ? [P[0][0], P[0][1]] : [X / 3 / A, Y / 3 / A]; }

// buang titik yang tidak perlu (Douglas-Peucker)
export function sederhana(p, e, tutup = true) {
  const n = p.length / 2; if (n < 4) return p.slice(); const K = new Uint8Array(n); K[0] = 1; let t = n - 1; if (tutup) { let d = -1; for (let i = 1; i < n; i++) { const q = Math.hypot(p[2 * i] - p[0], p[2 * i + 1] - p[1]); if (q > d) { d = q; t = i; } } } K[t] = 1;
  const S = tutup ? [[0, t], [t, n]] : [[0, n - 1]];
  while (S.length) { const [a, b] = S.pop(), bb = b % n, ax = p[2 * a], ay = p[2 * a + 1], dx = p[2 * bb] - ax, dy = p[2 * bb + 1] - ay, L = Math.hypot(dx, dy) || 1e-9; let m = -1, d = e; for (let i = a + 1; i < b; i++) { const x = p[2 * i] - ax, y = p[2 * i + 1] - ay; let u = (x * dx + y * dy) / (L * L); u = u < 0 ? 0 : u > 1 ? 1 : u; const q = Math.hypot(x - dx * u, y - dy * u); if (q > d) { d = q; m = i; } } if (m > 0) { K[m] = 1; S.push([a, m], [m, b]); } }
  const o = []; for (let i = 0; i < n; i++) if (K[i]) o.push(p[2 * i], p[2 * i + 1]); return o;
}
export const dalam = (P, x, y) => { let c = false; for (const p of P) for (let i = 0, n = p.length, j = n - 2; i < n; j = i, i += 2) if ((p[i + 1] > y) !== (p[j + 1] > y) && x < (p[j] - p[i]) * (y - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) c = !c; return c; };

// poligon -> petak jarak bertanda
export function dariPoli(P, tepi = .4) {
  const M = new Medan(kotakPoli(P), tepi), { w, h, f, x0, y0 } = M; for (const p of P) for (let i = 0, n = p.length; i < n; i += 2) { const j = (i + 2) % n; M.garis(p[i], p[i + 1], p[j], p[j + 1], 0); }
  const X = []; for (let j = 0; j < h; j++) { const y = y0 + j / G + 1e-7; X.length = 0; for (const p of P) for (let i = 0, n = p.length, q = n - 2; i < n; q = i, i += 2) if ((p[i + 1] > y) !== (p[q + 1] > y)) X.push((p[q] - p[i]) * (y - p[i + 1]) / (p[q + 1] - p[i + 1]) + p[i]); X.sort((a, b) => a - b); for (let q = 0; q + 1 < X.length; q += 2) { const a = Math.max(0, Math.ceil((X[q] - x0) * G)), b = Math.min(w - 1, Math.floor((X[q + 1] - x0) * G)); for (let i = a; i <= b; i++) { const k = j * w + i; f[k] = f[k] > 5 ? -.25 : -Math.max(1e-4, f[k]); } } }
  return M;
}
const rapikan = M => kontur(M).map(p => [luasPoli(p), p]).filter(x => x[0] > .012).map(x => sederhana(x[1], .012));

// ---------- kumpulan coretan -> bagian-bagian ----------
// Aturan: satu bentuk atau satu garis = satu bagian. Coretan yang menumpuk jadi satu bagian (mewarnai), beberapa garis yang mengurung ruang jadi satu bagian (kotak dari 4 garis).
// hasil: [{ poli, cat, luas }], yang terbesar lebih dulu. cat = coretan yang mewarnai bagian itu
export function jadikanBagian(S, pisahkan = true) {
  if (!S.length) return []; const KB = 2, M = new Medan(kotakCoret(S), .5), w = Math.ceil(M.w / KB), h = Math.ceil(M.h / KB), N = w * h, n = S.length, sel = 1 / (G / KB) ** 2;
  const isi = (L) => { const m = new Medan(kotakCoret(L), .5); for (const s of L) m.coret(s); isiLubang(m, L); return m; };
  const topeng = m => { const T = new Uint8Array(N), di = Math.round((m.x0 - M.x0) * G), dj = Math.round((m.y0 - M.y0) * G); let a = 0; for (let y = 0; y < m.h; y++) { const Y = y + dj; if (Y % KB || Y < 0) continue; for (let x = 0; x < m.w; x++) { const X = x + di; if (X % KB || X < 0 || X / KB >= w || Y / KB >= h) continue; if (m.f[y * m.w + x] < 0) { T[Y / KB * w + X / KB] = 1; a++; } } } const X0 = Math.max(0, Math.floor(di / KB)), Y0 = Math.max(0, Math.floor(dj / KB)); return { T, a: Math.max(1, a), k: [X0, Y0, Math.min(w - 1, Math.ceil((di + m.w) / KB)), Math.min(h - 1, Math.ceil((dj + m.h) / KB))] }; };
  const ms = S.map(s => isi([s])), T = ms.map(topeng), ind = S.map((_, i) => i), akar = i => { while (ind[i] !== i) i = ind[i] = ind[ind[i]]; return i; }, satu = (a, b) => { a = akar(a); b = akar(b); if (a !== b) ind[Math.max(a, b)] = Math.min(a, b); };
  const tumpang = (A, B) => { const x0 = Math.max(A.k[0], B.k[0]), x1 = Math.min(A.k[2], B.k[2]), y0 = Math.max(A.k[1], B.k[1]), y1 = Math.min(A.k[3], B.k[3]); let o = 0; for (let y = y0; y <= y1; y++) for (let k = y * w + x0, e = y * w + x1; k <= e; k++) if (A.T[k] && B.T[k]) o++; return o; };
  for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) if (akar(i) !== akar(j)) { const o = tumpang(T[i], T[j]); if (o && o / Math.min(T[i].a, T[j].a) > .55) satu(i, j); }
  // ruang yang terkurung oleh beberapa garis sekaligus
  const gab = new Uint8Array(N); for (const t of T) for (let y = t.k[1]; y <= t.k[3]; y++) for (let x = t.k[0]; x <= t.k[2]; x++) { const k = y * w + x; if (t.T[k]) gab[k] = 1; } const U = n > 1 ? topeng(isi(S)).T : gab, L = kelompok(w, h, k => U[k] && !gab[k], false);
  for (let c = 1; c <= L.n; c++) { if (L.luas[c] * KB * KB < .1) continue; const D = new Set(); for (let k = 0; k < N; k++) if (L.no[k] === c) for (let i = 0; i < n; i++) { const t = T[i].T; if (t[k - 1] || t[k + 1] || t[k - w] || t[k + w] || t[k - 2] || t[k + 2] || t[k - 2 * w] || t[k + 2 * w]) D.add(i); } const a = [...D]; for (const i of a) satu(i, a[0]); }
  let B = new Map(); S.forEach((s, i) => { const a = akar(i); if (!B.has(a)) B.set(a, []); B.get(a).push(s); });
  B = [...B.values()].map(cat => { const m = cat.length > 1 ? isi(cat) : ms[S.indexOf(cat[0])], t = topeng(m); return { cat, m, T: t.T, a: t.a, k: t.k }; }).sort((a, b) => b.a - a.a);
  // potongan kecil yang menempel ikut ke tetangganya; kalau bagiannya terlalu banyak, yang terkecil digabung ke yang terdekat
  const J = []; for (const b of B) { const t = b.a * sel < Math.min(.34, B[0].a * sel * .055) && J.map(a => [tumpang(a, b) / b.a, a]).sort((a, c) => c[0] - a[0])[0]; if (t && t[0] > .18 || J.length > 15) { const a = t && t[0] > .18 ? t[1] : J[0]; a.cat.push(...b.cat); a.ubah = 1; } else J.push(b); }
  const urut = new Map(S.map((s, i) => [s, i])), H = [];
  for (const b of J) { b.cat.sort((a, c) => urut.get(a) - urut.get(c)); if (b.ubah) b.m = isi(b.cat); const P = pisahkan ? pisah(b.m) : null; if (P) for (const m of P) H.push({ poli: rapikan(m), cat: b.cat.filter(s => kena(s, m)) }); else H.push({ poli: rapikan(b.m), cat: b.cat }); }
  return H.filter(b => b.poli.length).map(b => ({ ...b, luas: b.poli.reduce((a, p) => a + luasPoli(p), 0) })).filter(b => b.luas > .012).sort((a, b) => b.luas - a.luas);
}
// susun pohon: bagian mana menempel ke mana. T = bagian baru, ada = bagian yang sudah terpasang [{ poli }]. kembalikan urutan pasang [{ b, induk, s }]
export function susunPohon(T, ada = []) {
  const H = [], sisa = [...T], pohon = ada.map(b => ({ b, d: b.dalam || 0 })); if (!pohon.length && sisa.length) { const nilai = sisa.map(a => Math.sqrt(a.luas) * (1 + sisa.filter(c => c !== a && sentuh(a.poli, c.poli).celah < .5).length)), i = nilai.indexOf(Math.max(...nilai)), a = sisa.splice(i, 1)[0]; H.push({ b: a, induk: null, s: null }); pohon.push({ b: a, d: 0 }); }
  const C = new Map(), sn = (a, b) => { let m = C.get(a); if (!m) C.set(a, m = new Map()); if (!m.has(b)) m.set(b, sentuh(a.poli, b.poli)); return m.get(b); };
  while (sisa.length) { let m = 1e9, o = null; for (const a of sisa) for (const p of pohon) { const s = sn(a, p.b), v = s.celah + .3 * p.d - Math.min(.25, s.tumpang) - (p.b.luas || 1) * .004; if (v < m) { m = v; o = { b: a, induk: p.b, s, d: p.d }; } } sisa.splice(sisa.indexOf(o.b), 1); H.push(o); pohon.push({ b: o.b, d: o.d + 1 }); }
  return H;
}
const kena = (s, m) => { for (let i = 0; i < s.p.length; i += 2) if (m.di(s.p[i], s.p[i + 1]) < s.w / 2) return true; return false; };
// seberapa banyak coretan berada di dalam bagian (0..1)
export function porsiDalam(s, P) { let n = 0, d = 0; const p = s.p; for (let i = 0; i < p.length; i += 2) { const L = i ? Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]) : .05; n += L; if (dalam(P, p[i], p[i + 1])) d += L; } return n ? d / n : 0; }

// gambar robot yang menyambung jadi satu: gumpalan besar = badan/kepala, yang menjulur = tangan/kaki
export function pisah(M) {
  const { w, h, f } = M, N = w * h, D = jarak(w, h, k => f[k] >= 0); let R = 0; for (let k = 0; k < N; k++) if (D[k] > R) R = D[k]; if (R < .42) return null;
  const rho = Math.min(.85, Math.max(.3, R * .52)), C = kelompok(w, h, k => D[k] > rho); const inti = []; for (let n = 1; n <= C.n; n++) { let m = 0; for (let k = 0; k < N; k++) if (C.no[k] === n && D[k] > m) m = D[k]; if (m > Math.max(rho * 1.12, R * .4)) inti.push(n); } if (!inti.length || inti.length > 6) return null;
  const J = inti.map(n => jarak(w, h, k => C.no[k] === n)), dekat = new Float32Array(N).fill(99), mil = new Int8Array(N).fill(-1); for (let k = 0; k < N; k++) for (let n = 0; n < J.length; n++) if (J[n][k] < dekat[k]) { dekat[k] = J[n][k]; mil[k] = n; }
  const batas = rho * 1.06 + .03, L = kelompok(w, h, k => f[k] < 0 && dekat[k] > batas, false), juntai = []; for (let n = 1; n <= L.n; n++) { let jauh = 0; for (let k = 0; k < N; k++) if (L.no[k] === n && dekat[k] - batas > jauh) jauh = dekat[k] - batas; if (jauh > .55 && L.luas[n] > .14) juntai.push(n); }
  if (inti.length < 2 && !juntai.length) return null; const H = [];
  for (let n = 0; n < inti.length; n++) { const g = new Float32Array(N).fill(9); for (let k = 0; k < N; k++) { if (f[k] > SD) continue; let v = f[k]; if (juntai.includes(L.no[k])) v = Math.max(v, dekat[k] - batas - .04); for (let m = 0; m < J.length; m++) if (m !== n) v = Math.max(v, (J[n][k] - J[m][k]) / 2 - .05); g[k] = v; } H.push(M.salin(g)); }
  for (const n of juntai) { const g = new Float32Array(N).fill(9), U = jarak(w, h, k => L.no[k] === n); for (let k = 0; k < N; k++) if (f[k] < SD && U[k] < .24) g[k] = Math.max(f[k], U[k] - .17, dekat[k] < batas ? batas - .14 - dekat[k] : -9); H.push(M.salin(g)); }
  return H;
}

// ---------- kembungkan: selesaikan lengkung halus (persamaan Poisson) di dalam bentuk ----------
function ratakan(f, w, h, g, D, u, it, om) { // selesaikan lengkung di petak f (negatif = dalam), g = sel per satuan
  const mer = [], hit = []; for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) { const k = j * w + i; if (f[k] < 0) ((i + j) & 1 ? hit : mer).push(k); } const ur = mer.concat(hit), n = ur.length, a = new Float32Array(n * 5);
  for (let q = 0; q < n; q++) { const k = ur[q], v = f[k], t = o => f[o] < 0 ? 1 : Math.max(.08, v / (v - f[o])), l = t(k - 1), r = t(k + 1), b = t(k - w), e = t(k + w), A = 2 / (l * (l + r)), B = 2 / (r * (l + r)), C = 2 / (b * (b + e)), E = 2 / (e * (b + e)), d = 1 / (A + B + C + E); a[5 * q] = f[k - 1] < 0 ? A * d : 0; a[5 * q + 1] = f[k + 1] < 0 ? B * d : 0; a[5 * q + 2] = f[k - w] < 0 ? C * d : 0; a[5 * q + 3] = f[k + w] < 0 ? E * d : 0; a[5 * q + 4] = d / g / g; }
  for (let s = 0; s < it; s++) for (let q = 0, p = 0; q < n; q++, p += 5) { const k = ur[q]; u[k] += om * (a[p] * u[k - 1] + a[p + 1] * u[k + 1] + a[p + 2] * u[k - w] + a[p + 3] * u[k + w] + a[p + 4] - u[k]); } return ur;
}
export function kembung(M) {
  const { w, h, f } = M, N = w * h, u = new Float32Array(N), D = jarak(w, h, k => f[k] >= 0); let R = 0; for (let k = 0; k < N; k++) if (D[k] > R) R = D[k]; const c = Math.max(6, R * G * 2.2), om = x => 2 / (1 + Math.sin(Math.PI / x)); let it = Math.round(Math.min(260, c * 2 + 12));
  if (R > .5) { // kasar dulu di setengah ketelitian, lalu dihaluskan
    const W = (w + 1) >> 1, H = (h + 1) >> 1, F = new Float32Array(W * H), U = new Float32Array(W * H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = Math.min(h - 1, 2 * j) * w + Math.min(w - 1, 2 * i); F[j * W + i] = f[k]; const d = D[k]; U[j * W + i] = d * (R - d / 2) * .5; } ratakan(F, W, H, G / 2, D, U, Math.round(c + 12), om(c / 2)); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i; if (f[k] >= 0) continue; const a = i >> 1, b = j >> 1, x = (i & 1) / 2, y = (j & 1) / 2, a1 = Math.min(W - 1, a + 1), b1 = Math.min(H - 1, b + 1); u[k] = (U[b * W + a] * (1 - x) + U[b * W + a1] * x) * (1 - y) + (U[b1 * W + a] * (1 - x) + U[b1 * W + a1] * x) * y; } it = 26;
  } else for (let k = 0; k < N; k++) if (f[k] < 0) { const d = D[k]; u[k] = d * (R - d / 2) * .5; }
  const ur = ratakan(f, w, h, G, D, u, it, R > .5 ? 1.55 : om(c)), n = ur.length, luas = n / G / G, A = Math.min(1, Math.max(.4, .27 * Math.sqrt(luas) + .12)), z = new Float32Array(N); let t = 0; for (let q = 0; q < n; q++) { const k = ur[q], v = A * Math.tanh(Math.sqrt(Math.max(0, 2 * u[k])) / A); z[k] = v; if (v > t) t = v; } return { z, tebal: t, R, D };
}

// jala segitiga depan-belakang. kembalikan larik untuk three.js (pusat = titik putar)
export function jala(M, Z, pusat, sel) {
  const { w, h, f, x0, y0 } = M, k = sel || 3, V = [], Nn = [], I = [], uv = [], W = (w - 1) / G, H = (h - 1) / G, nd = new Map(), ts = new Map(), z = Z.z, zz = (i, j) => i < 0 || j < 0 || i >= w || j >= h ? 0 : z[j * w + i];
  const tambah = (x, y, q, nx, ny, nz) => { V.push(x - pusat[0], y - pusat[1], q); Nn.push(nx, ny, nz); uv.push((x - x0) / W, (y - y0) / H); return V.length / 3 - 1; };
  const simpul = (i, j) => { const q = j * w + i; if (nd.has(q)) return nd.get(q); const v = zz(i, j), gx = (zz(i + 1, j) - zz(i - 1, j)) * G / 2, gy = (zz(i, j + 1) - zz(i, j - 1)) * G / 2, L = Math.hypot(gx, gy, 1), x = x0 + i / G, y = y0 + j / G, a = tambah(x, y, v, -gx / L, -gy / L, 1 / L); tambah(x, y, -v, -gx / L, -gy / L, -1 / L); nd.set(q, a); return a; }; // belakang = a + 1
  const tepi = (i, j, s) => { const q = (j * w + i) * 2 + s; if (ts.has(q)) return ts.get(q); let a = 0, b = k; const fa = f[j * w + i] < 0; for (let t = 1; t <= k; t++) { const ii = s ? i : i + t, jj = s ? j + t : j; if ((f[jj * w + ii] < 0) !== fa) { b = t; a = t - 1; break; } } const o = t => s ? f[(j + t) * w + i] : f[j * w + i + t], A = o(a), B = o(b), t = a + Math.min(.97, Math.max(.03, A / (A - B))), x = x0 + (s ? i : i + t) / G, y = y0 + (s ? j + t : j) / G, e = 1.2 / G, gx = Math.min(1, M.di(x + e, y)) - Math.min(1, M.di(x - e, y)), gy = Math.min(1, M.di(x, y + e)) - Math.min(1, M.di(x, y - e)), L = Math.hypot(gx, gy) || 1, v = tambah(x, y, 0, gx / L, gy / L, 0); ts.set(q, v); return v; };
  const di = (i, j) => i < w && j < h && f[j * w + i] < 0;
  for (let j = 0; j < h - 1; j += k) for (let i = 0; i < w - 1; i += k) {
    const a = di(i, j), b = di(i + k, j), c = di(i + k, j + k), d = di(i, j + k), n = a | b << 1 | c << 2 | d << 3; if (!n) continue; const P = []; // titik keliling sel; simpul dicatat sebagai [indeks, punya belakang]
    const s = (x, y) => P.push([simpul(x, y), 1]), t = (x, y, q) => P.push([tepi(x, y, q), 0]);
    const kipas = L => { for (let q = 1; q + 1 < L.length; q++) { const A = L[0], B = L[q], C = L[q + 1]; I.push(A[0], B[0], C[0], A[0] + A[1], C[0] + C[1], B[0] + B[1]); } };
    if ((n === 5 || n === 10) && M.di(x0 + (i + k / 2) / G, y0 + (j + k / 2) / G) >= 0) { if (n === 5) { kipas([[simpul(i, j), 1], [tepi(i, j, 0), 0], [tepi(i, j, 1), 0]]); kipas([[simpul(i + k, j + k), 1], [tepi(i, j + k, 0), 0], [tepi(i + k, j, 1), 0]]); } else { kipas([[simpul(i + k, j), 1], [tepi(i + k, j, 1), 0], [tepi(i, j, 0), 0]]); kipas([[simpul(i, j + k), 1], [tepi(i, j, 1), 0], [tepi(i, j + k, 0), 0]]); } continue; }
    if (a) s(i, j); if (a !== b) t(i, j, 0); if (b) s(i + k, j); if (b !== c) t(i + k, j, 1); if (c) s(i + k, j + k); if (c !== d) t(i, j + k, 0); if (d) s(i, j + k); if (d !== a) t(i, j, 1); kipas(P);
  }
  return { pos: new Float32Array(V), nor: new Float32Array(Nn), uv: new Float32Array(uv), idx: V.length / 3 > 65535 ? new Uint32Array(I) : new Uint16Array(I), W, H };
}

// ---------- hubungan antarbagian ----------
// titik sambung bagian A (baru) ke B: { x, y, celah, tumpang }
export function sentuh(A, B) {
  const a = kotakPoli(A), b = kotakPoli(B), k = [Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])]; let n = 0, X = 0, Y = 0; if (k[0] < k[2] && k[1] < k[3]) { const s = Math.max(.05, Math.min(.12, Math.max(k[2] - k[0], k[3] - k[1]) / 40)); for (let y = k[1] + s / 2; y < k[3]; y += s) for (let x = k[0] + s / 2; x < k[2]; x += s) if (dalam(A, x, y) && dalam(B, x, y)) { n++; X += x; Y += y; } if (n > 1) return { x: X / n, y: Y / n, celah: 0, tumpang: n * s * s }; }
  let d = 1e9, o = null; for (const p of A) for (let i = 0; i < p.length; i += 2) for (const q of B) for (let j = 0, m = q.length; j < m; j += 2) { const l = (j + 2) % m, x1 = q[j], y1 = q[j + 1], dx = q[l] - x1, dy = q[l + 1] - y1, t = Math.max(0, Math.min(1, ((p[i] - x1) * dx + (p[i + 1] - y1) * dy) / (dx * dx + dy * dy || 1e-9))), x = x1 + dx * t, y = y1 + dy * t, e = Math.hypot(p[i] - x, p[i + 1] - y); if (e < d) { d = e; o = [p[i], p[i + 1], x, y]; } }
  return { x: (o[0] + o[2]) / 2, y: (o[1] + o[3]) / 2, celah: d, tumpang: 0, a: [o[0], o[1]], b: [o[2], o[3]] };
}
// ciri bentuk: bulat (1 = lingkaran), dan pegas (garis zigzag yang renggang)
export function ciri(P, cat = []) {
  let A = 0, K = 0; for (const p of P) { A += luasPoli(p); K += keliling(p); } const b = kotakPoli(P), bulat = 4 * Math.PI * A / (K * K), lb = b[2] - b[0], tg = b[3] - b[1]; let belok = 0, pjg = 0;
  for (const s of cat) { if (porsiDalam(s, P) < .6) continue; const p = sederhana(s.p, .12, false); pjg += panjang(p); for (let i = 4; i < p.length; i += 2) { const ax = p[i - 2] - p[i - 4], ay = p[i - 1] - p[i - 3], bx = p[i] - p[i - 2], by = p[i + 1] - p[i - 1], c = (ax * bx + ay * by) / (Math.hypot(ax, ay) * Math.hypot(bx, by) || 1); if (c < .25) belok++; } }
  return { luas: A, bulat, lebar: lb, tinggi: tg, roda: bulat > .8 && Math.min(lb, tg) / Math.max(lb, tg) > .78 && lb > .7, pegas: belok >= 4 && A / (lb * tg || 1) < .62 && pjg > 2.2 * Math.hypot(lb, tg) };
}
