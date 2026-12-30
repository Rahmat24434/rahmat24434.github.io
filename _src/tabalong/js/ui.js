// Alat bantu tampilan: elemen, ikon, percakapan, panel, pemberitahuan, dan HP.
import { bunyi } from './suara.js'; import { TOKOH, nm } from './data.js'; import { S, rp, rb, jam, tgl, batas } from './simpan.js';
export const $ = (s, a = document) => a.querySelector(s), $$ = (s, a = document) => [...a.querySelectorAll(s)];
export const aman = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const buat = (h, a) => { const d = document.createElement('template'); d.innerHTML = h.trim(); const e = d.content.firstElementChild; if (a) a.append(e); return e; };
export let AK = './', IK = {}; export const aturAset = (a, ik) => { AK = a; IK = ik; };
/** tambahkan sidik supaya berkas data baru tidak tercampur dengan simpanan lama peramban */
const VR = window.WBV || {}; export const vs = u => { const m = /(gambar|petak|warung|potret|kend|ikon|jalan|tempat|pita|suara|rambu|tiga|jaring2)[^/]*(\/[^/]*){0,2}$/.exec(u); return m && VR[m[1]] ? u + '?v=' + VR[m[1]] : u; };
/** ikon barang dari satu lembar gambar */
export const ik = (id, k = '') => { const i = IK.d?.[id] ?? IK.d?.[{ 'es-teh': 'es-teh', gabah: 'gabah', susu: 'susu' }[id]] ?? 0, n = IK.n || 10; return `<i class="ik ${k}" style="background-position:${(i % n) / (n - 1) * 100}% ${Math.floor(i / n) / ((IK.m || n) - 1) * 100}%"></i>`; };
export const T = { // gambar garis kecil untuk tombol
  tutup: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>', menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>', kiri: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>', kanan: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>', pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/></svg>', cek: '<svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
  hujan: '<svg viewBox="0 0 24 24"><path d="M7 15a4 4 0 0 1-.4-8A5.500 5.500 0 0 1 17 8.200 3.500 3.500 0 0 1 17 15M9 18l-1 2.500M13 18l-1 2.500M17 18l-1 2.500"/></svg>', cerah: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M5.600 18.400l1.800-1.800M16.600 7.400l1.800-1.800"/></svg>', malam: '<svg viewBox="0 0 24 24"><path d="M19 14.500A7.500 7.500 0 0 1 9.500 5a7.500 7.500 0 1 0 9.500 9.500z"/></svg>', awan: '<svg viewBox="0 0 24 24"><path d="M7 18a4.500 4.500 0 0 1-.4-9A6 6 0 0 1 18 10.300 3.900 3.900 0 0 1 17.600 18z"/></svg>', kabut: '<svg viewBox="0 0 24 24"><path d="M4 9h12M7 13h13M4 17h12M18 9h2"/></svg>',
  makan: '<svg viewBox="0 0 24 24"><path d="M7 3v7a2.500 2.500 0 0 1-2.500-2.500V3M7 10v11M17 3c-2 1.500-3 4-3 7h3v11"/></svg>', tenaga: '<svg viewBox="0 0 24 24"><path d="M13 3L5 13.500h6L10.500 21 19 10.500h-6z"/></svg>', sehat: '<svg viewBox="0 0 24 24"><path d="M12 20s-7.500-4.700-7.500-10A4.200 4.200 0 0 1 12 7.500 4.200 4.200 0 0 1 19.500 10c0 5.300-7.500 10-7.500 10z"/></svg>', bensin: '<svg viewBox="0 0 24 24"><path d="M5 21V5.500A1.500 1.500 0 0 1 6.500 4h6A1.500 1.500 0 0 1 14 5.500V21M4 21h11M7 8h5M14 11h2v6a1.700 1.700 0 0 0 3.400 0V9.500L17 7"/></svg>',
};
export const ti = n => `<span class="ti">${T[n]}</span>`;

