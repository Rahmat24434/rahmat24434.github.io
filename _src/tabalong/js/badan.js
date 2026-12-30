// Badan kendaraan dilihat dari atas, diukur dari model 3D-nya sendiri (pembuat/dunia/ukurkend.mjs). Yang bersentuhan adalah bodinya, bukan lingkaran di sekelilingnya.
/** [belakang, depan, setengah lebar] dalam meter dari titik tengah; spion tidak dihitung */
const UKUR = [[/^bus/, 4.6, 4.6, 1.21], [/^truk_damkar/, 3.77, 3.7, 1.14], [/^dumptruk/, 4.3, 4.67, 2.77], [/^truk/, 3.08, 3.17, 1.14], [/^ambulans/, 2.47, 2.47, .93], [/^mobil_[ab]$/, 2.12, 2.12, .85], [/^mobil_pusling/, 2.52, 2.52, .96], [/^mobil_(bpbd|satpol|dishub)/, 2.42, 2.42, .91], [/^angkot/, 2.12, 2.12, .84], [/^(mobil|taksi)/, 2.27, 2.27, .91], [/^(pikap|colt)/, 2.32, 2.32, .89], [/^tossa/, 2.63, .92, .66], [/^motor_(sayur|karet)/, 1.03, .92, .68], [/^motor_(gas|galon|pentol|polisi)/, 1.18, .92, .53], [/^sepeda/, .8, .82, .25], [/^(motor|trail)/, .96, .93, .36]];
const CC = new Map();
export function ukurBadan(n) { let u = CC.get(n); if (!u) { const q = UKUR.find(a => a[0].test(n)); CC.set(n, u = q ? q.slice(1) : [2.3, 2.3, .9]); } return u; }
/** kotak miring satu kendaraan: [x, y, setengah panjang, setengah lebar, cos, sin] */
export function kotakKend(n, x, y, h, lebih = 0) { const [b, d, l] = ukurBadan(n), c = Math.cos(h), s = Math.sin(h), g = (d - b) / 2; return [x + c * g, y + s * g, (d + b) / 2 + lebih, l + lebih, c, s]; }
/** kotak P menembus kotak Q: [arah x, arah y, dalam] untuk mendorong P keluar lewat jalan terpendek, atau null bila tidak bersentuhan */
export function tembusKotak(P, Q) {
  const dx = P[0] - Q[0], dy = P[1] - Q[1]; let m = 1e9, nx = 0, ny = 0;
  for (let k = 0; k < 4; k++) { const o = k < 2 ? Q : P, c = k & 1 ? -o[5] : o[4], s = k & 1 ? o[4] : o[5], a = P[2] * Math.abs(P[4] * c + P[5] * s) + P[3] * Math.abs(P[4] * s - P[5] * c), b = Q[2] * Math.abs(Q[4] * c + Q[5] * s) + Q[3] * Math.abs(Q[4] * s - Q[5] * c), d = dx * c + dy * s, t = a + b - Math.abs(d); if (t <= 0) return null; if (t < m) { m = t; const g = d < 0 ? -1 : 1; nx = c * g; ny = s * g; } }
  return [nx, ny, m];
}
/** kotak K dilihat dari kendaraan c: [jarak di depan bumper, celah di samping, sisa sampai seluruhnya di belakang, letak samping (kiri positif), setengah lebar K dari sudut itu, letak tengahnya di depan] */
export function depanKend(c, B, K) { const a = Math.cos(c.h), b = Math.sin(c.h), dx = K[0] - c.x, dy = K[1] - c.y, m = dx * a + dy * b, s = dy * a - dx * b, q = Math.abs(K[4] * a + K[5] * b), r = Math.abs(K[5] * a - K[4] * b), ex = K[2] * q + K[3] * r, ey = K[2] * r + K[3] * q; return [m - ex - B[1], Math.abs(s) - ey - B[2], m + ex + B[0], s, ey, m]; }
