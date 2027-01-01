// Wasit: pemegang keadaan resmi satu partai. Berjalan di perangkat pembuat meja atau panitia turnamen.
import { Catur, lawan, AWAL, acak960 } from './aturan.js'; import { uraiWaktu } from './alat.js';
const LAG = 1500;
export class Partai {
  constructor(o) { Object.assign(this, { id: Math.random().toString(36).slice(2, 9), varian: 'standar', waktu: 'tanpa', pemain: { w: {}, b: {} }, skor: null, L: [], hasil: null, tawar: null, jeda: false }, o); this.w = uraiWaktu(this.waktu); this.mulai = o.mulai || (this.varian === 'acak' ? acak960() : AWAL); this.c = new Catur(this.mulai, this.varian); this.L.forEach(u => this.c.main(u)); this.L = this.c.riwayat.map(m => m.uci); this.sisa = o.sisa || (this.w ? { w: this.w.awal, b: this.w.awal } : null); this.t0 = performance.now(); this.onUbah = o.onUbah || (() => { }); this.ada = { w: true, b: true, ...o.ada }; }
  get jalan() { return !!this.w && !this.hasil && !this.jeda && this.L.length > 0; }
  kini() { if (!this.sisa) return null; const s = { ...this.sisa }; if (this.jalan) s[this.c.g] -= performance.now() - this.t0; return s; }
  ubah() { this.onUbah(this); }
  keadaan() { const s = this.kini(); return { t: 'k', id: this.id, varian: this.varian, waktu: this.waktu, mulai: this.mulai, L: this.L, sisa: s && { w: Math.round(s.w), b: Math.round(s.b) }, jalan: this.jalan, jeda: this.jeda, hasil: this.hasil, tawar: this.tawar, pemain: { w: { nama: this.pemain.w.nama, ada: this.ada.w }, b: { nama: this.pemain.b.nama, ada: this.ada.b } }, skor: this.skor }; }
  arsip() { return { id: this.id, varian: this.varian, waktu: this.waktu, mulai: this.mulai, L: this.L, sisa: this.kini(), hasil: this.hasil, pemain: this.pemain, skor: this.skor }; }
  selesai(h) { if (this.hasil) return; this.sisa = this.kini(); this.hasil = h; this.tawar = null; this.ubah(); }
  hadir(w, v) { if (this.ada[w] === v) return; this.ada[w] = v; this.pergiT = this.pergiT || {}; this.pergiT[w] = v ? 0 : Date.now(); if (!this.hasil) this.atur(!(this.ada.w && this.ada.b)); this.ubah(); }
  atur(jeda) { if (jeda === this.jeda) return; if (jeda) { this.sisa = this.kini(); this.jeda = true; } else { this.jeda = false; this.t0 = performance.now(); } }
  aksi(w, p) {
    if (p.t === 'langkah') { if (this.hasil || this.c.g !== w || p.n !== this.L.length) return this.ubah(); if (this.jeda) return this.ubah(); const m = this.c.main(String(p.u)); if (!m) return this.ubah(); const lewat = performance.now() - this.t0; if (this.w) { if (this.L.length > 0) { const pakai = Math.max(lewat - LAG, Math.min(lewat, Math.max(0, +p.pakai || lewat))); this.sisa[w] -= pakai; if (this.sisa[w] <= 0) { this.c.batal(); this.sisa[w] = 0; return this.habis(w); } } this.sisa[w] += this.w.tambah; } this.L.push(m.uci); this.t0 = performance.now(); if (this.tawar && this.tawar.w !== w) this.tawar = null; if (this.tawar && this.tawar.j === 'ulang') this.tawar = null; const a = this.c.akhir(); if (a) return this.selesai(a); return this.ubah(); }
    if (this.hasil) return; if (p.t === 'menyerah') return this.selesai({ hasil: w === 'w' ? '0-1' : '1-0', sebab: 'menyerah' }); if (p.t === 'klaim' && !this.ada[lawan(w)] && Date.now() - (this.pergiT?.[lawan(w)] || Date.now()) > 45000) return this.selesai({ hasil: w === 'w' ? '1-0' : '0-1', sebab: 'pergi' });
    if (p.t === 'tawar' && (p.j === 'remis' || p.j === 'ulang' && this.L.length)) { if (this.tawar && this.tawar.w !== w && this.tawar.j === p.j) return this.aksi(w, { t: 'jawab', ya: true }); this.tawar = { j: p.j, w }; return this.ubah(); }
    if (p.t === 'jawab' && this.tawar && this.tawar.w !== w) { const q = this.tawar; this.tawar = null; if (p.ya && q.j === 'remis') return this.selesai({ hasil: '½-½', sebab: 'setuju' }); if (p.ya && q.j === 'ulang') { this.sisa = this.kini(); const n = this.c.g === q.w ? 2 : 1; for (let i = 0; i < n && this.L.length; i++) { this.c.batal(); this.L.pop(); } this.t0 = performance.now(); } return this.ubah(); }
  }
  habis(w) { this.selesai({ hasil: this.c.bisaMenang(lawan(w)) ? (w === 'w' ? '0-1' : '1-0') : '½-½', sebab: 'waktu' }); }
  detik() { if (!this.jalan) return; const g = this.c.g, s = this.kini(); if (s[g] < (this.jauh?.[g] ? -700 : 0)) this.habis(g); }
}
