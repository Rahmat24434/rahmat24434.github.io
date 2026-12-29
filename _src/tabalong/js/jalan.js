// Jaring jalan asli Tabalong (OpenStreetMap): baca berkas, cari jalan terdekat, rute GPS, pita untuk digambar.
export const LEBAR = [8, 7.4, 6.6, 6, 4.8, 3.4, 3, 1.8, 30, 12];           // lebar per kelas (m)
export const LAJU = [22, 20, 19, 17, 13, 9, 8, 5];                          // laju wajar motor per kelas (m/s)
const G = 250;                                                              // sel indeks

/** pecah ruas panjang supaya tiap potongan muat di satu ubin gambar */
export function rapatkan(P, maks = 40) { let n = 0; const m = P.length / 2 - 1; for (let i = 0; i < m; i++) n += Math.max(1, Math.ceil(Math.hypot(P[i * 2 + 2] - P[i * 2], P[i * 2 + 3] - P[i * 2 + 1]) / maks)); if (n === m) return P; const Q = new Float64Array((n + 1) * 2); let c = 0; for (let i = 0; i < m; i++) { const ax = P[i * 2], ay = P[i * 2 + 1], dx = P[i * 2 + 2] - ax, dy = P[i * 2 + 3] - ay, k = Math.max(1, Math.ceil(Math.hypot(dx, dy) / maks)); for (let j = 0; j < k; j++) { Q[c++] = ax + dx * j / k; Q[c++] = ay + dy * j / k; } } Q[c++] = P[m * 2]; Q[c] = P[m * 2 + 1]; return Q; }

export function baca(buf, nama) {
  const b = new Uint8Array(buf); let p = 0;
  const vi = () => { let r = 0, s = 0, c; do { c = b[p++]; r += (c & 127) * 2 ** s; s += 7; } while (c > 127); return r; };
  const zz = () => { const v = vi(); return v % 2 ? -(v + 1) / 2 : v / 2; };
  const n = vi(), X = new Float64Array(n), Y = new Float64Array(n); let x = 0, y = 0;
  for (let i = 0; i < n; i++) { x += zz(); y += zz(); X[i] = x / 4; Y[i] = y / 4; }
  const m = vi(), E = new Array(m); let a = 0;
  for (let i = 0; i < m; i++) {
    a += zz(); const c = a + zz(), k = b[p++], nm = vi(); let q = vi(), P = new Float64Array((q + 2) * 2); let u = Math.round(X[a] * 4), v = Math.round(Y[a] * 4);
    P[0] = X[a]; P[1] = Y[a]; for (let j = 1; j <= q; j++) { u += zz(); v += zz(); P[j * 2] = u / 4; P[j * 2 + 1] = v / 4; } P[(q + 1) * 2] = X[c]; P[(q + 1) * 2 + 1] = Y[c]; P = rapatkan(P); q = P.length / 2 - 2;
    const S = new Float64Array(q + 2); for (let j = 1; j < q + 2; j++) S[j] = S[j - 1] + Math.hypot(P[j * 2] - P[j * 2 - 2], P[j * 2 + 1] - P[j * 2 - 1]);
    E[i] = { a, b: c, k: k & 7, jb: !!(k & 8), tn: !!(k & 16), n: nama[nm] || '', P, S, L: S[q + 1] };
  }
  const T = Array.from({ length: n }, () => []); E.forEach((e, i) => { T[e.a].push(i); if (e.b !== e.a) T[e.b].push(i); });
  const S = new Map();
  E.forEach((e, i) => { const P = e.P; for (let j = 0; j + 3 < P.length; j += 2) { const x0 = Math.floor(Math.min(P[j], P[j + 2]) / G), x1 = Math.floor(Math.max(P[j], P[j + 2]) / G), y0 = Math.floor(Math.min(P[j + 1], P[j + 3]) / G), y1 = Math.floor(Math.max(P[j + 1], P[j + 3]) / G);
    for (let u = x0; u <= x1; u++) for (let v = y0; v <= y1; v++) { const k = u * 4096 + v; let s = S.get(k); if (!s) S.set(k, s = []); s.push(i, j >> 1); } } });
  // komponen terbesar
  const K = new Int32Array(n).fill(-1); let best = 0, bs = 0; for (let i = 0; i < n; i++) if (K[i] < 0) { const st = [i]; K[i] = i; let c = 0; while (st.length) { const q = st.pop(); c++; for (const e of T[q]) { const o = E[e].a === q ? E[e].b : E[e].a; if (K[o] < 0) { K[o] = i; st.push(o); } } } if (c > bs) { bs = c; best = i; } }
  return { X, Y, E, T, S, utama: i => K[i] === best };
}

