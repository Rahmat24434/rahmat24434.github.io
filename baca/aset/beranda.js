/* Beranda Ruang Baca: baris "Lanjutkan membaca" dari catatan di perangkat ini. */
(function () {
  'use strict';
  var d = document, B = window.Baca, s = d.getElementById('lanjut'), ul = s.querySelector('ul');
  var l = B.riwayat().filter(function (r) { return !r.s && Date.now() - r.t < 6048e5 * 8; }).slice(0, 4);
  l.forEach(function (r) {
    var buku = r.u.indexOf('/baca/pembaca/') === 0;
    ul.appendChild(B.el('li', null, B.el('a', { href: r.u, html: (buku ? d.querySelector('a[href="/baca/pembaca/"] .ik') : d.querySelector('a[href="/baca/cerita/"] .ik')).outerHTML + '<b>' + B.aman(r.j) + '</b><span>' + (buku ? 'Bukumu' + (r.p ? ', sudah ' + Math.round(r.p * 100) + '%' : '') : 'Cerita, dibuka ' + B.tanggal(r.t, { day: 'numeric', month: 'long' })) + '</span>' })));
  });
  s.hidden = !l.length;
})();
