/* Tes kecepatan membaca: teks bersoal, teks sendiri, dan penghitung. Hasil hanya disimpan di perangkat ini. */
(function () {
  'use strict';
  var d = document, B = window.Baca, $ = function (s) { return d.getElementById(s); }, layar = $('layar-tes'), daftar = [], DASAR = d.currentScript.src.replace(/[^/]*$/, '');
  var TAB = d.querySelectorAll('#tes [data-tab]');
  TAB.forEach(function (b) { b.addEventListener('click', function () { TAB.forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); }); d.querySelectorAll('#tes [data-isi]').forEach(function (s) { s.hidden = s.getAttribute('data-isi') !== b.getAttribute('data-tab'); }); }); });
  function kata(t) { return (t.match(/\S+/g) || []).length; }
  function acak(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  var ACUAN = [['SMP', 200], ['SMA', 250], ['Sarjana', 325], ['Pascasarjana', 400]];
  function arti(k, diukur) { var c = ACUAN.filter(function (a) { return k >= a[1]; }).pop(); return (c ? 'Hasil ini setara atau di atas angka acuan jenjang ' + c[0] + '.' : 'Hasil ini masih di bawah angka acuan SMP (200). Itu wajar untuk percobaan pertama, dan bisa naik dengan latihan.') + (diukur ? '' : ' Tanpa soal, pemahamanmu belum ikut dihitung.'); }

  fetch(DASAR + 'bacaan.json').then(function (r) { return r.json(); }).then(function (l) {
    daftar = l; var r = B.ambil('baca-tes', []);
    $('bacaan').innerHTML = l.map(function (x, i) { var n = x.p.reduce(function (a, p) { return a + kata(p); }, 0), h = r.filter(function (q) { return q.id === x.id; }).pop(); return '<li><button type="button" data-i="' + i + '"><b>' + B.aman(x.j) + '</b><span>Tingkat ' + x.l + ', ' + n + ' kata, 5 soal</span><span class="hs">' + (h ? 'KEM ' + h.kem : '') + '</span></button></li>'; }).join('');
  }).catch(function () { $('bacaan').innerHTML = '<li><p>Teksnya gagal dimuat. Periksa sambungan internet, lalu muat ulang.</p></li>'; });
  $('bacaan').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) siap(daftar[+b.getAttribute('data-i')]); });
  $('f-sendiri').addEventListener('submit', function (e) { e.preventDefault(); var t = $('teks-sendiri').value.trim(); if (kata(t) < 60) { B.pesan('Teksnya terlalu pendek. Tempel minimal 60 kata supaya hasilnya berarti.'); return; } siap({ id: 'sendiri', j: 'Teks sendiri', l: '', p: t.split(/\n+/).filter(function (x) { return x.trim(); }), s: [] }); });

  function tampil(isi) { $('tes').hidden = true; layar.hidden = false; layar.textContent = ''; layar.appendChild(isi); layar.scrollIntoView({ block: 'start' }); }
  function kembali() { layar.hidden = true; layar.textContent = ''; $('tes').hidden = false; gambarRiwayat(); $('tes').scrollIntoView({ block: 'start' }); }
  function siap(x) {
    var n = x.p.reduce(function (a, p) { return a + kata(p); }, 0), mulai;
    var kt = B.el('div', { class: 'kotak' }, [B.el('h2', { teks: x.j }), B.el('p', { style: 'margin-top:12px', teks: 'Teksnya ' + n + ' kata. Waktu dihitung sejak kamu menekan Mulai sampai menekan Selesai membaca. ' + (x.s.length ? 'Setelah itu teksnya ditutup dan soalnya muncul.' : '') }), B.el('div', { class: 'baris' }, [B.el('button', { type: 'button', class: 'tb isi', teks: 'Mulai', onclick: baca }), B.el('button', { type: 'button', class: 'tb', teks: 'Pilih teks lain', onclick: kembali })])]);
    tampil(kt); kt.querySelector('button').focus();
    function baca() {
      mulai = performance.now(); var a = B.el('div', null, [B.el('article', { class: 'teks', lang: 'id' }, x.p.map(function (p) { return B.el('p', { teks: p }); })), B.el('button', { type: 'button', class: 'tb isi', teks: 'Selesai membaca', onclick: function () { selesai((performance.now() - mulai) / 1000); } })]); tampil(a);
    }
    function selesai(dt) {
      if (n / dt * 60 > 1500) { B.pesan('Itu terlalu cepat untuk dibaca. Coba ulangi dengan membaca sampai habis.', 6000); return; }
      if (!x.s.length) return hasil(dt, null);
      var kunci = [], f = B.el('form', null, [B.el('h2', { teks: 'Sekarang soalnya', style: 'margin:20px 0 18px' })].concat(x.s.map(function (q, i) { var o = acak([0, 1, 2, 3]); kunci[i] = o.indexOf(0); return B.el('fieldset', { class: 'pilgan', html: '<legend>' + (i + 1) + '. ' + B.aman(q[0]) + '</legend>' + o.map(function (k, j) { return '<label><input type="radio" name="q' + i + '" value="' + j + '"><span>' + B.aman(q[1][k]) + '</span></label>'; }).join('') }); }), [B.el('button', { class: 'tb isi', teks: 'Lihat hasil' })]));
      f.addEventListener('submit', function (e) { e.preventDefault(); var kosong = kunci.filter(function (_, i) { return !f.elements['q' + i].value; }).length; if (kosong && !f._ya) { f._ya = 1; B.pesan(kosong + ' soal belum dijawab. Tekan Lihat hasil sekali lagi kalau memang mau dilewati.', 6000); return; } var bnr = 0; kunci.forEach(function (k, i) { var v = f.elements['q' + i].value, lb = f.querySelectorAll('fieldset')[i].querySelectorAll('label'); lb[k].classList.add('betul'); if (v !== '' && +v !== k) lb[+v].classList.add('salah'); if (+v === k && v !== '') bnr++; }); f.querySelectorAll('input').forEach(function (z) { z.disabled = true; }); f.querySelector('button').remove(); hasil(dt, bnr, f); });
      tampil(f);
    }
    function hasil(dt, bnr, f) {
      var kpm = Math.round(n / dt * 60), kem = bnr == null ? null : Math.round(kpm * bnr / x.s.length);
      B.simpan('baca-kpm', Math.max(80, Math.min(700, kpm)));
      var r = B.ambil('baca-tes', []); r.push({ id: x.id, j: x.j, t: Date.now(), kpm: kpm, kem: kem == null ? kpm : kem, s: bnr == null ? null : bnr * 100 / x.s.length }); B.simpan('baca-tes', r.slice(-60));
      var a = B.el('div', null, [B.el('h2', { teks: 'Hasilmu', style: 'margin:20px 0 16px' }), B.el('dl', { class: 'hasil', html: '<div><dt>Kecepatan</dt><dd>' + kpm + ' <small>kata/menit</small></dd></div>' + (kem == null ? '' : '<div><dt>Pemahaman</dt><dd>' + bnr + ' dari ' + x.s.length + ' <small>benar</small></dd></div><div><dt>KEM</dt><dd>' + kem + ' <small>kata/menit</small></dd></div>') + '<div><dt>Waktu baca</dt><dd>' + (dt >= 60 ? Math.floor(dt / 60) + ' m ' : '') + Math.round(dt % 60) + ' <small>detik</small></dd></div>' }), B.el('p', { teks: bnr != null && bnr / x.s.length < .6 ? 'Baru ' + Math.round(bnr * 100 / x.s.length) + '% isinya yang tertangkap. Coba teks lain dengan kecepatan yang lebih santai, karena cepat tanpa paham tidak banyak gunanya.' : arti(kem == null ? kpm : kem, kem != null) }), B.el('div', { class: 'baris', style: 'margin-bottom:26px' }, [B.el('button', { type: 'button', class: 'tb isi', teks: 'Coba teks lain', onclick: kembali }), B.el('button', { type: 'button', class: 'tb', teks: 'Bagikan hasil', onclick: function () { B.bagikan('Tes kecepatan membaca', 'Kecepatan membacaku ' + kpm + ' kata per menit' + (kem == null ? '.' : ', KEM ' + kem + '.') + ' Kamu berapa?', 'https://urusanku.id/baca/tes-kecepatan/'); } })])]);
      if (f) { a.appendChild(B.el('h3', { teks: 'Pembahasan jawaban', style: 'margin-bottom:14px' })); a.appendChild(f); f.querySelector('h2').remove(); }
      tampil(a);
    }
  }
  /* penghitung */
  $('f-hitung').addEventListener('input', hitung); $('f-hitung').addEventListener('submit', function (e) { e.preventDefault(); hitung(); });
  function hitung() {
    var k = +$('h-kata').value, s = (+$('h-menit').value || 0) * 60 + (+$('h-detik').value || 0), b = $('h-benar').value, q = +$('h-soal').value, o = $('h-hasil'); if (!(k > 0 && s > 0)) { o.innerHTML = ''; return; }
    var kpm = k / s * 60, p = b !== '' && q > 0 ? Math.min(1, +b / q) : null; o.innerHTML = '<dl class="hasil" style="margin:6px 0 10px"><div><dt>KPM</dt><dd>' + B.angka(kpm) + '</dd></div>' + (p == null ? '' : '<div><dt>Pemahaman</dt><dd>' + B.angka(p * 100) + '%</dd></div><div><dt>KEM</dt><dd>' + B.angka(kpm * p) + '</dd></div>') + '</dl><p style="margin:0">' + k + ' : ' + s + ' detik x 60 = ' + B.angka(kpm, 1) + ' kata per menit' + (p == null ? '.' : ', lalu dikali ' + B.angka(p * 100) + '% = ' + B.angka(kpm * p, 1) + '.') + ' ' + arti(p == null ? kpm : kpm * p, p != null) + '</p>';
  }
  function gambarRiwayat() { var r = B.ambil('baca-tes', []).slice(-8), m = Math.max.apply(null, r.map(function (x) { return x.kem; }).concat(1)); $('riwayat').hidden = !r.length; $('grafik').innerHTML = r.map(function (x) { return '<span>' + B.tanggal(x.t, { day: 'numeric', month: 'short' }) + '</span><i style="width:' + Math.max(2, x.kem / m * 100) + '%"></i><b>' + x.kem + '</b>'; }).join(''); }
  $('hapus-riwayat').addEventListener('click', function () { B.simpan('baca-tes', []); gambarRiwayat(); }); gambarRiwayat();
})();