/** segmen jalan yang menyentuh kotak: fn(edge, indeks segmen) */
export function diKotak(J, x0, y0, x1, y1, fn) {
  const c = new Set(); for (let u = Math.floor(x0 / G); u <= Math.floor(x1 / G); u++) for (let v = Math.floor(y0 / G); v <= Math.floor(y1 / G); v++) { const s = J.S.get(u * 4096 + v); if (!s) continue; for (let i = 0; i < s.length; i += 2) { const k = s[i] * 4096 + s[i + 1]; if (!c.has(k)) { c.add(k); fn(s[i], s[i + 1]); } } }
}

/** lantai jembatan satu ruas: ketinggian menurut jarak dari ujung, sedikit melengkung di tengah */
export function dek(E, medan) {
  if (E.dk) return E.dk; const P = E.P, n = P.length, z0 = medan(P[0], P[1]), z1 = medan(P[n - 2], P[n - 1]), H = Math.max(.35, Math.min(1.7, .25 + E.L * .024));
  const f = s => { const t = Math.max(0, Math.min(1, s / (E.L || 1))), q = 2 * t - 1; return z0 + (z1 - z0) * t + H * (1 - q * q * q * q); }; f.H = H; return E.dk = f;
}
/** sel 64 m -> jembatan yang menyentuhnya */
export function selJembatan(J) { const M = new Map(); J.E.forEach((E, i) => { if (!E.jb) return; const P = E.P, h = LEBAR[E.k] / 2 + 3; for (let j = 0; j + 3 < P.length; j += 2) for (let u = Math.floor((Math.min(P[j], P[j + 2]) - h) / 64); u <= Math.floor((Math.max(P[j], P[j + 2]) + h) / 64); u++) for (let v = Math.floor((Math.min(P[j + 1], P[j + 3]) - h) / 64); v <= Math.floor((Math.max(P[j + 1], P[j + 3]) + h) / 64); v++) { const k = u * 4096 + v; let c = M.get(k); if (!c) M.set(k, c = []); if (!c.includes(i)) c.push(i); } }); return M; }
/** jembatan di bawah titik: [ruas, jarak dari ujung, jarak dari sumbu] */
export function diJembatan(J, M, x, y, lebih = .5) { const c = M.get(Math.floor(x / 64) * 4096 + Math.floor(y / 64)); if (!c) return null; let r = null, d = 1e9; for (const i of c) { const E = J.E[i], P = E.P, hw = LEBAR[E.k] / 2 + lebih; for (let j = 0; j + 3 < P.length; j += 2) { const ax = P[j], ay = P[j + 1], dx = P[j + 2] - ax, dy = P[j + 3] - ay, l = dx * dx + dy * dy || 1e-9, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l)), q = Math.hypot(ax + dx * t - x, ay + dy * t - y); if (q <= hw && q < d) { d = q; r = [E, E.S[j >> 1] + t * Math.sqrt(l), q]; } } } return r; }

