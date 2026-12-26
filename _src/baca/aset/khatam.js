/* Target khatam, pembagian juz, dan target tamat buku. */
(function () {
  'use strict';
  var d = document, B = window.Baca, $ = function (s) { return d.getElementById(s); };
  /* halaman pertama tiap juz pada mushaf 604 halaman */
  var JUZ = [1, 22, 42, 62, 82, 102, 121, 142, 162, 182, 201, 222, 242, 262, 282, 302, 322, 342, 362, 382, 402, 422, 442, 462, 482, 502, 522, 542, 562, 582];
  function geser(iso, n) { var t = new Date(iso + 'T12:00:00'); t.setDate(t.getDate() + n); return B.isoLokal(t); }
  function selisih(a, b) { return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5); }
  function pilih(n) { return d.querySelector('[name=' + n + ']:checked').value; }
  d.querySelectorAll('#tabs [data-tab]').forEach(function (b) { b.addEventListener('click', function () { d.querySelectorAll('#tabs [data-tab]').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); }); d.querySelectorAll('main [data-isi]').forEach(function (s) { s.hidden = s.getAttribute('data-isi') !== b.getAttribute('data-tab'); }); }); });
  if (location.hash === '#bagi-juz') d.querySelector('[data-tab=juz]').click(); if (location.hash === '#buku') d.querySelector('[data-tab=buku]').click();

  /* ---------- khatam ---------- */
  var S = Object.assign({ lm: '30', mulai: B.isoLokal(), hari: 40, kali: 1, hal: 604, dari: 0, cek: {} }, B.ambil('baca-khatam', {})), semua = false;
  $('k-mulai').value = S.mulai; $('k-hari').value = S.hari; $('k-kali').value = S.kali; $('k-hal').value = S.hal; $('k-dari').value = S.dari; var r0 = d.querySelector('[name=lm][value="' + S.lm + '"]'); if (r0) r0.checked = true;
  $('f-khatam').addEventListener('input', function (e) { var lama = S.lm; S.lm = pilih('lm'); if (S.lm === 'ramadan' && lama !== 'ramadan') $('k-mulai').value = '2027-02-08'; else if (lama === 'ramadan' && S.lm !== 'ramadan' && e.target.name === 'lm') $('k-mulai').value = B.isoLokal(); S.mulai = $('k-mulai').value || B.isoLokal(); S.hari = +$('k-hari').value || 30; S.kali = Math.max(1, +$('k-kali').value || 1); S.hal = +$('k-hal').value || 604; S.dari = Math.max(0, Math.min(S.hal, +$('k-dari').value || 0)); S.cek = {}; B.simpan('baca-khatam', S); khatam(); });
  $('f-khatam').addEventListener('submit', function (e) { e.preventDefault(); });
  function juz(h) { var j = 1; JUZ.forEach(function (a, i) { if (h >= a) j = i + 1; }); return j; }
  function rencana() { var n = S.lm === 'ramadan' ? 29 : S.lm === 'sendiri' ? S.hari : +S.lm, tot = S.hal * S.kali - S.dari, l = []; for (var i = 0; i < n; i++) { var a = S.dari + Math.round(tot * i / n) + 1, z = S.dari + Math.round(tot * (i + 1) / n); l.push({ t: geser(S.mulai, i), a: a, z: z }); } return { n: n, tot: tot, l: l }; }
  function hal(x) { var m = (x - 1) % S.hal + 1; return m; }
  function khatam() {
    $('lb-hari').hidden = S.lm !== 'sendiri'; var R = rencana(), ph = R.tot / R.n, sel = Object.keys(S.cek).length;
    $('k-angka').innerHTML = '<div><dt>Setiap hari</dt><dd>' + B.angka(Math.ceil(ph)) + ' <small>halaman</small></dd></div><div><dt>Setiap selesai salat</dt><dd>' + B.angka(ph / 5, 1) + ' <small>halaman</small></dd></div><div><dt>Khatam pada</dt><dd style="font-size:1.375rem">' + B.tanggal(R.l[R.n - 1].t + 'T12:00:00') + '</dd></div>';
    $('k-kalimat').textContent = 'Dalam ' + R.n + ' hari kamu membaca ' + B.angka(R.tot) + ' halaman' + (S.kali > 1 ? ' untuk ' + S.kali + ' kali khatam' : '') + ', kira-kira ' + B.angka(ph / 20, 1) + ' juz sehari.' + (sel ? ' Sudah ditandai ' + sel + ' dari ' + R.n + ' hari.' : '');
    var kini = R.l.findIndex(function (x) { return x.t >= B.isoLokal(); }), aw = semua ? 0 : Math.max(0, Math.min(R.n - 10, kini)), ak = semua ? R.n : Math.min(R.n, aw + 10);
    $('k-jadwal').innerHTML = '<thead><tr><th>Hari</th><th>Tanggal</th><th>Halaman</th>' + (S.hal === 604 ? '<th>Juz</th>' : '') + '<th>Selesai</th></tr></thead><tbody>' + R.l.slice(aw, ak).map(function (x, k) { var i = aw + k, a = juz(hal(x.a)), z = juz(hal(x.z)); return '<tr><td>' + (i + 1) + '</td><td>' + B.tanggal(x.t + 'T12:00:00', { weekday: 'short', day: 'numeric', month: 'short' }) + '</td><td>' + (x.z < x.a ? 'libur' : hal(x.a) + (x.z > x.a ? ' sampai ' + hal(x.z) : '')) + '</td>' + (S.hal === 604 ? '<td>' + (a === z ? a : a + ' dan ' + z) + '</td>' : '') + '<td><input type="checkbox" data-h="' + i + '" aria-label="Hari ' + (i + 1) + ' selesai"' + (S.cek[i] ? ' checked' : '') + '></td></tr>'; }).join('') + '</tbody>';
    $('k-semua').hidden = R.n <= 10; $('k-semua').textContent = semua ? 'Tampilkan sepuluh hari saja' : 'Tampilkan semua hari';
  }
  $('k-jadwal').addEventListener('change', function (e) { var h = e.target.getAttribute('data-h'); if (h == null) return; if (e.target.checked) S.cek[h] = 1; else delete S.cek[h]; B.simpan('baca-khatam', S); khatam(); });
  $('k-semua').addEventListener('click', function () { semua = !semua; khatam(); });
  $('k-cetak').addEventListener('click', function () { var R = rencana(); $('cetakan').innerHTML = '<h1>Jadwal khatam Al-Qur\'an</h1><table><thead><tr><th>Hari</th><th>Tanggal</th><th>Halaman</th>' + (S.hal === 604 ? '<th>Juz</th>' : '') + '<th style="width:16%">Paraf</th></tr></thead><tbody>' + R.l.map(function (x, i) { var a = juz(hal(x.a)), z = juz(hal(x.z)); return '<tr><td>' + (i + 1) + '</td><td>' + B.tanggal(x.t + 'T12:00:00', { weekday: 'long', day: 'numeric', month: 'long' }) + '</td><td>' + hal(x.a) + ' - ' + hal(x.z) + '</td>' + (S.hal === 604 ? '<td>' + (a === z ? a : a + ', ' + z) + '</td>' : '') + '<td></td></tr>'; }).join('') + '</tbody></table>'; d.body.classList.add('cetak-khusus'); window.addEventListener('afterprint', function () { d.body.classList.remove('cetak-khusus'); }, { once: true }); window.print(); });

  /* ---------- bagi juz ---------- */
  var Z = Object.assign({ nama: '', acara: '', batas: '', bagi: [], cek: {} }, B.ambil('baca-juz', {})); $('jz-nama').value = Z.nama; $('jz-acara').value = Z.acara; $('jz-batas').value = Z.batas;
  $('f-juz').addEventListener('submit', function (e) {
    e.preventDefault(); var n = $('jz-nama').value.split(/\n|,/).map(function (x) { return x.trim(); }).filter(Boolean); if (!n.length) { B.pesan('Tulis dulu nama anggotanya, satu per baris.'); $('jz-nama').focus(); return; } if (n.length > 30) B.pesan('Ada ' + n.length + ' nama, sedangkan juz hanya 30. Nama ke-31 dan seterusnya masuk putaran berikutnya.', 7000);
    if (pilih('cr') === 'acak') for (var i = n.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = n[i]; n[i] = n[j]; n[j] = x; }
    var m = Math.min(n.length, 30); Z = { nama: $('jz-nama').value, acara: $('jz-acara').value.trim(), batas: $('jz-batas').value, cek: {}, bagi: JUZ.map(function (_, k) { return n[Math.floor(k * m / 30)]; }) }; B.simpan('baca-juz', Z); juzan(); $('jz-judul').scrollIntoView({ block: 'center' });
  });
  function juzan() {
    var ada = Z.bagi.length === 30, sel = Object.keys(Z.cek).length; $('jz-judul').textContent = Z.acara || 'Pembagian 30 juz';
    $('jz-daftar').innerHTML = JUZ.map(function (a, i) { return '<li><label><input type="checkbox" data-j="' + i + '"' + (Z.cek[i] ? ' checked' : '') + (ada ? '' : ' disabled') + '><span><b>Juz ' + (i + 1) + '</b><small>' + (ada ? B.aman(Z.bagi[i]) : 'halaman ' + a) + '</small></span></label></li>'; }).join('');
    $('jz-ket').textContent = !ada ? 'Isi nama anggota, lalu ketuk Bagi 30 juz.' : sel === 30 ? 'Alhamdulillah, 30 juz sudah selesai dibaca.' : sel + ' dari 30 juz selesai. Tanda ini hanya ada di perangkatmu.'; ['jz-bagi', 'jz-salin', 'jz-kosong'].forEach(function (k) { $(k).disabled = !ada; });
  }
  function teksJuz() { var o = {}, u = []; Z.bagi.forEach(function (n, i) { if (!o[n]) { o[n] = []; u.push(n); } o[n].push(i); }); return '*' + (Z.acara || 'Pembagian juz khataman') + '*\n' + (Z.batas ? 'Selesai sebelum ' + B.tanggal(Z.batas + 'T12:00:00', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + '\n' : '') + '\n' + u.map(function (n) { var l = o[n], a = l[0] + 1, z = l[l.length - 1] + 1; return n + ': juz ' + (a === z ? a : a + ' sampai ' + z) + (l.every(function (i) { return Z.cek[i]; }) ? ' (selesai)' : ''); }).join('\n'); }
  $('jz-daftar').addEventListener('change', function (e) { var j = e.target.getAttribute('data-j'); if (e.target.checked) Z.cek[j] = 1; else delete Z.cek[j]; B.simpan('baca-juz', Z); juzan(); var q = $('jz-daftar').querySelector('[data-j="' + j + '"]'); if (q) q.focus(); });
  $('jz-bagi').addEventListener('click', function () { B.bagikan(Z.acara || 'Pembagian juz', teksJuz()); }); $('jz-salin').addEventListener('click', function () { B.salin(teksJuz()); }); $('jz-kosong').addEventListener('click', function () { Z.cek = {}; B.simpan('baca-juz', Z); juzan(); });

  /* ---------- buku ---------- */
  $('b-tgl').value = geser(B.isoLokal(), 21); $('b-tgl').min = B.isoLokal();
  function buku() {
    var t = pilih('bt'), sisa = Math.max(0, (+$('b-hal').value || 0) - (+$('b-dari').value || 0)), hari, ph; $('lb-btgl').hidden = t !== 'hari'; $('lb-bph').hidden = t !== 'hal';
    if (t === 'hari') { hari = Math.max(1, selisih(B.isoLokal(), $('b-tgl').value || B.isoLokal()) + 1); ph = sisa / hari; } else { ph = Math.max(1, +$('b-ph').value || 1); hari = Math.ceil(sisa / ph); }
    var menit = Math.ceil(ph) * 250 / B.ambil('baca-kpm', 200); $('b-angka').innerHTML = '<div><dt>Setiap hari</dt><dd>' + B.angka(Math.ceil(ph)) + ' <small>halaman</small></dd></div><div><dt>Waktu baca</dt><dd>' + B.angka(menit) + ' <small>menit sehari</small></dd></div><div><dt>Tamat pada</dt><dd style="font-size:1.375rem">' + B.tanggal(geser(B.isoLokal(), Math.max(0, hari - 1)) + 'T12:00:00') + '</dd></div>';
    $('b-kalimat').textContent = sisa ? 'Sisa ' + B.angka(sisa) + ' halaman, selesai dalam ' + hari + ' hari kalau dibaca setiap hari. Waktunya dihitung dari 250 kata per halaman dan ' + B.ambil('baca-kpm', 200) + ' kata per menit.' : 'Bukunya sudah selesai dibaca.';
  }
  $('f-buku').addEventListener('input', buku); $('f-buku').addEventListener('submit', function (e) { e.preventDefault(); });
  khatam(); juzan(); buku();
})();
