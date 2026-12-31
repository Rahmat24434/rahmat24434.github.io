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

  // Dimensiku: 36 arah pandang dalam satu gambar. Berputar sekali saat terlihat, lalu bisa digeser dengan jari, tetikus, atau tombol panah.
  var P = d.querySelector('[data-putar]');
  if (P) (function () {
    var N = 36, KL = 6, gb = P.querySelector('img'), W = 482, H = 372, c = null, x = null, S = null, a = 0, laju = 0, jln = 0, pegang = null, janji = null;
    function muat() { return janji || (janji = new Promise(function (ya, tidak) { var i = new Image(); i.onload = function () { (i.decode ? i.decode() : Promise.resolve()).then(function () { S = i; c = d.createElement('canvas'); c.width = W; c.height = H; x = c.getContext('2d'); P.insertBefore(c, gb); gambar(); P.classList.add('siap'); ya(); }, tidak); }; i.onerror = tidak; i.src = P.getAttribute('data-putar'); })); }
    function gambar() { if (!S) return; var n = ((Math.round(a) % N) + N) % N; x.clearRect(0, 0, W, H); x.drawImage(S, n % KL * W, Math.floor(n / KL) * H, W, H, 0, 0, W, H); P.setAttribute('aria-valuenow', n * 10); P.setAttribute('aria-valuetext', n * 10 + ' derajat'); }
    function luncur() { cancelAnimationFrame(jln); (function l() { if (pegang || Math.abs(laju) < .02) return; a += laju; laju *= .93; gambar(); jln = requestAnimationFrame(l); })(); }
    P.addEventListener('pointerdown', function (e) { if (e.button) return; pegang = { x: e.clientX, a: a, t: 0 }; laju = 0; cancelAnimationFrame(jln); try { P.setPointerCapture(e.pointerId); } catch (z) { /* abaikan */ } P.classList.add('pernah'); muat().catch(function () { /* cukup gambar diamnya */ }); });
    P.addEventListener('pointermove', function (e) { if (!pegang) return; var b = pegang.a - (e.clientX - pegang.x) / 11; laju = (b - a) * .55; a = b; gambar(); });
    ['pointerup', 'pointercancel'].forEach(function (n) { P.addEventListener(n, function () { if (!pegang) return; pegang = null; if (!diam) luncur(); }); });
    P.addEventListener('keydown', function (e) { var k = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -4, PageUp: 4 }[e.key]; if (!k && e.key !== 'Home') return; e.preventDefault(); P.classList.add('pernah'); a = k ? Math.round(a) + k : 0; muat().then(gambar, function () { /* abaikan */ }); });
    if (diam || hemat || !w.IntersectionObserver) return;
    var dk = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { dk.disconnect(); muat().catch(function () { /* cukup gambar diamnya */ }); } }, { rootMargin: '400px' }); dk.observe(P);
    var tp = new IntersectionObserver(function (e) { if (!e[0].isIntersecting) return; tp.disconnect(); muat().then(function () { var t0 = 0; (function l(t) { if (pegang || P.classList.contains('pernah')) return; if (!t0) t0 = t; var p = Math.min(1, Math.max(0, (t - t0 - 250) / 2600)); a = N * (1 - Math.pow(1 - p, 3)); gambar(); if (p < 1) jln = requestAnimationFrame(l); else a = 0; })(performance.now()); }, function () { /* abaikan */ }); }, { threshold: .55 }); tp.observe(P);
  })();

  // Psikotesku: lembar Kraepelin yang bisa diisi. Waktu mulai saat jawaban pertama: empat lajur, tujuh detik per lajur.
  var LB = d.querySelector('[data-lembar]');
  if (LB) (function () {
    var D = JSON.parse(LB.getAttribute('data-lembar')), s = LB.querySelector('svg'), sr = s.querySelector('.pk-s'), g = s.querySelector('.pk-g'), ket = LB.querySelector('.pk-ket'), awal = g.getAttribute('points'), NS = 'http://www.w3.org/2000/svg', LAMA = 7, LJ = 4, PENUH = 7, k = 0, r = 0, n = 0, salah = 0, kerja = [], t0 = 0, mulai = 0, jam = 0, t = null, selesai = false;
    function X(i) { return D.x + (D.k + i) * D.sx; } function Y(i) { return D.y - i * D.sy; }
    function sorot() { sr.setAttribute('x', X(k) - 15); sr.setAttribute('y', Y(r + 1) - 26); }
    function garis() { g.setAttribute('points', awal + kerja.map(function (v, i) { return ' ' + (X(i) + 17) + ',' + Y(v); }).join('')); }
    function lajur() { t = d.createElementNS(NS, 'text'); t.setAttribute('class', 'pk-t baru'); s.insertBefore(t, g); }
    function pindah() { kerja.push(r); garis(); if (kerja.length >= LJ) return akhir(); k++; r = 0; lajur(); sorot(); mulai = Date.now(); if (navigator.vibrate) try { navigator.vibrate(50); } catch (e) { /* abaikan */ } }
    function akhir() {
      selesai = true; clearInterval(jam); sr.setAttribute('opacity', 0); var dt = Math.max(1, Math.round((Date.now() - t0) / 1000));
      ket.innerHTML = '<b></b> <a href="/psikotesku/tes-kraepelin/" data-stat="sorot-psikotes-penuh">Kerjakan tes Kraepelin</a> atau <a href="#" data-lagi>ulangi</a>.'; ket.firstChild.textContent = n + ' jawaban dalam ' + dt + ' detik, ' + (salah ? salah + ' salah.' : 'semua benar.');
    }
    function ulang() {
      s.querySelectorAll('.pk-t.baru').forEach(function (x) { x.remove(); }); clearInterval(jam); k = r = n = salah = mulai = 0; kerja = []; selesai = false; sr.setAttribute('opacity', 1);
      for (var i = 0; i < LJ; i++) { var A = s.querySelectorAll('.pk-a')[D.k + i].children; for (var b = 0; b < A.length; b++) A[b].textContent = D.a[i][b] = 1 + Math.floor(Math.random() * 9); }
      lajur(); garis(); sorot(); ket.textContent = 'Waktunya mulai saat kamu mengetuk jawaban pertama.';
    }
    function detak() { var l = (Date.now() - mulai) / 1000; if (l >= LAMA) return pindah(); ket.textContent = 'Lajur ' + (k + 1) + ' dari ' + LJ + ', sisa ' + Math.ceil(LAMA - l) + ' detik. ' + n + ' jawaban' + (salah ? ', ' + salah + ' salah.' : '.'); }
    function jawab(v) {
      if (selesai) return; if (!mulai) { t0 = mulai = Date.now(); jam = setInterval(detak, 200); } if (!t) lajur();
      var ok = (D.a[k][r] + D.a[k][r + 1]) % 10 === v, x = d.createElementNS(NS, 'tspan'); x.setAttribute('x', X(k) + 17); x.setAttribute('y', Y(r) - D.sy / 2); x.textContent = v; if (!ok) { x.setAttribute('class', 'keliru'); salah++; } t.appendChild(x); n++; r++;
      if (r >= PENUH) pindah(); else sorot();
    }
    LB.addEventListener('click', function (e) { var b = e.target.closest('button[data-v]'); if (b) { b.classList.add('kena'); setTimeout(function () { b.classList.remove('kena'); }, 110); jawab(+b.getAttribute('data-v')); return; } if (e.target.closest('[data-lagi]')) { e.preventDefault(); ulang(); } });
    LB.addEventListener('keydown', function (e) { if (/^[0-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); jawab(+e.key); } });
    // program latihan yang sedang berjalan di perangkat ini
    try {
      var P = JSON.parse(localStorage.getItem('psikotesku:program') || 'null'), W = d.querySelector('[data-program]'), h = function (t) { var a = t.split('-'); return new Date(+a[0], a[1] - 1, +a[2]).getTime(); }, q = new Date(), hr = new Date(q.getFullYear(), q.getMonth(), q.getDate()).getTime();
      if (P && P.tgl && P.mulai && W) { var sisa = Math.round((h(P.tgl) - hr) / 864e5), ke = Math.round((hr - h(P.mulai)) / 864e5) + 1, tot = Math.round((h(P.tgl) - h(P.mulai)) / 864e5), F = P.kini && h(P.kini.tgl) === hr ? P.kini.daftar : null, brk = F && F.filter(function (x) { return !x.beres; })[0];
        if (sisa > -8) { var tx = sisa > 0 ? 'Hari ke-' + ke + ' dari ' + tot + (F ? (brk ? ', berikutnya ' + brk.nama : ', latihan hari ini selesai') : '') : sisa === 0 ? 'Hari ini tesmu' : 'Bagaimana tesnya?', a = d.createElement('a'); W.textContent = tx; a.href = '/psikotesku/program-latihan/'; a.textContent = sisa > 0 && (brk || !F) ? 'Lanjutkan' : 'Buka'; a.setAttribute('data-stat', 'sorot-psikotes-lanjut'); W.appendChild(a); W.hidden = false; } }
    } catch (e) { /* abaikan */ }
  })();

  // Kodingku: tombol bahasa mengganti baris program di layar kecil
  var KD = d.querySelector('[data-koding]');
  if (KD) (function () { var k = KD.querySelector('code'), t = KD.querySelector('.kd-layar a'), jm = 0;
    KD.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; KD.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); t.href = '/pemrograman/' + b.getAttribute('data-id') + '/'; t.textContent = 'Belajar ' + b.getAttribute('data-nm'); var s = b.getAttribute('data-kd'), i = 0; clearInterval(jm); if (diam) { k.textContent = s; return; } k.textContent = ''; jm = setInterval(function () { i += 2; k.textContent = s.slice(0, i); if (i >= s.length) clearInterval(jm); }, 16); });
  })();

  // radio: jarum digeser, jenis siaran terdekat menyala dan tombolnya ikut berganti
  var Z = d.querySelector('[data-dial]');
  if (Z) (function () { var r = Z.querySelector('input'), l = Z.querySelectorAll('a'), t = d.querySelector('.rd-nyala');
    function setel() { var n = Math.round(r.value), k = l[n]; l.forEach(function (a) { a.classList.toggle('on', a === k); }); t.href = k.href; t.querySelector('span').textContent = k.textContent; r.setAttribute('aria-valuetext', k.textContent); }
    r.addEventListener('input', setel); r.addEventListener('change', function () { r.value = Math.round(r.value); setel(); });
    r.addEventListener('keydown', function (e) { var k = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key]; if (!k) return; e.preventDefault(); r.value = Math.round(r.value) + k; setel(); }); setel();
  })();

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
