/* Hitung biaya SIM dan jumlah denda tilang. */
(function () {
  'use strict';
  var U = window.Cabang, rp = function (n) { return 'Rp' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }, angka = function (t) { return +String(t).replace(/\D/g, '') || 0; };
  var f = U.q('#biaya');
  if (f) {
    var T = JSON.parse(U.q('#tarif').textContent), hitung = function () {
      var j = f.elements.jenis.value, p = f.elements.cara.value, t = T[j], pnbp = t[p === 'baru' ? 1 : 2], ks = angka(f.elements.sehat.value), ps = angka(f.elements.psiko.value), as = f.elements.pakai.checked ? angka(f.elements.asuransi.value) : 0;
      U.q('#struk').innerHTML = '<dl><dt>' + (p === 'baru' ? 'Penerbitan ' : 'Perpanjangan ') + U.aman(t[0]) + '</dt><dd>' + rp(pnbp) + '</dd><dt>Tes kesehatan</dt><dd>' + rp(ks) + '</dd><dt>Tes psikologi</dt><dd>' + rp(ps) + '</dd>' + (as ? '<dt>Asuransi</dt><dd>' + rp(as) + '</dd>' : '') + '<dt class="jml">Jumlah</dt><dd class="jml">' + rp(pnbp + ks + ps + as) + '</dd></dl>';
      U.q('#usia').textContent = p === 'baru' ? 'Usia paling rendah untuk ' + t[0] + ': ' + t[3] + ' tahun.' : 'Perpanjang sebelum masa berlakunya habis.';
    };
    f.addEventListener('input', hitung); f.addEventListener('change', hitung); f.addEventListener('submit', function (e) { e.preventDefault(); }); hitung();
    U.qa('[data-rp]', f).forEach(function (i) { i.addEventListener('blur', function () { i.value = rp(angka(i.value)).slice(2); }); });
  }
  var d = U.q('#denda');
  if (d) {
    var c = U.q('#cari-denda'), li = U.qa('li', d); li.forEach(function (x) { x._t = x.textContent.toLowerCase(); });
    var jml = function () { var n = 0, t = 0; li.forEach(function (x) { var k = U.q('input', x); if (k.checked) { n++; t += +k.value; } }); U.q('#jml-denda').textContent = n ? n + ' pelanggaran, paling banyak ' : 'Centang pelanggarannya untuk menjumlahkan'; U.q('#total-denda').textContent = n ? rp(t) : ''; };
    c.addEventListener('input', function () { var k = c.value.toLowerCase().trim(), n = 0; li.forEach(function (x) { x.hidden = k && x._t.indexOf(k) < 0; if (!x.hidden) n++; }); U.qa('.kel-denda').forEach(function (s) { s.hidden = !U.qa('li:not([hidden])', s).length; }); U.q('#kosong-denda').hidden = !!n; });
    d.addEventListener('change', jml); jml();
  }
  var s = U.q('#soal-jawaban');
  if (s) { U.q('#sembunyi').addEventListener('change', function (e) { s.classList.toggle('sembunyi', e.target.checked); }); U.q('#cetak-soal').onclick = function () { window.print(); }; }
})();
