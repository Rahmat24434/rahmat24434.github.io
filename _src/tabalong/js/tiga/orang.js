// Orang dan hewan mode 3D: tiap tokoh satu jala; letak titik tiap sikap disimpan di tekstur, jadi ratusan orang cukup beberapa kali gambar per tokoh.
const { floor, sin, cos, min, max, abs } = Math, PI = Math.PI, batas = (v, a, b) => v < a ? a : v > b ? b : v, halus = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
import { Lar } from './lar.js'; import { bongkarOrang, bongkarGerak } from './bongkar.js';
/** irama dua sikap yang bergantian: [lama sikap pertama, lama sikap kedua, lama berpindah] dalam detik */
const IRAMA = { d: [6.5, 1.7, .5], l: [4.2, 1.5, .5], n: [1.7, 1.5, .35], u: [.62, .62, .42], y: [.42, .42, .3], h: [3.4, 1.2, .4], o: [1.6, .5, .22], v: [1.3, .5, .25] }, BIASA = [.8, .7, .3];
/** pengganti bila seorang tokoh tidak punya sikap yang diminta, atau berkasnya belum sampai */
const GANTI = { a: 'djli', d: 'ji', l: 'ji', q: 'lji', e: 'w', g: 'w', n: 'i', h: 'ni', u: 'mi', y: 'mji', o: 'i', v: 'ti', r: 'i', z: 'qji', b: 'i', m: 'i', c: 'yi', s: 'i', p: 'i', j: 'ldi', t: 'i' };
/** rompi dan baju dinas: titik jalanya tidak cukup rapat untuk garis pantul, jadi bidangnya diratakan di sini dan garisnya digambar tajam di shader menurut tinggi badan. [jenis garis, warna] */
const ROMPI = { polantas: [1, [186, 226, 28]], dishub: [1, [240, 106, 22]], kebersihan: [1, [240, 104, 20]], parkir: [1, [240, 104, 20]], listrik: [1, [243, 176, 26]], damkar: [2, [234, 92, 18]], relawan: [3, [204, 24, 26]] };
function ratakan(b0, j, w, d, F, C, K) {
  for (let i = 0; i < d.v; i++) {
    const y = d.a[1] + F[i * 4 + 1] * d.s, z = d.a[2] + F[i * 4 + 2] * d.s, c = i * 4, r = C[c], g = C[c + 1], b = C[c + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), sat = (mx - mn) / (mx || 1), kulit = r > g && g > b && sat > .22 && sat < .62 && b > 55, isi = k => { C[c] = k[0]; C[c + 1] = k[1]; C[c + 2] = k[2]; }; K[i] = batas(z / 1.9, 0, 1) * 255;
    const celana = z < 1.03 && mx < 112; if (j === 1) { if (b0 === 'listrik' && z < .95 && z > .1 && sat < .24) isi([112, 146, 182]); if (z > (b0 === 'listrik' ? 1 : .93) && z < 1.40 && abs(y) < .185 && !celana && !(kulit && z > 1.31)) isi(w); } else if (j === 2) { if (z > .10 && z < 1.43 && !(kulit && (abs(y) > .17 || z > 1.3)) && (mx > 60 || z > .17)) isi(w); } else if (z > .90 && z < 1.42 && !celana) { if (!kulit && (abs(y) < .2 || z > 1.1)) isi(w); } else if (z > .10 && z < 1.03 && !kulit) isi([44, 47, 56]);
  }
}
export class Orang {
  constructor(G) { this.G = G; this.M = new Map(); this.ambil = 0; this.nm = new Map(); }
  /** nama gambar 2D -> tokoh dan sikapnya */
  punya(n) { let g = /^(mc_)?(.+?)-([a-z])(\d)(\d)?$/.exec(n), b, s; if (g && this.G.dafO[g[2]]) { b = g[2]; s = g[3]; return { o: 1, b, s, f: g[5] === undefined ? 0 : +g[5], d: +g[4] }; } g = /^mc_(.+)-(\d\d)$/.exec(n); if (g && this.G.dafO[g[1]]) return { o: 1, b: g[1], s: 'mc', f: 0, d: +g[2] % 8 }; g = /^([a-z_]+\d?)-(\w+)$/.exec(n); if (g && this.G.dafO[g[1]]) return { o: 1, b: g[1], s: 'i', f: 0, d: 6 }; return null; }
  ambilBerkas(f, d) { this.ambil++; return this.G.alat.am(this.G.akar + 'jaring2/o/' + f + '.bin', 1).then(q => new Response(new Blob([q]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()).then(d).finally(() => { this.ambil--; }); }
  model(b) { let m = this.M.get(b); if (m !== undefined) return m && m.v ? m : null; if (this.ambil > 4) return null; this.M.set(b, 0); this.ambilBerkas(b, q => this.unggah(b, this.G.dafO[b], q)).catch(() => this.M.delete(b)); return null; }
  /** sikap tambahan (duduk, menyapu, main bola, ...) dimuat saat pertama kali dibutuhkan */
  gerak(b, m) { if (m.x !== undefined) return m.x || null; const d = this.G.dafO[b]; if (!d.g) return m.x = null; if (this.ambil > 5) return null; m.x = 0; this.ambilBerkas(b + '-2', q => { const n = d.g.length, [t, W, H] = this.tekstur(d.v, n, (sel) => bongkarGerak(q, d.v, n, sel)), S = {}; d.g.forEach((k, i) => { S[k] = i; }); m.x = this.wadah(m.v, t, d, W, H, S, m.q); }).catch(() => { m.x = undefined; m.gx = (m.gx || 0) + 1; if (m.gx > 3) m.x = null; }); return null; }
  tekstur(nv, nf, isi) { const gl = this.G.gl, W = 512, H = Math.ceil(nv * nf / W), f = isi(W * H), t = gl.createTexture(); this.G.tek(13, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16UI, W, H); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, W, H, gl.RGBA_INTEGER, gl.UNSIGNED_SHORT, f); for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST); return [t, W, H]; }
  wadah(v, t, d, W, H, S, q) { const J = {}; for (const k in S) { const g = /^([a-z])(\d)$/.exec(k); if (g) J[g[1]] = max(J[g[1]] || 0, +g[2] + 1); } return { v, t, nv: d.v, q, W, H, S, J, a: d.a, d: [d.s, d.s, d.s], L: [new Lar(4), new Lar(4), new Lar(4)], B: [new Lar(4), new Lar(4)], g: [null, null, null], gb: [null, null] }; }
  unggah(b, d, q) {
    const gl = this.G.gl; let C, K, I; const [t, W, H] = this.tekstur(d.v, d.f.length, sel => { const o = bongkarOrang(q, d, sel); C = o.C; K = o.K; I = o.I; const r = ROMPI[b.replace(/_\d$/, '')]; if (r) ratakan(b.replace(/_\d$/, ''), r[0], r[1], d, o.F, C, K); return o.F; }), v = gl.createVertexArray(); gl.bindVertexArray(v); const c = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, c); gl.bufferData(gl.ARRAY_BUFFER, C, gl.STATIC_DRAW); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.UNSIGNED_BYTE, true, 0, 0); const ck = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ck); gl.bufferData(gl.ARRAY_BUFFER, K, gl.STATIC_DRAW); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 1, gl.UNSIGNED_BYTE, true, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.G.bI); for (let i = 5; i < 9; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 64, 0); gl.vertexAttribDivisor(i, 1); } const e = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, I, gl.STATIC_DRAW); gl.bindVertexArray(null);
    const S = {}; d.f.forEach((k, i) => { S[k] = i; }); this.M.set(b, this.wadah(v, t, d, W, H, S, [0, ...d.q].map((x, i) => x * (i % 2 ? 3 : 6))));
  }
  *semua() { for (const m of this.M.values()) if (m) { yield m; if (m.x) yield m.x; } }
  kosong() { for (const m of this.semua()) m.L[0].n = m.L[1].n = m.L[2].n = m.B[0].n = m.B[1].n = 0; }
  tambah(a, q, x, y, z, d) {
    if (d > 190) return; let m = this.model(q.b); if (!m) return; const G = this.G, w = G.w, c = G.cam, o = a.o3; let h = a.h3; if (h === undefined) h = q.d * PI / 4; let s = q.s === 'x' ? 'w' : q.s === 'k' ? 'i' : q.s === 'mc' ? 'a' : q.s;
    if (m.S[s] === undefined && !m.J[s]) { const ada = G.dafO[q.b].g, dasar = m; let ok = 0; for (const k of s + (GANTI[s] || 'i')) { if (dasar.S[k] !== undefined || dasar.J[k]) { m = dasar; s = k; ok = 1; break; } if (d < 95 && ada && ada.some(n => n[0] === k)) { const x = this.gerak(q.b, dasar); if (x) { m = x; s = k; ok = 1; break; } } } if (!ok) s = 'i'; }
    const S = m.S, J = m.J[s] || 0; let f0 = S[s] ?? S[s + '0'] ?? 0, f1 = f0, t = 0;
    if (s === 'w' || s === 'e' || s === 'g') { const p = o ? (((o.f || 0) * (s === 'e' ? .098 : 1 / 6)) % 1 + 1) % 1 * J : q.f / 6 * J, i = floor(p); f0 = S[s + i % J]; f1 = S[s + (i + 1) % J]; t = p - i; }
    else if (J > 1) { f0 = S[s + '0']; f1 = S[s + '1']; if (o && o.fs !== undefined) t = o.fs; else { const [a0, a1, tr] = IRAMA[s] || BIASA, u = (w + ((a.x * 7.3 | 0) + (a.y * 3.1 | 0)) * .77) % (a0 + a1); t = u < a0 ? 1 - halus(u / tr) : halus((u - a0) / tr); } }
    if (o) { o._h3 = o._h3 === undefined ? h : o._h3 + Math.atan2(sin(h - o._h3), cos(h - o._h3)) * .25; h = o._h3; }
    const fx = cos(c.yaw), fy = sin(c.yaw), f = x * fx + y * fy, l = abs(x * fy - y * fx), tw = G.th * G.as * 1.05, D = G.D, e_ = .3, zx = d < 60 ? batas((D.tinggi(a.x + e_, a.y, a.z) - D.tinggi(a.x - e_, a.y, a.z)) / (2 * e_), -.5, .5) : 0, zy = d < 60 ? batas((D.tinggi(a.x, a.y + e_, a.z) - D.tinggi(a.x, a.y - e_, a.z)) / (2 * e_), -.5, .5) : 0, I = L => L.t(x, y, z, a.sk || 1, cos(h), sin(h), f0, f1, a.w > 9.5 ? a.w - 10 : 0, ROMPI[q.b]?.[0] || 0, t, s === 'e' ? 0 : o?.cd || 0, zx, zy, 0, 0); if (f > -1.5 && l < f * tw + 2) { const e = d * d * G.kl; I(m.L[e < 200 ? 0 : e < 1700 ? 1 : 2]); } if (d < 34 && G.bsk[0]) I(m.B[0]); else if (d < 110 && G.bsk[1]) I(m.B[1]);
  }
  tulis(t) { for (const m of this.semua()) { for (let i = 0; i < 3; i++) m.g[i] = t(m.L[i]); m.gb[0] = t(m.B[0]); m.gb[1] = t(m.B[1]); } }
  /** l = tingkat rincian */
  satu(u, m, [off, n], l) { const gl = this.G.gl; gl.bindVertexArray(m.v); this.G.tek(13, m.t); gl.uniform3fv(u.uA, m.a); gl.uniform3fv(u.uD, m.d); gl.uniform1i(u.uNv, m.nv); gl.uniform2i(u.uTg3, m.W, m.H); gl.bindBuffer(gl.ARRAY_BUFFER, this.G.bI); for (let i = 0; i < 4; i++) gl.vertexAttribPointer(5 + i, 4, gl.FLOAT, false, 64, off * 64 + i * 16); gl.drawElementsInstanced(gl.TRIANGLES, m.q[l * 2 + 1], gl.UNSIGNED_SHORT, m.q[l * 2], n); }
  bayang(i, K) { if (i > 1) return; const gl = this.G.gl; let u = null; for (const m of this.semua()) if (m.gb[i]) { if (!u) { u = this.G.pakai('ob'); gl.uniformMatrix4fv(u.uK, false, K); } this.satu(u, m, m.gb[i], i + 1); } }
  gambar() { let u = null; for (let l = 0; l < 3; l++) for (const m of this.semua()) if (m.g[l]) { if (!u) u = this.G.pakai('or'); this.satu(u, m, m.g[l], l); } }
}
