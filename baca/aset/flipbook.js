/* PDF atau gambar menjadi flipbook. Pembalik halaman: StPageFlip (MIT). Ekspor satu berkas HTML yang berdiri sendiri. */
(function () {
  'use strict';
  var d = document, B = window.Baca, $ = function (s) { return d.getElementById(s); }, hal = [], ukuran = [1, 1.4], pf = null, sumber = null, DASAR = d.currentScript.src.replace(/[^/]*$/, '');
  function status(t) { $('f-status').textContent = t; }
  $('pilih').addEventListener('click', function () { $('berkas').click(); }); $('lain').addEventListener('click', function () { $('berkas').click(); });
  $('berkas').addEventListener('change', function () { var f = Array.prototype.slice.call(this.files); this.value = ''; if (f.length) buka(f); });
  ['dragover', 'drop'].forEach(function (n) { d.addEventListener(n, function (e) { if (!e.dataTransfer || Array.prototype.indexOf.call(e.dataTransfer.types, 'Files') < 0) return; e.preventDefault(); if (n === 'drop') buka(Array.prototype.slice.call(e.dataTransfer.files)); }); });
  $('contoh').addEventListener('click', function () { var w = ['#6b1024', '#173a84', '#1c5a40', '#0d5f76', '#6d2458', '#4a2a17'], t = ['Contoh Flipbook', 'Balik halaman dari sudutnya', 'atau ketuk tombol panah', 'Ganti dengan PDF milikmu', 'Unduh sebagai satu berkas HTML', 'Selesai'], l = t.map(function (x, i) { var c = B.el('canvas'); c.width = 900; c.height = 1260; var k = c.getContext('2d'); k.fillStyle = i && i < 5 ? '#fff' : w[i]; k.fillRect(0, 0, 900, 1260); k.fillStyle = i && i < 5 ? w[i] : '#fff'; if (i && i < 5) k.fillRect(0, 0, 900, 90); k.font = '600 58px Literata, serif'; k.textAlign = 'center'; var kt = x.split(' '), b = ['']; kt.forEach(function (q) { var s = b[b.length - 1]; if (k.measureText(s + ' ' + q).width > 700) b.push(q); else b[b.length - 1] = (s + ' ' + q).trim(); }); b.forEach(function (q, j) { k.fillText(q, 450, 560 + j * 76); }); if (i && i < 5) k.fillText(String(i + 1), 450, 1200); return c.toDataURL('image/jpeg', .86); }); sumber = null; pasang(l, [900, 1260], 'Contoh flipbook'); });

  /* WebP lebih ringan; Safari yang belum bisa membuatnya memakai JPEG */
  function jadiTeks(c) { var u = c.toDataURL('image/webp', .8); return u.indexOf('data:image/webp') === 0 ? u : c.toDataURL('image/jpeg', .8); }
  function kompres(b, lebar) { // Blob gambar -> data URL JPEG
    return new Promise(function (ya, tidak) { var u = URL.createObjectURL(b), im = new Image(); im.onload = function () { var k = Math.min(1, lebar / im.width), c = B.el('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ya({ u: jadiTeks(c), w: c.width, h: c.height }); }; im.onerror = function () { URL.revokeObjectURL(u); tidak(new Error('gambar')); }; im.src = u; });
  }
  function olah(s, lebar, lapor) {
    if (s.jenis === 'gambar') { var o = [], i = 0; return (function lanjut() { if (i >= s.halaman.length) return Promise.resolve(o); lapor(i + 1, s.halaman.length); return kompres(s.halaman[i++], lebar).then(function (x) { o.push(x); return lanjut(); }); })(); }
    return Promise.all([B.pdfjs(), s.berkas.arrayBuffer()]).then(function (r) { var tg = r[0].getDocument({ data: new Uint8Array(r[1]), isEvalSupported: false }); return tg.promise.then(function (dok) { var o = [], i = 1, n = dok.numPages; return (function lanjut() { if (i > n) { tg.destroy(); return o; } lapor(i, n); return dok.getPage(i++).then(function (p) { var v1 = p.getViewport({ scale: 1 }), v = p.getViewport({ scale: lebar / v1.width }), c = B.el('canvas'); c.width = Math.round(v.width); c.height = Math.round(v.height); return p.render({ canvas: c, canvasContext: c.getContext('2d', { alpha: false }), viewport: v }).promise.then(function () { o.push({ u: jadiTeks(c), w: c.width, h: c.height }); p.cleanup(); c.width = 1; return lanjut(); }); }); })(); }); });
  }
  function buka(f) {
    status('Membuka ' + f[0].name + '…'); B.buka(f).then(function (s) {
      if (s.jenis === 'teks') throw Object.assign(new Error('Flipbook dibuat dari PDF atau gambar. Simpan dokumennya sebagai PDF dulu.'), { untukPembaca: true });
      sumber = s; return olah(s, 900, function (i, n) { status('Menyiapkan halaman ' + i + ' dari ' + n + '…'); }).then(function (l) { status(l.length + ' halaman siap.'); pasang(l.map(function (x) { return x.u; }), [l[0].w, l[0].h], s.judul); });
    }).catch(function (e) { status(e.untukPembaca ? e.message : 'Berkas itu tidak bisa dibuka. Pastikan PDF-nya utuh.'); if (!e.untukPembaca) console.error(e); });
  }
  function pasang(l, uk, judul) { hal = l; ukuran = uk; $('o-judul').value = judul; $('hasil').hidden = false; $('f-pilih').hidden = true; gambar(); $('hasil').scrollIntoView({ block: 'start' }); }
  function gambar() {
    if (pf) { try { pf.destroy(); } catch (e) { /* sudah hilang */ } } var lama = $('buku'), b = B.el('div', { id: 'buku' }); if (lama) lama.replaceWith(b); else $('panggung').prepend(b);
    var L = Math.min(1120, $('panggung').clientWidth - 24), T = Math.max(380, Math.min(innerHeight - 190, 760)), r = ukuran[1] / ukuran[0], satu = L < 640, w = Math.floor(Math.min(satu ? L : L / 2, T / r));
    b.style.width = (satu ? w : w * 2) + 'px';
    pf = new window.St.PageFlip(b, { width: w, height: Math.round(w * r), size: 'fixed', showCover: $('o-sampul').checked, usePortrait: satu, maxShadowOpacity: .4, mobileScrollSupport: true, flippingTime: matchMedia('(prefers-reduced-motion:reduce)').matches ? 60 : 800 });
    pf.loadFromHTML(hal.map(function (u, i) { var p = B.el('div', { class: 'hl' }, B.el('img', { src: u, alt: 'Halaman ' + (i + 1), style: 'width:100%;height:100%;object-fit:contain;display:block;max-width:none' })); if ($('o-sampul').checked && (i === 0 || i === hal.length - 1)) p.setAttribute('data-density', 'hard'); b.appendChild(p); return p; }));
    pf.on('flip', ket); ket();
  }
  function ket() { var i = pf.getCurrentPageIndex(); $('b-ket').textContent = 'Halaman ' + (i + 1) + ' dari ' + hal.length; }
  $('b-mundur').addEventListener('click', function () { pf.flipPrev(); }); $('b-maju').addEventListener('click', function () { pf.flipNext(); });
  d.addEventListener('keydown', function (e) { if (!pf || $('hasil').hidden || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') pf.flipNext(); if (e.key === 'ArrowLeft') pf.flipPrev(); });
  $('b-penuh').addEventListener('click', function () { if (d.fullscreenElement) d.exitFullscreen(); else if ($('panggung').requestFullscreen) $('panggung').requestFullscreen(); else B.pesan('Peramban ini belum mendukung layar penuh.'); });
  $('o-warna').addEventListener('input', function () { $('panggung').style.background = this.value; }); $('o-sampul').addEventListener('change', gambar);
  var jam; window.addEventListener('resize', function () { if (!pf) return; clearTimeout(jam); jam = setTimeout(gambar, 220); });

  /* ---------- ekspor ---------- */
  $('unduh').addEventListener('click', function () {
    var tb = this, lebar = +$('o-mutu').value, judul = $('o-judul').value.trim() || 'Flipbook', st = $('u-status'); tb.disabled = true;
    (sumber && lebar !== 900 ? olah(sumber, lebar, function (i, n) { st.textContent = 'Menajamkan halaman ' + i + ' dari ' + n + '…'; }).then(function (l) { return l.map(function (x) { return x.u; }); }) : Promise.resolve(hal)).then(function (l) {
      return fetch(DASAR + 'page-flip.js').then(function (r) { return r.text(); }).then(function (js) {
        var a = B.aman, warna = /^#[0-9a-f]{6}$/i.test($('o-warna').value) ? $('o-warna').value : '#e9eef8', gelap = parseInt(warna.slice(1, 3), 16) * .3 + parseInt(warna.slice(3, 5), 16) * .59 + parseInt(warna.slice(5, 7), 16) * .11 < 130;
        var h = '<!doctype html>\n<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + a(judul) + '</title><style>*{box-sizing:border-box}html,body{height:100%;margin:0}body{background:' + warna + ';color:' + (gelap ? '#fff' : '#151c3a') + ';font:600 16px system-ui,sans-serif;display:grid;grid-template-rows:auto 1fr auto;overflow:hidden}h1{font-size:18px;margin:0;padding:12px 16px;text-align:center}#w{display:grid;place-items:center;min-height:0;overflow:hidden}.hl{background:#fff}.hl img{width:100%;height:100%;object-fit:contain;display:block}footer{display:flex;gap:14px;align-items:center;justify-content:center;padding:12px}button{font:inherit;color:inherit;background:transparent;border:1.5px solid currentColor;border-radius:10px;min-width:46px;min-height:44px;padding:6px 16px;cursor:pointer}</style></head><body><h1>' + a(judul) + '</h1><div id="w"><div id="b"></div></div><footer><button id="p" aria-label="Halaman sebelumnya">Kembali</button><span id="k" aria-live="polite"></span><button id="n" aria-label="Halaman berikutnya">Lanjut</button></footer><script>' + js.replace(/<\/script/gi, '<\\/script') + '<\/script><script>var H=' + JSON.stringify(l) + ',R=' + ukuran[1] / ukuran[0] + ',C=' + $('o-sampul').checked + ',pf,ke=0;function G(){var w0=document.getElementById("w"),b=document.createElement("div");b.id="b";w0.replaceChildren(b);var L=w0.clientWidth-20,T=w0.clientHeight-10,s=L<640,w=Math.floor(Math.min(s?L:L/2,T/R));b.style.width=(s?w:w*2)+"px";pf=new St.PageFlip(b,{width:w,height:Math.round(w*R),size:"fixed",showCover:C,usePortrait:s,maxShadowOpacity:.4,startPage:ke});pf.loadFromHTML(H.map(function(u,i){var p=document.createElement("div");p.className="hl";if(C&&(i===0||i===H.length-1))p.setAttribute("data-density","hard");var m=new Image;m.src=u;m.alt="Halaman "+(i+1);p.appendChild(m);b.appendChild(p);return p}));pf.on("flip",K);K()}function K(){ke=pf.getCurrentPageIndex();document.getElementById("k").textContent=(ke+1)+" / "+H.length}document.getElementById("p").onclick=function(){pf.flipPrev()};document.getElementById("n").onclick=function(){pf.flipNext()};addEventListener("keydown",function(e){if(e.key==="ArrowRight")pf.flipNext();if(e.key==="ArrowLeft")pf.flipPrev()});var j;addEventListener("resize",function(){clearTimeout(j);j=setTimeout(G,200)});G()<\/script></body></html>';
        var b = new Blob([h], { type: 'text/html' }); B.unduh(judul.replace(/[\\/:*?"<>|]+/g, ' ').trim() + '.html', b); st.textContent = 'Flipbook diunduh, ' + B.angka(b.size / 1048576, 1) + ' MB.';
      });
    }).catch(function (e) { st.textContent = 'Flipbook gagal dibuat. Coba ketajaman yang lebih ringan.'; console.error(e); }).then(function () { tb.disabled = false; });
  });
})();