const lapis = () => $('#lapis'); let kunci = 0, akhir = -1e4; export const sibuk = () => kunci > 0, /** baru saja menutup panel atau percakapan */ baruTutup = (ms = 380) => performance.now() - akhir < ms;
/** kabar dari latar (hewan baru, tiba di desa) menunggu sampai jendela yang sedang dibaca ditutup; tanggapan atas ketukan pemain langsung tampil */
let sentuh = -1e4, Qt = [], tQt = 0; for (const n of ['pointerdown', 'keydown']) addEventListener(n, () => { sentuh = performance.now(); }, true);
export function toast(t, id, k = '') { if (sibuk() && performance.now() - sentuh > 900) { if (!Qt.some(q => q[0] === t)) Qt.push([t, id, k]); Qt = Qt.slice(-3); if (!tQt) tQt = setInterval(() => { if (sibuk()) return; const q = Qt.shift(); if (q) toast(...q); if (!Qt.length) { clearInterval(tQt); tQt = 0; } }, 700); return; } const e = buat(`<div class="toast ${k}">${id ? ik(id) : ''}<span>${t}</span></div>`, $('#toast')); setTimeout(() => e.classList.add('pergi'), 2600 + t.length * 22); setTimeout(() => e.remove(), 3100 + t.length * 22); while ($('#toast').children.length > 4) $('#toast').firstChild.remove(); }

// ---------- panel ----------
/** panel({judul, isi: html|fn(el,tutup), kelas, tetap}) -> {el, tutup, janji} */
export function panel(o) {
  kunci++; bunyi('buka'); let sel; const janji = new Promise(r => sel = r), w = buat(`<div class="tirai ${o.kelas || ''}" role="dialog" aria-modal="true" aria-label="${aman(o.judul || 'Panel')}"><div class="panel">${o.judul ? `<header><h2>${o.judul}</h2>${o.sub ? `<p>${o.sub}</p>` : ''}</header>` : ''}${o.tetap ? '' : `<button class="x" aria-label="Tutup">${T.tutup}</button>`}<div class="isi"></div></div></div>`, lapis()); const e = $('.isi', w);
  let hidup = true; const tutup = v => { if (!hidup) return; hidup = false; kunci--; akhir = performance.now(); bunyi('tutup'); removeEventListener('keydown', kb, true); w.classList.add('pergi'); setTimeout(() => w.remove(), 180); o.saatTutup?.(v); sel(v); }, kb = ev => { if (ev.key === 'Escape' && !o.tetap && lapis().lastElementChild === w) { ev.stopPropagation(); tutup(); } }; addEventListener('keydown', kb, true);
  if (typeof o.isi === 'function') o.isi(e, tutup, w); else e.innerHTML = o.isi || ''; $('.x', w)?.addEventListener('click', () => tutup()); w.addEventListener('pointerdown', ev => { if (ev.target === w && !o.tetap) tutup(); }); (e.querySelector('[autofocus]') || $('.x', w) || e.querySelector('button'))?.focus({ preventScroll: true }); return { el: e, w, tutup, janji };
}
export const tanya = (judul, teks, opsi = ['Ya', 'Batal'], kelas = 'kecil') => panel({ judul, kelas, isi: (e, t) => { e.innerHTML = `<p class="teks">${teks}</p><div class="baris kanan">${opsi.map((o, i) => `<button class="tb ${i === 0 ? 'utama' : ''}" data-i="${i}">${o}</button>`).join('')}</div>`; e.onclick = v => { const b = v.target.closest('[data-i]'); if (b) t(+b.dataset.i); }; } }).janji.then(v => v ?? opsi.length - 1);

