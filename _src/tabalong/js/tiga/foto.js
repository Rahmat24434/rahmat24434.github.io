// Foto tokoh: dipakai bersama oleh adegan dekat (alam/tokoh.js) dan dunia luar (tiga/orang.js).
/** Titik mana yang terlihat dari depan, belakang, dan samping kepala (peta kedalaman kecil dari empat arah), supaya bagian yang tertutup
 *  benda lain tidak mengambil warna benda itu. P = letak (x kiri, y atas, z depan), N = arah per empat angka, I = segitiga, ey = tinggi mata.
 *  Hasil: empat angka per titik [depan, belakang, samping, 0], 0 atau 255. */
export function terlihat(P, N, I, ey, lukis) {
  const n = P.length / 3, S = .005, lb = 156, tg = 396, { min, max, abs, floor, ceil, round } = Math, peta = (u, v, arah) => {
    const Z = new Float32Array(lb * tg).fill(-9); for (let i = 0; i < I.length; i += 3) {
      const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, ax = P[a + u] / S + lb / 2, ay = P[a + 1] / S + 4, bx = P[b + u] / S + lb / 2, by = P[b + 1] / S + 4, cx = P[c + u] / S + lb / 2, cy = P[c + 1] / S + 4, az = P[a + v] * arah, bz = P[b + v] * arah, cz = P[c + v] * arah, D = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay); if (abs(D) < 1e-6) continue;
      const x0 = max(0, floor(min(ax, bx, cx))), x1 = min(lb - 1, ceil(max(ax, bx, cx))), y0 = max(0, floor(min(ay, by, cy))), y1 = min(tg - 1, ceil(max(ay, by, cy)));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const q = ((x - ax) * (cy - ay) - (cx - ax) * (y - ay)) / D, r = ((bx - ax) * (y - ay) - (x - ax) * (by - ay)) / D; if (q < -.02 || r < -.02 || q + r > 1.02) continue; const z = az + (bz - az) * q + (cz - az) * r, k = y * lb + x; if (z > Z[k]) Z[k] = z; }
    } return Z; }, lihat = (Z, i, u, v, arah) => { const x = round(P[i * 3 + u] / S + lb / 2), y = round(P[i * 3 + 1] / S + 4), z = P[i * 3 + v] * arah; let m = 9; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= lb || Y >= tg) continue; m = min(m, Z[Y * lb + X]); } return m > z + .006 ? 0 : 255; };
  const Zd = peta(0, 2, 1), Zb = peta(0, 2, -1), Zk = peta(2, 0, 1), Zr = peta(2, 0, -1), H = new Uint8Array(n * 4); for (let i = 0; i < n; i++) {
    const z = N[i * 4 + 2], x = N[i * 4], y = P[i * 3 + 1] - ey; H[i * 4] = z > 0 ? lihat(Zd, i, 0, 2, 1) : 0; H[i * 4 + 1] = z < 0 ? lihat(Zb, i, 0, 2, -1) : 0; H[i * 4 + 2] = y > -.17 ? (x > 0 ? lihat(Zk, i, 2, 0, 1) : lihat(Zr, i, 2, 0, -1)) : 0;
    /* jala ringan: matanya dilukis di titik, jadi daerah mata tidak ditimpa foto */ if (lukis) { const a = abs(P[i * 3]); if (a > .012 && a < .056 && y > -.016 && y < .017 && z > 0) H[i * 4] = H[i * 4 + 1] = H[i * 4 + 2] = 0; }
  } return H;
}
/** rumus letak di lembar foto 1024 (rangka/kemas_foto.py), dipakai di kedua naungan. p = letak sikap dasar, m = arahnya, s = terlihat, e = (tinggi mata, tengah kepala) */
export const RUMUS = (ambil, c, p, m, s, e) => `{vec3 n_=normalize(${m});float Y_=(1.91-${p}.y)/1.92*860.,hy=${p}.y-${e}.x,hz=-${p}.z-${e}.y,iy=smoothstep(-.158,-.138,hy)*(1.-smoothstep(.127,.139,hy));
vec3 cF=mix(${ambil}(vec2((${p}.x+.36)/.72*323.,Y_)),${ambil}(vec2(646.+(${p}.x+.12)/.24*378.,(.14-hy)/.30*472.)),(1.-smoothstep(.104,.118,abs(${p}.x)))*iy),cB=${ambil}(vec2(323.+(.36-${p}.x)/.72*323.,Y_)),cS=${ambil}(vec2(646.+(hz+.12)/.24*378.,476.+(.14-hy)/.30*472.)),c_=${c};
c_=mix(c_,cB,smoothstep(.03,.28,-n_.z)*${s}.y);c_=mix(c_,cF,smoothstep(.03,.28,n_.z)*${s}.x);c_=mix(c_,cS,smoothstep(.50,.80,abs(n_.x))*${s}.z*iy*(1.-smoothstep(.104,.118,abs(hz))));${c}=c_;}`;
