// Tampilan: warna papan, bentuk bidak, koordinat, tanda, dan warna halaman. Tersimpan di perangkat ini.
import { ambil, simpan } from './alat.js';
// t petak terang, g petak gelap, j jejak langkah terakhir, s titik petak tujuan
export const PAPAN = {
  kayu: { n: 'Kayu', t: '#efd9b0', g: '#5b3825', j: 'rgba(224,160,34,.48)', s: 'rgba(29,107,66,.85)' },
  cokelat: { n: 'Cokelat', t: '#c2b093', g: '#936e50', j: 'rgba(146,177,30,.5)', s: 'rgba(32,74,30,.55)' },
  hijau: { n: 'Hijau', t: '#ebecd0', g: '#769656', j: 'rgba(255,255,51,.5)', s: 'rgba(28,40,20,.34)' },
  biru: { n: 'Biru', t: '#dee3e6', g: '#8ca2ad', j: 'rgba(155,199,0,.42)', s: 'rgba(24,62,80,.45)' },
  bata: { n: 'Bata', t: '#f1dcc6', g: '#b76e4c', j: 'rgba(255,221,64,.5)', s: 'rgba(70,28,14,.42)' },
  ungu: { n: 'Ungu', t: '#e7e1f0', g: '#8f7bb0', j: 'rgba(120,200,190,.5)', s: 'rgba(46,28,80,.42)' },
  abu: { n: 'Abu', t: '#dcdcd9', g: '#93938f', j: 'rgba(226,178,40,.5)', s: 'rgba(30,30,30,.4)' },
  malam: { n: 'Malam', t: '#8c98a5', g: '#4b5864', j: 'rgba(92,190,150,.5)', s: 'rgba(12,20,28,.5)' },
  kontras: { n: 'Kontras tinggi', t: '#ffffff', g: '#a3a3a3', j: 'rgba(255,196,0,.62)', s: 'rgba(0,60,160,.75)' }
};
export const BIDAK = { kayu: 'Kayu', datar: 'Datar', klasik: 'Klasik', hangat: 'Hangat', kelt: 'Kelt', tebal: 'Garis tebal', huruf: 'Huruf' };
export const MEJA = { kayu: 'Kayu', hitamputih: 'Hitam putih' };
export const HALAMAN = { kayu: 'Kayu', gelap: 'Gelap', terang: 'Terang' };
export const PRASET = [
  { id: 'meja', n: 'Meja kayu 3D', tampil: '3', papan: 'kayu', bidak: 'kayu', meja: 'kayu', halaman: 'kayu', g: 'tema-meja.webp' },
  { id: 'cokelat', n: 'Cokelat klasik', tampil: '2', papan: 'cokelat', bidak: 'klasik', meja: 'kayu', halaman: 'gelap' },
  { id: 'hijau', n: 'Hijau', tampil: '2', papan: 'hijau', bidak: 'datar', meja: 'hitamputih', halaman: 'gelap' },
  { id: 'turnamen', n: 'Meja turnamen 3D', tampil: '3', papan: 'hijau', bidak: 'datar', meja: 'hitamputih', halaman: 'gelap', g: 'tema-turnamen.webp' },
  { id: 'atas', n: 'Kayu dari atas', tampil: '2', papan: 'kayu', bidak: 'kayu', meja: 'kayu', halaman: 'kayu' },
  { id: 'biru', n: 'Biru terang', tampil: '2', papan: 'biru', bidak: 'klasik', meja: 'kayu', halaman: 'terang' }
];
const BAWAAN = { papan: 'kayu', bidak: 'kayu', meja: 'kayu', halaman: 'kayu', koor: 'dalam', jejak: true, titik: true, tanda: true, info: true, gerak: 'sedang', ukuran: 100, pandang: 'duduk' };
let T = { ...BAWAAN, ...ambil('tema', {}) }; if (!PAPAN[T.papan]) T.papan = 'kayu'; if (!BIDAK[T.bidak]) T.bidak = 'kayu'; if (!MEJA[T.meja]) T.meja = 'kayu'; if (!HALAMAN[T.halaman]) T.halaman = 'kayu';
export const tema = () => T;
export const gbr = (p, s = T.bidak) => { const k = (p < 'a' ? 'w' : 'b') + p.toUpperCase(); return s === 'kayu' ? `/catur/aset/${k}.webp` : `/catur/aset/bidak/${s}/${k}.svg`; };
export const warnaPapan = k => { const p = PAPAN[k] || PAPAN.kayu; return { '--pt': p.t, '--pg': p.g, '--pj': p.j, '--pj2': p.s }; };
export const GERAK = { langsung: 0, cepat: .5, sedang: 1 };
export function terapkan() { const d = document.documentElement; d.dataset.tp = T.papan; d.dataset.tb = T.bidak === 'kayu' ? 'kayu' : 'vektor'; d.dataset.tk = T.koor; d.dataset.halaman = T.halaman; for (const [k, v] of Object.entries(warnaPapan(T.papan))) d.style.setProperty(k, v); d.style.setProperty('--gerak', .2 * GERAK[T.gerak] + 's'); const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = { kayu: '#291a11', gelap: '#2b2a28', terang: '#ffffff' }[T.halaman]; }
export function atur(u) { T = { ...T, ...u }; const s = {}; for (const k in BAWAAN) if (T[k] !== BAWAAN[k]) s[k] = T[k]; simpan('tema', s); terapkan(); dispatchEvent(new CustomEvent('catur:tema', { detail: u })); }
export const aturUlang = () => atur({ ...BAWAAN });
terapkan();
