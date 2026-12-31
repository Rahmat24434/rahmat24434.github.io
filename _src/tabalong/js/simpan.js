// Keadaan permainan: nilai awal, simpan di perangkat, cadangan, dan pertolongan hitung.
import { BARANG, KENDARAAN } from './data.js';
const KUNCI = 'warung-banua-1';
export const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
export const rp = n => 'Rp' + Math.round(n).toLocaleString('id-ID'), rb = n => n >= 1e6 ? (n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt' : n >= 1e4 ? Math.round(n / 1e3).toLocaleString('id-ID') + ' rb' : Math.round(n).toLocaleString('id-ID');
export const jam = m => { m = Math.floor(m + .001) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + '.' + String(m % 60).padStart(2, '0'); };
export const tgl = h => { const d = new Date(Date.UTC(2026, 11, 1 + h)); return { h: d.getUTCDay(), t: d.getUTCDate(), b: d.getUTCMonth(), y: d.getUTCFullYear(), teks: HARI[d.getUTCDay()] + ', ' + d.getUTCDate() + ' ' + BULAN[d.getUTCMonth()] }; };
// ---------- waktu asli Tabalong (WITA, UTC+8); hari 0 = 1 Desember 2026 ----------
const H0 = Date.UTC(2026, 11, 1) / 864e5; let geser = 0;
/** jam perangkat dalam ms. Geseran hanya dipakai saat menguji permainan. */
export const kini = () => Date.now() + geser, aturGeser = ms => { geser = ms; }, JAM = 36e5, MNT = 6e4;
export function selaraskan() { const t = kini() / 864e5 + 1 / 3, h = Math.floor(t); S.hari = h - H0; S.menit = (t - h) * 1440; }
/** ms -> [hari, menit] waktu Tabalong */
export const pecah = ms => { const t = ms / 864e5 + 1 / 3, h = Math.floor(t); return [h - H0, (t - h) * 1440]; }, keMs = (h, m) => (h + H0) * 864e5 - 288e5 + m * 6e4;
/** lama dalam kata: 12 menit, 1 jam 20 menit, 2 hari */
export const lama = ms => { const m = Math.max(1, Math.ceil(ms / 6e4)); if (m < 60) return m + ' menit'; const j = Math.floor(m / 60), s = m % 60; if (j < 24) return j + ' jam' + (s > 4 ? ' ' + s + ' menit' : ''); return Math.round(j / 24) + ' hari'; };
const awal = () => ({
  v: 1, nama: '', jk: 'l', mudah: 1, hari: 0, menit: 390, mulai: 0, dulu: 0, main: 0, uang: 300000, kenyang: 85, tenaga: 100, sehat: 100, rep: 2.4, level: 1, tugas: {}, ranking: 14,
  stok: { 'mi-goreng': 14, 'mi-kuah': 10, telur: 16, beras: 6, gula: 6, minyak: 5, kopi: 16, sayur: 8, permen: 30, kerupuk: 12, roti: 8 }, harga: {}, naik: 0, kirim: [], hutang: [], promo: 0, promoS: 0, jaga: 0,
  tas: { bibitkangkung: 8 }, alat: { cangkul: 1, gembor: 1, joran: 1, parang: 1, senter: 0, kamera: 0 }, kend: 'motor', punya: { motor: 1 }, bensin: { motor: 3 }, pos: null, turun: null, tempat: 'warung',
  rumah: 0, bangun: null, perabot: {}, petak: Array.from({ length: 6 }, () => null), ternak: [], hati: {}, temu: {}, hadiah: {}, bicara: {}, acara: {}, pacar: null, nikah: null, siap: null, kado: 0,
  bab: 0, langkah: 0, album: {}, misi: null, papan: null, selesai: {}, kartu: {}, wisata: {}, kunjung: {}, pesan: [], foto: 0, stat: { layan: 0, untung: 0, km: 0, panen: 0, ikan: 0, antar: 0, ojek: 0, benar: 0 }, hariIni: { jual: 0, untung: 0, layan: 0, pergi: 0 }, kemarin: null, rth: {}, wifi: null, industri: {}, piala: {}, lomba: {}, lapor: 0, ajar: {}, bugar: 0, sudah: {}, cicip: {}, rekor: {}, baca: {}, bank: null, baju: 0, umpan: 0, izin: 0, sim: 0, sensus: null, kawan: {}, catat: [], duduk: 0, bajuPunya: {}, hewan: [], pohon: [], anak: null, gim: {}, tanam2: {},
});
export let S = awal();
const buka = t => { try { return JSON.parse(t); } catch (e) { return null; } };
// ---------- simpanan tetap aman saat peta atau aturan berubah ----------
const PETA = 3, CAD = KUNCI + '-cad', angka = (v, d, a = 0, b = 1e12) => typeof v === 'number' && isFinite(v) ? Math.min(b, Math.max(a, v)) : d;
/** isian yang hilang dilengkapi, yang rusak diganti nilai awal, yang tidak dikenal dibuang; uang dan kemajuan tidak pernah dikurangi */
export function rapikan(d) { const a = awal(); for (const k in a) { const u = a[k], v = d[k]; if (v === undefined || (u !== null && typeof u === 'object' && (v === null || typeof v !== 'object' || Array.isArray(u) !== Array.isArray(v)))) d[k] = u; } for (const k of ['uang', 'kenyang', 'tenaga', 'sehat', 'rep']) d[k] = angka(d[k], a[k], 0, k === 'uang' ? 1e12 : k === 'rep' ? 5 : 100); for (const id in d.stok) if (!BARANG[id]) delete d.stok[id]; for (const id in d.tas) if (!(d.tas[id] > 0)) delete d.tas[id]; for (const k in d.punya) if (!KENDARAAN[k]) delete d.punya[k]; if (!KENDARAAN[d.kend]) d.kend = 'motor'; if (!d.punya.motor && !Object.keys(d.punya).length) d.punya.motor = 1; if (d.pos && !(Array.isArray(d.pos) && d.pos.slice(0, 2).every(isFinite))) d.pos = null; if (d.turun && !(Array.isArray(d.turun) && d.turun.every(isFinite))) d.turun = null; if (d.kenal) { const K = Object.keys(d.kenal); if (K.length > 400) for (const k of K.slice(0, K.length - 400)) delete d.kenal[k]; } if (d.pesan.length > 60) d.pesan = d.pesan.slice(-60); /* piala sepak bola pernah menumpang di lemari piala lomba: dipisah */ if (d.piala && Array.isArray(d.piala.l) && typeof d.piala.b === 'number') { d.pialaBola = { b: d.piala.b, l: d.piala.l }; delete d.piala.b; delete d.piala.l; } if (d.sudah) for (const k in d.sudah) if (typeof d.sudah[k] === 'number' && d.sudah[k] < kini() - 6048e5) delete d.sudah[k]; if (d.peta !== PETA) { d.petaLama = d.peta || 1; d.peta = PETA; d.tujuan = null; } return d; }
const baca = k => { try { const d = buka(localStorage.getItem(k)); return d && d.v === 1 && d.nama ? d : null; } catch (e) { return null; } };
/** cadangan harian, dan satu lagi tepat sebelum simpanan disesuaikan dengan peta baru */
function cadangkan(d) { try { const c = buka(localStorage.getItem(CAD)), h = Math.floor(Date.now() / 864e5); if (!c || c.h !== h || d.peta !== PETA) localStorage.setItem(CAD, JSON.stringify({ h, d })); } catch (e) { } }
export function muat() { let d = baca(KUNCI); if (d) cadangkan(d); else { let c = null; try { c = buka(localStorage.getItem(CAD))?.d; } catch (e) { } if (!c || c.v !== 1 || !c.nama) return false; d = c; } d = rapikan(d); const a = awal(); S = Object.assign(a, d); S.stat = Object.assign(awal().stat, d.stat); S.alat = Object.assign(awal().alat, d.alat); selaraskan(); return !!S.nama; }
export const ada = () => { const d = baca(KUNCI); if (d) return d; try { const c = buka(localStorage.getItem(CAD))?.d; return c && c.nama ? c : null; } catch (e) { return null; } };
let tunda = 0;
export function simpan(paksa) { const k = () => { tunda = 0; try { localStorage.setItem(KUNCI, JSON.stringify(S)); } catch (e) { } }; if (paksa) { clearTimeout(tunda); k(); } else if (!tunda) tunda = setTimeout(k, 1500); }
export function baru(nama, jk, mudah) { S = awal(); S.nama = nama; S.jk = jk; S.mudah = mudah; selaraskan(); S.mulai = S.hari; S.dulu = kini(); simpan(true); }
export function hapus() { try { localStorage.removeItem(KUNCI); localStorage.removeItem(CAD); } catch (e) { } S = awal(); }
export const kode = () => { const b = new TextEncoder().encode(JSON.stringify(S)); let s = ''; for (const c of b) s += String.fromCharCode(c); return 'WB1.' + btoa(s); };
export function dariKode(t) { t = t.trim(); if (!t.startsWith('WB1.')) return false; try { const s = atob(t.slice(4)), b = Uint8Array.from(s, c => c.charCodeAt(0)), d = JSON.parse(new TextDecoder().decode(b)); if (d.v !== 1 || !d.nama) return false; S = Object.assign(awal(), rapikan(d)); selaraskan(); simpan(true); return true; } catch (e) { return false; } }
export const batas = (v, a, b) => v < a ? a : v > b ? b : v, acak = (a, b) => a + Math.random() * (b - a), BARUSAN = [new Map(), new WeakMap()];
/** mengambil satu secara acak; kalimat yang baru saja dipakai dilewati supaya warga tidak mengulang ucapan yang sama */
export const pilih = a => { const n = a.length, k = a[0], j = typeof k; let i = (Math.random() * n) | 0; if (n < 3 || (j !== 'string' && (j !== 'object' || !k))) return a[i]; const M = BARUSAN[j === 'string' ? 0 : 1], L = M.get(k) || []; for (let c = 0; c < 6 && L.includes(i); c++) i = (Math.random() * n) | 0; L.push(i); if (L.length > Math.min(7, n >> 1)) L.shift(); M.set(k, L); return a[i]; };
/** tambah atau kurangi barang bawaan */
export function tas(id, n) { if (n === undefined) return S.tas[id] || 0; const v = (S.tas[id] || 0) + n; if (v <= 0) delete S.tas[id]; else S.tas[id] = v; simpan(); return v; }
export const isiTas = () => Object.entries(S.tas).reduce((a, [k, v]) => a + (k.startsWith('bibit') ? 0 : v * (k === 'kayu' || k === 'bata' || k === 'semen' ? 2 : 1)), 0), muatan = () => 20 + (KENDARAAN[S.kend]?.muat || 0);
export const hargaJual = id => Math.round(BARANG[id].j * [.88, 1, 1.16][S.harga[id] ?? 1] / 100) * 100;
export const bolehNikah = () => S.rumah >= 2;
