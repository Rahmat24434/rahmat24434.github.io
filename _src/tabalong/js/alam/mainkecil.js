// Alat permainan kecil yang dipakai bersama semua adegan: irama, daya, keseimbangan, dan urutan arah.
const { sin, min, max, abs, PI } = Math, bt = (v, a, b) => v < a ? a : v > b ? b : v;
const wadah = (A, k, h) => { const e = A.A.U.buat(`<div class="mk ${k}">${h}</div>`); A.q.insertBefore(e, A.$('.al-atas')); return e; };
class Alat { constructor(A) { this.A = A; this.hd = 1; A.mk?.buang?.(); A.mk = this; } buang() { this.hd = 0; if (this.A.mk === this) this.A.mk = null; this.e?.classList.add('pergi'); setTimeout(() => this.e?.remove(), 220); } }
/** ketuk saat lingkaran yang datang tepat menutup sasaran. o: { n, jeda, kata, f(nilai 0..2, i), selesai(jumlah nilai, n) } */
export class Irama extends Alat {
  constructor(A, o) { super(A); this.o = { n: 10, jeda: .8, ...o }; this.t = -1.1; this.i = 0; this.nl = 0; this.k = new Set(); this.e = wadah(A, 'mk-irama', `<i class="ss"></i><i class="dt"></i><b></b><small>${o.kata || ''}</small>`); this.d = this.e.children[1]; this.b = this.e.children[2]; }
  maju(dt) { if (!this.hd) return; this.t += dt; const o = this.o, x = this.i * o.jeda, s = (x - this.t) / o.jeda; this.d.style.transform = `translate(-50%,-50%) scale(${1 + max(-.25, s) * 1.7})`; this.d.style.opacity = s < 1.1 ? bt(1.2 - s, 0, 1) : 0; if (this.t > x + .24) { this.nilai(0); } }
  ketuk() { if (!this.hd) return; const d = abs(this.t - this.i * this.o.jeda); if (d > .42) return; this.nilai(d < .11 ? 2 : d < .22 ? 1 : 0); }
  nilai(v) { const b = this.b; b.textContent = ['Meleset', 'Lumayan', 'Pas!'][v]; b.className = 'n' + v; void b.offsetWidth; b.classList.add('ada'); this.nl += v; this.A.su?.nada?.(v === 2 ? 780 : v ? 560 : 200, v === 2 ? 900 : v ? 600 : 160, .09, .07); this.o.f?.(v, this.i); this.i++; if (this.i >= this.o.n) { const r = this.nl; this.hd = 0; this.A.nanti(.5, () => { this.buang(); this.o.selesai?.(r, this.o.n * 2); }); } }
}
/** tahan lalu lepas: f(daya 0..1). bolak = jarum terus bergerak, berhenti saat ditekan */
export class Daya extends Alat {
  constructor(A, o = {}) { super(A); this.o = { laju: 1, ...o }; this.v = 0; this.t = 0; this.tk = 0; const [a, b] = o.pas || [.62, .8]; this.e = wadah(A, 'mk-daya', `<span><u style="bottom:${a * 100}%;height:${(b - a) * 100}%"></u><i></i></span><small>${o.kata || ''}</small>`); this.i = this.e.querySelector('i'); if (o.bolak) this.tk = 1; }
  tekan() { if (!this.o.bolak) { this.tk = 1; this.t = 0; } else this.lepas(); }
  lepas() { if (!this.hd || !this.tk) return; this.tk = 0; const v = this.v; if (!this.o.terus) this.hd = 0; this.o.f?.(v); if (!this.o.terus) this.A.nanti(.25, () => this.buang()); }
  maju(dt) { if (this.tk) { this.t += dt * this.o.laju; const p = this.t % 2; this.v = p < 1 ? p : 2 - p; } this.i.style.bottom = this.v * 100 + '%'; }
}
/** jaga jarum tetap di tengah dengan kiri-kanan. o: { sulit, f(x), jatuh() } */
export class Seimbang extends Alat {
  constructor(A, o = {}) { super(A); this.o = { sulit: 1, ...o }; this.x = 0; this.v = 0; this.t = Math.random() * 9; this.e = wadah(A, 'mk-imbang', `<span><u></u><i></i></span><small>${o.kata || ''}</small>`); this.i = this.e.querySelector('i'); }
  maju(dt, ax = 0) { if (!this.hd) return; this.t += dt; const s = this.o.sulit; this.v += (this.x * 2.6 * s + sin(this.t * 1.7) * .9 * s + sin(this.t * 3.1 + 1) * .7 * s + ax * 5.2) * dt; this.v *= Math.exp(-1.5 * dt); this.x += this.v * dt; this.i.style.left = 50 + bt(this.x, -1, 1) * 47 + '%'; this.e.classList.toggle('bhy', abs(this.x) > .62); this.o.f?.(this.x); if (abs(this.x) > 1) { this.x = 0; this.v = 0; this.o.jatuh?.(); } }
}
/** ikuti urutan arah. o: { L: [['u'|'d'|'l'|'r'|'a']...], waktu per langkah, f(benar, i), selesai(benar, n) } */
export class Urut extends Alat {
  constructor(A, o) { super(A); this.o = { waktu: 1.5, ...o }; this.i = 0; this.bn = 0; this.t = -.4; this.e = wadah(A, 'mk-urut', `<span></span><div class="bt"><i></i></div><small>${o.kata || ''}</small>`); this.gb(); const g = this.ar = A.ketukArah; A.ketukArah = a => { g?.call(A, a); this.pencet(a); }; if (A.A.sentuh) { this.p = wadah(A, 'mk-panah', ['l', 'u', 'd', 'r'].map(a => `<button data-a="${a}">${PANAH[a]}</button>`).join('')); this.p.onpointerdown = v => { const b = v.target.closest('[data-a]'); if (b) { v.preventDefault(); this.pencet(b.dataset.a); } }; } }
  gb() { const L = this.o.L; this.e.firstChild.innerHTML = L.slice(this.i, this.i + 5).map((a, j) => `<i class="${j ? '' : 'on'}">${PANAH[a]}</i>`).join(''); }
  maju(dt) { if (!this.hd) return; this.t += dt; this.e.querySelector('.bt i').style.width = bt(1 - this.t / this.o.waktu, 0, 1) * 100 + '%'; if (this.t > this.o.waktu) this.maju_(0); }
  pencet(a) { if (!this.hd || this.t < 0) return; this.maju_(a === this.o.L[this.i] ? this.t < this.o.waktu * .45 ? 2 : 1 : 0); }
  maju_(v) { this.A.su?.nada?.(v ? 520 + this.i * 24 : 170, v ? 700 + this.i * 24 : 140, .1, .07); this.e.classList.remove('ya', 'tidak'); void this.e.offsetWidth; this.e.classList.add(v ? 'ya' : 'tidak'); this.bn += v; this.o.f?.(v, this.i, this.o.L[this.i]); this.i++; this.t = 0; if (this.i >= this.o.L.length) { this.hd = 0; const b = this.bn; this.A.nanti(.4, () => { this.buang(); this.o.selesai?.(b, this.o.L.length * 2); }); } else this.gb(); }
  buang() { this.A.ketukArah = this.ar; this.p?.remove(); super.buang(); }
}
export const PANAH = Object.fromEntries([['u', 0], ['r', 90], ['d', 180], ['l', 270]].map(([k, a]) => [k, `<svg viewBox="0 0 24 24" style="transform:rotate(${a}deg)"><path d="M12 3l8 9h-5v9H9v-9H4z" fill="currentColor"/></svg>`])); void [min, PI];
