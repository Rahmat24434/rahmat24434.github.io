/* Halaman cerita: tampilan, dibacakan dengan suara, mode bercerita, arti per paragraf, cetak, dan catatan "sudah dibaca". */
(function () {
  'use strict';
  var d = document, w = window, B = w.Baca, $ = function (s, r) { return (r || d).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var utama = $('#teks'); if (!utama) return;
  var judul = $('h1').textContent, slug = d.body.getAttribute('data-slug'), URLNYA = $('link[rel=canonical]').href;

  /* tampilan */
  var tbT = $('#tb-tampilan'), panel = $('#panel-tampilan');
  B.panelTampilan(panel);
  function tutupPanel() { panel.hidden = true; tbT.setAttribute('aria-expanded', 'false'); }
  tbT.addEventListener('click', function () { panel.hidden = !panel.hidden; tbT.setAttribute('aria-expanded', String(!panel.hidden)); });
  d.addEventListener('click', function (e) { if (!panel.hidden && !panel.contains(e.target) && !tbT.contains(e.target)) tutupPanel(); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { tutupPanel(); tbT.focus(); } });

  /* dibacakan */
  var pemutar = null, pel = null, antrean = [], bhsKini = 'id';
  function susun(akar) {
    antrean = [];
    bhsKini = (akar.getAttribute('lang') || 'id').split('-')[0];
    antrean.push({ teks: akar.getAttribute('data-judul') || judul, bhs: bhsKini, el: [] });
    $$('p:not(.arti)', akar).forEach(function (p) { B.bungkusKalimat(p).forEach(function (k) { antrean.push({ teks: k.teks, bhs: bhsKini, el: k.el }); }); });
  }
  function terangi(i) {
    $$('.kini').forEach(function (x) { x.classList.remove('kini'); });
    var k = antrean[i]; if (!k || !k.el.length) return;
    k.el.forEach(function (x) { x.classList.add('kini'); });
    var r = k.el[0].getBoundingClientRect();
    if (r.top < 90 || r.bottom > innerHeight - 150) k.el[0].scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  }
  function isiSuara() {
    var s = $('#pilih-suara'), v = B.daftarSuara(bhsKini); if (!s) return;
    s.innerHTML = v.map(function (x) { return '<option value="' + B.aman(x.name) + '">' + B.aman(x.name.replace(/^(Microsoft|Google|Android)\s+/, '').replace(/\s+Online.*$|\s+-\s+.*$/, '')) + '</option>'; }).join('');
    s.hidden = v.length < 2; if (pel.suara[bhsKini]) s.value = pel.suara[bhsKini];
  }
  function tombolPutar() { var b = $('#putar'); if (b) { b.innerHTML = B.ikon(pel.jalan ? 'jeda' : 'putar'); b.setAttribute('aria-label', pel.jalan ? 'Jeda' : 'Lanjutkan'); } }
  function buatPemutar() {
    pel = B.Pelantun({ ambil: function (i) { return antrean[i] || null; }, saat: function (i) { terangi(i); tombolPutar(); }, henti: tombolPutar, habis: function () { terangi(-1); tutupPemutar(); tamat(); } });
    pemutar = B.el('section', { class: 'pemutar jgn-cetak', 'aria-label': 'Pemutar suara', html: '<div class="lebar"><button type="button" class="tb" id="mundur" aria-label="Kalimat sebelumnya">' + B.ikon('mundur') + '</button><button type="button" class="tb isi" id="putar"></button><button type="button" class="tb" id="maju" aria-label="Kalimat berikutnya">' + B.ikon('maju') + '</button>' +
      '<label class="sr" for="laju">Kecepatan suara</label><select id="laju"><option value="0.7">Pelan sekali</option><option value="0.85">Pelan</option><option value="1">Biasa</option><option value="1.2">Cepat</option><option value="1.5">Lebih cepat</option></select><label class="sr" for="pilih-suara">Pilih suara</label><select id="pilih-suara"></select><button type="button" class="tb tutup" id="tutup-suara">Selesai</button></div>' });
    d.body.appendChild(pemutar); d.body.classList.add('bawah-pemutar');
    $('#laju').value = String(pel.laju);
    $('#laju').addEventListener('change', function () { pel.aturLaju(this.value); });
    $('#pilih-suara').addEventListener('change', function () { pel.aturSuara(bhsKini, this.value); });
    $('#putar').addEventListener('click', function () { if (pel.jalan) pel.jeda(); else pel.mulai(); tombolPutar(); });
    $('#mundur').addEventListener('click', function () { pel.loncat(-1); });
    $('#maju').addEventListener('click', function () { pel.loncat(1); });
    $('#tutup-suara').addEventListener('click', tutupPemutar);
  }
  function tutupPemutar() { if (!pemutar) return; pel.jeda(); terangi(-1); pemutar.remove(); pemutar = null; d.body.classList.remove('bawah-pemutar'); }
  function dengarkan(akar, mulai) {
    if (!B.suaraAda) { B.pesan('Peramban ini belum bisa membacakan teks. Coba Chrome, Edge, atau Safari terbaru.', 7000); return; }
    B.tungguSuara().then(function () {
      susun(akar);
      if (!B.daftarSuara(bhsKini).length && !(bhsKini !== 'en' && B.daftarSuara('id').length)) B.pesan(bhsKini === 'en' ? 'Suara Bahasa Inggris belum terpasang di perangkat ini.' : B.CARA_SUARA, 9000);
      if (!pemutar) buatPemutar();
      isiSuara(); pel.mulai(mulai || 0); tombolPutar();
    });
  }
  $$('[data-dengar]').forEach(function (b) { b.addEventListener('click', function () { dengarkan(d.getElementById(b.getAttribute('data-dengar'))); }); });

  /* arti per paragraf di bawah versi Inggris */
  var tbA = $('#tb-arti'), en = $('#teks-en');
  if (tbA && en) {
    var asli = $$('p', utama).map(function (p) { return p.textContent; });
    tbA.addEventListener('click', function () {
      var buka = tbA.getAttribute('aria-pressed') !== 'true'; tbA.setAttribute('aria-pressed', String(buka));
      $$('.arti', en).forEach(function (x) { x.remove(); });
      if (buka) $$('p', en).forEach(function (p, i) { if (asli[i]) p.after(B.el('p', { class: 'arti', lang: 'id', teks: asli[i] })); });
    });
    if (location.hash === '#bahasa-inggris') tbA.click();
  }

  /* mode bercerita */
  $('#tb-panggung').addEventListener('click', function () {
    var kembali = this, isi = [{ j: judul }].concat($$('p', utama).map(function (p) { return { t: p.textContent }; }), [{ j: 'Tamat' }]), n = 0;
    var kotak = B.el('div', { class: 'panggung ' + d.body.getAttribute('data-kain'), role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Mode bercerita', html: '<div class="lembar"><header><b></b><button type="button" class="tb kecil" data-a="besar" aria-label="Perbesar huruf">A+</button><button type="button" class="tb kecil" data-a="kecil" aria-label="Perkecil huruf">A−</button><button type="button" class="tb kecil" data-a="tutup">Tutup</button></header><div class="isi" tabindex="0"></div><footer><button type="button" class="tb" data-a="mundur">Kembali</button><span aria-live="polite"></span><button type="button" class="tb isi" data-a="maju">Lanjut</button></footer></div>' });
    var wadah = $('.isi', kotak), skala = 1, x0 = null;
    $('b', kotak).textContent = judul;
    function gambar() {
      wadah.textContent = ''; wadah.appendChild(B.el('p', { class: isi[n].j ? 'jd' : '', teks: isi[n].j || isi[n].t })); wadah.scrollTop = 0; wadah.style.zoom = skala;
      $('footer span', kotak).textContent = (n + 1) + ' dari ' + isi.length;
      $('[data-a=mundur]', kotak).disabled = !n; $('[data-a=maju]', kotak).textContent = n === isi.length - 1 ? 'Selesai' : 'Lanjut';
    }
    function geser(k) { if (n + k >= isi.length) { tamat(); return tutup(); } n = Math.max(0, n + k); gambar(); }
    function tutup() { d.removeEventListener('keydown', tombol, true); if (d.fullscreenElement) d.exitFullscreen().catch(function () { /* abaikan */ }); kotak.remove(); d.body.style.overflow = ''; kembali.focus(); }
    function tombol(e) {
      if (e.key === 'Escape') tutup(); else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ' && e.target === wadah) { e.preventDefault(); geser(1); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); geser(-1); }
      else if (e.key === 'Tab') { var f = $$('button:not(:disabled),[tabindex]', kotak), i = f.indexOf(d.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
    }
    kotak.addEventListener('click', function (e) {
      var a = (e.target.closest('[data-a]') || { getAttribute: function () { return null; } }).getAttribute('data-a');
      if (a === 'tutup') tutup(); else if (a === 'maju') geser(1); else if (a === 'mundur') geser(-1);
      else if (a === 'besar' || a === 'kecil') { skala = Math.max(.7, Math.min(1.8, skala + (a === 'besar' ? .12 : -.12))); gambar(); }
    });
    wadah.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    wadah.addEventListener('touchend', function (e) { if (x0 == null) return; var g = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(g) > 60) geser(g < 0 ? 1 : -1); });
    d.addEventListener('keydown', tombol, true);
    d.body.appendChild(kotak); d.body.style.overflow = 'hidden'; gambar(); $('[data-a=maju]', kotak).focus();
    if (kotak.requestFullscreen && matchMedia('(min-width:900px)').matches) kotak.requestFullscreen().catch(function () { /* tetap jalan tanpa layar penuh */ });
  });

  /* cetak, bagikan, salin */
  $('#tb-cetak').addEventListener('click', function () {
    var kunci = $('#cetak-kunci'); d.body.classList.toggle('tanpa-kunci', !(kunci && kunci.checked));
    var tertutup = $$('.soal details:not([open])'); tertutup.forEach(function (x) { x.open = true; });
    w.addEventListener('afterprint', function () { tertutup.forEach(function (x) { x.open = false; }); }, { once: true });
    w.print();
  });
  $('#tb-bagikan').addEventListener('click', function () { B.bagikan(judul, 'Baca cerita "' + judul + '" di Ruang Baca:', URLNYA); });
  $$('[data-salin]').forEach(function (b) { b.addEventListener('click', function () { var a = d.getElementById(b.getAttribute('data-salin')); B.salin((a.getAttribute('data-judul') || judul) + '\n\n' + $$('p:not(.arti)', a).map(function (p) { return p.textContent; }).join('\n\n')); }); });

  /* catatan baca: hanya disimpan di perangkat ini */
  B.catat({ u: '/baca/cerita/' + slug + '/', j: judul, k: d.body.getAttribute('data-kain') });
  var sudahTamat = false;
  function tamat() { if (sudahTamat) return; sudahTamat = true; B.catat({ u: '/baca/cerita/' + slug + '/', j: judul, k: d.body.getAttribute('data-kain'), s: 1 }); }
  var akhir = $('#akhir'), masuk = Date.now();
  if (w.IntersectionObserver && akhir) new IntersectionObserver(function (e, o) { if (e[0].isIntersecting && Date.now() - masuk > 15000) { tamat(); o.disconnect(); } }).observe(akhir);
})();
