// Kerja dan kegiatan di jalan: ojek dan taksi, tugas darurat, balapan, bengkel modifikasi, dan aturan jalan.
// Semuanya pilihan. Tidak ada yang wajib, tidak ada yang memutus cerita, dan semuanya bisa dihentikan kapan saja.
import { S, simpan, rp, batas } from './simpan.js'; import * as U from './ui.js'; import { bunyi } from './suara.js'; import { KENDARAAN } from './data.js';
import { Ojek } from './ojek.js'; import { Darurat, DINAS } from './darurat.js'; import { Balap } from './balap.js'; import { Tilang } from './tilang.js'; import { modifikasi } from './modif.js';
const { $, ik, ti } = U, sdt = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
export const jauh = d => d > 950 ? (d / 1000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' km' : Math.round(d / 10) * 10 + ' m';
export const menit = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + '.' + String(s % 60).padStart(2, '0'); };

/** salam menurut jam */
export const salam = () => { const j = S.menit / 60; return j < 4 || j > 18.4 ? 'Selamat malam' : j < 10.5 ? 'Selamat pagi' : j < 15 ? 'Selamat siang' : 'Selamat sore'; };

/** cara mengemudi yang terasa oleh penumpang dan pasien */
export class Setir {
  constructor() { this.v = this.h = null; this.a = this.l = this.gs = this.gc = this.jd = this.kc = 0; }
  /** kejadian pada bingkai ini: bentur, guncang, rem, tikung, kencang, atau null */
  tiap(dt, K) {
    const p = K.p, v = Math.abs(p.v), t = Math.max(dt, .004), gs = K.gs || 0, gc = K.guncang || 0; let e = null; this.jd = Math.max(0, this.jd - dt); if (this.v === null || !p.naik) { this.v = v; this.h = p.h; this.gs = gs; this.gc = gc; return null; }
    this.a += ((this.v - v) / t - this.a) * Math.min(1, dt * 9); this.l += (Math.abs(sdt(this.h, p.h)) / t * v - this.l) * Math.min(1, dt * 7); this.kc = v > 23.5 && (K.klsJalan ?? 0) > 0 ? this.kc + dt : 0;
    if (gs > this.gs + .3 || (gc > this.gc + .2 && gc > .28)) e = 'bentur'; else if (gc > this.gc + .035 && gc > .095) e = 'guncang'; else if (this.a > 12.5) e = 'rem'; else if (this.l > 11.5) e = 'tikung'; else if (this.kc > 5) { e = 'kencang'; this.kc = -6; }
    this.v = v; this.h = p.h; this.gs = gs; this.gc = gc; if (!e || (this.jd > 0 && !(e === 'bentur' && this.jd < 1.7))) return null; this.jd = 2.6; return e;
  }
}

