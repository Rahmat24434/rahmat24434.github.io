/* Deretan ruko: pintu gulung toko pertama naik saat terlihat, lalu mengikuti toko yang ditunjuk atau diketuk. */
(function () {
  'use strict';
  var d = document, R = d.querySelector('.rk-deret'); if (!R) return;
  var L = [].slice.call(R.querySelectorAll('.rk')), tikus = window.matchMedia && matchMedia('(hover:hover) and (min-width:1100px)').matches, jeda;
  function buka(x, tutup) { L.forEach(function (y) { var b = y === x && !(tutup && y.classList.contains('buka')); y.classList.toggle('buka', b); y.querySelector('.rk-papan').setAttribute('aria-expanded', b); }); }
  L.forEach(function (x) {
    var p = x.querySelector('.rk-papan'); p.addEventListener('click', function () { buka(x, !matchMedia('(min-width:1100px)').matches); });
    if (tikus) { x.addEventListener('pointerenter', function () { clearTimeout(jeda); jeda = setTimeout(function () { buka(x); }, 130); }); x.addEventListener('pointerleave', function () { clearTimeout(jeda); }); }
  });
  function mulai() { if (!R.querySelector('.rk.buka')) buka(L[0]); }
  if (window.IntersectionObserver) { var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { o.disconnect(); setTimeout(mulai, 260); } }, { threshold: 0.3 }); o.observe(R); setTimeout(function () { if (!R.querySelector('.rk.buka') && R.getBoundingClientRect().top < innerHeight) mulai(); }, 2500); } else mulai();
})();
