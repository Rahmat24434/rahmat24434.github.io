// Lampu lalu lintas di letak aslinya: tiap persimpangan bergiliran, dan kendaraan lain maupun jalan otomatis ikut berhenti.
import * as Jl from './jalan.js';
const PI = Math.PI, SIKLUS = 40, HIJAU = 16, KUNING = 3;
/** kode nyala: 1 merah, 2 kuning, 3 hijau */
export const WARNA_LAMPU = [null, [1, .10, .06], [1, .66, .08], [.10, 1, .42]];
export class Lampu {
  constructor(J, T) {
    this.L = []; this.t = 0; this.G = []; const cabang = n => J.T[n].length >= 3, catat = (g, e, s, a, tiang) => { const E = J.E[e], h = arah(E, s) + (a > 0 ? 0 : PI), [x, y] = titik(E, s), lb = Jl.LEBAR[E.k] / 2, o = lb + 1.6, l = { e, s, a, x, y, h, lb, k: 1, f: 0, px: x - Math.sin(h) * o, py: y + Math.cos(h) * o, ax: h - PI / 2, x0: x - Math.sin(h) * o, y0: y + Math.cos(h) * o, tiang, o: null, kls: E.k }; g.L.push(l); this.L.push(l); (E.lm || (E.lm = [])).push(l); };
    // persimpangan = lampu yang berdekatan; tiap lampu menghadang kendaraan yang menuju ke tengahnya
    const R = []; for (const q of T.lampu) { const g = R.find(g => Math.hypot(g.x / g.Q.length - q[0], g.y / g.Q.length - q[1]) < 80); if (g) { g.x += q[0]; g.y += q[1]; g.Q.push(q); } else R.push({ x: q[0], y: q[1], Q: [q] }); }
    R.forEach((r, i) => {
      const g = { x: r.x / r.Q.length, y: r.y / r.Q.length, L: [] }; for (const [x, y] of r.Q) {
        const j = Jl.terdekat(J, x, y, 30, 5); if (!j) continue; const E = J.E[j.e]; if (r.Q.length > 1) { catat(g, j.e, j.s, Math.cos(j.h) * (g.x - j.x) + Math.sin(j.h) * (g.y - j.y) > 0 ? 1 : -1, true); continue; }
        /* satu lampu untuk seluruh simpang: semua jalan besar yang masuk ke sana ikut diatur */ const n = [E.a, E.b].filter(cabang).sort((p, q) => Math.hypot(J.X[p] - x, J.Y[p] - y) - Math.hypot(J.X[q] - x, J.Y[q] - y))[0]; let c = 0; if (n !== undefined) for (const k of J.T[n]) { const F = J.E[k]; if (F.k > 3 || F.L < 24) continue; catat(g, k, F.b === n ? F.L - 9 : 9, F.b === n ? 1 : -1, !c++); }
      }
      if (!g.L.length) return; const u = g.L.reduce((a, b) => b.kls < a.kls ? b : a); for (const l of g.L) { l.f = Math.abs(Math.sin(l.h - u.h)) < .62 ? 0 : 1; l.gs = i * 7.3 % SIKLUS; } this.G.push(g);
    });
  }
  kode(l, w) { const t = ((w + l.gs - l.f * SIKLUS / 2) % SIKLUS + SIKLUS) % SIKLUS; return t < HIJAU ? 3 : t < HIJAU + KUNING ? 2 : 1; }
  tiap(dt, K) { if ((this.t -= dt) > 0) return; this.t = .15; for (const l of this.L) { l.k = this.kode(l, K.w); if (l.o) l.o.fase = -l.k; } }
  /** lampu yang sedang didekati dari arah h: { l, d } dengan d = meter sampai garis berhenti */
  depan(x, y, h, jauh = 46) { let b = null, bd = jauh; for (const l of this.L) { const dx = l.x - x, dy = l.y - y; if (Math.abs(dx) > jauh || Math.abs(dy) > jauh) continue; const c = Math.cos(l.h), s = Math.sin(l.h), d = dx * c + dy * s; if (d < -1.5 || d > bd || Math.abs(dy * c - dx * s) > l.lb + 2.2 || Math.cos(h - l.h) < .55) continue; b = l; bd = d; } return b && { l: b, d: bd }; }
  /** nyala lampu: di 3D bola lampunya sendiri yang menyala, dari atas digambar di atas kotaknya */
  gambar(A, L, op, K) {
    const p = K.p, m = K.sk.malam, tiga = K.aktif3; for (const l of this.L) {
      if (!l.tiang || Math.abs(l.px - p.x) > 95 || Math.abs(l.py - p.y) > 95) continue; const z = K.D.tinggi(l.px, l.py), w = WARNA_LAMPU[l.k], a = tiga ? l.ax : l.ax2 ?? l.ax, c = Math.cos(a), s = Math.sin(a);
      for (const [lx, lz] of [[0, 3.4], [2.4, 4.3]]) { const x = l.px + lx * c + .26 * s, y = l.py + lx * s - .26 * c, zz = z + lz + .35 - .35 * (l.k - 1); if (tiga) op.butir.push([x, y, zz, .30, w[0] * .55, w[1] * .55, w[2] * .55, -1]); else { if (l.k > 1) op.butir.push([x, y, z + lz + .35, .20, .06, .06, .065, 1]); op.butir.push([x, y, zz, .26, w[0], w[1], w[2], 1]); op.butir.push([x, y, zz, .62, w[0] * .6, w[1] * .6, w[2] * .6, -1]); } if (m > .15 && lx) L.push([x, y, zz, 8, w[0] * 1.3 * m, w[1] * 1.3 * m, w[2] * 1.3 * m]); }
    }
  }
}
const titik = (E, s) => { const P = E.P, Q = E.S; let j = 1; while (j < Q.length - 1 && Q[j] < s) j++; const f = (s - Q[j - 1]) / (Q[j] - Q[j - 1] || 1); return [P[j * 2 - 2] + (P[j * 2] - P[j * 2 - 2]) * f, P[j * 2 - 1] + (P[j * 2 + 1] - P[j * 2 - 1]) * f]; };
const arah = (E, s) => { const P = E.P, Q = E.S; let j = 1; while (j < Q.length - 1 && Q[j] < s) j++; return Math.atan2(P[j * 2 + 1] - P[j * 2 - 1], P[j * 2] - P[j * 2 - 2]); };