export class Jalanan {
  constructor(g) { this.g = g; this.ojek = new Ojek(g, this); this.darurat = new Darurat(g, this); this.balap = new Balap(g, this); this.tilang = new Tilang(g, this); }
  get K() { return this.g.keliling; }
  /** ada kegiatan yang sedang memakai jalan ini */
  get sibuk() { return !!(this.darurat.d || this.balap.b); }
  tiap(dt, K) { if (K.p.intip) return; const d = U.sibuk() ? 0 : dt; this.ojek.tiap(d, K); this.darurat.tiap(d, K); this.balap.tiap(d, K); this.tilang.tiap(d, K); }
  gambar(A, L, op, K) { if (K.p?.intip) return; this.ojek.gambar(A, L, op, K); this.darurat.gambar(A, L, op, K); this.balap.gambar(A, L, op, K); this.tilang.gambar(A, L, op, K); }
  dekat(K) { return [...this.ojek.dekat(K), ...this.darurat.dekat(K), ...this.balap.dekat(K), ...this.tilang.dekat(K)]; }
  /** kartu di kiri atas layar, di atas kartu cerita */
  kartu(K) { return this.tilang.kartu(K) + this.darurat.kartu(K) + this.balap.kartu(K) + this.ojek.kartu(K); }
  /** jalan otomatis: kecepatan tertinggi yang pantas (m/s) menurut zona sekolah dan lampu di depan */
  batasLaju(K) { K.tungguLampu = 0; if (this.darurat.sirene || this.balap.b) return 99; const p = K.p, l = K.lampu.depan(p.x, p.y, p.h, 44); let v = this.tilang.zona ? 8.4 : 99; if (l && l.l.k < 3 && !(l.l.k === 2 && l.d < Math.abs(p.v) * .8)) { const d = l.d - (KENDARAAN[S.kend].mobil ? 2.6 : 1.4); if (d > -1) { v = Math.min(v, Math.max(0, d * .9 - .3)); K.antre = d < 9 ? 1 : K.antre; K.tungguLampu = 1; } } return v; }
  /** semua tempat berhenti dengan rapi sebelum pemain masuk ke mode lain */
  tutup() { this.ojek.berhenti(true); this.balap.batal(true); this.darurat.lepas(); if (this.tilang.pol) this.tilang.akhiri(this.K); }
  /** titik terdekat jenis tertentu dari pemain */
  dekatnya(f) { const K = this.K, p = K.p || { x: K.T.warung[0], y: K.T.warung[1] }; let b = null, d = 1e12; for (const t of K.titik) if (f(t)) { const q = Math.hypot(t.x - p.x, t.y - p.y); if (q < d) { d = q; b = t; } } return b && { t: b, d }; }
  /** papan semua kegiatan jalan di HP */
  async buka() {
    const g = this.g, K = this.K; await K.siap(); const o = S.ojek || {}, kn = KENDARAAN[S.kend], naik = kn?.mobil ? 'taksi' : 'ojek', di = f => this.dekatnya(f), rs = di(t => t.j === 'sehat'), dk = di(t => t.j === 'damkar'), pl = di(t => t.j === 'polisi'), bk = di(t => t.j === 'bengkel' || (t.j === 'motor' && t.sub === 'bengkel')), dr = S.darurat || {}, dinas = this.darurat.d, B = this.balap.daftar();
    const br = (i, n, k, b, x = '') => `<div class="dbr ${x}">${ik(i)}<div><b>${n}</b><small>${k}</small></div>${b}</div>`, tb = (a, t, u = '', m = '') => `<button class="tb kc ${u}" data-a="${a}" ${m}>${t}</button>`, sbk = dinas || this.balap.b;
    const a = await U.panel({ judul: 'Kerja jalan', sub: 'Semuanya pilihan. Mulai dan berhenti kapan saja.', kelas: 'sedang', isi: (e, t) => {
      e.innerHTML = `<div class="daftar">${br('u-koin', 'Ojek dan taksi', `${o.n ? `${o.n} penumpang diantar, nilaimu ${(o.b / o.n).toLocaleString('id-ID', { maximumFractionDigits: 1 })} dari 5.` : 'Penumpang melambai di tepi jalan. Berhenti di sebelahnya, lalu antar.'} ${naik === 'taksi' ? 'Dengan mobil kamu jadi sopir taksi.' : 'Dengan motor kamu jadi pengojek.'}`, this.ojek.on ? tb('ojek0', 'Berhenti') : tb('ojek1', 'Mulai', 'utama', sbk ? 'disabled' : ''), this.ojek.on ? 'on' : '')}
${[['ambulans', 'p3k', 'Sopir ambulans', 'Jemput pasien, antar cepat tetapi halus.', rs], ['damkar', 'helm-api', 'Regu pemadam', 'Datangi api, lalu semprot sampai padam.', dk], ['patroli', 'sim', 'Patroli polisi', 'Jaga jalan: ternak, pengebut, dan keliling kota.', pl]].map(([k, i, n, ket, q]) => br(i, n, `${ket}${dr[k] ? ` Sudah ${dr[k]} kali.` : ''}${q ? ` Mulai dari ${q.t.n}, ${jauh(q.d)}.` : ''}`, dinas?.j === k ? tb('selesai', 'Selesai') : q ? tb('d-' + k, q.d < 60 ? 'Mulai' : 'Antar ke sana', '', sbk ? 'disabled' : '') : '', dinas?.j === k ? 'on' : '')).join('')}
${B.map((b, i) => br('u-piala', b.n, `${b.ket} ${b.rekor ? 'Waktu terbaikmu ' + b.rekor + '.' : 'Belum pernah dicoba.'} ${jauh(b.d)} dari sini.`, tb('b-' + i, b.d < 60 ? 'Mulai' : 'Antar ke sana', '', sbk ? 'disabled' : ''))).join('')}
${br('kunci', 'Bengkel modifikasi', `Ganti cat, velg, knalpot, dan lampu kendaraanmu.${bk ? ` ${bk.t.n}, ${jauh(bk.d)}.` : ''}`, bk ? tb('modif', bk.d < 60 ? 'Buka' : 'Antar ke sana', '', sbk ? 'disabled' : '') : '')}
${br('surat', 'Aturan jalan', this.tilang.ringkas(), tb('aturan', 'Lihat'))}</div>`; e.onclick = v => { const b = v.target.closest('[data-a]'); if (b && !b.disabled) t(b.dataset.a); };
    } }).janji; if (!a) return; const ke = t => g.pergiKe({ x: t.x, y: t.y, rx: t.rx, ry: t.ry, n: t.n, r: 12 });
    if (a === 'ojek1') return this.ojek.mulai(); if (a === 'ojek0') return this.ojek.berhenti(); if (a === 'selesai') return this.darurat.selesai(); if (a === 'aturan') return this.tilang.buka(); if (a === 'modif') return bk.d < 60 && K.aktif ? modifikasi(g) : ke(bk.t);
    if (a.startsWith('d-')) { const k = a.slice(2), q = { ambulans: rs, damkar: dk, patroli: pl }[k]; return q.d < 60 && K.aktif ? this.darurat.mulai(k, q.t) : ke(q.t); } if (a.startsWith('b-')) { const b = B[+a.slice(2)]; return b.d < 60 && K.aktif ? this.balap.tawarkan(b.k) : ke(b.t); }
  }
}
export { DINAS };
