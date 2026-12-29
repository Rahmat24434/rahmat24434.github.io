// Waktu salat untuk Tanjung, Tabalong (kriteria Kemenag: Subuh 20 derajat, Isya 18 derajat, ihtiyat 2 menit). Dipakai untuk keramaian masjid dan bunyi beduk.
const LAT = -2.1634, LON = 115.3828, TZ = 8, D = Math.PI / 180, sin = x => Math.sin(x * D), cos = x => Math.cos(x * D);
export const NAMA_SALAT = ['Subuh', 'Zuhur', 'Asar', 'Magrib', 'Isya'];
let ingat = {};
/** menit WITA untuk hari ke-h (hari 0 = 1 Desember 2026): [subuh, zuhur, asar, magrib, isya] */
export function waktuSalat(h) {
  if (ingat.h === h) return ingat.w; const jd = Date.UTC(2026, 11, 1 + h) / 864e5 + 2440587.5 + (12 - TZ) / 24, n = jd - 2451545, g = (357.529 + .98560028 * n) % 360, q = (280.459 + .98564736 * n) % 360, l = q + 1.915 * sin(g) + .02 * sin(2 * g), e = 23.439 - .00000036 * n, dk = Math.asin(sin(e) * sin(l)) / D, ra = ((Math.atan2(cos(e) * sin(l), cos(l)) / D / 15) % 24 + 24) % 24; let eq = q / 15 - ra; eq = ((eq + 12) % 24 + 24) % 24 - 12;
  const t0 = 12 + TZ - LON / 15 - eq, sd = a => Math.acos((sin(a) - sin(LAT) * sin(dk)) / (cos(LAT) * cos(dk))) / D / 15, asar = Math.atan(1 / (1 + Math.tan(Math.abs(LAT - dk) * D))) / D, w = [t0 - sd(-20), t0, t0 + sd(asar), t0 + sd(-.8333), t0 + sd(-18)].map(v => Math.ceil(v * 60) + 2); ingat = { h, w }; return w;
}
