// Membuka kemasan jala dari seni3/mampat.py: letak berupa selisih antar titik, segitiga berupa jarak dari titik terbaru.
/** bilangan 16 bita berselang tanda, disimpan bita rendah dahulu baru bita tinggi; k kolom masing-masing v titik, ditulis ke o berjarak l */
export function selisih(b, p, v, k, o, l) { const n = v * k; for (let c = 0; c < k; c++) { let x = 0, a = p + c * v, t = a + n, q = c; for (let i = 0; i < v; i++, a++, t++, q += l) { const z = b[a] | b[t] << 8; x = x + ((z >> 1) ^ -(z & 1)) & 65535; o[q] = x; } } return p + n * 2; }
export function segitiga(b, p, n, u4) { const I = u4 ? new Uint32Array(n) : new Uint16Array(n), n2 = n * 2, n3 = n * 3; let h = 0; for (let i = 0, a = p; i < n; i++, a++) { const z = u4 ? b[a] | b[a + n] << 8 | b[a + n2] << 16 | b[a + n3] << 24 : b[a] | b[a + n] << 8; I[i] = h - z; if (!z) h++; } return I; }
/** bagian yang menghadap ke luar digambar dahulu, supaya bagian yang tertutup tidak perlu diwarnai: potongan 12 segitiga diurutkan menurut letak dan arahnya */
function luarDahulu(I, a, n, P) {
  const K = 12, m = Math.ceil(n / K); if (m < 4) return; const C = new Float32Array(m * 6), k = new Float32Array(m); let cx = 0, cy = 0, cz = 0;
  for (let c = 0; c < m; c++) { let x = 0, y = 0, z = 0, u = 0, v = 0, w = 0; const t1 = Math.min(n, (c + 1) * K), jm = t1 - c * K; for (let t = c * K; t < t1; t++) { const i = (a + t) * 3, p = I[i] * 4, q = I[i + 1] * 4, r = I[i + 2] * 4, ax = P[p], ay = P[p + 1], az = P[p + 2], ex = P[q] - ax, ey = P[q + 1] - ay, ez = P[q + 2] - az, fx = P[r] - ax, fy = P[r + 1] - ay, fz = P[r + 2] - az; x += ax + (ex + fx) / 3; y += ay + (ey + fy) / 3; z += az + (ez + fz) / 3; u += ey * fz - ez * fy; v += ez * fx - ex * fz; w += ex * fy - ey * fx; } const l = Math.sqrt(u * u + v * v + w * w) || 1, o = c * 6; C[o] = x / jm; C[o + 1] = y / jm; C[o + 2] = z / jm; C[o + 3] = u / l; C[o + 4] = v / l; C[o + 5] = w / l; cx += x; cy += y; cz += z; }
  cx /= n; cy /= n; cz /= n; for (let c = 0, o = 0; c < m; c++, o += 6) k[c] = (cx - C[o]) * C[o + 3] + (cy - C[o + 1]) * C[o + 4] + (cz - C[o + 2]) * C[o + 5]; const u = Array.from({ length: m }, (_, i) => i).sort((p, q) => k[p] - k[q]), S = I.slice(a * 3, (a + n) * 3); let o = a * 3; for (const c of u) { const t = S.subarray(c * K * 3, Math.min(n, (c + 1) * K) * 3); I.set(t, o); o += t.length; }
}
/** satu model: { D: isi titik berurutan letak, arah, warna, bahan, uv; I: daftar segitiga }. d.q = jumlah segitiga tingkat 0, lalu [mulai, jumlah] tiap tingkat berikutnya; d.l = jumlah segitiga bertulisan (di akhir) tiap tingkat.
    Titik disusun ulang mulai dari tingkat rincian terjauh supaya yang sering dipakai berdekatan di memori */
