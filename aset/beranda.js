/* Halaman depan: mata Laci mengikuti yang diketik, laci kategori "Lainnya" di HP, kipas yang bisa dibongkar, dan lapisan poster Fotoku. */
(function () {
  'use strict';
  var d = document, w = window, diam = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches, hemat = navigator.connection && navigator.connection.saveData;

  // mata melihat ke ujung tulisan selama kolomnya dipakai, dan ke arah tetikus di luar itu
  var m = d.querySelector('.mata'), I = d.getElementById('cari'), L = d.querySelector('.lemari');
  function lihat(x, y) { m.style.setProperty('--mx', x.toFixed(1) + 'px'); m.style.setProperty('--my', y.toFixed(1) + 'px'); }
  function kolom() { if (d.activeElement !== I) return false; var n = Math.min(1, I.value.length / 26); lihat(-13 + 15 * n, 9); return true; }
  if (m && I && !diam) {
    ['input', 'focus', 'click'].forEach(function (e) { I.addEventListener(e, kolom); });
    I.addEventListener('blur', function () { lihat(0, 0); });
    L.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse' || kolom()) return; var r = m.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, j = Math.hypot(x, y) || 1; lihat(x / j * Math.min(13, j / 9), y / j * Math.min(10, j / 12)); });
    L.addEventListener('pointerleave', function () { if (!kolom()) lihat(0, 0); });
  }

  var lagi = d.querySelector('[data-lagi]');
  if (lagi) lagi.addEventListener('click', function () { var u = lagi.closest('ul'), n = u.children[12]; u.classList.add('semua'); lagi.setAttribute('aria-expanded', 'true'); n.querySelector('a').focus({ preventScroll: true }); });

  // Fotoku: mata di daftar lapisan menyembunyikan lapisan posternya
  var fl = d.querySelector('[data-fl]');
  if (fl) {
    var atur = function (c) { var g = fl.querySelector('[data-k="' + c.getAttribute('data-l') + '"]'); if (g) g.classList.toggle('mati', !c.checked); };
    fl.addEventListener('change', function (e) { atur(e.target); });
    fl.querySelectorAll('input').forEach(atur);
  }

  // kipas: 16 bingkai dalam satu gambar, diambil saat kotaknya hampir terlihat, lalu diputar sekali. Setelah itu pengunjung yang memegang.
  var K = d.querySelector('[data-kipas]'), R = d.getElementById('bongkar'); if (!K || !R) return;
  var N = 16, gb = K.querySelector('img'), kv = null, x = null, S = null, W, H, dipegang = false, jalan = 0, janji = null;
  function muat() {
    return janji || (janji = new Promise(function (ya, gagal) { var i = new Image(); i.onload = function () { (i.decode ? i.decode() : Promise.resolve()).then(function () { S = i; W = i.naturalWidth / 2; H = i.naturalHeight / (N / 2); kv = d.createElement('canvas'); kv.width = W; kv.height = H; kv.setAttribute('role', 'img'); kv.setAttribute('aria-label', gb.alt); x = kv.getContext('2d'); K.appendChild(kv); ya(); }, gagal); }; i.onerror = gagal; i.src = K.getAttribute('data-kipas'); }));
  }
  function gambar() {
    if (!S) return; var v = R.value / 100;
    if (v >= 1) { K.classList.remove('main'); kv.hidden = true; return; }
    var n = Math.round(v * (N - 1)); x.drawImage(S, n % 2 * W, (n >> 1) * H, W, H, 0, 0, W, H); kv.hidden = false; K.classList.add('main');
  }
  function putar() { var t0 = 0; (function l(t) { if (dipegang) return; if (!t0) t0 = t; var p = Math.min(1, Math.max(0, (t - t0 - 350) / 1700)); R.value = 100 * (p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2); gambar(); if (p < 1) jalan = requestAnimationFrame(l); })(performance.now()); }
  R.addEventListener('input', function () { dipegang = true; cancelAnimationFrame(jalan); muat().then(gambar, function () { /* cukup gambar diamnya */ }); });
  if (diam || hemat || !w.IntersectionObserver) return;
  var dekat = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { dekat.disconnect(); muat().catch(function () { /* cukup gambar diamnya */ }); } }, { rootMargin: '500px' }); dekat.observe(K);
  var tampak = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { tampak.disconnect(); muat().then(function () { if (!dipegang) { R.value = 0; gambar(); putar(); } }, function () { /* abaikan */ }); } }, { threshold: 0.6 }); tampak.observe(K);
})();
