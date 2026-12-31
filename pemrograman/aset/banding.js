(function jalan(n, m) { if (!window.Cabang) { if (n > 2) return; var s = document.createElement('script'); s.src = '/pemrograman/aset/cabang.js?v=57631efd2b&u=' + (n + 1); s.onload = function () { jalan(n + 1); }; s.onerror = function () { setTimeout(function () { jalan(n + 1); }, 1500 * (n + 1)); }; document.head.appendChild(s); return; }
  var K = [['KD', 'halaman.js'], ['KDW', 'warna.js']].filter(function (k) { return !window[k[0]]; })[0]; if (K) { m = (m || 0) + 1; if (m > 40) return; if (m === 2 && !(window.cbSiap || {})[K[1]]) { var t = document.createElement('script'); t.src = '/pemrograman/aset/' + K[1] + '?u=1'; document.head.appendChild(t); } setTimeout(function () { jalan(n, m); }, 250); return; }
/* Kodingku: membandingkan dua bahasa berdampingan. */
(function (w, d) {
  'use strict';
  var U = w.Cabang, q = U.q, qa = U.qa, KD = w.KD, h = KD.h, W = w.KDW, D = KD.data, A = q('[data-a]'), Z = q('[data-z]'), tb = q('[data-fakta] tbody');
  function fakta() { var a = D.f[A.value], z = D.f[Z.value]; tb.replaceChildren(h('tr', {}, [h('th', { text: '' }), h('th', { text: a[0] }), h('th', { text: z[0] })])); [['Lahir', 1], ['Tingkat', 2], ['Tipe data', 3], ['Dipakai untuk', 4]].forEach(function (x) { tb.append(h('tr', {}, [h('th', { scope: 'row', text: x[0] }), h('td', { text: a[x[1]] }), h('td', { text: z[x[1]] })])); }); }
  function isi(ubah) {
    fakta(); if (!ubah) return; Promise.all([KD.ambil(D.dt + A.value + '.json'), KD.ambil(D.dt + Z.value + '.json')]).then(function (r) {
      qa('[data-isi] section[data-k]').forEach(function (s) { var k = s.dataset.k, pr = qa('.sj>div', s), a = r[0].c[k], z = r[1].c[k]; [[a, A.value, r[0]], [z, Z.value, r[1]]].forEach(function (x, i) { q('b', pr[i]).textContent = x[2].n; q('code', pr[i]).innerHTML = x[0] ? W.warna(x[0][0], x[1]) : ''; if (!x[0]) q('code', pr[i]).textContent = 'Topik ini tidak ada di ' + x[2].n + '.'; }); });
      try { history.replaceState(null, '', '#' + A.value + '-' + Z.value); } catch (e) { /* abaikan */ }
    }, function () { U.roti('Contohnya belum bisa diunduh. Periksa sambungan internetmu.'); });
  }
  var m = /^#([a-z]+)-([a-z]+)$/.exec(location.hash), awal = false; if (m && D.f[m[1]] && D.f[m[2]]) { A.value = m[1]; Z.value = m[2]; awal = true; } A.addEventListener('change', function () { isi(1); }); Z.addEventListener('change', function () { isi(1); }); isi(awal || A.value !== 'python' || Z.value !== 'javascript');
})(window, document);
})(0);
