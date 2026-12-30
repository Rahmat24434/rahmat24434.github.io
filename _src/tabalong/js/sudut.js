// Sudut persimpangan yang membulat seperti jalan sungguhan. Di antara dua ruas yang bersebelahan ditambahkan tambalan berlengkung ke dalam.
// Lengkungnya mengecil sendiri bila ada tiang, pohon, pagar, atau rumah di pojok itu. Dipakai oleh pandangan atas dan pandangan 3D.
import { LEBAR, diKotak } from './jalan.js';
const TAU = Math.PI * 2, LENGKUNG = [6.4, 6, 5.4, 4.8, 3.8, 2.8, 2.4], LUNAK = /^(semak|rumput|ilalang|bunga|pisang|singkong|pakis|padi|jagung|cabai|tomat|timun|kangkung)/;
/** potongan ruas 45 m pertama dihitung dari simpulnya: x, y, jarak */
const potong = (E, uj) => { const P = E.P, S = E.S, n = S.length, Q = []; for (let i = 0; i < n; i++) { const j = uj ? n - 1 - i : i, s = uj ? E.L - S[j] : S[j]; Q.push(P[j * 2], P[j * 2 + 1], s); if (s > 45) break; } return Q; };
/** titik di tepi ruas, s meter dari simpul, beserta arah ke luar; sisi 1 = kiri menurut arah keluar */
const tepi = (r, s, sisi) => { const Q = r.Q; let j = 3; while (j < Q.length - 3 && Q[j + 2] < s) j += 3; const f = (s - Q[j - 1]) / (Q[j + 2] - Q[j - 1] || 1), dx = Q[j] - Q[j - 3], dy = Q[j + 1] - Q[j - 2], l = Math.hypot(dx, dy) || 1, nx = -dy / l * sisi, ny = dx / l * sisi; return [Q[j - 3] + dx * f + nx * r.w, Q[j - 2] + dy * f + ny * r.w, nx, ny]; };
/** jarak ke sumbu ruas */
const kePoros = (r, x, y) => { const Q = r.Q; let b = 1e9; for (let j = 3; j < Q.length; j += 3) { const ax = Q[j - 3], ay = Q[j - 2], dx = Q[j] - ax, dy = Q[j + 1] - ay, l = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l)), ex = ax + dx * t - x, ey = ay + dy * t - y, q = ex * ex + ey * ey; if (q < b) b = q; } return Math.sqrt(b); };
/** seberapa jauh dari simpul tepi ruas p keluar dari badan ruas q; -1 bila tidak bersilang */
const keluar = (p, q, sisi) => { const m = Math.min(26, p.E.L * .46), luar = s => { const [x, y] = tepi(p, s, sisi); return kePoros(q, x, y) > q.w; }; if (luar(0)) return -1; let s = .8; while (s <= m && !luar(s)) s += .8; if (s > m) return -1; let a = s - .8, b = s; for (let i = 0; i < 5; i++) { const c = (a + b) / 2; if (luar(c)) b = c; else a = c; } return b; };
/** letak titik terhadap tambalan: 0 di pojok dalam, 1 di lengkung luarnya, 9 di luar pojok itu */
const letak = (f, x, y) => { const dx = x - f.x, dy = y - f.y, D = f.ax * f.by - f.ay * f.bx, a = (dx * f.by - dy * f.bx) / D, b = (f.ax * dy - f.ay * dx) / D; return a < -.03 || b < -.03 ? 9 : Math.sqrt(Math.max(a, 0)) + Math.sqrt(Math.max(b, 0)); };
const susut = (f, k) => { f.ax *= k; f.ay *= k; f.bx *= k; f.by *= k; f.t *= k; };
/** semua tambalan sudut yang menyentuh satu ubin, dihitung sekali. milik = simpulnya di ubin ini, jadi ubin inilah yang menggambarnya */
export function sudutUbin(D, u) {
  if (u.sd) return u.sd; const J = D.J, O = u.sd = [], B = u.ub || 250, x0 = u.x0, y0 = u.y0, N = new Set(), T = 9; diKotak(J, x0 - T, y0 - T, x0 + B + T, y0 + B + T, (e, j) => { const E = J.E[e]; if (E.k > 6) return; if (!j) N.add(E.a); if (j === E.S.length - 2) N.add(E.b); });
  for (const n of N) {
    const X = J.X[n], Y = J.Y[n]; if (X < x0 - T || X >= x0 + B + T || Y < y0 - T || Y >= y0 + B + T) continue; const A = []; let layang = 0; for (const i of J.T[n]) { const E = J.E[i]; if (E.ly) layang = 1; if (E.k > 6 || E.jb || E.rp || E.L < 5 || E.a === E.b) continue; const r = { E, w: LEBAR[E.k] / 2, Q: potong(E, E.a === n ? 0 : 1) }, [px, py, nx, ny] = tepi(r, Math.min(3, E.L * .4), 1); r.h = Math.atan2(py - ny * r.w - Y, px - nx * r.w - X); A.push(r); }
    if (A.length < 2 || layang) continue; A.sort((a, b) => a.h - b.h);
    for (let i = 0; i < A.length; i++) {
      const p = A[i], q = A[(i + 1) % A.length]; if (p === q) continue; let th = q.h - p.h; if (th <= 0) th += TAU; if (th < .38 || th > 2.75) continue; const sp = keluar(p, q, 1), sq = keluar(q, p, -1); if (sp < 0 || sq < 0) continue; const a = tepi(p, sp, 1), b = tepi(q, sq, -1); if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 1.6) continue;
      const t = Math.min(LENGKUNG[p.E.k], LENGKUNG[q.E.k], p.E.L * .46 - sp, q.E.L * .46 - sq); if (t < .9) continue; const a1 = tepi(p, sp + t, 1), b1 = tepi(q, sq + t, -1), x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, tn = p.E.tn || q.E.tn, f = { x, y, ax: a1[0] - x, ay: a1[1] - y, bx: b1[0] - x, by: b1[1] - y, t, pn: [a1[2], a1[3]], qn: [b1[2], b1[3]], k: tn ? Math.max(p.E.k, q.E.k) : Math.min(p.E.k, q.E.k), tn: !!tn, ep: tn && !p.E.tn ? .12 : .9, eq: tn && !q.E.tn ? .12 : .9, milik: X >= x0 && X < x0 + B && Y >= y0 && Y < y0 + B };
      const c = (f.ax * f.bx + f.ay * f.by) / (Math.hypot(f.ax, f.ay) * Math.hypot(f.bx, f.by) || 1); if (c > .94 || c < -.92) continue; if (D.air(a1[0], a1[1]) > -.8 || D.air(b1[0], b1[1]) > -.8) continue; O.push(f);
    }
  }
  if (!O.length) return O; const kecilkan = (f, x, y, r) => { const l = Math.hypot(x - f.x, y - f.y) || 1, s = letak(f, x - (x - f.x) / l * Math.min(r, l * .9), y - (y - f.y) / l * Math.min(r, l * .9)); if (s < 1.06) susut(f, (s / 1.08) ** 2); };
  /* benda di pojok: tanaman lunak disingkirkan, sisanya membuat lengkungnya mengecil */
  for (const s of u.S) for (const f of O) if (Math.abs(s.x - f.x) < 9 && Math.abs(s.y - f.y) < 9) { if (LUNAK.test(s.n)) { if (letak(f, s.x, s.y) < 1.15) s.sembunyi = 1; } else kecilkan(f, s.x, s.y, .45); }
  for (const f of O) for (let i = 0; i < u.T.length; i += 6) { const cx = u.T[i], cy = u.T[i + 1], l = u.T[i + 2], w = u.T[i + 3], c = u.T[i + 4], s = u.T[i + 5]; if (Math.abs(cx - f.x) > l + w + 8 || Math.abs(cy - f.y) > l + w + 8) continue; for (let a = -1; a <= 1; a += .5) for (let b = -1; b <= 1; b += .5) if (Math.abs(a) === 1 || Math.abs(b) === 1) kecilkan(f, cx + a * l * c - b * w * s, cy + a * l * s + b * w * c, .3); }
  for (const s of u.mk || []) for (const f of O) if (Math.abs(s.x - f.x) < 9 && Math.abs(s.y - f.y) < 9 && letak(f, s.x, s.y) < 1.1) s.sembunyi = 1;
  const H = O.filter(f => f.t > .8); for (const f of H) f.tb = Math.hypot((f.ax + f.bx) / 4, (f.ay + f.by) / 4); return u.sd = H;
}
/** jarak ke tepi tambalan terdekat, negatif di dalamnya; 99 bila tidak ada */
export function jarakSudut(O, x, y) { let d = 99; for (const f of O) { if (Math.abs(x - f.x) > 9 || Math.abs(y - f.y) > 9) continue; const s = letak(f, x, y); if (s < 3) d = Math.min(d, (s - 1) * f.tb); } return d; }
/** jala satu tambalan: titik dalam di atas aspal kedua ruas, titik di lengkung, dan titik bahu di luarnya */
export function tambalSudut(f, tinggi, o, bahu, x0, y0) {
  const N = 7, d0 = o.v.length / 8, kls = f.k + (f.tn ? 16 : 0) + 64, C = [f.x - (f.pn[0] * f.ep + f.qn[0] * f.eq) * .8, f.y - (f.pn[1] * f.ep + f.qn[1] * f.eq) * .8], P = [f.x + f.ax - f.pn[0] * f.ep, f.y + f.ay - f.pn[1] * f.ep], Q = [f.x + f.bx - f.qn[0] * f.eq, f.y + f.by - f.qn[1] * f.eq], tm = (x, y, d) => o.v.push(x - x0, y - y0, tinggi(x, y), 10 + d, 10, 0, 0, kls);
  for (let i = 0; i <= N; i++) { const b = i / N, a = 1 - b, x = f.x + a * a * f.ax + b * b * f.bx, y = f.y + a * a * f.ay + b * b * f.by, g = b < .5 ? b * 2 : 2 - b * 2, R = b < .5 ? P : Q, ix = R[0] + (C[0] - R[0]) * g, iy = R[1] + (C[1] - R[1]) * g, l = Math.hypot(x - ix, y - iy) || 1, nx = (x - ix) / l, ny = (y - iy) / l; tm(ix, iy, -l); tm(x, y, 0); tm(x + nx * bahu, y + ny * bahu, bahu); }
  for (let i = 0; i < N; i++) { const k = d0 + i * 3; o.i.push(k, k + 1, k + 3, k + 1, k + 4, k + 3, k + 1, k + 2, k + 4, k + 2, k + 5, k + 4); }
}
