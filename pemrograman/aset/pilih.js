(function jalan(n, m) { if (!window.Cabang) { if (n > 2) return; var s = document.createElement('script'); s.src = '/pemrograman/aset/cabang.js?v=57631efd2b&u=' + (n + 1); s.onload = function () { jalan(n + 1); }; s.onerror = function () { setTimeout(function () { jalan(n + 1); }, 1500 * (n + 1)); }; document.head.appendChild(s); return; }
  var K = [['KD', 'halaman.js']].filter(function (k) { return !window[k[0]]; })[0]; if (K) { m = (m || 0) + 1; if (m > 40) return; if (m === 2 && !(window.cbSiap || {})[K[1]]) { var t = document.createElement('script'); t.src = '/pemrograman/aset/' + K[1] + '?u=1'; document.head.appendChild(t); } setTimeout(function () { jalan(n, m); }, 250); return; }
/* Kodingku: memberi tiga saran bahasa dari empat jawaban. */
(function (w, d) {
  'use strict';
  var U = w.Cabang, q = U.q, KD = w.KD, h = KD.h, D = KD.data, F = q('[data-kuis]'), S = q('[data-saran]'), KY = 'kodingku-pilih';
  function hitung() {
    var a = {}; ['t', 'p', 'u', 's'].forEach(function (k) { var x = F.elements[k]; if (x && x.value) a[k] = x.value; }); if (!a.t) { S.hidden = true; return; } var N = {}; Object.keys(D.al).forEach(function (b) { var n = (D.tj[a.t][b] || 0); if (a.t === 'belum' && !n && a.u === 'lomba' && b === 'cpp') n = 3; [['u', a.u], ['s', a.s]].forEach(function (x) { if (x[1] && D.bb[x[0]][x[1]] && (n > 0 || x[1] === 'lomba')) n += D.bb[x[0]][x[1]][b] || 0; }); if (n > 0) { var sl = D.f[b][3]; if (a.p === '0') n -= Math.max(0, sl - 2) * 1.6; else if (a.p === '1') n -= Math.max(0, sl - 3) * 1; } N[b] = n; });
    var L = Object.keys(N).filter(function (b) { return N[b] > 0; }).sort(function (x, y) { return N[y] - N[x]; }).slice(0, 3); if (a.t === 'web' && L.indexOf('html') > 0 && a.p === '0') { L.splice(L.indexOf('html'), 1); L.unshift('html'); }
    q('.sarn', S).replaceChildren.apply(q('.sarn', S), L.map(function (b) { var f = D.f[b]; return h('li', {}, [h('span', { class: 'tt r-' + f[2], html: '<span><b>' + U.aman(f[1]) + '</b></span>' }), h('h3', { text: f[0] }), h('p', { text: D.al[b] }), h('a', { class: 'tb isi', href: '/pemrograman/' + b + '/', text: 'Belajar ' + f[0] })]); })); S.hidden = false; U.simpan(KY, a);
  }
  var l = U.muat(KY, null); if (l) Object.keys(l).forEach(function (k) { var x = F.elements[k]; if (x) x.value = l[k]; }); F.addEventListener('change', hitung); F.addEventListener('submit', function (e) { e.preventDefault(); }); hitung();
})(window, document);
})(0);
