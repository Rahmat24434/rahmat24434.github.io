/* Halaman kumpulan teks bahasa daerah: tombol salin. */
(function () {
  'use strict';
  document.querySelectorAll('[data-salin]').forEach(function (b) {
    b.addEventListener('click', function () {
      var a = document.getElementById(b.getAttribute('data-salin'));
      window.Baca.salin(a.getAttribute('data-judul') + '\n\n' + Array.prototype.map.call(a.querySelectorAll('p'), function (p) { return p.textContent; }).join('\n\n'));
    });
  });
})();
