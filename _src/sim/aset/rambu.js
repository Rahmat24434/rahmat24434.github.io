/* Pencarian rambu dan unduh gambarnya sebagai PNG. */
(function () {
  'use strict';
  var U = window.Cabang, c = U.q('#cari-rambu');
  if (c) {
    var li = U.qa('.rambu li, .marka li'), info = U.q('#jml-rambu');
    li.forEach(function (x) { x._t = (x.textContent + ' ' + (x.id || '').replace(/-/g, ' ')).toLowerCase(); });
    var cari = function () {
      var k = c.value.toLowerCase().trim().split(/\s+/).filter(Boolean), n = 0;
      li.forEach(function (x) { var ok = k.every(function (w) { return x._t.indexOf(w) >= 0; }); x.hidden = !ok; if (ok) n++; });
      U.qa('.kel-rambu').forEach(function (s) { s.hidden = !U.qa('li:not([hidden])', s).length; });
      info.textContent = k.length ? (n ? n + ' ditemukan' : 'Tidak ada yang cocok. Coba kata lain, misalnya parkir atau tikungan.') : '';
    };
    c.addEventListener('input', cari); var q = /[?&]q=([^&]+)/.exec(location.search); if (q) { c.value = decodeURIComponent(q[1].replace(/\+/g, ' ')); cari(); }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.unduh'); if (!b) return;
    var l = b.closest('li'), s = U.q('svg', l).cloneNode(true), k = s.getAttribute('viewBox').split(' '), L = 1000, T = Math.round(L * k[3] / k[2]);
    s.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); s.setAttribute('width', L); s.setAttribute('height', T); s.removeAttribute('class');
    var u = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(s)], { type: 'image/svg+xml' })), g = new Image();
    g.onload = function () { var v = document.createElement('canvas'); v.width = L; v.height = T; v.getContext('2d').drawImage(g, 0, 0, L, T); URL.revokeObjectURL(u); v.toBlob(function (h) { U.unduh((l.id || 'rambu') + '.png', h); U.roti('Gambar diunduh'); }, 'image/png'); };
    g.onerror = function () { URL.revokeObjectURL(u); U.roti('Gambar belum bisa diunduh di browser ini.'); }; g.src = u;
  });
})();
