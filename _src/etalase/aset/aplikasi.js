/* Halaman satu aplikasi: di layar lebar aplikasinya hidup sendiri di dalam bingkai HP, lalu memutar contoh pertama sekali. */
(function () {
  'use strict';
  var w = window, d = document, P = d.querySelector('.muka .panggung'); if (!P || !w.Panggung) return;
  var S = JSON.parse(d.getElementById('adegan-data').textContent), A = [].slice.call(d.querySelectorAll('.adegan li')), panggung, aktif = -1, lebar = matchMedia('(min-width:1000px)');
  function siap() { return panggung || (panggung = new w.Panggung(P)); }
  function rapi() { A.forEach(function (x, i) { var ini = i === aktif; x.classList.toggle('jalan-ini', ini); x.querySelector('.tonton span').textContent = ini ? 'Hentikan' : 'Tonton'; if (!ini) x.style.setProperty('--maju', 0); }); }
  function putar(i, gulir) {
    var p = siap(); if (aktif === i) { p.henti(); return; } aktif = i; rapi(); var x = A[i];
    p.saatHenti = null; var jalan = p.putar(S[i], function (n, m) { x.style.setProperty('--maju', (n + 1) / m); }); p.saatHenti = function () { if (aktif === i) { aktif = -1; rapi(); } };
    jalan.then(function () { if (aktif === i) { x.style.setProperty('--maju', 1); setTimeout(function () { if (aktif === i) { aktif = -1; rapi(); } }, 900); } }); return jalan;
  }
  A.forEach(function (x, i) { x.querySelector('.tonton').addEventListener('click', function () { putar(i); }); });
  [].slice.call(d.querySelectorAll('[data-nyala]')).forEach(function (t) { t.addEventListener('click', function (e) { if (!lebar.matches) return; e.preventDefault(); siap().nyala(); P.scrollIntoView({ block: 'center', behavior: 'smooth' }); }); });
  if (!lebar.matches) return; siap();
  var hemat = navigator.connection && navigator.connection.saveData, tenang = matchMedia('(prefers-reduced-motion: reduce)').matches; if (hemat) return;
  function hidup() { siap().nyala().then(function (p) {
    var k = 'etalase-contoh-' + P.getAttribute('data-app'), sudah = 1; try { sudah = sessionStorage.getItem(k); sessionStorage.setItem(k, '1'); } catch (e) { /* abaikan */ }
    if (!sudah && !tenang) setTimeout(function () { if (!p.disentuh && aktif < 0 && !d.hidden && scrollY < innerHeight) putar(0); }, 1100);
  }, function () {}); }
  if (d.readyState === 'complete') setTimeout(hidup, 200); else w.addEventListener('load', function () { setTimeout(hidup, 200); });
})();
