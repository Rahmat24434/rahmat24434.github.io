// Pilihan bengkel modifikasi. Dipakai bersama oleh penggambar 3D, penggambar dari atas, dan bengkelnya, jadi isinya hanya angka.
/** cat bodi; urutan pertama = warna bawaan */
export const CAT = [null, [.78, .07, .09], [.94, .38, .05], [.96, .74, .08], [.16, .52, .20], [.05, .47, .50], [.08, .28, .66], [.27, .16, .52], [.86, .36, .55], [.95, .95, .93], [.50, .52, .55], [.055, .058, .065], [.36, .20, .12], [.55, .80, .86], [.62, .68, .28], [.72, .56, .26]];
/** velg: bawaan, hitam, emas, merah, putih, biru */
export const VELG = [null, [.045, .046, .05], [.83, .62, .20], [.72, .07, .08], [.93, .93, .92], [.10, .30, .72]];
/** warna lampu depan: bawaan, putih terang, kuning kabut, biru */
export const LAMPU = [null, [1, 1, 1], [1, .80, .30], [.55, .78, 1]];
/** cahaya lampu depan di jalan pada malam hari */
export const SOROT = [[2.5, 2.3, 1.8], [2.6, 2.65, 2.75], [2.7, 2.1, .95], [1.55, 2.05, 3.0]];
/** lampu kolong: mati, hijau, biru, ungu, jingga */
export const KOLONG = [null, [.25, 1.9, .7], [.2, .8, 2.3], [1.4, .35, 2.1], [2.1, .9, .2]];
/** satu angka untuk pelukis 3D: 2 + cat + 16 velg + 128 lampu + 512 bila roda dua. 1 = tanpa perubahan */
export const kode = (m, dua) => m && (m.c || m.v || m.l) ? 2 + (m.c || 0) + 16 * (m.v || 0) + 128 * (m.l || 0) + (dua ? 512 : 0) : 1;
/** daftar warna sebagai tulisan GLSL */
export const glsl = (nama, L) => `const vec3 ${nama}[${L.length}]=vec3[${L.length}](${L.map(w => `vec3(${(w || [1, 1, 1]).map(x => x.toFixed(3)).join(',')})`).join(',')});\n`;
