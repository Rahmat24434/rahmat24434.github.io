/* Contoh kata undangan: isian di atas halaman langsung mengganti semua contoh. */
(function () {
  'use strict';
  var C = window.Cabang, U = window.Und, f = C.q('#isi-kata'), K = 'undangan-kata', P = C.muat(K, {});
  C.qa('.kata pre').forEach(function (p) { p.asli = p.textContent; });
  function nilai() { var t = f.tanggal.value.replace(/-/g, ''), a = f.jam.value.replace(':', ''); return { nama: f.nama.value.trim(), tamu: f.tamu.value.trim(), tanggal: t ? U.tglTeks(t) : '', jam: a ? 'Pukul ' + U.jam(a) + ' ' + f.zona.value + ' sampai selesai' : '', tempat: f.tempat.value.trim() }; }
  var KOSONG = { nama: '[' + f.nama.placeholder + ']', tamu: '[Nama tamu]', tanggal: '[Hari, tanggal]', jam: '[Jam]', tempat: '[Tempat dan alamat]' };
  function ganti(t, v, tanda) { return t.replace(/\{(nama|tamu|tanggal|jam|tempat)\}/g, function (a, k) { return v[k] ? v[k] : tanda ? tanda(KOSONG[k]) : KOSONG[k]; }); }
  function gambar() { var v = nilai(), aman = {}; Object.keys(v).forEach(function (k) { aman[k] = C.aman(v[k]); }); C.qa('.kata pre').forEach(function (p) { p.innerHTML = ganti(C.aman(p.asli), aman, function (x) { return '<mark>' + C.aman(x) + '</mark>'; }).replace(/\*([^*\n]+)\*/g, '<b>$1</b>'); }); }
  function teks(b) { return ganti(b.closest('article').querySelector('pre').asli, nilai()); }
  ['nama', 'tanggal', 'jam', 'zona', 'tempat'].forEach(function (k) { if (P[k] && k !== 'nama') f[k].value = P[k]; });
  if (!P.zona) { var g = -new Date().getTimezoneOffset() / 60; f.zona.value = g === 8 ? 'WITA' : g === 9 ? 'WIT' : 'WIB'; }
  f.addEventListener('input', function () { gambar(); C.simpan(K, { tanggal: f.tanggal.value, jam: f.jam.value, zona: f.zona.value, tempat: f.tempat.value }); });
  f.addEventListener('submit', function (e) { e.preventDefault(); });
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-kata]'); if (!b) return; if (b.getAttribute('data-kata') === 'salin') C.salin(teks(b), 'Kata undangan tersalin'); else window.open('https://wa.me/?text=' + encodeURIComponent(teks(b)), '_blank', 'noopener'); C.hitung('kata-undangan'); });
  gambar();
})();
