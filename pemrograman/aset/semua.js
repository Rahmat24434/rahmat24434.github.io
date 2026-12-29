(function jalan(n) { if (!window.Cabang) { if (n > 2) return; var s = document.createElement('script'); s.src = '/pemrograman/aset/cabang.js?v=57631efd2b&u=' + (n + 1); s.onload = function () { jalan(n + 1); }; s.onerror = function () { setTimeout(function () { jalan(n + 1); }, 1500 * (n + 1)); }; document.head.appendChild(s); return; }
/* Kodingku: pencarian, saringan, dan urutan di kamus bahasa. */
(function (w, d) {
  'use strict';
  var U = w.Cabang, q = U.q, qa = U.qa, tb = q('.ens tbody'), R = qa('tr', tb).map(function (r) { var c = r.children; return { r: r, t: (r.textContent + ' ' + r.dataset.j).toLowerCase(), j: r.dataset.j, a: !!q('a', c[0]), k: [c[0].textContent.toLowerCase(), +c[1].textContent] }; }), I = q('[data-cari]'), J = q('[data-jenis]'), P = q('[data-ada]'), n = q('[data-jumlah]'), u = 0, arah = 1;
  function saring() { var s = I.value.trim().toLowerCase().split(/\s+/).filter(Boolean), k = 0; R.forEach(function (x) { var ya = (!J.value || x.j === J.value) && (!P.checked || x.a) && s.every(function (y) { return x.t.indexOf(y) >= 0; }); x.r.hidden = !ya; if (ya) k++; }); n.textContent = k ? k + ' bahasa' : 'Tidak ada yang cocok. Coba kata yang lebih pendek.'; }
  I.addEventListener('input', saring); J.addEventListener('change', saring); P.addEventListener('change', saring);
  qa('[data-urut]').forEach(function (b) { b.addEventListener('click', function () { var k = +b.dataset.urut; arah = k === u ? -arah : 1; u = k; R.sort(function (a, z) { return (a.k[k] < z.k[k] ? -1 : a.k[k] > z.k[k] ? 1 : a.k[0] < z.k[0] ? -1 : 1) * arah; }); tb.append.apply(tb, R.map(function (x) { return x.r; })); }); });
  if (location.hash.length > 1) { try { I.value = decodeURIComponent(location.hash.slice(1)); saring(); } catch (e) { /* abaikan */ } }
})(window, document);
})(0);
