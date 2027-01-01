/* Panggung coba aplikasi: menjalankan aplikasi aslinya di dalam bingkai, menampilkan struk yang dicetaknya,
   pesan WhatsApp dan berkas yang dibagikannya, dan memutar contoh pemakaian langkah demi langkah. */
(function () {
  'use strict';
  var w = window, d = document, T = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var tenang = w.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(t, k, isi) { var x = d.createElement(t); if (k) x.className = k; if (isi != null) x.textContent = isi; return x; }
  function hitung(n) { try { if (w.goatcounter && w.goatcounter.count) w.goatcounter.count({ path: 'pakai: ' + n, title: n, event: true }); } catch (e) { /* abaikan */ } }

  // ---------- struk: perintah printer termal (ESC/POS) dari aplikasi digambar titik per titik ----------
  function struk(b) {
    var L = [], rata = 0, tebal = 0, besar = 0, t = '', i = 0, lebar = 384, k;
    while (i < b.length) {
      var c = b[i];
      if (c === 27) { k = b[i + 1]; if (k === 97) rata = b[i + 2]; else if (k === 69) tebal = b[i + 2]; else if (k === 100) L.push({ f: b[i + 2] }); i += k === 64 ? 2 : 3; }
      else if (c === 29) { k = b[i + 1]; if (k === 33) { besar = b[i + 2]; i += 3; } else if (k === 86) i += 4; else if (k === 118) { var lb = b[i + 4] + 256 * b[i + 5], h = b[i + 6] + 256 * b[i + 7]; L.push({ g: b.subarray(i + 8, i + 8 + lb * h), w: lb, h: h, a: rata }); if (lb * 8 > 384) lebar = 576; i += 8 + lb * h; } else i += 2; }
      else if (c === 10) { L.push({ t: t, a: rata, b: tebal, s: besar }); if (t.length > 32) lebar = 576; t = ''; i++; }
      else { t += String.fromCharCode(c); i++; }
    }
    var tinggi = 20; L.forEach(function (x) { tinggi += x.f ? x.f * 14 : x.g ? x.h : x.s & 1 ? 54 : 29; });
    var cv = d.createElement('canvas'), g = cv.getContext('2d', { willReadFrequently: true }); cv.width = lebar; cv.height = tinggi; g.fillStyle = '#fff'; g.fillRect(0, 0, lebar, tinggi); g.fillStyle = '#000'; g.textBaseline = 'alphabetic'; g.textAlign = 'center';
    var y = 10; L.forEach(function (x) {
      if (x.f) { y += x.f * 14; return; }
      if (x.g) { var x0 = x.a === 1 ? (lebar - x.w * 8) >> 1 : 0; for (var r = 0; r < x.h; r++) for (var c = 0; c < x.w; c++) { var v = x.g[r * x.w + c]; if (v) for (var n = 0; n < 8; n++) if (v & (128 >> n)) g.fillRect(x0 + c * 8 + n, y + r, 1, 1); } y += x.h; return; }
      var mx = x.s >> 4 ? 2 : 1, my = x.s & 1 ? 2 : 1, s = x.t.replace(/\s+$/, ''), pj = s.length * 12 * mx, px = x.a === 1 ? (lebar - pj) / 2 : x.a === 2 ? lebar - pj : 0;
      g.font = (x.b ? '800 ' : '500 ') + '20.5px "Struk Mono", ui-monospace, monospace'; for (var q = 0; q < s.length; q++) if (s[q] !== ' ') { g.save(); g.translate(px + (q + 0.5) * 12 * mx, y + 21 * my); g.scale(mx, my); g.fillText(s[q], 0, 0); g.restore(); }
      y += my === 2 ? 54 : 29;
    });
    var im = g.getImageData(0, 0, lebar, tinggi), p = im.data; for (i = 0; i < p.length; i += 4) { var hitam = p[i] < 150; p[i] = hitam ? 38 : 255; p[i + 1] = hitam ? 36 : 255; p[i + 2] = hitam ? 44 : 255; p[i + 3] = hitam ? 255 : 0; } g.putImageData(im, 0, 0);
    return cv;
  }

  // ---------- printer: kertas naik baris demi baris, lalu bisa disobek atau disimpan ----------
  function Printer(k) { this.k = k; this.rel = k.querySelector('.kertas-rel'); this.antre = 0; }
  Printer.prototype.sobek = function () { var s = this, lama = [].slice.call(this.rel.children); lama.forEach(function (x) { if (tenang) { x.remove(); return; } x.style.position = 'absolute'; x.style.bottom = '0'; x.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(26px,-50px) rotate(7deg)', opacity: 0 }], { duration: 420, easing: 'ease-in', fill: 'forwards' }).onfinish = function () { x.remove(); }; }); s.k.classList.remove('ada'); s.cv = null; };
  Printer.prototype.cetak = function (b, nama) {
    var s = this; return (d.fonts && d.fonts.load ? Promise.all([d.fonts.load('500 20px "Struk Mono"'), d.fonts.load('800 20px "Struk Mono"')]).catch(function () {}) : Promise.resolve()).then(function () {
      var cv = struk(b), kt = el('div', 'kertas'); if (s.rel.children.length) s.sobek(); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Hasil cetak ' + (nama || '')); kt.appendChild(cv); s.rel.appendChild(kt); s.cv = cv; s.k.classList.add('ada', 'jalan');
      var h = kt.offsetHeight, baris = Math.round(cv.height / 29), lama = tenang ? 1 : Math.min(3600, baris * 85); s.rel.scrollTop = 0;
      var an = kt.animate([{ marginBottom: -h + 'px' }, { marginBottom: '0px' }], { duration: lama, easing: 'steps(' + Math.max(2, baris) + ', end)' }); return an.finished.catch(function () {}).then(function () { s.k.classList.remove('jalan'); });
    });
  };
  Printer.prototype.simpan = function (nama) { if (!this.cv) return; var a = this.cv, m = 24, c = d.createElement('canvas'); c.width = a.width + m * 2; c.height = a.height + m * 2; var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(a, m, m); c.toBlob(function (b) { var x = el('a'); x.href = URL.createObjectURL(b); x.download = nama + '.png'; d.body.appendChild(x); x.click(); x.remove(); }); };

  // aplikasinya sudah siap: layar pembukanya hilang dan isinya tampil
  function sudahSiap(dd) { return !!(dd && dd.body && !dd.getElementById('boot') && dd.querySelector('#app button')); }

  // ---------- panggung ----------
  function Panggung(akar, o) {
    var s = this; o = o || {}; this.akar = akar; this.o = o; this.app = akar.getAttribute('data-app'); this.nama = akar.getAttribute('data-nama'); this.harga = akar.getAttribute('data-harga'); this.src = akar.getAttribute('data-src');
    this.layar = akar.querySelector('.layar'); this.printer = akar.querySelector('.printer') ? new Printer(akar.querySelector('.printer')) : null; this.main = 0;
    var b = this.layar.querySelector('.nyalakan'); if (b) b.addEventListener('click', function () { s.nyala(); });
    if (this.printer) this.printer.k.addEventListener('click', function (e) { var t = e.target.closest('[data-kertas]'); if (!t) return; if (t.getAttribute('data-kertas') === 'sobek') { s.printer.sobek(); if (o.tutupPrinter) o.tutupPrinter(); } else s.printer.simpan('struk-' + s.nama.toLowerCase()); });
    if (w.ResizeObserver) new ResizeObserver(function () { s.ukur(); }).observe(this.layar);
  }
  var P = Panggung.prototype;
  P.ukur = function () { if (!this.f || this.o.penuh) return; var r = this.layar.clientWidth / 390; this.f.style.width = '390px'; this.f.style.height = this.layar.clientHeight / r + 'px'; this.f.style.transform = 'scale(' + r + ')'; };
  P.nyala = function () {
    var s = this; if (this.siap) return this.siap; this.akar.classList.add('menyala'); hitung('coba-' + this.app);
    return this.siap = new Promise(function (ya, tidak) {
      var f = s.f = el('iframe'); f.title = s.nama + ', aplikasinya langsung'; f.setAttribute('allow', 'camera; clipboard-write'); f.addEventListener('load', function () { s.sambung(); }); f.src = s.src; s.layar.appendChild(f); s.ukur();
      var t0 = Date.now(); (function lihat() { var dd; try { dd = f.contentDocument; } catch (e) { return tidak(e); } if (sudahSiap(dd)) { s.akar.classList.add('hidup'); return ya(s); } if (Date.now() - t0 > 40000) { s.akar.classList.remove('menyala'); s.akar.classList.add('gagal'); return tidak(new Error('lama')); } setTimeout(lihat, 120); })();
    });
  };
  // mengembalikan data contoh (atau mulai dari toko kosong)
  P.ulang = function (kosong) { var s = this, W = this.f.contentWindow; this.siap = null; this.akar.classList.remove('hidup'); W.Coba.ulang(kosong); return this.siap = new Promise(function (ya) { setTimeout(function lihat() { var dd = s.dok(); if (sudahSiap(dd) && dd.__sambung) { s.akar.classList.add('hidup'); return ya(s); } setTimeout(lihat, 150); }, 900); }); };
  P.dok = function () { return this.f && this.f.contentDocument; };
  P.sambung = function () {
    var s = this, dd = this.dok(); if (!dd || dd.__sambung) return; dd.__sambung = 1;
    dd.addEventListener('coba:cetak', function (e) { if (s.o.bukaPrinter) s.o.bukaPrinter(); if (s.printer) s.printer.cetak(e.detail, s.nama); hitung('coba-cetak-' + s.app); });
    dd.addEventListener('coba:tautan', function (e) { s.tautan(e.detail); }); dd.addEventListener('coba:bagikan', function (e) { s.berkas(e.detail); });
    dd.addEventListener('coba:pesan', function (e) { s.catat(e.detail); }); dd.addEventListener('coba:keluar', function () { s.catat('Di HP, tombol ini menutup aplikasinya.'); });
    dd.addEventListener('pointerdown', function (e) { if (e.isTrusted) { s.disentuh = 1; if (s.main) s.henti('Contohnya dihentikan. Silakan lanjutkan sendiri.'); s.akar.classList.add('dipakai'); } }, true);
  };
  P.catat = function (t) { var c = this.akar.querySelector('.kabar'); if (!c) { c = el('p', 'kabar'); c.setAttribute('role', 'status'); this.layar.appendChild(c); } c.textContent = t; c.classList.add('tampak'); clearTimeout(this.jc); this.jc = setTimeout(function () { c.classList.remove('tampak'); }, 3600); };
  P.lembar = function (judul, isi, tombol) {
    var s = this, l = this.akar.querySelector('.lembar'); if (l) l.remove(); l = el('div', 'lembar'); l.setAttribute('role', 'dialog'); l.setAttribute('aria-label', judul); l.appendChild(el('b', '', judul)); l.appendChild(isi); var b = el('div', 'baris');
    tombol.concat([['Tutup', null]]).forEach(function (t, i) { var x = el('button', 'tb kecil' + (i === 0 && t[1] ? ' isi' : ''), t[0]); x.type = 'button'; x.addEventListener('click', function () { if (t[1]) t[1](); l.remove(); }); b.appendChild(x); }); l.appendChild(b); this.layar.appendChild(l); return l;
  };
  P.tautan = function (u) {
    var s = this, m = /^https:\/\/wa\.me\/(\d*)(?:\?text=(.*))?$/.exec(u);
    if (/^https:\/\/t\.me\//.test(u)) { var t = 'Halo, saya sudah mencoba ' + this.nama + ' di urusanku.id dan mau membeli versi penuhnya (' + this.harga + '). Kode perangkat saya: ', p = el('p', '', 'Kode aktivasi versi penuh dibeli dari pembuatnya lewat Telegram. Harganya ' + this.harga + ', sekali bayar untuk satu HP. Pasang dulu aplikasinya di HP Android, karena kode perangkatnya berbeda di tiap HP.'); this.lembar('Aktifkan ' + this.nama, p, [['Buka Telegram', function () { hitung('beli-' + s.app); w.open('https://t.me/Radit007x?text=' + encodeURIComponent(t), '_blank', 'noopener'); }]]); return; }
    if (m) { var teks = m[2] ? decodeURIComponent(m[2]) : '', b = el('div', 'gelembung', teks || 'Percakapan dengan pelanggan ini terbuka di WhatsApp.'); this.lembar(teks ? 'Pesan yang siap dikirim lewat WhatsApp' : 'Buka WhatsApp', b, teks ? [['Buka WhatsApp', function () { w.open('https://wa.me/?text=' + encodeURIComponent(teks), '_blank', 'noopener'); }]] : []); return; }
    if (/^tel:/.test(u)) this.catat('Di HP, tombol ini langsung menelepon.');
  };
  P.berkas = function (o) {
    var b = new Blob([o.isi], { type: o.mime || 'application/octet-stream' }), i = el('div', 'berkas'), kb = Math.max(1, Math.round(b.size / 1024)); i.appendChild(el('span', '', o.nama)); i.appendChild(el('small', '', kb + ' KB')); if (o.teks) i.appendChild(el('div', 'gelembung', o.teks));
    var f = null; try { f = new File([b], o.nama, { type: b.type }); } catch (e) { /* abaikan */ } var T = [['Unduh', function () { var a = el('a'); a.href = URL.createObjectURL(b); a.download = o.nama; d.body.appendChild(a); a.click(); a.remove(); }]];
    if (f && navigator.canShare && navigator.canShare({ files: [f] })) T.push(['Bagikan', function () { navigator.share({ files: [f], text: o.teks || undefined }).catch(function () {}); }]); this.lembar(o.wa ? 'Dikirim lewat WhatsApp bersama berkasnya' : 'Berkas siap dibagikan', i, T);
  };

  // ---------- contoh pemakaian: jari bayangan mengetuk aplikasi yang sebenarnya ----------
  P.henti = function (kabar) { this.main++; this.main = 0; this.akar.classList.remove('main'); var dd = this.dok(), j = dd && dd.getElementById('jari-contoh'); if (j) j.remove(); if (kabar) this.catat(kabar); if (this.saatHenti) { var f = this.saatHenti; this.saatHenti = null; f(); } };
  function kelihatan(x) { var r = x.getBoundingClientRect(); return r.width > 0 && r.height > 0; }
  function cari(dd, t) {
    var L = [].slice.call(dd.querySelectorAll('.sheet, [role=dialog]')).filter(kelihatan), a = L.length ? L[L.length - 1] : dd;
    if (t[0] === '=') return a.querySelector(t.slice(1)) || dd.querySelector(t.slice(1));
    // ~Nama: kolom isian yang labelnya berawalan "Nama"
    if (t[0] === '~') { var lb = [].slice.call(a.querySelectorAll('label')).filter(function (x) { var b = x.querySelector('.lb') || x.querySelector('span'); return b && kelihatan(x) && b.textContent.trim().indexOf(t.slice(1)) === 0; })[0]; return lb ? lb.querySelector('input,textarea') : null; }
    var pilih = function (r) { return [].slice.call(r.querySelectorAll('button, label, [role=button], a')).filter(function (x) { return kelihatan(x) && !x.disabled && x.innerText.replace(/\s+/g, ' ').trim().indexOf(t) >= 0; }).sort(function (x, y) { return x.innerText.length - y.innerText.length; })[0]; };
    return pilih(a) || (a !== dd ? pilih(dd) : null);
  }
  P.putar = function (S, saatLangkah) {
    var s = this; if (this.main) this.henti(); var lembar = this.akar.querySelector('.lembar'); if (lembar) lembar.remove();
    return this.nyala().then(function () {
      var no = s.main = Math.random() + 1, W = s.f.contentWindow, dd = s.dok(), hidup = function () { return s.main === no; }; s.akar.classList.add('main');
      for (var i = 0; i < 8; i++) { try { if (!W.__yansBack || !W.__yansBack()) break; } catch (e) { break; } }
      var j = dd.createElement('i'); j.id = 'jari-contoh'; j.style.cssText = 'position:fixed;left:-22px;top:-22px;width:44px;height:44px;border-radius:50%;z-index:99999;pointer-events:none;background:rgba(255,255,255,.45);border:3px solid rgba(20,20,40,.75);box-shadow:0 3px 14px rgba(0,0,0,.35);transition:transform .42s cubic-bezier(.4,.1,.2,1),opacity .3s;opacity:0;transform:translate(' + W.innerWidth / 2 + 'px,' + W.innerHeight * .8 + 'px)'; dd.body.appendChild(j);
      function ke(x) { var r = x.getBoundingClientRect(), px = r.left + r.width / 2, py = Math.min(W.innerHeight - 20, Math.max(16, r.top + r.height / 2)); j.style.opacity = 1; j.style.transform = 'translate(' + px + 'px,' + py + 'px)'; return T(tenang ? 60 : 470).then(function () { j.animate([{ boxShadow: '0 0 0 0 rgba(252,209,2,.95)' }, { boxShadow: '0 0 0 22px rgba(252,209,2,0)' }], { duration: 420 }); return T(130); }); }
      function tunggu(t, ms) { var t0 = Date.now(); return new Promise(function (ya) { (function l() { var x = cari(dd, t); if (x || Date.now() - t0 > (ms || 3500) || !hidup()) return ya(x); setTimeout(l, 90); })(); }); }
      function ketuk(t, ms) { return tunggu(t, ms).then(function (x) { if (!x) throw new Error('tidak ada: ' + t); if (!hidup()) return; var r = x.getBoundingClientRect(); if (r.top < 60 || r.bottom > W.innerHeight - 60) { x.scrollIntoView({ block: 'center' }); return T(200).then(function () { return ke(x); }).then(function () { if (hidup()) x.click(); }); } return ke(x).then(function () { if (hidup()) x.click(); }); }); }
      function diMenu(t) { return [].slice.call(dd.querySelectorAll('nav:not(.cats) button, aside button, .side button, .drawer button, .menu button')).filter(function (b) { var n = (b.innerText || '').replace(/\s+/g, ' ').trim() || b.getAttribute('aria-label') || b.title || ''; return kelihatan(b) && (n === t || n.indexOf(t + ' (') === 0); })[0]; }
      function menu(t) { var x = diMenu(t), tekan = function (y) { return ke(y).then(function () { if (hidup()) y.click(); }); }; if (x) return tekan(x); return (diMenu('Lainnya') ? tekan(diMenu('Lainnya')) : ketuk('=[aria-label="Buka menu"]')).then(function () { return T(420); }).then(function () { var y = diMenu(t); if (!y) throw new Error('menu tidak ada: ' + t); return tekan(y); }); }
      function isi(t, v) { return tunggu(t).then(function (x) { if (!x) throw new Error('tidak ada: ' + t); return ke(x).then(function () { var n = 0, set = Object.getOwnPropertyDescriptor((x.tagName === 'TEXTAREA' ? W.HTMLTextAreaElement : W.HTMLInputElement).prototype, 'value').set; return (function ketik() { if (!hidup() || n >= v.length) { x.dispatchEvent(new W.Event('change', { bubbles: true })); return; } n++; set.call(x, v.slice(0, n)); x.dispatchEvent(new W.InputEvent('input', { bubbles: true })); return T(tenang ? 5 : 75).then(ketik); })(); }); }); }
      var n = 0; return (function lanjut() {
        if (!hidup()) return false; if (n >= S.length) return true; var a = S[n]; if (saatLangkah) saatLangkah(n, S.length); n++;
        var p = a[0] === 'm' ? menu(a[1]) : a[0] === 'k' ? ketuk(a[1]) : a[0] === 'k?' ? tunggu(a[1], 500).then(function (x) { return x ? ketuk(a[1]) : null; }) : a[0] === 'i' ? isi(a[1], a[2]) : a[0] === 't' ? T(a[1]) : a[0] === 'g' ? tunggu(a[1]).then(function (x) { if (x) x.scrollBy({ top: a[2], behavior: 'smooth' }); return T(500); }) : Promise.resolve();
        return p.then(function () { return T(a[0] === 't' ? 0 : tenang ? 120 : 430); }).then(lanjut);
      })().then(function (ok) { if (hidup()) { s.main = 0; s.akar.classList.remove('main'); j.remove(); s.saatHenti = null; } return ok; }, function (e) { if (hidup()) s.henti(); s.lembar('Contoh ini butuh data awalnya', el('p', '', 'Datanya sudah berubah karena dicoba. Ulang data contohnya, lalu tonton lagi.'), [['Ulang data contoh', function () { s.ulang().then(function () { s.putar(S, saatLangkah); }); }]]); return e; });
    });
  };
  w.Panggung = Panggung; w.Panggung.struk = struk;
})();
