// Tapak padat bangunan: kotak-kotak setinggi badan yang dihitung dari model 3D aslinya (pembuat/dunia/tapak.mjs), jadi yang terlihat sebagai dinding memang tidak bisa ditembus.
import TAPAK from './tapak.json'; const D2R = Math.PI / 180;
/** nama papan 2D -> [model 3D, sudut radian] */
export function asalBenda(SP, n, s) { const l = SP.l?.[n]; return l ? [l[0], ((SP.s[n]?.ar || 0) + (s?.ax || 0) + (s?.f ? 180 : 0)) * D2R] : [n.replace(/-\d+$/, ''), (s?.ax || 0) * D2R]; }
/** menambahkan kotak padat satu benda ke O (berderet enam: x, y, setengah panjang, setengah lebar, cos, sin); saring = kotak dunia [x0, y0, x1, y1] */
export function kotakBenda(m, a, x, y, sk, O, saring) { const L = TAPAK[m]; if (!L) return false; const c = Math.cos(a), s = Math.sin(a); for (const [u, v, l, w] of L) { const X = x + (u * c - v * s) * sk, Y = y + (u * s + v * c) * sk, h = l * sk, t = w * sk; if (saring) { const rx = Math.abs(c) * h + Math.abs(s) * t, ry = Math.abs(s) * h + Math.abs(c) * t; if (X + rx < saring[0] || X - rx > saring[2] || Y + ry < saring[1] || Y - ry > saring[3]) continue; } O.push(X, Y, h, t, c, s); } return true; }
/** jarak dari pusat model ke dinding atau teras terdepannya (sisi depan model selalu -y) */
export function depanModel(m) { const L = TAPAK[m]; if (!L) return null; let y = 0; for (const [u, v, l, w] of L) if (Math.abs(u) - l < 2.2) y = Math.min(y, v - w); return -y; }
/** nama papan 2D untuk satu entri tempat khusus */
export const papanKhusus = (SP, k) => k[1] >= 0 ? k[0] + '-' + k[1] : SP.s[k[0]] ? k[0] : k[0] + '-0';
export const punyaTapak = m => !!TAPAK[m];
/** rumah dan ruko di pandangan 3D selalu menghadap jalan terdekat: balik [sudut, jarak ke jalan] */
export const RUMAH = /^(rm_|tk_|barak$|walet$|gudang$|pondok$)/;
export function hadapJalan(R, x, y, a) { let bd = 1e9, bx = 0, by = -1; for (let i = 0; i < R.length; i += 6) { if (R[i + 5] > 7) continue; const ax = R[i], ay = R[i + 1], dx = R[i + 2] - ax, dy = R[i + 3] - ay, l = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l)), px = ax + dx * t - x, py = ay + dy * t - y, q = px * px + py * py; if (q < bd) { bd = q; bx = px; by = py; } } return [Math.sin(a) * bx - Math.cos(a) * by < 0 ? a + Math.PI : a, Math.sqrt(bd)]; }
/** dua kotak miring p dan q (mulai di i dan j) bertindih dengan jarak bebas m */
export function tindih(p, i, q, j, m = 0) { const dx = q[j] - p[i], dy = q[j + 1] - p[i + 1], R = p[i + 2] + p[i + 3] + q[j + 2] + q[j + 3] + m; if (dx > R || dx < -R || dy > R || dy < -R) return false; for (let k = 0; k < 4; k++) { const o = k < 2 ? p : q, n = k < 2 ? i : j, c = k % 2 ? -o[n + 5] : o[n + 4], s = k % 2 ? o[n + 4] : o[n + 5], a = p[i + 2] * Math.abs(p[i + 4] * c + p[i + 5] * s) + p[i + 3] * Math.abs(p[i + 4] * s - p[i + 5] * c), b = q[j + 2] * Math.abs(q[j + 4] * c + q[j + 5] * s) + q[j + 3] * Math.abs(q[j + 4] * s - q[j + 5] * c); if (Math.abs(dx * c + dy * s) > a + b + m) return false; } return true; }
/** halaman depan yang harus tetap lapang: kotak 5,6 m di depan pintu selebar bagian depan bangunan */
export function halaman(m, a, x, y, sk, O) { const L = TAPAK[m], d = depanModel(m); if (d === null) return; let l = 0; for (const [u, , h] of L) l = Math.max(l, Math.abs(u) + h); const ux = Math.sin(a), uy = -Math.cos(a), k = d * sk + 2.8; O.push(x + ux * k, y + uy * k, Math.min(6.5, l * sk), 2.8, Math.cos(a), Math.sin(a)); }
/** ukuran sebenarnya sebuah rumah (satu kotak) pada sudut a dan skala sk: [geser x, geser y, cos, sin, setengah panjang, setengah lebar] terhadap titik letaknya */
export function ukuranRumah(m, a, sk) { const L = TAPAK[m]; if (!L) return null; const [u, v, l, w] = L[0], c = Math.cos(a), s = Math.sin(a); return [(u * c - v * s) * sk, (u * s + v * c) * sk, c, s, l * sk, w * sk]; }