/** titik jalan terdekat; maksk = kelas paling kecil yang boleh */
export function terdekat(J, x, y, maks = 400, maksk = 7, utama = false) {
  let d = maks, r = null;
  for (let R = Math.min(60, maks); ; R = Math.min(maks, R * 3)) {
    diKotak(J, x - R, y - R, x + R, y + R, (i, j) => { const e = J.E[i]; if (e.k > maksk || (utama && !J.utama(e.a))) return; const P = e.P, ax = P[j * 2], ay = P[j * 2 + 1], dx = P[j * 2 + 2] - ax, dy = P[j * 2 + 3] - ay, l = dx * dx + dy * dy || 1e-9, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l)), q = Math.hypot(ax + dx * t - x, ay + dy * t - y);
      if (q < d) { d = q; r = { e: i, j, t, x: ax + dx * t, y: ay + dy * t, d: q, h: Math.atan2(dy, dx), s: e.S[j] + t * Math.sqrt(l), k: e.k, n: e.n, tn: e.tn }; } });
    if ((r && d <= R) || R >= maks) return r;
  }
}

function potong(e, s0, s1) {                                                // titik sepanjang ruas dari jarak s0 ke s1
  const P = e.P, S = e.S, o = []; const di = s => { let j = 1; while (j < S.length - 1 && S[j] < s) j++; const f = (s - S[j - 1]) / (S[j] - S[j - 1] || 1); return [P[j * 2 - 2] + (P[j * 2] - P[j * 2 - 2]) * f, P[j * 2 - 1] + (P[j * 2 + 1] - P[j * 2 - 1]) * f]; };
  o.push(di(s0)); if (s0 < s1) { for (let j = 0; j < S.length; j++) if (S[j] > s0 && S[j] < s1) o.push([P[j * 2], P[j * 2 + 1]]); } else for (let j = S.length - 1; j >= 0; j--) if (S[j] < s0 && S[j] > s1) o.push([P[j * 2], P[j * 2 + 1]]);
  o.push(di(s1)); return o;
}

/** rute tercepat (A*). Balik {P:[[x,y]], L:meter, W:detik, R:[[nama, meter]]} */
export function rute(J, x0, y0, x1, y1) {
  const a = terdekat(J, x0, y0, 3000, 6, true), b = terdekat(J, x1, y1, 3000, 7, true); if (!a || !b) return null;
  const ea = J.E[a.e], eb = J.E[b.e]; if (a.e === b.e) { const P = potong(ea, a.s, b.s); return { P, L: Math.abs(a.s - b.s), W: Math.abs(a.s - b.s) / LAJU[ea.k], R: [[ea.n, Math.abs(a.s - b.s)]], ujung: [b.x, b.y] }; }
  const n = J.X.length, g = new Float64Array(n).fill(Infinity), dari = new Int32Array(n).fill(-1), lewat = new Int32Array(n).fill(-1), H = [], w = e => e.L / (LAJU[e.k] * (e.tn ? .7 : 1)), h = i => Math.hypot(J.X[i] - b.x, J.Y[i] - b.y) / LAJU[0];
  const tukar = (i, j) => { const t = H[i]; H[i] = H[j]; H[j] = t; }, dorong = (f, i) => { H.push([f, i]); let c = H.length - 1; while (c && H[(c - 1) >> 1][0] > H[c][0]) { tukar(c, (c - 1) >> 1); c = (c - 1) >> 1; } }, ambil = () => { const r = H[0], z = H.pop(); if (H.length) { H[0] = z; let c = 0; for (;;) { let l = c * 2 + 1; if (l >= H.length) break; if (l + 1 < H.length && H[l + 1][0] < H[l][0]) l++; if (H[l][0] >= H[c][0]) break; tukar(l, c); c = l; } } return r; };
  const la = LAJU[ea.k], lb = LAJU[eb.k]; g[ea.a] = a.s / la; dorong(g[ea.a] + h(ea.a), ea.a); const s2 = (ea.L - a.s) / la; if (s2 < g[ea.b]) { g[ea.b] = s2; dorong(s2 + h(ea.b), ea.b); }
  let best = Infinity, uj = -1; const selesai = new Uint8Array(n);
  while (H.length) { const [f, i] = ambil(); if (f >= best) break; if (selesai[i]) continue; selesai[i] = 1; if (i === eb.a && g[i] + b.s / lb < best) { best = g[i] + b.s / lb; uj = i; } if (i === eb.b && g[i] + (eb.L - b.s) / lb < best) { best = g[i] + (eb.L - b.s) / lb; uj = i; }
    for (const k of J.T[i]) { const e = J.E[k], o = e.a === i ? e.b : e.a, c = g[i] + w(e); if (c < g[o]) { g[o] = c; dari[o] = i; lewat[o] = k; dorong(c + h(o), o); } } }
  if (uj < 0) return null; const U = []; for (let i = uj; lewat[i] >= 0; i = dari[i]) U.push([lewat[i], dari[i]]); U.reverse(); const aw = U.length ? U[0][1] : uj; let P = potong(ea, a.s, aw === ea.a ? 0 : ea.L); const R = [[ea.n, aw === ea.a ? a.s : ea.L - a.s]];
  const nm = (n, l) => { if (R[R.length - 1][0] === n) R[R.length - 1][1] += l; else R.push([n, l]); };
  for (const [k, i] of U) { const e = J.E[k], q = potong(e, e.a === i ? 0 : e.L, e.a === i ? e.L : 0); q.shift(); P = P.concat(q); nm(e.n, e.L); }
  const q = potong(eb, uj === eb.a ? 0 : eb.L, b.s); q.shift(); P = P.concat(q); nm(eb.n, Math.abs((uj === eb.a ? 0 : eb.L) - b.s)); let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return { P, L, W: best, R, ujung: [b.x, b.y] };
}

