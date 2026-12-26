/* Latihan baca cepat: kata berkedip (RSVP), penunjuk baris, dan tabel Schulte. */
(function () {
  'use strict';
  var d = document, B = window.Baca, $ = function (s) { return d.getElementById(s); }, mode = 'kedip', kata = [], i = 0, jalan = false, jam = 0, DASAR = d.currentScript.src.replace(/[^/]*$/, '');
  var CONTOH = 'Membaca cepat bukan berarti melewatkan kata. Mata kita sebenarnya berhenti sebentar pada sekelompok huruf, lalu melompat ke kelompok berikutnya. Makin banyak kata yang tertangkap dalam satu perhentian, makin sedikit lompatan yang diperlukan. Latihan ini menampilkan kata di satu tempat, sehingga matamu tidak perlu melompat sama sekali. Kalau terasa terlalu cepat, turunkan kecepatannya sampai kamu bisa menceritakan kembali isinya.';
  d.querySelectorAll('#tabs [data-tab]').forEach(function (b) { b.addEventListener('click', function () { henti(); mode = b.getAttribute('data-tab'); d.querySelectorAll('#tabs [data-tab]').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); }); $('alat-teks').hidden = mode === 'schulte'; $('alat-schulte').hidden = mode !== 'schulte'; $('kedip').hidden = mode !== 'kedip'; $('pacu').hidden = mode !== 'pacu'; $('fs-kata').hidden = mode !== 'kedip'; if (mode === 'pacu') susunPacu(); if (mode === 'schulte' && !angka.length) baru(); tampil(); }); });
  function laju() { return +$('laju').value; }
  function nk() { return mode === 'kedip' ? +d.querySelector('[name=nk]:checked').value : 1; }
  function muat(t) { henti(); kata = t.split(/\s+/).filter(Boolean); i = 0; if (mode === 'pacu') susunPacu(); tampil(); }
  function tampil() {
    var k = kata.slice(i, i + nk()), kt = $('kt').children, t = k.join(' '); $('kedip').classList.toggle('banyak', nk() > 1);
    if (nk() > 1) { kt[0].textContent = t; kt[1].textContent = kt[2].textContent = ''; } else { var p = t.length < 2 ? 0 : t.length < 6 ? 1 : t.length < 10 ? 2 : 3; kt[0].textContent = t.slice(0, p); kt[1].textContent = t.slice(p, p + 1); kt[2].textContent = t.slice(p + 1); }
    $('maju').style.width = kata.length ? Math.min(100, i / kata.length * 100) + '%' : '0'; var s = (kata.length - i) / laju() * 60; $('ket').textContent = kata.length ? kata.length + ' kata, sisa ' + (s >= 60 ? Math.floor(s / 60) + ' menit ' : '') + Math.round(s % 60) + ' detik' : 'Tempel teks dulu';
    if (mode === 'pacu') { var e = $('pacu')._k || []; if ($('pacu')._l) $('pacu')._l.className = 'lw'; if (e[i]) { e[i].className = 'on'; $('pacu')._l = e[i]; var q = $('pacu').getBoundingClientRect(), r = e[i].getBoundingClientRect(); if (r.bottom > q.bottom - 60 || r.top < q.top) $('pacu').scrollTop += r.top - q.top - 90; } }
  }
  function susunPacu() { var p = $('pacu'); p.textContent = ''; p._k = kata.map(function (k, n) { var s = B.el('span', { teks: k }); if (n < i) s.className = 'lw'; p.appendChild(s); p.appendChild(d.createTextNode(' ')); return s; }); p._l = null; p.scrollTop = 0; }
  function langkah() {
    if (!jalan) return; if (i >= kata.length) { henti(); i = 0; $('maju').style.width = '100%'; B.pesan('Selesai. ' + kata.length + ' kata pada ' + laju() + ' kata per menit.'); if (mode === 'pacu') susunPacu(); return; }
    tampil(); var k = kata.slice(i, i + nk()), t = k.join(' '), ms = 60000 / laju() * k.length * (/[.!?…]["”’)]*$/.test(t) ? 2.1 : /[,;:]$/.test(t) ? 1.5 : t.length > 11 * k.length ? 1.25 : 1); i += k.length; jam = setTimeout(langkah, ms);
  }
  function henti() { jalan = false; clearTimeout(jam); $('mulai').textContent = i && i < kata.length ? 'Lanjutkan' : 'Mulai'; }
  $('mulai').addEventListener('click', function () { if (jalan) { henti(); return; } if (!kata.length) { B.pesan('Tempel teks atau pilih salah satu cerita dulu.'); return; } jalan = true; this.textContent = 'Jeda'; langkah(); });
  $('ulangi').addEventListener('click', function () { henti(); i = 0; if (mode === 'pacu') susunPacu(); tampil(); $('mulai').textContent = 'Mulai'; });
  $('laju').addEventListener('input', function () { $('v-laju').textContent = this.value; B.simpan('baca-cepat-laju', +this.value); tampil(); });
  d.querySelectorAll('[name=nk]').forEach(function (r) { r.addEventListener('change', function () { henti(); tampil(); }); });
  $('teks').addEventListener('input', function () { muat(this.value); });
  $('atur').addEventListener('submit', function (e) { e.preventDefault(); });
  d.addEventListener('keydown', function (e) { if (e.key === ' ' && mode !== 'schulte' && !/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(e.target.tagName)) { e.preventDefault(); $('mulai').click(); } });
  fetch(DASAR + 'bacaan.json').then(function (r) { return r.json(); }).then(function (l) { var s = $('sumber'); l.forEach(function (x, n) { s.appendChild(B.el('option', { value: 'b' + n, teks: x.j })); }); s.addEventListener('change', function () { $('lb-teks').hidden = !!s.value; muat(s.value ? l[+s.value.slice(1)].p.join(' ') : $('teks').value); }); }).catch(function () { /* tanpa pilihan teks */ });
  var v = B.ambil('baca-cepat-laju', Math.round(Math.max(100, Math.min(900, B.ambil('baca-kpm', 200) * 1.2)) / 10) * 10); $('laju').value = v; $('v-laju').textContent = v; $('teks').value = CONTOH; muat(CONTOH);

  /* ---------- Schulte ---------- */
  var angka = [], cari = 1, t0 = 0, tik = 0;
  function uk() { return +d.querySelector('[name=uk]:checked').value; }
  function baru() {
    clearInterval(tik); var n = uk(), a = [], k; for (k = 1; k <= n * n; k++) a.push(k); for (k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), x = a[k]; a[k] = a[j]; a[j] = x; } angka = a; cari = 1; t0 = 0; $('sw').textContent = '0,0'; $('cari-angka').textContent = 1;
    var s = $('schulte'); s.style.gridTemplateColumns = 'repeat(' + n + ',1fr)'; s.innerHTML = a.map(function (x) { return '<button type="button" data-a="' + x + '">' + x + '</button>'; }).join(''); rekor();
  }
  function rekor() { var r = B.ambil('baca-schulte', {})[uk()]; $('s-rekor').textContent = r ? 'Rekormu untuk ' + uk() + ' x ' + uk() + ': ' + B.angka(r, 1) + ' detik.' : 'Belum ada rekor untuk ukuran ini.'; }
  $('schulte').addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b || cari > angka.length) return; var a = +b.getAttribute('data-a'); if (a !== cari) { b.classList.add('no'); setTimeout(function () { b.classList.remove('no'); }, 260); return; }
    if (cari === 1) { t0 = performance.now(); tik = setInterval(function () { $('sw').textContent = B.angka((performance.now() - t0) / 1000, 1); }, 100); }
    b.classList.add('ok'); cari++;
    if (cari > angka.length) { clearInterval(tik); var s = (performance.now() - t0) / 1000, r = B.ambil('baca-schulte', {}), lama = r[uk()]; $('sw').textContent = B.angka(s, 1); $('cari-angka').textContent = 'selesai'; if (!lama || s < lama) { r[uk()] = Math.round(s * 10) / 10; B.simpan('baca-schulte', r); B.pesan(lama ? 'Rekor baru: ' + B.angka(s, 1) + ' detik.' : 'Selesai dalam ' + B.angka(s, 1) + ' detik.'); } else B.pesan('Selesai dalam ' + B.angka(s, 1) + ' detik.'); rekor(); } else $('cari-angka').textContent = cari;
  });
  $('s-baru').addEventListener('click', baru); $('ukuran').addEventListener('change', baru);
  tampil();
})();