// ---------- percakapan ----------
export const potret = (id, r = 'p') => { const n = id === 'pemain' ? 'pemain_' + S.jk : id; return `${AK}potret/${n}-${r}.webp`; };
/** muka warga: tiap warga punya potret sendiri, sama dengan warna bajunya di dunia */
export const muka = o => o.mv !== undefined ? (o.mv < 4 ? `${o.n}_${o.mv}` : o.n) : !o.mis && o.w >= 10 && o.w < 18 && /^(julak2?|utuh|pemuda2|pakrt|petani|pns|ojek|tambang|acil[23]?|mahasiswi|anak2?)$/.test(o.n) ? `${o.n}_${Math.round(o.w - 10)}` : o.n;
const RAUT = { ':)': 'pb', ':(': 'pd', ':o': 'pk' };
/** dialog('nini', ['kalimat', ['pemain','jawab']], ['pilihan']) -> indeks pilihan */
export function dialog(siapa, kalimat, opsi, lain = {}) {
  kunci++; const L = kalimat.map(k => Array.isArray(k) ? k : [siapa, k]); return new Promise(sel => {
    const w = buat(`<div class="dlg"><div class="dlg-potret"><img alt=""></div><div class="dlg-kotak"><b></b><p></p><div class="dlg-ops"></div><span class="dlg-lanjut">Ketuk untuk lanjut</span></div></div>`, lapis()), img = $('img', w), nmk = $('b', w), p = $('p', w), op = $('.dlg-ops', w); let i = -1, penuh = '', ke = 0, tm = 0, bisa = false;
    const selesai = v => { clearInterval(tm); removeEventListener('keydown', kb, true); kunci--; akhir = performance.now(); w.classList.add('pergi'); setTimeout(() => w.remove(), 160); sel(v); };
    const tampil = () => { const [s, t0] = L[i]; let t = t0, r = 'p'; const m = /^(:\)|:\(|:o)\s*/.exec(t); if (m) { r = RAUT[m[1]]; t = t.slice(m[0].length); } t = t.replace(/\{nama\}/g, S.nama); const k = TOKOH[s] || { n: lain.nama || s }; nmk.textContent = s === 'pemain' ? S.nama : lain.nama && s === siapa ? lain.nama : k.n; const g = lain.gambar && s === siapa ? lain.gambar : s; const src = potret(g, r); if (img.dataset.s !== src) { img.dataset.s = src; img.onerror = () => { if (!img.src.endsWith('-p.webp')) img.src = potret(g, 'p'); else w.classList.add('tanpa'); }; w.classList.remove('tanpa'); img.src = src; } w.classList.toggle('kita', s === 'pemain'); penuh = t; ke = 0; bisa = false; op.innerHTML = ''; w.classList.remove('selesai'); clearInterval(tm); const T0 = performance.now(); /* mengikuti waktu, bukan banyaknya bingkai, supaya di HP lambat tulisannya tetap cepat */ tm = setInterval(() => { ke = Math.max(ke + 2, (performance.now() - T0) / 11 | 0); p.textContent = penuh.slice(0, ke); if (ke >= penuh.length) tuntas(); }, 22); };
    const tuntas = () => { clearInterval(tm); ke = penuh.length; p.textContent = penuh; bisa = true; w.classList.add('selesai'); if (i === L.length - 1 && opsi) { op.innerHTML = opsi.map((o, j) => `<button class="tb" data-j="${j}">${o}</button>`).join(''); $('button', op)?.focus({ preventScroll: true }); } };
    const lanjut = () => { if (!bisa) return tuntas(); if (i === L.length - 1) { if (!opsi) selesai(0); return; } i++; bunyi('klik'); tampil(); };
    const kb = e => { if (lapis().lastElementChild !== w) return; if (e.key === 'Enter' || e.key === ' ' || e.key === 'e' || e.key === 'E') { if (document.activeElement?.dataset?.j !== undefined && bisa) return; e.preventDefault(); e.stopPropagation(); if (!e.repeat) lanjut(); } else if (/^[1-9]$/.test(e.key) && bisa && opsi && i === L.length - 1 && opsi[+e.key - 1]) { e.preventDefault(); bunyi('klik'); selesai(+e.key - 1); } else e.stopPropagation(); };
    addEventListener('keydown', kb, true); w.addEventListener('click', e => { const b = e.target.closest('[data-j]'); if (b) { bunyi('klik'); selesai(+b.dataset.j); } else lanjut(); }); i = 0; tampil();
  });
}
/** tulisan besar sekejap, bergiliran: naik level, tiba di tempat baru. kecil = tempat */
const Qp = []; let pitaJalan = false;
export function pita(besar, kecil, ms = 2600, tempat = false) { if (Qp.some(q => q[0] === besar)) return; if (tempat && Qp.length > 2) return; Qp.push([besar, kecil, ms, tempat]); if (!pitaJalan) giliran(); }
function giliran() { const q = Qp[0]; if (!q) { pitaJalan = false; return; } pitaJalan = true; if (sibuk()) return void setTimeout(giliran, 500); const [besar, kecil, ms, t] = q, e = buat(`<div class="pitaq ${t ? 'tmp' : ''}"><b>${besar}</b>${kecil ? `<span>${kecil}</span>` : ''}</div>`, $('#main')); setTimeout(() => e.classList.add('pergi'), ms); setTimeout(() => { e.remove(); Qp.shift(); giliran(); }, ms + 420); }
export const bintang = r => `<span class="bintang" aria-label="${r.toFixed(1)} dari 5">${[1, 2, 3, 4, 5].map(i => `<i style="--p:${batas(r - i + 1, 0, 1) * 100}%"></i>`).join('')}</span>`;
export const hati = n => `<span class="hatis" aria-label="${n} dari 10 hati">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
export const bar = (v, k = '') => `<span class="bar ${k}"><i style="width:${batas(v, 0, 100)}%"></i></span>`;
export const kosong = t => `<p class="kosong">${t}</p>`;
export { nm, rp, rb, jam, tgl };