/** pita sepanjang garis: 7 angka per titik (x,y,z,u,hw,s,tepi) + kelas. tinggi(x,y) -> z */
export function pita(P, hw, tinggi, o, kelas, bahu = 1.1, x0 = 0, y0 = 0, langkah = 14, ujung = null) {
  const Q = []; for (let i = 0; i < P.length - 1; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], l = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.ceil(l / langkah)); for (let j = 0; j < n; j++) Q.push([ax + (bx - ax) * j / n, ay + (by - ay) * j / n]); } Q.push(P[P.length - 1]);
  const H = hw + bahu, dasar = o.v.length / 8; let s = 0; const L = Q.reduce((a, q, i) => i ? a + Math.hypot(q[0] - Q[i - 1][0], q[1] - Q[i - 1][1]) : 0, 0);
  for (let i = 0; i < Q.length; i++) { const p = Q[Math.max(0, i - 1)], q = Q[i], r = Q[Math.min(Q.length - 1, i + 1)]; let ax = q[0] - p[0], ay = q[1] - p[1], bx = r[0] - q[0], by = r[1] - q[1]; if (!i) { ax = bx; ay = by; } if (i === Q.length - 1) { bx = ax; by = ay; } const la = Math.hypot(ax, ay) || 1, lb = Math.hypot(bx, by) || 1; ax /= la; ay /= la; bx /= lb; by /= lb; let tx = ax + bx, ty = ay + by; const lt = Math.hypot(tx, ty) || 1; tx /= lt; ty /= lt; const c = Math.max(.55, tx * bx + ty * by), nx = -ty / c, ny = tx / c;
    if (i) s += la; const tp = Math.min(s, L - s);
    for (const t of [-1, 1]) { const x = q[0] + nx * H * t, y = q[1] + ny * H * t; o.v.push(x - x0, y - y0, ujung ? ujung(s) : tinggi(x, y), t * H, hw, s, tp, kelas); }
    if (i) { const k = dasar + i * 2; o.i.push(k - 2, k - 1, k, k - 1, k + 1, k); } }
}
export function cakram(x, y, hw, tinggi, o, kelas, bahu = 1.1, x0 = 0, y0 = 0) {
  const H = hw + bahu, d = o.v.length / 8, z = tinggi(x, y), N = 14; o.v.push(x - x0, y - y0, z, 0, hw, 0, 0, kelas); for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; o.v.push(x + Math.cos(a) * H - x0, y + Math.sin(a) * H - y0, tinggi(x + Math.cos(a) * H, y + Math.sin(a) * H), H, hw, 0, 0, kelas); } for (let i = 0; i < N; i++) o.i.push(d, d + 1 + i, d + 1 + (i + 1) % N);
}
