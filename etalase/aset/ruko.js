/* Deretan ruko: pintu gulung toko pertama naik saat terlihat, lalu mengikuti toko yang diklik. */
(function () {
  'use strict';
  var d = document, R = d.querySelector('.rk-deret'); if (!R) return;
  var L = [].slice.call(R.querySelectorAll('.rk'));
  function buka(x, tutup) { L.forEach(function (y) { var b = y === x && !(tutup && y.classList.contains('buka')); y.classList.toggle('buka', b); y.querySelector('.rk-papan').setAttribute('aria-expanded', b); }); }
  L.forEach(function (x) {
    var p = x.querySelector('.rk-papan'); p.addEventListener('click', function () { buka(x, !matchMedia('(min-width:1100px)').matches); });
    x.addEventListener('click', function (e) { if (!x.classList.contains('buka') && !e.target.closest('a,button')) buka(x); });
  });
  function mulai() { if (!R.querySelector('.rk.buka')) buka(L[0]); }
  if (window.IntersectionObserver) { var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { o.disconnect(); setTimeout(mulai, 260); } }, { threshold: 0.3 }); o.observe(R); setTimeout(function () { if (!R.querySelector('.rk.buka') && R.getBoundingClientRect().top < innerHeight) mulai(); }, 2500); } else mulai();
})();
