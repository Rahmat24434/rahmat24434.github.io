/* Menggambar semua komik asli menjadi SVG. Keluaran: JSON untuk build_baca.py (stdout). */
const fs = require('fs'), path = require('path'), vm = require('vm');
vm.runInThisContext(fs.readFileSync(path.join(__dirname, '..', 'aset', 'komik-mesin.js'), 'utf8'));
const K = globalThis.KomikMesin, L = require('./naskah.cjs'); K.setNo(0);
// memangkas nol di belakang koma, hanya pada atribut angka (teks seperti "Pukul 03.00" tidak boleh berubah)
const kecil = s => s.replace(/ ([\w-]+)="([^"]*)"/g, (m, n, v) => n.startsWith('aria') || n === 'role' ? m : ' ' + n + '="' + v.replace(/(\.\d)0+(?=[^\d]|$)/g, '$1') + '"').replace(/\s{2,}/g, ' ');
const aman = t => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const buat = (p, kls) => kecil(K.svg(p, p.lebar ? 820 : 400, 400, ` role="img" class="${kls}" aria-label="${aman(K.naskah(p) || p.ket || 'Panel tanpa kata')}"`));
const o = L.map(k => ({
  slug: k.slug, judul: k.judul, kecil: k.kecil, usia: k.usia, seo: k.seo, desk: k.desk, ringkas: k.ringkas, cerita: k.cerita || '', npanel: k.strip.reduce((a, s) => a + s.p.length, 0),
  sampul: kecil(K.svg(Object.assign({}, k.sampul), 360, 480, ' aria-hidden="true"').replace('</g></svg>', K.judul(k.judul, 360, 14) + '</g></svg>')),
  strip: k.strip.map(s => ({ j: s.j || '', tema: s.tema || '', p: s.p.map(p => ({ lebar: !!p.lebar, svg: buat(p, p.hp ? 'besar' : ''), hp: p.hp ? buat(p.hp, 'kecil') : '', t: K.naskah(p) })) }))
}));
/* naskah mentah untuk halaman Buat Komik */
const m = L.map(k => ({ s: k.slug, j: k.judul, p: k.strip.map(s => ({ j: s.j || k.judul, t: s.tema || '', p: s.p })) }));
process.stdout.write(JSON.stringify({ komik: o, naskah: m }));
