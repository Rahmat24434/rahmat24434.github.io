/* Halaman aplikasi di dalam bingkai: siapkan jembatan dulu, baru jalankan aplikasinya. */
(function () {
  if (window.top === window) { location.replace('../coba/'); return; }
  function muat(s, modul) { var x = document.createElement('script'); if (modul) x.type = 'module'; x.src = s; document.body.appendChild(x); }
  window.Coba.mulai().then(function () { muat('boot.js'); muat('app.js', 1); }, function () { document.getElementById('boot').innerHTML = '<div style="max-width:300px;font-size:17px">Belum bisa dibuka di browser ini. Muat ulang halamannya, atau coba lewat Chrome.</div>'; });
})();