export function bongkarModel(buf, o, d) {
  const v = d.v, q = [0, ...d.q], nq = q.length / 2; let n = 0; for (let i = 0; i < nq; i++) n = Math.max(n, q[i * 2] + q[i * 2 + 1]); n *= 3; const b = new Uint8Array(buf, o), P = new Uint16Array(v * 4); let p = selisih(b, 0, v, 3, P, 4); const nm = p, wn = p + v * 3, ao = p + v * 6, bh = p + v * 7; p += v * 11; const U = d.l ? new Uint16Array(v * 2) : null; if (U) p = selisih(b, p, v, 2, U, 2); const I = segitiga(b, p, n, d.u);
  for (let i = 0; i < nq; i++) if (!i || q[i * 2] !== q[i * 2 - 2]) luarDahulu(I, q[i * 2], q[i * 2 + 1] - (d.l ? d.l[i] : 0), P);
  const ke = new Uint32Array(v), ur = new Uint32Array(v); let m = 0; for (let l = nq - 1; l >= 0; l--) for (let i = q[l * 2] * 3, e = i + q[l * 2 + 1] * 3; i < e; i++) { const x = I[i]; if (!ke[x]) { ur[m] = x; ke[x] = ++m; } } for (let i = 0; i < n; i++) I[i] = ke[I[i]] - 1;
  const D = new ArrayBuffer(v * (U ? 24 : 20)), T = new Uint16Array(D, 0, v * 4), B = new Uint8Array(D), W = U && new Uint16Array(D, v * 20); for (let i = 0; i < v; i++) { const s = ur[i], a = i * 4, e = s * 4, f = s * 3, g = v * 8 + a, h = v * 12 + a, k = v * 16 + a; T[a] = P[e]; T[a + 1] = P[e + 1]; T[a + 2] = P[e + 2]; B[g] = b[nm + f]; B[g + 1] = b[nm + f + 1]; B[g + 2] = b[nm + f + 2]; B[h] = b[wn + f]; B[h + 1] = b[wn + f + 1]; B[h + 2] = b[wn + f + 2]; B[h + 3] = Math.min(255, b[ao + s] * 4); B[k] = b[bh + e]; B[k + 1] = b[bh + e + 1]; B[k + 2] = b[bh + e + 2]; B[k + 3] = b[bh + e + 3]; if (W) { W[i * 2] = U[s * 2]; W[i * 2 + 1] = U[s * 2 + 1]; } }
  return { D, I };
}
/** letak dan arah permukaan f sikap mulai bita p: sikap pertama utuh, sisanya selisih dari yang pertama */
function sikap(b, p, v, f, F) {
  const n = v * f, m = n * 3, na = p + m * 2, nb = na + n;
  for (let k = 0; k < f; k++) for (let c = 0; c < 3; c++) { let x = 0; const a = p + (k * 3 + c) * v, o = k * v * 4 + c; for (let i = 0; i < v; i++) { const z = b[a + i] | b[a + m + i] << 8; x = x + ((z >> 1) ^ -(z & 1)) & 65535; F[o + i * 4] = k ? x + F[i * 4 + c] : x; } }
  for (let k = 0; k < f; k++) for (let i = 0, o = k * v * 4 + 3, j = k * v; i < v; i++, j++, o += 4) F[o] = k ? (b[na + j] + b[na + i] & 255) | (b[nb + j] + b[nb + i] & 255) << 8 : b[na + j] | b[nb + j] << 8;
}
/** sikap tambahan satu tokoh (seni3/mampat.py: gerak) */
export function bongkarGerak(buf, v, f, sel) { const F = new Uint16Array(sel * 4); sikap(new Uint8Array(buf), 0, v, f, F); return F; }
/** satu tokoh: { C: warna, K: bagian yang boleh berganti warna, F: letak tiap sikap (langkah) dan arah permukaan, siap jadi tekstur RGBA16UI selebar sel titik, I: segitiga } */
export function bongkarOrang(buf, d, sel) {
  const v = d.v, f = d.f.length, b = new Uint8Array(buf), n = v * f, F = new Uint16Array(sel * 4), p = v * 5, nb = p + n * 7;
  sikap(b, p, v, f, F);
  const q = d.q; return { C: new Uint8Array(buf, 0, v * 4), K: new Uint8Array(buf, v * 4, v), F, I: segitiga(b, nb + n, Math.max(q[0], q[1] + q[2], q[3] + q[4]) * 3, 0) };
}
