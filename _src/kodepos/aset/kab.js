/* Halaman kabupaten atau kota: kode yang diketuk ditulis di sampul surat, dan daftar desa bisa disaring. */
(function () {
  'use strict';
  var U = window.Cabang, D = JSON.parse(U.q('#awal').textContent), S = U.qa('.kec'); U.amplop(D);
  function tulis(kode, nama, kec, diam) { U.amplop({ kode: kode, baris: (nama ? [nama] : []).concat(['Kec. ' + kec, D.daerah, D.prov]) }); if (!diam) U.salin(kode, 'Kode pos ' + kode + ' tersalin'); }
  function tandai(s) { S.forEach(function (x) { x.classList.toggle('pilih', x === s); }); }
  document.addEventListener('click', function (e) { var b = e.target.closest('.kd'); if (!b) return; var s = b.closest('.kec'), li = b.closest('li'); tandai(s); tulis(b.textContent, li && li.lastElementChild.textContent.indexOf(',') < 0 ? li.lastElementChild.textContent : '', U.q('h2', s).textContent); });
  function jangkar() { var s = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (s && s.classList.contains('kec')) { tandai(s); tulis(U.q('.kd', s).textContent, '', U.q('h2', s).textContent, true); } }
  addEventListener('hashchange', jangkar); jangkar();
  var F = U.q('#saring'), K = U.q('#ket-saring'), asli = S.map(function (s) { return U.qa('p,.ragam span', s).map(function (p) { return [p, p.textContent]; }); });
  var rapi = function (t) { return t.toLowerCase().replace(/['’.]/g, ''); };
  F.addEventListener('input', function () {
    var q = rapi(F.value.trim()), n = 0;
    S.forEach(function (s, i) {
      var kena = !q || rapi(U.q('h2', s).textContent).indexOf(q) >= 0;
      asli[i].forEach(function (a) {
        if (!q) { a[0].textContent = a[1]; return; } var ada = false;
        a[0].innerHTML = a[1].split(', ').map(function (d) { if (q.length > 1 && rapi(d).indexOf(q) >= 0) { ada = true; return '<mark>' + U.aman(d) + '</mark>'; } return U.aman(d); }).join(', '); if (ada) kena = true;
      }); s.hidden = !kena; if (kena) n++;
    }); U.q('.loncat').hidden = !!q; K.textContent = q ? (n ? n + ' kecamatan cocok' : 'Tidak ada desa atau kecamatan bernama itu di sini.') : '';
  });
})();
