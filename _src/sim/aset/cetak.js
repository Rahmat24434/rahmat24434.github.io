/* Poster dan lembar latihan rambu siap cetak. */
(function () {
  'use strict';
  var U = window.Cabang, S = window.Sim, f = U.q('#cetak'), k = U.q('#kertas');
  function susun() {
    var g = U.qa('input[name=g]:checked', f).map(function (x) { return x.value; }), D = window.SIM_RAMBU.filter(function (r) { return g.indexOf(r[1]) >= 0; }), kol = +f.elements.kol.value, isi = f.elements.isi.value, n = +f.elements.jml.value || 0;
    if (f.elements.acak.checked) D = S.acak(D); if (n) D = D.slice(0, n);
    k.style.setProperty('--kol', kol);
    k.innerHTML = '<h2>' + U.aman(f.elements.judul.value) + '</h2>' + (D.length ? '<ol>' + D.map(function (r) { return '<li>' + S.rb(r, r[2]) + (isi === 'nama' ? '<span>' + U.aman(r[2]) + '</span>' : isi === 'garis' ? '<span class="kosong"></span>' : '') + '</li>'; }).join('') + '</ol>' : '<p>Pilih paling sedikit satu kelompok rambu.</p>');
    U.q('#info-cetak').textContent = D.length + ' rambu';
  }
  f.addEventListener('input', susun); f.addEventListener('change', susun); f.addEventListener('submit', function (e) { e.preventDefault(); });
  U.q('#cetak-kini').onclick = function () { U.hitung('SIM cetak rambu'); window.print(); }; susun();
})();
