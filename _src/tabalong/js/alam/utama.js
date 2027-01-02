// Pintu masuk modul alam 3D. Dimuat hanya saat dibutuhkan: main/alam.js
import '../mat.js'; import { Alam, T } from './inti.js'; import * as G from './gerak.js'; import { orang } from './tokoh.js'; import { ikan, NAMAIKAN } from './ikan.js'; import { Burung } from './burung.js'; import * as Bd from './benda.js';
import { Riam } from './riam.js'; import { Mancing } from './mancing.js'; import { Jelajah } from './jelajah.js'; import { TEMPAT, GOA } from './tempat.js'; import { Rumah } from './rumah.js'; import { Kedai } from './kedai.js'; import { buatKejadian } from './kejadian-daftar.js'; import { buatLaga } from './laga-daftar.js';
import { Warung3 } from './warung3d.js';
import { Tani3 } from './tani3d.js'; import { BalapMotor } from './balapmotor.js'; import { Mendaki } from './daki.js';
export const ADEGAN = { daki: (A, o) => new Mendaki(A, o), balapmotor: (A, o) => new BalapMotor(A, o), tani: (A, o) => new Tani3(A, o), warung: (A, o) => new Warung3(A, o), rumah: (A, o) => new Rumah(A, o), kedai: (A, o) => new Kedai(A, o), laga: (A, o) => buatLaga(A, o), kejadian: (A, o) => buatKejadian(A, o), riam: (A, o) => new Riam(A, o), mancing: (A, o) => new Mancing(A, o), goa: (A, o) => new Jelajah(A, { ...o, dalam: 1, susunan: GOA[o.nama] || GOA.umum }), jelajah: (A, o) => new Jelajah(A, { ...o, susunan: TEMPAT[o.nama] || TEMPAT.umum }) };
/** jalankan satu adegan sampai selesai; kembali { batal } atau hasilnya */
export async function main(A, jenis, o = {}) { const f = ADEGAN[jenis]; if (!f) throw new Error('adegan ' + jenis); const a = f(A, o); window.__alam = a; try { return await a.mulai(); } catch (e) { a.usai({ batal: 1 }); throw e; } finally { if (window.__alam === a) window.__alam = null; } }
export { model } from './model.js';
export { Alam, T, G, orang, ikan, NAMAIKAN, Burung, Bd };
export { BUAT } from './satwa3.js'; export * as Mb from './motorbalap.js'; export * as Sk from './sirkuit.js'; export * as Kr from './karamo.js';
