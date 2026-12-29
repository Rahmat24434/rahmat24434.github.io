/* Tombol suka, kolom komentar, dan catatan error untuk semua halaman urusanku.id.
   Dimuat oleh /alatku/assets/stat.js. Tampil di atas footer, di dalam Shadow DOM supaya gayanya tidak bercampur
   dengan aplikasinya. Yang dikirim hanya: pilihan suka, tulisan yang sengaja dikirim pengunjung, alamat halaman,
   dan pesan error teknis. Isi file dan isian formulir aplikasi tidak pernah ikut. */
(function () {
  'use strict';
  var ALAMAT = 'https://script.google.com/macros/s/AKfycbyxatUoM5xxk0IE5680m5nX-nSIeG5L8fJA-3bL7lEzKsxYkc8nQaVaeKMOF3EetdLf/exec';
  var w = window, d = document;
  if (w.__rPantau || !ALAMAT) return;
  w.__rPantau = true;
  try { if (w.self !== w.top) return; } catch (e) { return; }

  function jalur() {
    var c = d.querySelector('link[rel="canonical"][href]'), loc = location;
    if (c) { var a = d.createElement('a'); a.href = c.href; if (a.hostname === location.hostname) loc = a; }
    return loc.pathname || '/';
  }
  function judul() { return (d.title || '').replace(/\s+[|·]\s+[^|·]+$/, '').trim().slice(0, 110); }
  var HAL = jalur(), JUDUL = judul();

  function peramban() {
    var u = navigator.userAgent || '', m;
    var n = (m = /Edg\/(\d+)/.exec(u)) ? 'Edge ' + m[1] : (m = /SamsungBrowser\/(\d+)/.exec(u)) ? 'Samsung ' + m[1]
      : (m = /OPR\/(\d+)/.exec(u)) ? 'Opera ' + m[1] : (m = /Firefox\/(\d+)/.exec(u)) ? 'Firefox ' + m[1]
      : (m = /Chrome\/(\d+)/.exec(u)) ? 'Chrome ' + m[1] : (m = /Version\/(\d+).*Safari/.exec(u)) ? 'Safari ' + m[1] : 'lain';
    var s = /Android/.test(u) ? 'Android' : /iPhone|iPad/.test(u) ? 'iOS' : /Windows/.test(u) ? 'Windows' : /Mac OS/.test(u) ? 'Mac' : /Linux/.test(u) ? 'Linux' : 'lain';
    return n + ', ' + s;
  }
  function kirim(o) {
    // text/plain supaya tidak memicu preflight CORS
    return fetch(ALAMAT, { method: 'POST', body: JSON.stringify(o), credentials: 'omit', referrerPolicy: 'no-referrer' }).then(function (r) { return r.json(); });
  }
  w.__rKirim = kirim;

  /* ---------- error teknis ---------- */
  // termasuk skrip titipan dari browser di dalam aplikasi (WebViewJavascriptBridge dan sejenisnya), bukan milik situs ini
  var DIAM = /ResizeObserver loop|Script error\.?$|Failed to fetch|NetworkError|Load failed|network error|AbortError|NotAllowedError|The play\(\) request|Non-Error promise|Loading chunk|importScripts|disk I\/O|QuotaExceeded|extension|metaMask|WebViewJavascriptBridge|WeixinJSBridge|webkit\.messageHandlers|_AutofillCallbackHandler|__gCrWeb|zaloJSV2|ucbrowser/i;
  var sudah = {}, jumlah = 0;
  function rapikan(t) {
    return String(t || '').replace(/https?:\/\/[^\s)]+/g, function (u) { return u.split(/[?#]/)[0].replace(location.origin, ''); })
      .replace(/(["'`])(?:(?!\1).){25,}\1/g, '$1…$1').replace(/\d{5,}/g, '#').slice(0, 200);
  }
  function catat(g) {
    var pesan = rapikan(g.m), lok = rapikan(g.l);
    if (!pesan || DIAM.test(pesan) || /-extension:/.test(g.l || '') || jumlah >= 3 || sudah[pesan]) return;
    sudah[pesan] = 1; jumlah++;
    kirim({ a: 'galat', h: HAL, m: pesan, l: lok, b: peramban() }).catch(function () { /* abaikan */ });
  }
  function lokasi(e) {
    var baris = String(e && e.stack || '').split('\n').filter(function (x) { return x.indexOf(location.origin) >= 0; })[0] || '';
    return baris.replace(/^\s*at\s+/, '').replace(location.origin, '').replace(/\?v=[\w]+/g, '');
  }
  (w.__rGalat || []).forEach(catat);
  w.__rGalat = { push: catat };
  var asli = console.error;
  console.error = function () {
    for (var i = 0; i < arguments.length; i++) if (arguments[i] instanceof Error) { catat({ m: arguments[i].name + ': ' + arguments[i].message, l: lokasi(arguments[i]) }); break; }
    return asli.apply(console, arguments);
  };

  /* ---------- tombol suka dan kolom komentar ---------- */
  if (/layar-masjid|\/admin\//.test(location.pathname)) return;
  var KUNCI = 'masukan:' + HAL;
  function ambil() { try { return +localStorage.getItem(KUNCI) || 0; } catch (e) { return 0; } }
  function simpan(v) { try { localStorage.setItem(KUNCI, String(v)); } catch (e) { /* abaikan */ } }

  var CSS = ':host{all:initial;display:block;color:inherit;font-family:inherit;font-size:16px;line-height:1.5;clear:both}' +
    '@media print{:host{display:none!important}}' +
    '*{box-sizing:border-box}' +
    '.kotak{max-width:760px;margin:36px auto 28px;padding:20px 18px 0;border-top:1px solid color-mix(in srgb,currentColor 18%,transparent)}' +
    '.baris{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px}' +
    'p{margin:0}.tanya{font-weight:700;margin-right:auto;min-width:220px;flex:1 1 220px}' +
    'button,input,textarea{font:inherit;color:inherit}' +
    'button{cursor:pointer}' +
    '.tb{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:8px 16px;border-radius:999px;border:1.5px solid color-mix(in srgb,currentColor 34%,transparent);background:transparent;font-weight:600}' +
    '.tb:hover{border-color:currentColor}.tb[aria-pressed="true"]{background:#ffe14a;border-color:#ffe14a;color:#12152b}' +
    '.tb svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linejoin:round;stroke-linecap:round}' +
    '.tb.polos{border-color:transparent;padding:8px 6px;text-decoration:underline;text-underline-offset:.2em;text-decoration-thickness:1px}' +
    ':focus-visible{outline:3px solid #6d74ff;outline-offset:2px}' +
    '.status{margin-top:12px;font-weight:600}.status:empty{display:none}' +
    'form{margin-top:16px;display:grid;gap:12px}form[hidden]{display:none}' +
    'fieldset{border:0;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:8px}legend{padding:0;margin-bottom:8px;font-weight:600}' +
    '.pil{position:relative}.pil input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}' +
    '.pil span{display:block;padding:9px 14px;border-radius:10px;border:1.5px solid color-mix(in srgb,currentColor 28%,transparent);font-weight:600;font-size:15px}' +
    '.pil input:checked+span{background:#ffe14a;border-color:#ffe14a;color:#12152b}.pil input:focus-visible+span{outline:3px solid #6d74ff;outline-offset:2px}' +
    'label.lb{display:grid;gap:6px;font-weight:600}' +
    'textarea,input[type=text]{width:100%;font-weight:400;padding:11px 13px;border-radius:12px;border:1.5px solid color-mix(in srgb,currentColor 34%,transparent);background:rgba(255,255,255,.8)}.gelap textarea,.gelap input[type=text]{background:rgba(255,255,255,.07)}' +
    'textarea{min-height:104px;resize:vertical}' +
    '::placeholder{color:currentColor;opacity:.6}' +
    '.kecil{font-size:14px;opacity:.78}.jebak{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}' +
    '.kirim{justify-self:start;min-height:46px;padding:10px 22px;border-radius:12px;border:0;background:#12152b;color:#fff;font-weight:700}' +
    '@media (prefers-color-scheme:dark){.gelap .kirim{background:#fff;color:#12152b}}' +
    '.kirim:disabled{opacity:.6;cursor:progress}' +
    '@media (max-width:520px){.kotak{padding:18px 16px 0}.tanya{flex-basis:100%}}';
  var JEMPOL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10.5 11 3c1.7 0 2.8 1.2 2.6 2.9L13 9.5h5.2a2.3 2.3 0 0 1 2.2 2.8l-1.3 6a2.6 2.6 0 0 1-2.5 2H7z"/><path d="M3.5 10.5H7v9.8H3.5z"/></svg>';

  function el(t, a, isi) {
    var n = d.createElement(t);
    if (a) Object.keys(a).forEach(function (k) { if (k === 'teks') n.textContent = a[k]; else if (k === 'html') n.innerHTML = a[k]; else if (a[k] != null) n.setAttribute(k, a[k]); });
    (isi || []).forEach(function (x) { n.appendChild(x); });
    return n;
  }

  function pasang() {
    var kakis = d.querySelectorAll('body footer'), kaki = kakis[kakis.length - 1];
    if (!kaki || !kaki.offsetParent && getComputedStyle(kaki).position !== 'fixed' || !Element.prototype.attachShadow) return;
    var wadah = el('div', { id: 'masukan' });
    var akar = wadah.attachShadow({ mode: 'open' });
    var pilih = ambil(), depan = HAL === '/';

    var suka = el('button', { type: 'button', class: 'tb', 'aria-pressed': String(pilih === 1), html: JEMPOL + '<span>Suka</span>' });
    var belum = el('button', { type: 'button', class: 'tb', 'aria-pressed': String(pilih === -1), html: JEMPOL.replace('<svg ', '<svg style="transform:scaleY(-1)" ') + '<span>Belum</span>' });
    var buka = el('button', { type: 'button', class: 'tb polos', 'aria-expanded': 'false', teks: 'Komentar atau minta alat baru' });
    var status = el('p', { class: 'status', role: 'status', 'aria-live': 'polite' });

    var pil = [['komentar', 'Komentar'], ['error', 'Ada error'], ['usul', 'Minta alat baru']].map(function (x, i) {
      var r = el('input', { type: 'radio', name: 'j', value: x[0] });
      r.checked = i === 0;
      return el('label', { class: 'pil' }, [r, el('span', { teks: x[1] })]);
    });
    var isi = el('textarea', { name: 'i', maxlength: '1500', required: '' });
    var kontak = el('input', { type: 'text', name: 'k', maxlength: '120', autocomplete: 'off', placeholder: 'Boleh dikosongkan' });
    var jebak = el('input', { type: 'text', name: 'w', tabindex: '-1', autocomplete: 'off' });
    var tombol = el('button', { type: 'submit', class: 'kirim', teks: 'Kirim' });
    var labelIsi = el('span', { teks: 'Tulis di sini' });
    var form = el('form', { hidden: '', novalidate: '' }, [
      el('fieldset', null, [el('legend', { teks: 'Tentang apa?' })].concat(pil)),
      el('label', { class: 'lb' }, [labelIsi, isi]),
      el('label', { class: 'lb' }, [el('span', { teks: 'Email atau WhatsApp, kalau mau dibalas' }), kontak]),
      el('div', { class: 'jebak', 'aria-hidden': 'true' }, [jebak]),
      tombol,
      el('p', { class: 'kecil', teks: 'Dibaca langsung oleh pembuat situs. Jangan tulis kata sandi, NIK, atau nomor rekening.' })
    ]);
    var CONTOH = { komentar: 'Misalnya: tolong ukuran hurufnya dibesarkan.', error: 'Apa yang terjadi, dan file atau tombol apa yang dipakai?', usul: 'Alat apa yang kamu butuhkan, dan dipakai untuk apa?' };
    function jenis() { var c = pil.map(function (p) { return p.firstChild; }).filter(function (r) { return r.checked; })[0]; return c ? c.value : 'komentar'; }
    function contoh() { isi.placeholder = CONTOH[jenis()]; }
    form.addEventListener('change', contoh); contoh();

    function tampil(on, j, fokus) {
      form.hidden = !on;
      buka.setAttribute('aria-expanded', String(on));
      if (j) pil.forEach(function (p) { p.firstChild.checked = p.firstChild.value === j; });
      contoh();
      if (on && fokus !== false) isi.focus();
    }
    function vote(v) {
      if (pilih === v) return;
      var lama = pilih;
      pilih = v; simpan(v);
      suka.setAttribute('aria-pressed', String(v === 1)); belum.setAttribute('aria-pressed', String(v === -1));
      status.textContent = v === 1 ? 'Terima kasih!' : 'Terima kasih. Bagian mana yang perlu diperbaiki?';
      if (v === -1) tampil(true, 'komentar');
      kirim({ a: 'suka', h: HAL, v: v, s: lama }).then(function (r) {
        if (r && r.ok && v === 1 && r.suka > 1) status.textContent = 'Terima kasih! ' + r.suka.toLocaleString('id-ID') + ' orang suka halaman ini.';
      }).catch(function () { /* tetap tersimpan di perangkat */ });
    }
    suka.addEventListener('click', function () { vote(1); });
    belum.addEventListener('click', function () { vote(-1); });
    buka.addEventListener('click', function () { tampil(form.hidden); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var t = isi.value.trim();
      if (t.length < 3) { status.textContent = 'Tulis dulu masukannya, baru dikirim.'; isi.focus(); return; }
      tombol.disabled = true; tombol.textContent = 'Mengirim';
      kirim({ a: 'tulis', j: jenis(), i: t, k: kontak.value.trim(), w: jebak.value, h: HAL, t: JUDUL, p: peramban() }).then(function (r) {
        if (!r || !r.ok) throw new Error('tolak:' + (r && r.pesan || ''));
        status.textContent = 'Terkirim. Terima kasih, masukanmu dibaca langsung oleh pembuat situs.';
        isi.value = ''; tampil(false);
      }).catch(function (err) {
        var m = /^tolak:(.+)/.exec(err && err.message || '');
        status.textContent = m ? m[1] : 'Belum terkirim. Periksa koneksi internetmu, lalu tekan Kirim lagi.';
      }).then(function () { tombol.disabled = false; tombol.textContent = 'Kirim'; });
    });

    // sisipan mengikuti warna tulisan induknya, bukan warna footer (footer bisa berlatar gelap)
    var g = getComputedStyle(kaki.parentNode === d.body ? d.body : kaki.parentNode);
    var terang = /^rgba?\((\d+), (\d+), (\d+)/.exec(g.color);
    var gelap = terang && (+terang[1] * 0.299 + +terang[2] * 0.587 + +terang[3] * 0.114) > 140;
    var kotak = el('section', { class: 'kotak' + (gelap ? ' gelap' : ''), 'aria-label': 'Masukan' }, [
      el('div', { class: 'baris' }, [el('p', { class: 'tanya', teks: depan ? 'Suka dengan Urusanku?' : 'Apakah halaman ini membantu?' }), suka, belum, buka]), status, form]);
    akar.appendChild(el('style', { teks: CSS }));
    akar.appendChild(kotak);
    wadah.style.color = g.color;
    kaki.parentNode.insertBefore(wadah, kaki);
    // dipakai tombol "Minta dibuatkan" di pencarian halaman depan
    w.__rMasukan = function (j, t) { tampil(true, j); if (t) isi.value = t; wadah.scrollIntoView({ block: 'center' }); isi.focus(); };
  }
  if (d.body) pasang(); else d.addEventListener('DOMContentLoaded', pasang);
})();
