/* Halaman komik: mode panel (satu panel per layar), dibacakan, unduh gambar, bagikan, cetak. */
(function () {
  'use strict';
  var d = document, w = window, B = w.Baca, $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var DASAR = d.currentScript.src.replace(/[^/]*$/, ''), judul = (d.querySelector('h1') || {}).textContent || 'Komik', KANON = d.querySelector('link[rel=canonical]').href;
  var figs = $$('.panels figure'), slug = d.body.getAttribute('data-slug');
  function svgDari(f, kecil) { return (kecil && f.querySelector('svg.kecil')) || f.querySelector('svg'); }

  /* ---------- mode panel ---------- */
  function buka(n, kembali) {
    var x0 = null, pel = null, bunyi = false;
    var l = B.el('div', { class: 'layar', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Mode panel', html: '<header><b></b><button type="button" class="tb kecil" data-a="suara" aria-pressed="false">Dengarkan</button><button type="button" class="tb kecil" data-a="tutup">Tutup</button></header><div class="gb" tabindex="0"></div><footer><button type="button" class="tb" data-a="mundur">Kembali</button><span aria-live="polite"></span><button type="button" class="tb isi" data-a="maju">Lanjut</button></footer>' });
    var gb = l.querySelector('.gb'); if (!B.suaraAda) l.querySelector('[data-a=suara]').hidden = true;
    function gambar() {
      var f = figs[n], s = svgDari(f, innerWidth < 700 || innerHeight > innerWidth).cloneNode(true), sec = f.closest('.strip'), j = sec && sec.querySelector('h2');
      s.removeAttribute('class'); var v = s.viewBox.baseVal; s.setAttribute('width', v.width * 4); s.setAttribute('height', v.height * 4); gb.textContent = ''; gb.appendChild(s);
      l.querySelector('b').textContent = j ? j.textContent : judul; l.querySelector('footer span').textContent = (n + 1) + ' dari ' + figs.length;
      l.querySelector('[data-a=mundur]').disabled = !n; l.querySelector('[data-a=maju]').textContent = n === figs.length - 1 ? 'Selesai' : 'Lanjut';
      if (n === figs.length - 1) B.catat({ u: '/baca/komik/' + slug + '/', j: judul, s: 1 });
    }
    function teks(i) { var t = figs[i] && figs[i].getAttribute('data-teks'); return figs[i] ? { teks: (t || '').replace(/(^| )[A-Z][\wÀ-ÿ() ]{1,16}: /g, ' ') || 'panel', bhs: 'id' } : null; }
    function geser(k) { if (n + k >= figs.length) return tutup(); n = Math.max(0, n + k); gambar(); if (bunyi) pel.mulai(n); }
    function tutup() { if (pel) pel.jeda(); d.removeEventListener('keydown', tombol, true); l.remove(); d.body.style.overflow = ''; figs[n].scrollIntoView({ block: 'center' }); if (kembali) kembali.focus({ preventScroll: true }); }
    function tombol(e) {
      if (e.key === 'Escape') tutup(); else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ' && e.target === gb) { e.preventDefault(); geser(1); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); geser(-1); }
      else if (e.key === 'Tab') { var f = $$('button:not(:disabled),[tabindex]', l).filter(function (x) { return !x.hidden; }), i = f.indexOf(d.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
    }
    l.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'), a = b && b.getAttribute('data-a');
      if (a === 'tutup') tutup(); else if (a === 'maju') geser(1); else if (a === 'mundur') geser(-1);
      else if (a === 'suara') {
        bunyi = !bunyi; b.setAttribute('aria-pressed', String(bunyi)); if (!bunyi) { pel.jeda(); return; }
        B.tungguSuara().then(function () { if (!B.daftarSuara('id').length) B.pesan(B.CARA_SUARA, 9000); pel = pel || B.Pelantun({ ambil: teks, saat: function (i) { if (i !== n) { n = i; gambar(); } }, habis: function () { bunyi = false; b.setAttribute('aria-pressed', 'false'); } }); pel.mulai(n); });
      } else if (e.target.closest('.gb')) { var q = gb.getBoundingClientRect(); geser(e.clientX - q.left < q.width * .33 ? -1 : 1); }
    });
    gb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    gb.addEventListener('touchend', function (e) { if (x0 == null) return; var g = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(g) > 50) { e.preventDefault(); geser(g < 0 ? 1 : -1); } });
    d.addEventListener('keydown', tombol, true); d.body.appendChild(l); d.body.style.overflow = 'hidden'; gambar(); l.querySelector('[data-a=maju]').focus();
  }
  figs.forEach(function (f, i) { f.addEventListener('click', function () { buka(i); }); });
  var tm = d.getElementById('tb-mode'); if (tm) tm.addEventListener('click', function () { buka(0, tm); });
  var tc = d.getElementById('tb-cetak'); if (tc) tc.addEventListener('click', function () { w.print(); });
  var tb = d.getElementById('tb-bagikan'); if (tb) tb.addEventListener('click', function () { B.bagikan(judul, 'Baca komik "' + judul + '" di Ruang Baca:', KANON); });
  if (slug && figs.length) B.catat({ u: '/baca/komik/' + slug + '/', j: judul });

  /* ---------- gambar PNG dari panel, dipakai juga oleh halaman Buat Komik ---------- */
  var huruf = null;
  function muatHuruf() {
    return huruf = huruf || Promise.all([['Comic Neue', 700, 'comic-neue-latin-700.woff2'], ['Bangers', 400, 'bangers-latin-400.woff2']].map(function (h) {
      return fetch(DASAR + h[2]).then(function (r) { return r.blob(); }).then(function (b) { return new Promise(function (ya) { var f = new FileReader(); f.onload = function () { ya('@font-face{font-family:"' + h[0] + '";font-weight:' + h[1] + ';src:url(' + f.result + ') format("woff2")}'); }; f.readAsDataURL(b); }); });
    })).then(function (x) { return x.join(''); }, function (e) { huruf = null; throw e; });
  }
  /* daftar: [{svg: teks <svg>, w, h}]; o: {kolom, judul, kaki, skala} */
  B.komikPng = function (daftar, o) {
    return muatHuruf().then(function (css) {
      var sela = 16, kol = o.kolom || 2, sel = 400, W = kol * sel + (kol + 1) * sela, y = o.judul ? 86 : sela, x = 0, isi = '', no = 0;
      daftar.forEach(function (p) { var sp = Math.min(kol, p.w > 500 ? 2 : 1), lw = sp * sel + (sp - 1) * sela, lh = lw * p.h / p.w; if (x + sp > kol) { x = 0; y += sel + sela; } if (sp === 1) lh = sel * p.h / p.w; var px = sela + x * (sel + sela), hh = Math.min(lh, sel);
        isi += '<g transform="translate(' + px + ' ' + y + ')">' + p.svg.replace(/^<svg[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + p.w + ' ' + p.h + '" width="' + lw + '" height="' + hh + '" preserveAspectRatio="xMidYMid slice">').replace(/id="(\w+)"/g, 'id="$1g' + no + '"').replace(/url\(#(\w+)\)/g, 'url(#$1g' + no + ')') + '<rect width="' + lw + '" height="' + hh + '" fill="none" stroke="#1f1b33" stroke-width="5"/></g>'; no++; x += sp; if (x >= kol) { x = 0; y += sel + sela; } });
      if (x) y += sel + sela; var H = y + (o.kaki ? 26 : 0);
      var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '"><style>' + css + '</style><rect width="' + W + '" height="' + H + '" fill="#fff"/>' + (o.judul ? '<text x="' + sela + '" y="60" font-family="Bangers" font-size="' + Math.min(50, (W - 40) / Math.max(1, o.judul.length) * 2.1) + '" fill="#1f1b33">' + B.aman(o.judul) + '</text>' : '') + isi + (o.kaki ? '<text x="' + (W - sela) + '" y="' + (H - 13) + '" text-anchor="end" font-family="Comic Neue" font-weight="700" font-size="18" fill="#4f597b">' + B.aman(o.kaki) + '</text>' : '') + '</svg>';
      return new Promise(function (ya, tidak) {
        var im = new Image(); im.onload = function () { setTimeout(function () { var k = o.skala || 1.5, c = B.el('canvas'); if (W * H * k * k > 28e6) k = Math.sqrt(28e6 / (W * H)); c.width = Math.round(W * k); c.height = Math.round(H * k); var x2 = c.getContext('2d'); x2.fillStyle = '#fff'; x2.fillRect(0, 0, c.width, c.height); x2.drawImage(im, 0, 0, c.width, c.height); c.toBlob(function (b) { b ? ya(b) : tidak(new Error('Gambar terlalu besar')); }, o.tipe || 'image/png', .92); }, 120); };
        im.onerror = function () { tidak(new Error('SVG komik gagal digambar')); }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
      });
    });
  };
  $$('[data-unduh]').forEach(function (b) {
    b.addEventListener('click', function () {
      var sec = b.closest('.strip'), j = (sec.querySelector('h2') || {}).textContent || judul, fs = $$('.panels figure', sec), lama = b.textContent; b.disabled = true;
      B.komikPng(fs.map(function (f) { var s = svgDari(f), v = s.viewBox.baseVal; return { svg: new XMLSerializer().serializeToString(s), w: v.width, h: v.height }; }), { kolom: 2, judul: j, kaki: 'urusanku.id/baca/komik' }).then(function (p) {
        var nama = 'Komik ' + j.replace(/[\\/:*?"<>|,!]+/g, '') + '.png', fl = null; try { fl = new File([p], nama, { type: 'image/png' }); } catch (e) { /* peramban lama */ }
        if (b.getAttribute('data-unduh') === 'bagi' && fl && navigator.canShare && navigator.canShare({ files: [fl] })) return navigator.share({ files: [fl], title: j }).catch(function () { /* dibatalkan */ });
        B.unduh(nama, p);
      }).catch(function (e) { B.pesan('Gambar gagal dibuat. Coba sekali lagi, atau pakai Cetak.'); console.error(e); }).then(function () { b.disabled = false; void lama; });
    });
  });
  if (!(navigator.canShare && navigator.share)) $$('[data-unduh=bagi]').forEach(function (b) { b.hidden = true; });
})();
