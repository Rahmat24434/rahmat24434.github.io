// Ritme waktu tiap kecamatan, kawan kampung yang tetap, dan buku kunjungan.
// Tidak ada misi, target, atau hitungan uang di sini: semuanya terjadi sendiri selama pemain berkeliling.
import { S, simpan, kini, tgl, jam, batas, acak, pilih, MNT } from './simpan.js'; import * as U from './ui.js'; import { putar } from './suara.js'; import { h32 } from './dunia.js'; import { RITME, HARI_KHUSUS, JUDUL_FASE, KAWAN } from './kawan.js'; import { aturIrama, KOTA } from './warga.js'; import { lihatFoto } from './hp.js';
const { $, ik, ti } = U, PI = Math.PI, UT = PI / 2, SL = -PI / 2, dekat = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), lunak = (a, b, x) => { const t = batas((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
/** bagian hari: 0 subuh, 1 pagi, 2 siang, 3 sore, 4 malam, 5 larut */
export const fase = j => j < 3.8 ? 5 : j < 6 ? 0 : j < 10.5 ? 1 : j < 15 ? 2 : j < 18.4 ? 3 : j < 21.8 ? 4 : 5;
const HF = 'sptom-', KW = new Map(KAWAN.map(k => [k.id, k])), jamKini = () => S.menit / 60;
const RAWA = /Kelua|Banua Lawas|Pugaan|Muara Harus/, BUKIT = /Haruai|Upau|Jaro|Muara Uya|Bintang Ara/;
/** suara alam khas: kodok di rawa dan sawah, tonggeret di bukit waktu sore, ayam jantan waktu subuh */
export function suaraKec(kc, jm, basah) { const kota = KOTA.test(kc), malam = Math.max(lunak(18.3, 19.4, jm), 1 - lunak(4.6, 5.7, jm)); return { kodok: malam * Math.min(1, (RAWA.test(kc) ? .75 : kota ? .06 : .3) + (basah || 0) * .5), ton: BUKIT.test(kc) || /Tanta/.test(kc) ? lunak(16.9, 17.7, jm) * (1 - lunak(18.3, 18.8, jm)) : 0, kokok: lunak(3.9, 4.5, jm) * (1 - lunak(6.4, 7.4, jm)) * (kota ? .35 : 1) }; }

// ---------- kalimat ----------
/** sapaan para tokoh cerita menurut jam dan cuaca */
const SAPA_T = [['Subuh begini sudah di jalan? Kamu belum tidur atau baru bangun?', 'Dingin, ya. Untung ada yang bisa diajak bicara.'], ['Pagi, {nama}. Sudah sarapan?', ':) Pagi-pagi sudah ketemu kamu.'], ['Panasnya. Sini, berteduh dulu.', 'Siang begini jangan lupa minum, lah.'], [':) Sore, {nama}. Langitnya bagus, ya?', 'Aku baru mau pulang. Untung kamu lewat.'], ['Malam, {nama}. Hati-hati pulangnya nanti.', ':) Malam begini suaramu terdengar jelas.'], ['Sudah larut. Besok tidak kerja?', 'Jalan sudah sepi. Kamu jangan ikut-ikutan begadang.']], SAPA_TH = ['Hujan! Sini, bajumu basah semua.', ':) Hujan-hujan begini kamu datang juga.'];
export const sapaTokoh = g => pilih((g.keliling?.sk?.hujan || 0) > .25 ? SAPA_TH : SAPA_T[fase(jamKini())]).replace('{nama}', S.nama);
/** Nini di warung ikut merasakan jam dan hujan */
const NINI = [['Ayam saja baru bangun, Cu. Kamu sudah rapi.'], ['Pagi, Cu. Airnya sudah Nini jerang.', 'Buka jendelanya, biar pagi ikut masuk.'], ['Siang begini jangan keluyuran tanpa topi.', 'Duduk di bawah kipas dulu. Dagangan tidak lari.'], ['Sore-sore begini dulu Kai duduk di bangku itu.', 'Baunya enak, ya. Tetangga sedang menggoreng pisang.'], ['Pintunya jangan lupa dikunci, Cu.', 'Malam begini Nini suka mendengar motormu datang.'], ['Belum tidur juga? Nini cuma bangun untuk minum.']], NINI_H = ['Dengar hujannya. Atapnya tidak bocor, Nini tenang.', 'Hujan begini enaknya teh hangat dan cerita lama.'];
export const kataNini = g => pilih((g.keliling?.sk?.hujan || 0) > .25 ? NINI_H : NINI[fase(jamKini())]);

// ---------- kawan kampung: letak dan sikapnya ----------
/** didaftarkan ke pengatur kegiatan: satu tempat untuk tiap bagian hari */
export function letakKawan(K, ada) {
  for (const k of KAWAN) { const ds = K.titik.find(t => t.j === 'desa' && t.n === k.desa && K.T.kec[K.T.desa[t.i][1]] === k.kec); k.L = []; for (const [f, t, sk] of k.T) { let q; if (t === 'rumah') { if (!ds) { console.warn('kawan: desa', k.desa); continue; } q = { x: ds.rx, y: ds.ry, rmh: 1, nt: ds.n }; } else { const c = K.titik.find(u => u.n === t.slice(1) && u.j !== 'desa'); if (!c) { console.warn('kawan: tempat', t); continue; } q = { x: c.x, y: c.y, pt: c.pt, nt: c.n, rx: c.rx, ry: c.ry }; } k.L.push({ f, ...q }); ada('kawan', '', q.x, q.y, { kw: k.id, f, sk, pt: q.pt, rmh: q.rmh }); } }
}
/** semua letak kawan, supaya bisa ikut berputar bersama bangunannya di pandangan 3D */
export const semuaLetak = () => KAWAN.flatMap(k => k.L || []);
/** kawan k sekarang berada di mana; null = sudah beristirahat */
const dimana = k => (k.L || []).find(l => l.f.includes(HF[fase(jamKini())])) || null;
const jemput = (c, o) => { o.kw = c.q.kw; return o; };
/** gerak yang dimiliki tiap model orang; yang tidak ada diganti gerak berikutnya. m dan c gerak tangan berulang, selain itu sikap tubuh */
const PUNYA = { acil: 'dlnvym', acil2: 'dlnuvym', acil3: 'dhlnuv', julak: 'dln', julak2: 'dln', utuh: 'dhlnv', pemuda2: 'dhlny', pakrt: 'dlnuy', petani: 'dnmc', ojek: 'dhlny', tambang: 'dhlnv', mahasiswi: 'dhlnv' }, sikap = (n, ...P) => { const p = P.find(a => (PUNYA[n] || 'n').includes(a)) || 'n'; return p === 'm' || p === 'c' ? { gr: [p, p === 'm' ? 1.5 : .85] } : { sk3: p }; };
export const JK = {
  jam: (w, q) => q.f.includes(HF[fase(w.jm)]),
  buat(c) {
    const q = c.q, k = KW.get(q.kw), K = c.K, r = h32(k.id.charCodeAt(0) * 7 + k.id.length, k.id.charCodeAt(1), 17), [sk, br] = q.sk.split(':'), rupa = k.n.startsWith('jamaah') ? { mv: k.mv, w: 0 } : { w: 10 + k.mv }, O = (x, y, h, o = {}) => jemput(c, c.org(k.n, x, y, h, { ...rupa, nama: k.nama, nm: k.nama, kerja: k.kerja, uc: null, kata: null, teguh: 1, ...o }));
    if (q.rmh && !q.hx) { /* halaman rumah yang sama sepanjang hari */ const L = []; for (const u of K.D.ub.values()) for (const w of u.WG || []) { const d = Math.hypot(w.x - c.x, w.y - c.y); if (d < 66) L.push([d, w]); } L.sort((a, b) => a[0] - b[0]); const w = L[(r * Math.min(5, L.length)) | 0]?.[1]; if (w) { q.hx = w.x; q.hy = w.y; } }
    const [bx, by] = q.hx ? [q.hx, q.hy] : c.dp((r - .5) * 9, 4.5), cari = (l, d, m = 18) => c.lapang(l, d, bx, by, m);
    if (c.W.hj && !q.rmh && !/^(lapak|meja|angkring|madu|pecel)/.test(br || '')) { /* hujan: berteduh rapat ke bangunan */ let x, y; for (let i = 0; i < 14; i++) { [x, y] = c.dp((r - .5) * 3, 1.1 + i * .6); if (!K.tabrak(x, y, .36, true) && K.D.air(x, y) < -1) break; } O(x, y, c.hl, { sk3: 'n' }); return; }
    /* tempat jualan belum ketemu karena sekitarnya belum selesai dimuat: coba lagi sebentar kemudian */ const tunda = () => { if ((q.cb = (q.cb || 0) + 1) < 5) { c.batal = 1; return true; } q.cb = 0; O(bx, by, SL, { sk3: 'n' }); return true; };
    if (sk === 'jual') {
      const kecil = br === 'kembang' || br === 'madu' || br === 'pecel', u = br === 'kain' ? [4.4, 1.8] : kecil ? [2.2, 1.4] : { angkringan: [3.4, 2], lapakikan: [4.2, 2.2] }[br] || [2.9, 1.7], p = cari(u[0] + .6, u[1] + 2.2, 26); if (!p) return void tunda(); q.cb = 0; const cx = p[0], cy = p[1];
      if (br === 'kain') { c.benda('jemuranbaju', cx, cy + .7); O(cx - 1.2, cy - .5, SL, sikap(k.n, 'm')); } else { if (kecil) { c.benda3('kotakjual', cx, cy, 0, 'mejawadai', .74); c.H.push([cx, cy, .8, .5]); if (br === 'kembang') for (const s of [-1.5, 1.5]) c.benda3('keranjang', cx + s, cy + .1, 0); } else c.benda(br, cx, cy); O(cx + (br === 'lapakikan' ? .2 : 0), cy + (kecil ? .82 : u[1] / 2 + .35), SL, sikap(k.n, 'm')); }
      if (h32(S.hari, r * 97 | 0, 4) < .62) c.org(pilih(['acil', 'pakrt', 'mahasiswi', 'julak', 'acil3']), cx + acak(-.5, .5), cy - u[1] / 2 - .8, UT, { sk3: 'n', uc: null }); if (c.W.jm > 17.8 || c.W.jm < 6) c.L.push([cx, cy, 2.3, 7, 1.8, 1.35, .75]); return;
    }
    if (sk === 'mobil') { const p = cari(5.4, 3.4, 24); if (!p) return void tunda(); q.cb = 0; c.kend(K.SP.s['angkot-00'] ? 'angkot' : 'taksi', p[0], p[1], .1); O(p[0] - .6, p[1] - 1.5, SL, { sk3: 'n' }); return; }
    const p = cari(3, sk === 'ternak' ? 5 : 2.8) || [bx, by];
    if (sk === 'bangku') { c.benda3('bangkupanjang', p[0], p[1] + .3, 0, 'bangkutaman'); O(p[0] - .42, p[1] + .26, SL, { sk3: 'd' }); if (c.W.jm > 18.4) c.L.push([p[0], p[1], 2.4, 6, 1.4, 1.05, .6]); }
    else if (sk === 'sapu') { const a = r * PI * 2, o = O(p[0], p[1], a, { ...sikap(k.n, 'u', 'm'), teguh: 0 }); if (o.sk3 === 'u') c.sp = [o, p[0], p[1], a, 0]; }
    else if (sk === 'lesehan') { c.benda('tikarkeluarga', p[0], p[1]); O(p[0], p[1] + .1, SL, sikap(k.n, 'l')); }
    else if (sk === 'karet') { c.benda('jemurkaret', p[0], p[1] + .9); O(p[0] - .4, p[1] - .5, UT, sikap(k.n, 'y')); }
    else if (sk === 'padi') { c.benda('jemurpadi', p[0], p[1]); const o = O(p[0] - 1.6, p[1] - .3, 0, { ...sikap(k.n, 'u', 'c'), teguh: 0 }); if (o.sk3 === 'u') c.sp = [o, p[0], p[1] - .3, 0, 0]; }
    else if (sk === 'jemur') { c.benda('jemuranbaju', p[0], p[1] + .5); O(p[0] - .3, p[1] - .1, UT, { ...sikap(k.n, 'v'), fs: .8 }); }
    else if (sk === 'dapur') { c.benda('apiunggun', p[0], p[1] + .8); c.benda3('ember', p[0] + 1, p[1] + .5); c.benda3('keranjang', p[0] - 1, p[1] + .6); O(p[0] - .1, p[1] - .15, UT, sikap(k.n, 'y', 'l')); c.L.push([p[0], p[1] + .7, .7, 5, 1.7, .9, .35]); c.ap = [p[0], p[1] + .75, 0]; }
    else if (sk === 'ternak') { O(p[0], p[1] - .6, UT, sikap(k.n, 'y', 'm')); for (const [i, x, y] of [[1, -.9, .9], [3, .8, 1.1], [6, .1, 2.2]]) c.benda('kambing' + (i > 5 ? '2' : '') + '-m' + i, p[0] + x, p[1] + y); }
    else O(p[0], p[1], K.p ? Math.atan2(K.p.y - p[1], K.p.x - p[0]) : SL, sikap(k.n, sk === 'hp' ? 'h' : 'n'));
  },
  tiap(c, dt) {
    const K = c.K, q = c.sp; if (q && !q[0].bicara && !q[0].dekat) { const o = q[0]; q[4] += dt * .16; const s = Math.sin(q[4]) * 1.4, x = q[1] + Math.cos(q[3]) * s, y = q[2] + Math.sin(q[3]) * s; if (!K.tabrak(x, y, .3)) { o.x = x; o.y = y; } o.hadap = q[3] + (Math.cos(q[4]) < 0 ? PI : 0); }
    if (c.ap && (c.ap[2] -= dt) < 0) { c.ap[2] = .34; const [x, y] = c.ap; if (Math.hypot(x - K.p.x, y - K.p.y) < 55) K.B.push({ x, y, z: K.D.tinggi(x, y) + .7, vx: acak(.05, .3), vy: acak(-.05, .15), vz: acak(.6, 1), u: .22, g: .5, t: 0, l: 3, c: [.72, .71, .70], a: .16 }); }
  },
};

// ---------- pengatur ----------
const SINGGAH = { wisata: 34, rth: 30, taman: 30, makan: 11, pasar: 26 }, URUT = { wisata: 0, pasar: 1, makan: 2, rth: 3, taman: 4 };
export class Ritme {
  constructor(g) { this.g = g; this.t = 1; this.as = 0; this.pernah = new Map(); this.f = -1; this.sg = null; this.kering = 1; }
  /** keadaan persahabatan seorang kawan */
  d(id) { const A = S.kawan || (S.kawan = {}); return A[id] || (A[id] = { n: 0, c: 0, h: -1 }); }
  tiap(dt, K) {
    if ((this.t -= dt) > 0) return; this.t += .5; if (this.t < 0) this.t = .5; const p = K.p; if (!p || p.intip || K.kameraFoto) return; const jm = K.paksaJam ?? jamKini(), hj = K.sk?.hujan || 0, kc = K.T.kec[K.kecDi()], f = fase(jm); aturIrama(kc, jm); if (K.tiap || K.adegan) return;
    this.lagu(f, hj); this.pita(K, f, hj, kc); this.sapaLewat(K, p); this.asap(K, jm, hj, kc); this.singgah(K, p);
  }
  /** musik latar mengikuti bagian hari dan hujan; acara besar memakai musik pesta */
  lagu(f, hj) { if (hj > .35) this.lgH = 1; else if (hj < .12) this.lgH = 0; putar(this.g.acara.lagu ? 'pesta' : this.lgH ? 'hujan' : ['subuh', 'pagi', 'jalan', 'sore', 'malam', 'malam'][f]); }
  kalimat(kc, i) { if (i === 1 || i === 2) { const h = HARI_KHUSUS.find(a => a[0] === kc && a[1] === tgl(S.hari).h); if (h) return h[2]; } return RITME[kc]?.[i] || ''; }
  /** pindah kecamatan: nama dan suasananya saat itu */
  masuk(K) { const kc = K.T.kec[K.kecDi()], i = (K.sk?.hujan || 0) > .3 ? 6 : fase(K.paksaJam ?? jamKini()); this.f = i === 6 ? this.f : i; this.pernah.set(kc + i, K.w); this.tP = K.w + 240; U.pita('Kecamatan ' + kc, this.kalimat(kc, i), 4200, true); }
  /** pergantian bagian hari atau hujan turun saat tetap di satu kecamatan */
  pita(K, f, hj, kc) { if (this.mul === undefined) { this.mul = K.w + 7; this.f = -1; } if (K.w < this.mul || U.sibuk() || K.kecKini === undefined) return; let i = -1; if (hj > .3 && this.kering) { this.kering = 0; if (K.w > (this.tH || 0)) { this.tH = K.w + 900; i = 6; } } else if (hj < .08) this.kering = 1; if (i < 0 && f !== this.f) { this.f = f; if (K.w > (this.tP || 0) || this.pernah.size === 0) i = f; } if (i < 0) return; const n = this.pernah.get(kc + i); if (n !== undefined && K.w - n < 1200) return; this.pernah.set(kc + i, K.w); this.tP = K.w + 240; U.pita(JUDUL_FASE[i].replace('{}', kc), this.kalimat(kc, i), 4600, true); }
  /** kawan melambai saat pemain lewat pelan naik kendaraan */
  sapaLewat(K, p) { if (!p.naik || Math.abs(p.v) > 9) return; for (const o of K.orang) { if (!o.kw || o.mati || o.bicara) continue; const d = this.d(o.kw), tn = S.hari * 10 + fase(jamKini()); if (d.sp === tn || dekat(o, p) > (d.n > 2 ? 12 : 7.5)) continue; o.lambai = K.w + 1.8; K.gelembung(o, this.sapa(o), 4.2); return; } }
  /** sapaan kawan menurut hujan, jam, dan seberapa sering sudah mengobrol */
  sapa(o) { const k = KW.get(o.kw), d = this.d(o.kw), f = fase(jamKini()), hj = (this.g.keliling.sk?.hujan || 0) > .25; d.sp = S.hari * 10 + f; if (d.n > 2 && d.as !== S.hari) { d.as = S.hari; return k.A.replace('{nama}', U.aman(S.nama)); } return k.S[hj ? 4 : f < 2 ? 0 : f === 2 ? 1 : f === 3 ? 2 : 3]; }
  async bicara(o) {
    const g = this.g, K = g.keliling, k = KW.get(o.kw), d = this.d(o.kw), L = { nama: k.nama, gambar: U.muka(o) }; if (!d.n) await U.dialog(k.n, [`Kita belum pernah mengobrol, kan? Aku ${k.nama}, ${k.kerja}.`, ['pemain', '{nama}, dari Warung Nini di Tanjung.']], null, L); const s = this.sapa(o); if (d.h !== S.hari) { d.h = S.hari; d.n++; }
    const v = await U.dialog(k.n, [(d.n > 2 ? ':) ' : '') + s], ['Duduk sebentar', 'Tanya tempat enak', 'Permisi dulu'], L);
    if (v === 0) { const c = k.C[d.c % k.C.length]; d.c++; await U.dialog(k.n, [c], null, L); if (kini() > (S.duduk || 0)) { S.duduk = kini() + 12 * MNT; S.tenaga = batas(S.tenaga + 8, 0, 100); U.toast(pilih(['Duduk sebentar, badan ringan lagi.', 'Obrolannya pendek, capeknya hilang.']), 'teh', 'baik'); } }
    else if (v === 1) await this.saran(k, L, K);
    simpan(); g.segar();
  }
  /** tempat singgah terdekat yang belum lama ini didatangi */
  async saran(k, L, K) { const p = K.p, f = fase(jamKini()), sudah = new Set((S.catat || []).filter(c => c.h > S.hari - 3).map(c => c.n)), J = f === 5 || f === 0 ? ['makan'] : ['wisata', 'makan', 'taman'], A = K.titik.filter(t => J.includes(t.j) && !sudah.has(t.n) && dekat(t, p) > 60).sort((a, b) => dekat(a, p) - dekat(b, p)), t = A[(Math.random() * Math.min(3, A.length)) | 0]; if (!t) return; const j = dekat(t, p), s = j > 950 ? (j / 1000).toFixed(1).replace('.', ',') + ' kilometer' : Math.round(j / 50) * 50 + ' meter', v = await U.dialog(k.n, [t.j === 'makan' ? `Kalau lapar, ${t.n}. Dari sini kira-kira ${s}.` : f === 3 ? `Sore begini enaknya ke ${t.n}. Dari sini kira-kira ${s}.` : `Coba ke ${t.n}. Dari sini kira-kira ${s}, jangan terburu-buru.`], ['Tunjukkan di peta', 'Terima kasih'], L); if (v === 0) K.aturTujuan({ x: t.x, y: t.y, rx: t.rx, ry: t.ry, n: t.n, r: 22 }); }
  /** asap dapur tipis di kampung saat subuh dan sore */
  asap(K, jm, hj, kc) { const w = Math.max(lunak(4.4, 5, jm) * (1 - lunak(6.4, 7, jm)), lunak(16.4, 17, jm) * (1 - lunak(18.2, 18.8, jm))); if (w < .1 || hj > .15 || !K.mutu || KOTA.test(kc) || K.B.length > 220) return; const p = K.p; let n = 0; for (const u of K.D.ub.values()) { if (Math.abs(u.x0 + 125 - p.x) > 200 || Math.abs(u.y0 + 125 - p.y) > 200) continue; for (const s of u.S) { if (s.n[0] !== 'r' || s.n[1] !== 'm' || h32(s.x, s.y, 44) > .24 * w) continue; const d = Math.hypot(s.x - p.x, s.y - p.y); if (d > 75 || d < 7) continue; if (++n > 5) return; K.B.push({ x: s.x + 1.2, y: s.y + 1.4, z: K.D.tinggi(s.x, s.y) + 4.4, vx: acak(.12, .4), vy: acak(-.05, .15), vz: acak(.45, .75), u: .30, g: .55, t: 0, l: 5.2, c: [.74, .74, .76], a: .13 }); } } }

  // ---------- buku kunjungan ----------
  /** singgah agak lama di satu tempat: tercatat sendiri */
  singgah(K, p) { if (p.naik && Math.abs(p.v) > .8) { this.sg = null; return; } let b = null; for (const t of K.titik) { const r = SINGGAH[t.j]; if (!r || Math.abs(t.x - p.x) > r || Math.abs(t.y - p.y) > r || dekat(t, p) > r) continue; if (!b || URUT[t.j] < URUT[b.j] || (t.j === b.j && dekat(t, p) < dekat(b, p))) b = t; } if (!b) { this.sg = null; return; } if (this.sg?.b !== b) this.sg = { b, t: 0 }; if ((this.sg.t += .5) === 12) this.catat(b); }
  catat(t) {
    const n = t.j === 'rth' ? t.n.replace(/^RTH /, '') : t.n, A = S.catat || (S.catat = []); if (A.some(c => c.h === S.hari && c.n === n)) return; const cu = this.g.cuaca(), jm = jamKini(), baru = !A.some(c => c.n === n), j = jenisCatat(t), I = ISI[j]; let a = (h32(S.hari, t.x | 0, t.y | 0) * I.length) | 0; for (let q = 0; q < I.length && A.slice(-8).some(c => c.j === j && c.a === a); q++) a = (a + 1) % I.length;
    A.push({ n, j, a, w: t.j === 'wisata' ? t.i : -1, x: Math.round(t.x), y: Math.round(t.y), rx: Math.round(t.rx ?? t.x), ry: Math.round(t.ry ?? t.y), h: S.hari, m: Math.round(S.menit), c: (cu.hujan || 0) > .45 ? 3 : (cu.hujan || 0) > .1 ? 2 : (cu.mendung || 0) > .55 ? 1 : 0, k: this.g.keliling.kecDi(), f: fase(jm) }); while (A.length > 140) { const i = A.findIndex(c => !c.t); A.splice(i < 0 ? 0 : i, 1); } simpan(); if (baru) U.toast(`${U.aman(n)} tercatat di buku kunjungan.`, 'buku-cerita');
  }
  async buku(tab = 0) {
    const g = this.g, K = g.keliling; await K.siap(); if (!K.titik) K.titikTetap?.(); const A = S.catat || (S.catat = []);
    U.panel({ judul: 'Buku kunjungan', sub: 'Terisi sendiri kalau kamu singgah agak lama. Tidak ada yang harus dikejar.', kelas: 'lebar bukuk', isi: (e, t) => {
      const T = K.T, lembar = () => { if (!A.length) return U.kosong('Masih kosong. Singgahlah di tempat wisata, taman, pasar, atau rumah makan, lalu diam sebentar.'); let hr = null, s = ''; for (let i = A.length - 1; i >= 0; i--) { const c = A[i]; if (c.h !== hr) { hr = c.h; s += `<h3 class="sub">${c.h === S.hari ? 'Hari ini' : c.h === S.hari - 1 ? 'Kemarin' : tgl(c.h).teks}</h3>`; } const w = c.w >= 0 ? T.wisata[c.w] : null, gb = c.w >= 0 && S.gambar?.[c.w], ft = gb ? `<img src="${gb}" alt="">` : w && w[5] >= 0 ? `<img loading="lazy" src="${g.akar}foto/${w[5]}.webp" alt="" data-f="${w[5]}">` : ik(GBR[c.j]); s += `<article class="kjg"><div class="kft">${ft}</div><div><b>${U.aman(c.n)}</b><small>${jam(c.m)}, ${CUACA[c.c]}. ${T.kec[c.k]}</small><p>${ISI[c.j][c.a % ISI[c.j].length]} ${c.c > 1 ? WAKTU[6] : WAKTU[c.f]}</p>${c.t ? `<q>${U.aman(c.t)}</q>` : ''}<div class="baris kiri"><button class="tb kc" data-t="${i}">${c.t ? 'Ubah catatan' : 'Tulis catatan'}</button><button class="tb kc" data-k="${i}">Kunjungi lagi</button><button class="tb kc" data-h="${i}">Hapus</button></div></div></article>`; } return s; };
      const kawan = () => { const M = KAWAN.filter(k => S.kawan?.[k.id]?.n); if (!M.length) return U.kosong('Belum ada. Kalau ada warga yang melambai lebih dulu, singgahlah dan sapa.'); return `<div class="daftar">${M.map(k => { const l = dimana(k); return `<div class="dbr"><img class="kpl" src="${U.potret(k.n + '_' + k.mv)}" alt=""><div><b>${k.nama}</b><small>${k.kerja[0].toUpperCase() + k.kerja.slice(1)}. ${k.desa}, ${k.kec}</small><small>${l ? (l.rmh ? `Jam segini biasanya di rumahnya, ${l.nt}.` : `Jam segini biasanya di ${l.nt}.`) : 'Jam segini biasanya sudah tidur.'}</small></div>${l ? `<button class="tb kc" data-c="${k.id}">Tunjukkan arah</button>` : ''}</div>`; }).join('')}</div>${M.length < KAWAN.length ? '<p class="kosong" style="padding:.8em">Masih ada warga lain yang belum kamu kenal. Sapa saja kalau bertemu.</p>' : ''}`; };
      const gb = () => { e.innerHTML = `<div class="tabk">${['Tempat', 'Kawan di jalan'].map((n, i) => `<button class="${i === tab ? 'on' : ''}" data-b="${i}">${n}</button>`).join('')}</div>${tab ? kawan() : lembar()}`; }; gb();
      e.onclick = async v => { const b = v.target.closest('button,[data-f]'); if (!b) return; const D = b.dataset; if (D.b !== undefined) { tab = +D.b; gb(); } else if (D.f !== undefined) lihatFoto(g, +D.f); else if (D.t !== undefined) { const c = A[+D.t]; if (await tulis(c)) { simpan(); gb(); } } else if (D.h !== undefined) { const i = +D.h, c = A[i]; if (b.dataset.y) { A.splice(i, 1); simpan(); gb(); } else { b.dataset.y = 1; b.textContent = 'Ketuk lagi untuk menghapus'; } } else if (D.k !== undefined) { const c = A[+D.k]; t(); g.arahkan(K.letakKini({ x: c.x, y: c.y, rx: c.rx, ry: c.ry, n: c.n, r: 24 })); } else if (D.c !== undefined) { const l = dimana(KW.get(D.c)); t(); if (l) g.arahkan({ x: l.x, y: l.y, rx: l.rx ?? l.x, ry: l.ry ?? l.y, n: KW.get(D.c).nama, r: 24 }); } };
    } });
  }
}
/** menulis catatan pendek; kembali benar bila disimpan */
const tulis = c => U.panel({ judul: U.aman(c.n), sub: 'Apa yang ingin kamu ingat dari sini?', kelas: 'kecil', isi: (e, t) => { e.innerHTML = `<textarea class="isiq" rows="4" maxlength="240" placeholder="Misalnya: sotonya enak, parkirnya di samping."></textarea><div class="kakip"><button class="tb utama">Simpan</button></div>`; const a = $('textarea', e); a.value = c.t || ''; a.addEventListener('keydown', v => v.stopPropagation()); setTimeout(() => a.focus(), 60); $('button', e).onclick = () => { const s = a.value.trim().slice(0, 240); if (s) c.t = s; else delete c.t; t(true); }; } }).janji;
const CUACA = ['langit cerah', 'langit mendung', 'hujan gerimis', 'hujan deras'], GBR = { air: 'air', goa: 'senter', taman: 'bunga', ibadah: 'masjid', budaya: 'anjat', umum: 'kamera', makan: 'soto', kopi: 'kopi-panas', pasar: 'u-kresek' };
const jenisCatat = t => { if (t.j === 'pasar') return 'pasar'; if (t.j === 'makan') return /^(kopi|angkringan|kafe)$/.test(t.sub || '') || /kopi|coffee|cafe|kafe|angkringan/i.test(t.n) ? 'kopi' : 'makan'; const n = t.n; return /Goa/.test(n) ? 'goa' : /Danau|Riam|Air Terjun|Sungai|Bendungan|Air Panas|Siring|Jembatan/.test(n) ? 'air' : /Masjid|Makam|Langgar|Islamic/.test(n) ? 'ibadah' : /Balai Adat|Kampung Budaya|Rumah Banjar/.test(n) ? 'budaya' : /Pasar/.test(n) ? 'pasar' : /Taman|RTH|Lapangan|Tugu|Monumen|Penangkaran/.test(n) || t.j !== 'wisata' ? 'taman' : 'umum'; };
const ISI = {
  air: ['Duduk di tepi air sampai lupa melihat jam.', 'Airnya bicara terus, jadi aku diam saja.', 'Kakiku masuk air sebentar. Dinginnya sampai ke kepala.', 'Melempar satu batu kecil, lalu menunggu riaknya habis.'],
  goa: ['Di dalam goa, suara langkahku terdengar seperti langkah orang lain.', 'Keluar dari goa, matahari terasa lebih ramah.'],
  taman: ['Bangku dekat pohon besar kosong, jadi kududuki.', 'Melihat orang lewat sampai bekalku habis.', 'Ada anak yang jatuh, tertawa, lalu lari lagi.', 'Tidak melakukan apa-apa, dan itu cukup.'],
  ibadah: ['Tenang sekali. Aku memelankan langkah tanpa disuruh.', 'Orang di sini berbicara pelan, dan itu menular.'],
  budaya: ['Kayunya tua dan mengilap karena disentuh banyak tangan.', 'Ada yang bercerita, aku mendengarkan sampai selesai.'],
  umum: ['Berhenti agak lama di sini. Tidak menyesal.', 'Tempatnya persis seperti yang diceritakan orang.', 'Kalau pulang nanti, ini yang pertama kuceritakan ke Nini.'],
  makan: ['Makan pelan-pelan. Sambalnya membuat mataku terbuka.', 'Piringku bersih, jadi tidak perlu ditulis enak atau tidak.', 'Orang di meja sebelah tertawa terus. Aku jadi ikut senang.'],
  kopi: ['Satu gelas kopi, dua cerita dari orang yang tidak kukenal.', 'Kopinya habis duluan, obrolannya belum.'],
  pasar: ['Datang tanpa rencana, pulang membawa kantong.', 'Ramai. Semua orang hafal harga kecuali aku.', 'Bau ikan, bau kue, dan orang yang saling memanggil nama.'],
};
const WAKTU = ['Langit belum terang waktu aku sampai.', 'Masih pagi, embunnya belum kering.', 'Panasnya menyengat, semua orang mencari teduh.', 'Cahayanya miring dan hangat.', 'Malam, lampunya sedikit, suaranya jelas.', 'Sudah larut. Tinggal aku dan jangkrik.', 'Hujan turun, jadi aku lebih lama dari rencana.'];
