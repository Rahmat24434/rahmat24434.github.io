/* Pembaca buku. Teks diambil per bab: buku dunia dari repo Standard Ebooks (lewat jsDelivr, cadangannya GitHub), buku Indonesia dari API Wikisumber. */
(function () {
  'use strict';
  var d = document, w = window, U = w.Cabang, $ = U.q, $$ = U.qa, akar = d.documentElement, q = new URLSearchParams(location.search);
  var teks = $('#teks'), panel = $('#panel'), antar = $('#antar'), K = q.get('b'), WS = q.get('w'), S = null, SIMPAN = 'buku-isi';
  var IK = {}; ['play', 'pause', 'skip-back', 'skip-forward', 'x', 'check', 'trash-2'].forEach(function (n) { var s = d.getElementById('ik-' + n); IK[n] = '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">' + (s ? s.innerHTML : '') + '</svg>'; });
  function el(t, a, isi) { var n = d.createElement(t); Object.keys(a || {}).forEach(function (k) { if (k === 'teks') n.textContent = a[k]; else if (k === 'html') n.innerHTML = a[k]; else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), a[k]); else if (a[k] != null && a[k] !== false) n.setAttribute(k, a[k] === true ? '' : a[k]); }); (isi || []).forEach(function (x) { if (x) n.appendChild(x); }); return n; }

  /* ---------- tampilan, memakai pilihan yang sama dengan Ruang Baca ---------- */
  var A = Object.assign({ uk: 19, jb: 1.75, huruf: 'literata', tema: 'auto' }, U.muat('baca-tampilan', {})), J = U.muat('buku-tampilan', {});
  function terap() {
    akar.style.setProperty('--uk', A.uk / 16 + 'rem'); akar.style.setProperty('--jb', A.jb); akar.style.setProperty('--lb', (J.lebar || 42) + 'rem');
    if (A.huruf === 'literata') akar.removeAttribute('data-huruf'); else akar.setAttribute('data-huruf', A.huruf);
    if (A.tema === 'auto') akar.removeAttribute('data-tema'); else akar.setAttribute('data-tema', A.tema);
    akar.setAttribute('data-jarak', J.jarak ? 'ya' : 'tidak'); U.simpan('baca-tampilan', A); U.simpan('buku-tampilan', J);
  }
  terap();
  var bc = $('#bc'), meja = $('#meja'), bk = $('#bk'), DT = {}, B = null, WR = null;
  function modeBuku() { return J.mode !== 'gulir' && !!w.Balik; }

  /* ---------- jaringan: simpanan perangkat dulu, lalu internet ---------- */
  function gudang() { return w.caches ? caches.open(SIMPAN).catch(function () { return null; }) : Promise.resolve(null); }
  function ambil(url, cadangan) {
    return gudang().then(function (g) { return g ? g.match(url) : null; }).then(function (r) {
      if (r) return r;
      return fetch(url).then(function (x) { if (!x.ok) throw new Error(x.status); return x; }).catch(function (e) { if (!cadangan) throw e; return fetch(cadangan).then(function (x) { if (!x.ok) throw new Error(x.status); return x; }); });
    });
  }
  function teksDari(url, cad) { return ambil(url, cad).then(function (r) { return r.text(); }); }

  /* ---------- sumber 1: Standard Ebooks ---------- */
  var ISTILAH = { Chapter: 'Bab', Part: 'Bagian', Book: 'Buku', Act: 'Babak', Scene: 'Adegan', Volume: 'Jilid', Letter: 'Surat', Canto: 'Pupuh', Preface: 'Prakata', Foreword: 'Kata pengantar', Introduction: 'Pendahuluan', Prologue: 'Prolog', Epilogue: 'Epilog', Dedication: 'Persembahan', Epigraph: 'Kutipan pembuka', Endnotes: 'Catatan akhir', Conclusion: 'Penutup', Appendix: 'Lampiran', Afterword: 'Kata penutup', Section: 'Bagian' };
  function indo(t) { t = t.replace(/[\u2060\u200a]/g, '').trim(); if (/^[IVXLCDM]+$/.test(t)) return 'Bab ' + t; var m = /^([A-Z][a-z]+)( [IVXLCDM\d]+)?(?=$|[:.])/.exec(t); return m && ISTILAH[m[1]] ? ISTILAH[m[1]] + (m[2] || '') + t.slice(m[0].length) : t; }
  function SE(repo) {
    var a = 'https://cdn.jsdelivr.net/gh/standardebooks/' + repo + '@master/src/epub/', b = 'https://raw.githubusercontent.com/standardebooks/' + repo + '/master/src/epub/', o = { bhs: 'en', dasar: a, dasar2: b };
    o.berkas = function (p) { return teksDari(a + p, b + p); };
    o.isi = function () {
      return o.berkas('toc.xhtml').then(function (t) {
        var x = new DOMParser().parseFromString(t, 'application/xhtml+xml'), nav = x.getElementById('toc'), l = [];
        (function jalan(ol, dl) { Array.prototype.forEach.call(ol.children, function (li) { var a = li.querySelector('a'), sub = Array.prototype.filter.call(li.children, function (c) { return c.localName === 'ol'; }); l.push({ d: dl, j: indo(a.textContent.replace(/\s+/g, ' ')), u: a.getAttribute('href').replace('text/', ''), g: sub.length > 0 }); sub.forEach(function (s) { jalan(s, dl + 1); }); }); })(nav.querySelector('ol'), 0);
        l = l.filter(function (x) { return !/^(titlepage|imprint|halftitlepage|colophon|uncopyright|endnotes|loi)\.xhtml/.test(x.u); });
        var m = Math.min.apply(null, l.map(function (x) { return x.d; })); l.forEach(function (x) { x.d -= m; });
        return l;
      });
    };
    o.gaya = function () {
      return o.berkas('css/local.css').then(function (c) {
        c = c.replace(/@charset[^;]+;|@namespace[^;]+;/g, '').replace(/epub\|type/g, 'data-t').replace(/\bbody\b/g, '&');
        d.head.appendChild(el('style', { teks: '.bacaan-b{' + c + '}' }));
      }).catch(function () { /* tanpa gaya khusus pun terbaca */ });
    };
    o.bab = function (u) {
      return o.berkas('text/' + u).then(function (t) {
        var x = new DOMParser().parseFromString(t, 'application/xhtml+xml'), b = x.querySelector('body'); if (!b) throw new Error('isi');
        return bersihSE(b, o);
      });
    };
    o.semua = function () { return o.berkas('content.opf').then(function (t) { var x = new DOMParser().parseFromString(t, 'application/xml'); return Array.prototype.map.call(x.getElementsByTagName('item'), function (i) { return { u: i.getAttribute('href'), t: i.getAttribute('media-type'), id: i.getAttribute('id'), p: i.getAttribute('properties') || '' }; }); }); };
    return o;
  }
  function bersihSE(b, o) {
    var f = d.createDocumentFragment();
    Array.prototype.slice.call(b.querySelectorAll('script,style,link,iframe,object')).forEach(function (n) { n.remove(); });
    Array.prototype.forEach.call(b.querySelectorAll('*'), function (n) {
      var t = n.getAttributeNS('http://www.idpf.org/2007/ops', 'type'); if (t) { n.removeAttributeNS('http://www.idpf.org/2007/ops', 'type'); n.setAttribute('data-t', t); }
      Array.prototype.slice.call(n.attributes).forEach(function (a) { if (/^on/i.test(a.name)) n.removeAttribute(a.name); });
      var l = n.getAttribute('xml:lang'); if (l) { n.removeAttribute('xml:lang'); n.setAttribute('lang', l); }
      if (n.localName === 'img') { var s = n.getAttribute('src') || ''; if (!/^https?:/.test(s)) n.setAttribute('src', o.dasar + s.replace(/^(\.\.\/)+/, '')); n.setAttribute('loading', 'lazy'); if (/black-on-transparent/.test(t || '')) n.setAttribute('data-hitam', ''); }
      if (n.localName === 'a') {
        var h = n.getAttribute('href') || '';
        if (/endnotes\.xhtml#/.test(h) && /noteref/.test(t || '')) { var k = b.ownerDocument.createElementNS('http://www.w3.org/1999/xhtml', 'button'); k.setAttribute('type', 'button'); k.setAttribute('class', 'cat'); k.setAttribute('data-cat', h.split('#')[1]); k.setAttribute('aria-label', 'Catatan ' + n.textContent); k.textContent = n.textContent; n.parentNode.replaceChild(k, n); }
        else if (/^[\w./-]+\.xhtml/.test(h)) { n.setAttribute('data-ke', h.replace(/^.*\//, '')); n.setAttribute('href', '?b=' + K + '&h=' + encodeURIComponent(h.replace(/^.*\//, ''))); }
        else if (/^https?:/.test(h)) { n.setAttribute('target', '_blank'); n.setAttribute('rel', 'noopener'); }
      }
    });
    Array.prototype.slice.call(b.childNodes).forEach(function (n) { f.appendChild(d.importNode(n, true)); });
    return f;
  }

  /* ---------- sumber 2: Wikisumber bahasa Indonesia ---------- */
  function wiki(p) { var s = 'https://id.wikisource.org/w/api.php?' + new URLSearchParams(Object.assign({ origin: '*', format: 'json', formatversion: '2' }, p)); return ambil(s).then(function (r) { return r.json(); }); }
  function WSrc(jd, jenis) {
    var o = { bhs: 'id', ws: true, jd: jd };
    function ambilHal(t) { return wiki({ action: 'parse', page: t, prop: 'text', disablelimitreport: '1', disableeditsection: '1', redirects: '1' }).then(function (j) { if (!j.parse) throw new Error('404'); return { t: j.parse.title, d: new DOMParser().parseFromString(j.parse.text, 'text/html').body }; }); }
    o.alamat = function (t) { return 'https://id.wikisource.org/w/api.php?' + new URLSearchParams({ origin: '*', format: 'json', formatversion: '2', action: 'parse', page: t, prop: 'text', disablelimitreport: '1', disableeditsection: '1', redirects: '1' }); };
    o.isi = function () {
      return ambilHal(jd).then(function (m) {
        o.utama = m; var l = [], ada = {}, awal = m.t + '/', B = buang(m.d.cloneNode(true));
        function cari(r, sub) { Array.prototype.forEach.call(r.querySelectorAll('a[href^="/wiki/"]'), function (a) { var h = decodeURIComponent(a.getAttribute('href').slice(6).split('#')[0]).replace(/_/g, ' '); if (ada[h] || h === m.t) return; if (sub ? h.indexOf(awal) === 0 : !/^[A-Z][\w ]+:/.test(h) && !a.classList.contains('new') && a.closest('li,td,p,dd')) { ada[h] = 1; var n = sub ? h.slice(awal.length) : h.replace(/ \([^)]+\)$/, ''), x = a.textContent.replace(/\s+/g, ' ').trim(); l.push({ d: 0, j: x.length > 2 && x.length < 90 && !/^\d+$/.test(x) ? x : n.split('/').pop(), u: h }); } }); }
        if (jenis !== 'T') { cari(B, true); cari(m.d, true); if (!l.length && B.textContent.split(/\s+/).length < 900) cari(B, false); }
        var kt = B.textContent.replace(/\s+/g, ' ').trim().split(' ').length;
        if (!l.length || (jenis === 'S' && kt > 260)) l.unshift({ d: 0, j: l.length ? 'Halaman depan' : 'Isi buku', u: m.t });
        return l;
      });
    };
    o.gaya = function () { return Promise.resolve(); };
    o.bab = function (u) { return (o.utama && o.utama.t === u ? Promise.resolve(o.utama) : ambilHal(u)).then(function (m) { var b = rapikanWS(buang(m.d.cloneNode(true))), f = d.createDocumentFragment(); if (S && S.ejaan) gantiEjaan(b); Array.prototype.slice.call(b.childNodes).forEach(function (n) { f.appendChild(d.importNode(n, true)); }); return f; }); };
    return o;
  }
  function buang(b) { Array.prototype.slice.call(b.querySelectorAll('style,script,link,.ws-noexport,#headerContainer,.headertemplate,.mw-editsection,.noprint,.plainSister,.licenseContainer,.licensetpl,#ws-data,.pagenum,.catlinks,.mw-empty-elt,.reference-text .mw-cite-backlink,.ambox,.tmbox')).forEach(function (n) { n.remove(); }); return b; }
  function rapikanWS(b) {
    Array.prototype.slice.call(b.querySelectorAll('a')).forEach(function (a) { if (a.querySelector('img')) { a.replaceWith.apply(a, Array.prototype.slice.call(a.childNodes)); return; } if (!/^#cite/.test(a.getAttribute('href') || '')) a.replaceWith.apply(a, Array.prototype.slice.call(a.childNodes)); else a.removeAttribute('href'); });
    Array.prototype.forEach.call(b.querySelectorAll('*'), function (n) {
      Array.prototype.slice.call(n.attributes).forEach(function (x) { if (/^on/i.test(x.name) || /^(bgcolor|width|height|color|face|data-mw.*|srcset)$/i.test(x.name) && n.localName !== 'img') n.removeAttribute(x.name); });
      if (n.style && n.getAttribute('style')) { var r = n.style.textAlign, i = n.style.fontStyle, k = n.style.marginLeft; n.removeAttribute('style'); if (r) n.style.textAlign = r; if (i) n.style.fontStyle = i; if (/em$/.test(k)) n.style.marginLeft = Math.min(4, parseFloat(k)) + 'em'; }
      if (n.localName === 'img') { var s = n.getAttribute('src') || ''; if (s.slice(0, 2) === '//') n.setAttribute('src', 'https:' + s); n.setAttribute('loading', 'lazy'); }
      if (n.localName === 'font') n.removeAttribute('size');
    });
    return b;
  }
  /* ejaan lama ke ejaan sekarang: Van Ophuijsen dan Soewandi */
  function ejaan(t) {
    return t.replace(/\b[\wÀ-ÿ'’-]+\b/g, function (k) {
      if (/^[A-Z.]+$/.test(k) && k.length < 4) return k;
      var b = /^[A-ZÀ-Þ]{2,}/.test(k), s = k;
      s = s.replace(/tj/g, 'c').replace(/T[jJ]/g, 'C').replace(/dj/g, '\u0001').replace(/D[jJ]/g, '\u0002').replace(/nj/g, 'ny').replace(/N[jJ]/g, b ? 'NY' : 'Ny').replace(/sj/g, 'sy').replace(/S[jJ]/g, b ? 'SY' : 'Sy').replace(/j/g, 'y').replace(/J/g, 'Y').replace(/\u0001/g, 'j').replace(/\u0002/g, 'J').replace(/oe/g, 'u').replace(/O[eE]/g, 'U').replace(/ch/g, 'kh').replace(/C[hH]/g, b ? 'KH' : 'Kh').replace(/[éèê]/g, 'e');
      return s;
    }).replace(/([A-Za-z]+)[²2](?=\W|$|nya\b|an\b)/g, function (m, a) { return a + '-' + a.toLowerCase(); });
  }
  function gantiEjaan(b) { var j = d.createTreeWalker(b, NodeFilter.SHOW_TEXT), n; while ((n = j.nextNode())) n.data = ejaan(n.data); }
  w.ejaanBaru = ejaan;

  /* ---------- posisi ---------- */
  function rakTulis(f) { if (!K) return; var r = U.muat('buku-rak', { b: {}, s: {} }); r.b[K] = Object.assign(r.b[K] || {}, f, { t: Date.now() }); U.simpan('buku-rak', r); }
  function rakAmbil() { return K ? (U.muat('buku-rak', { b: {} }).b || {})[K] : null; }
  var BLOK = 'p,li,tr,h2,h3,h4,h5,figure,pre,dd';
  function blok() { return $$(BLOK, teks).filter(function (n) { return !n.closest('.tamat,.hj,.gb') && !(n.classList && n.classList.contains('tj')); }); }
  function atasPx() { return $('.bc-atas').offsetHeight + 8; }
  var jeda, kunci = 0;
  function gerak() {
    if (!S || S.sibuk || B.aktif) return; var h = akar.scrollHeight - innerHeight, f = h > 4 ? Math.min(1, scrollY / h) : 1; $('#bc-maju').style.width = ((S.i + f) / S.h.length * 100).toFixed(2) + '%';
    clearTimeout(jeda); jeda = setTimeout(function () { simpanPos(f); }, 500);
  }
  function simpanPos(f) {
    if (!S || S.sibuk) return; if (B.aktif) { posBuku(); return; } var a = atasPx(), l = blok(), n = 0; for (; n < l.length; n++) if (l[n].getBoundingClientRect().bottom > a) break;
    if (f == null) { var h = akar.scrollHeight - innerHeight; f = h > 4 ? Math.min(1, scrollY / h) : 1; }
    var x = { h: S.h[S.i], p: n, m: Math.min(1, (S.i + f) / S.h.length) }; if (S.i === S.h.length - 1 && f > .985) x.tamat = true; rakTulis(x);
  }
  addEventListener('scroll', gerak, { passive: true }); addEventListener('pagehide', function () { simpanPos(); });

  /* ---------- buka bab ---------- */
  function buka(i, o) {
    o = o || {}; var no = ++kunci; S.sibuk = true; suara.henti(true); tutupPanel();
    S.i = Math.max(0, Math.min(S.h.length - 1, i)); var u = S.h[S.i], jdl = judulDi(u);
    $('#bc-bab').textContent = jdl; d.title = jdl + ' - ' + S.jd; if (!B.aktif) teks.innerHTML = '<p class="tunggu">Mengambil ' + U.aman(jdl) + '</p>'; antar.hidden = true; if (!o.diam) scrollTo(0, 0);
    if (K && !o.riwayat) history.replaceState(null, '', '?b=' + K + '&h=' + encodeURIComponent(u));
    return ambilBab(S.i).then(function (f) {
      if (no !== kunci) return; teks.textContent = ''; teks.classList.toggle('ws', !!S.s.ws); teks.lang = S.tj === 'id' ? 'id' : S.bhs; teks.appendChild(f);
      if (!teks.textContent.trim() && !$('img', teks)) teks.innerHTML = '<p>Halaman ini hanya berisi judul bagian. Lanjut ke bab berikutnya.</p>';
      $('#b-mundur').hidden = S.i === 0; var a = S.i === S.h.length - 1; $('#b-maju').hidden = a; antar.hidden = false; tutupTamat(); if (a) kartuTamat();
      return siapkanBab(u).then(function () { if (no !== kunci) return; S.sibuk = false;
      var ke = o.id ? d.getElementById(o.id) : o.p ? blok()[o.p] : null;
      if (B.aktif) { var jk = o.akhir ? { akhir: true } : o.hal != null ? { hal: o.hal } : ke && !o.id && o.q ? diHuruf(ke, o.q) : ke ? { n: ke } : null; B.tata(jk); S.jk = jk; } else (d.fonts && d.fonts.ready || Promise.resolve()).then(function () { if (ke) scrollTo(0, ke.getBoundingClientRect().top + scrollY - atasPx() - 6); gerak(); });
      if (S.tj) terjemahBab(); if (!B.aktif) rakTulis({ h: u, p: o.p || 0, m: (S.i) / S.h.length }); [S.i + 1, S.i - 1].forEach(function (x) { if (S.h[x]) setTimeout(function () { if (no === kunci) ambilBab(x, true).catch(function () { /* nanti saja */ }); }, B.aktif ? 300 : 2500); });
      if (o.suara) suara.mulai(0); U.hitung('buku bab'); });
    }).catch(function (e) { if (no === kunci) galat(e, i, o); });
  }
  function galat(e, i, o) {
    S.sibuk = false; if (B.aktif) { bukaSampul(); } teks.innerHTML = ''; var luring = navigator.onLine === false;
    teks.appendChild(el('div', { class: 'kosong' }, [el('p', { html: '<b>' + (luring ? 'Kamu sedang tanpa internet.' : 'Bab ini belum bisa diambil.') + '</b>' }), el('p', { teks: luring ? 'Bab ini belum disimpan di perangkatmu. Sambungkan internet, lalu coba lagi.' : 'Tempat penyimpanan bukunya sedang sibuk atau sambunganmu terputus. Tunggu sebentar, lalu coba lagi.' }), el('p', {}, [el('button', { type: 'button', class: 'tb isi', teks: 'Coba lagi', onclick: function () { buka(i, o); } })])])); if (B.aktif) B.tata();
  }
  function judulDi(u) { for (var i = 0; i < S.l.length; i++) if (S.l[i].u.split('#')[0] === u) { var x = S.l[i]; if (!x.g && x.d > 0) for (var j = i - 1; j >= 0; j--) if (S.l[j].d < x.d) return S.l[j].g ? S.l[j].j + ', ' + x.j : x.j; return x.j; } return u; }
  function tutupTamat() { var t = $('.tamat'); if (t) t.remove(); }
  function kartuTamat() { var x = el('section', { class: 'tamat', html: '<h2>Tamat</h2><p>Kamu sampai di akhir ' + U.aman(S.jd) + '.</p><div class="baris"><a class="tb isi" href="/buku/#kategori">Pilih buku berikutnya</a><a class="tb" href="/buku/rak/">Buka rak saya</a></div>', translate: 'no' }); if (B.aktif) teks.appendChild(x); else antar.insertAdjacentElement('beforebegin', x); }

  /* ---------- mode buku: halaman yang dibalik ---------- */
  var siap = {};
  function ambilBab(i, simpan) { if (!simpan) tugas++; var u = S.h[i], p = siap[u] || S.s.bab(u).then(function (f) { return siapkanT(f, simpan ? 60 : 14); }); delete siap[u]; if (simpan) { siap[u] = p; p.catch(function () { delete siap[u]; }); } return p; }
  function kataBab(i) { return (DT.kt || {})[S.h[i]] || 0; }
  function tinggal(i) { if (S.hl[i]) return S.hl[i]; var k = kataBab(i); return k && S.kph ? Math.max(1, Math.round(k / S.kph)) : S.rt || 1; }
  function awalBab(i) { var n = 0, a = 0; for (; a < i; a++) { n += tinggal(a); if (B.dua && n % 2) n++; } return n; }
  function jmlHal() { var n = awalBab(S.h.length - 1); return n + tinggal(S.h.length - 1); }
  function diHuruf(n, q) { var j = d.createTreeWalker(n, NodeFilter.SHOW_TEXT), t; while ((t = j.nextNode())) { if (q < t.data.length) return { t: t, o: q, n: n }; q -= t.data.length; } return { n: n }; }
  function posBuku() {
    if (!S || S.sibuk || B.tutup) return; var j = B.jangkar(), l = blok(), n = -1, q = 0; if (!j.t && !j.n) return; var e = j.t ? j.t.parentElement : j.n; for (var i = l.length - 1; i >= 0; i--) if (l[i].contains(e)) { n = i; break; }
    if (n < 0) { if (S.i === S.a && B.hal < 2) n = 0; else return; } else if (j.t) { var w2 = d.createTreeWalker(l[n], NodeFilter.SHOW_TEXT), t; while ((t = w2.nextNode()) && t !== j.t) q += t.data.length; q += j.o; }
    var akhir = B.hal + (B.dua ? 2 : 1) >= B.jml, x = { h: S.h[S.i], p: n, q: q, m: Math.min(1, (S.i + (akhir ? 1 : B.hal / B.jml)) / S.h.length) }; if (akhir && S.i === S.h.length - 1) x.tamat = true; rakTulis(x);
  }
  function tepi(p) {
    var x = { a: '', n: '' }; if (!S || p >= B.jml) return x; var a = teks.dataset.hj ? +teks.dataset.hj : 0; if (p < a) return x; x.n = String(awalBab(S.i) + p + 1); if (p === a) return x;
    x.a = B.dua && p % 2 === 0 ? S.jd : $('#bc-bab').textContent; return x;
  }
  function pindah() {
    var a = tepi(B.hal), b = tepi(B.hal + 1); $('#kp-kr').textContent = a.a; $('#hl-kr').textContent = a.n; $('#kp-kn').textContent = B.dua ? b.a : ''; $('#hl-kn').textContent = B.dua ? b.n : '';
    if (!S || !S.h) return; S.jk = null; var tot = jmlHal(), n = awalBab(S.i) + B.hal + 1, f = tot > 1 ? Math.min(1, (n - 1) / (tot - 1)) : 1, sisa = B.jml - B.hal - (B.dua ? 2 : 1); $('#bc-maju').style.width = (f * 100).toFixed(2) + '%'; bk.style.setProperty('--f', f.toFixed(3));
    var g = $('#k-geser'); g.max = tot; if (d.activeElement !== g || !geser) g.value = n; $('#k-hal').textContent = 'Halaman ' + n + ' dari ' + tot; g.setAttribute('aria-valuetext', 'Halaman ' + n + ' dari ' + tot); $('#k-sisa').textContent = sisa > 0 ? sisa + ' halaman lagi di bab ini' : S.i < S.h.length - 1 ? 'Akhir bab' : 'Akhir buku';
    $('#p-mundur').disabled = !B.hal && !S.i; $('#p-maju').disabled = sisa <= 0 && S.i === S.h.length - 1; clearTimeout(jeda); jeda = setTimeout(function () { posBuku(); }, 600);
  }
  var geser = false; $('#k-geser').addEventListener('input', function () { geser = true; $('#k-hal').textContent = 'Ke halaman ' + this.value; });
  $('#k-geser').addEventListener('change', function () { geser = false; var n = +this.value - 1, i = S.h.length - 1; while (i > 0 && awalBab(i) > n) i--; var p = n - awalBab(i); if (i === S.i) B.ke(p); else { suara.henti(); buka(i, { hal: p, diam: true }); } });
  function batas(arah) { var i = S.i + arah; if (S.sibuk) return null; if (i < 0 || i >= S.h.length) { U.roti(arah > 0 ? 'Ini halaman terakhir.' : 'Ini halaman pertama.'); return null; } S.lalu = S.i; return buka(i, arah > 0 ? { hal: 0, diam: true } : { akhir: true, diam: true }); }
  function lebar() { var hp = innerWidth < 640 || innerHeight < 430; if (hp !== bc.classList.contains('hp')) { bc.classList.toggle('hp', hp); bc.classList.remove('sembunyi'); } }
  function pasangBuku() {
    B = w.Balik({
      meja: meja, bk: bk, isi: $('#bk-isi'), teks: teks, lap: $('#bk-balik'), huruf: function () { return { uk: A.uk, jb: A.jb }; }, tepi: tepi, pindah: pindah, batas: batas,
      pulih: function (h) { return buka(S.lalu, { hal: h, diam: true }); }, tata: function (b, hitung) { letakGambar(b, hitung); S.hl[S.i] = b.jml; var k = kataBab(S.i); if (k > 1500) S.kph = k / (b.jml - .5 - teks.dataset.hj); else S.kph = S.kph || b.iw / b.fs * b.ih / b.lh * .33; S.rt = b.jml; },
      tengah: function () { bc.classList.toggle('sembunyi'); }, bunyi: function () { if (J.kertas) bunyi(); if (bc.classList.contains('hp')) bc.classList.add('sembunyi'); }, bukaSampul: function () { bukaSampul(); }
    });
    S.hl = {}; B.aktif = modeBuku(); bc.dataset.mode = B.aktif ? 'buku' : 'gulir'; if (!B.aktif) return; lebar();
    var g; S.sp = Promise.resolve(); if (K) { g = el('img', { src: '/buku/sampul/' + K + '.webp' + (S.sv ? '?v=' + S.sv : ''), alt: 'Sampul ' + S.jd, width: 360, height: 540 }); S.sp = Promise.race([g.decode ? g.decode().catch(function () { /* sampulnya tidak ada */ }) : Promise.resolve(), new Promise(function (r) { setTimeout(r, 2500); })]).then(function () { S.t0 = performance.now(); }); } else g = el('div', { class: 'polos' }, [el('b', { teks: S.jd }), el('span', { teks: S.pn })]); B.pasangSampul(g); S.t0 = performance.now();
  }
  function bukaSampul() { if (!B.aktif || !B.spl || S.sibuk) return; return S.sp.then(function () { return new Promise(function (r) { setTimeout(r, Math.max(0, 650 - (performance.now() - S.t0))); }); }).then(function () { if (bc.classList.contains('hp')) bc.classList.add('sembunyi'); return B.lepasSampul(); }).then(function () { pindah(); petunjuk(); }); }
  function petunjuk() {
    if (J.tahu) return; J.tahu = 1; terap(); var jr = matchMedia('(pointer:coarse)').matches;
    U.roti(jr ? 'Geser untuk membalik. Ketuk tengah halaman untuk menu.' : 'Tarik tepi halamannya untuk membalik, atau pakai tombol panah.');
  }
  var tUlang; function tataUlang(segera) { if (!B || !B.aktif || !S || S.sibuk) return; clearTimeout(tUlang); tUlang = setTimeout(function () { if (S.sibuk) return; if (!segera) { S.hl = {}; S.kph = 0; } var j = S.jk || B.jangkar(); B.tata(j); S.jk = j; }, segera ? 30 : 90); }
  function gantiMode(v) { var x; simpanPos(); x = rakAmbil() || {}; J.mode = v; terap(); tutupPanel(); if (!K) x = { p: 0 }; if (v === 'buku') { B.aktif = true; bc.dataset.mode = 'buku'; lebar(); } else { B.tata({ hal: 0 }); teks.style.transform = ''; B.aktif = false; bc.dataset.mode = 'gulir'; bc.classList.remove('hp', 'sembunyi'); } buka(S.i, { p: x.p, q: x.q }); }
  if (w.ResizeObserver) { var ukL = ''; new ResizeObserver(function () { var u = meja.clientWidth + 'x' + meja.clientHeight; if (!B || !B.aktif || u === ukL) return; ukL = u; lebar(); tataUlang(); }).observe(meja); }
  if (d.fonts && d.fonts.addEventListener) d.fonts.addEventListener('loadingdone', function () { tataUlang(); });
  teks.addEventListener('load', function (e) { if (e.target.localName === 'img' && B && B.aktif && !e.target.closest('.gb,.hj')) tataUlang(true); }, true);
  $('#p-mundur').addEventListener('click', function () { B.balik(-1); }); $('#p-maju').addEventListener('click', function () { B.balik(1); }); $('#k-mundur').addEventListener('click', function () { B.balik(-1); }); $('#k-maju').addEventListener('click', function () { B.balik(1); });
  var ac; function bunyi() { try { ac = ac || new (w.AudioContext || w.webkitAudioContext)(); var n = Math.round(ac.sampleRate * .34), b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0), i; for (i = 0; i < n; i++) { var t = i / n; x[i] = (Math.random() * 2 - 1) * Math.pow(Math.sin(Math.PI * Math.pow(t, .55)), 2) * (.55 + .45 * Math.sin(t * 61) * Math.sin(t * 23)); } var s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = .7; f.frequency.setValueAtTime(1300, ac.currentTime); f.frequency.linearRampToValueAtTime(3600, ac.currentTime + .3); g.gain.value = .22; s.connect(f); f.connect(g); g.connect(ac.destination); s.start(); } catch (e) { /* tanpa suara pun jalan */ } }

  /* isi tambahan: halaman judul, hiasan bab, dan gambar lama yang bebas hak cipta */
  function fig(g, kls) { return el('figure', { class: 'gb ' + (kls || '') + (g.h > g.w * 1.05 ? ' tegak' : ''), translate: 'no', style: '--r:' + (g.w / g.h).toFixed(4) }, [el('img', { src: '/buku/gambar/' + K + '/' + g.s, width: g.w, height: g.h, alt: g.t || 'Gambar ' + (DT.gb.o || ''), loading: 'lazy', decoding: 'async' }), g.t ? el('figcaption', { teks: g.t, lang: 'en' }) : null]); }
  function siapkanBab(u) {
    delete teks.dataset.hj;
    if (DT.gb) { var l = blok(); DT.gb.g.forEach(function (g) { if (g.f !== u) return; var n = l[g.p], f = fig(g); if (n && n.localName === 'tr') n = n.closest('table'); if (n && /^(li|dd)$/.test(n.localName)) n = n.parentNode; if (n) n.insertAdjacentElement('afterend', f); else teks.appendChild(f); f._asal = f.previousElementSibling; }); }
    if (B.aktif) {
      var p = $$('p', teks).filter(function (x) { return x.textContent.trim() && !x.closest('header,hgroup,blockquote,figure,table,[data-t~="z3998:poem"],[data-t~="z3998:verse"],[data-t~=epigraph],.poem,.gb'); })[0], kata = p ? p.textContent.trim() : ''; if (kata.length > 90 && (!S.s.ws || (S.jenis === 'S' && /^[A-Z"“]/.test(kata) && !p.closest('center,div[style*=center]')))) p.classList.add('awal-bab');
      if (S.s.ws && S.h.length > 1 && !$('h1,h2,h3,h4', teks)) teks.insertBefore(el('header', { class: 'jdb' }, [el('b', { teks: judulDi(u) })]), teks.firstChild);
      if (S.i === S.a) { var am = U.aman, hj = el('div', { class: 'hj', translate: 'no' }), dp = DT.gb && DT.gb.d; hj.appendChild(el('section', { class: 'kr' }, [dp ? fig(dp, 'dpn') : el('div', { class: 'lidah', html: (DT.r ? '<p class="r">' + am(DT.r) + '</p>' : '') + (DT.k ? '<p>' + am(DT.k) + '</p>' : '') })]));
        hj.appendChild(el('section', { class: 'kn', html: '<h1>' + am(S.jd) + '</h1>' + (DT.j && DT.j !== S.jd ? '<p class="asli" lang="en">' + am(DT.j) + '</p>' : '') + '<p class="ol">' + am(S.pn) + '</p>' + (DT.gb ? '<p class="gm">dengan gambar ' + am(DT.gb.o) + '</p>' : '') + '<p class="pnb">Toko Buku Gratis<br>urusanku.id</p>' })); teks.insertBefore(hj, teks.firstChild); }
    }
    var kf = getComputedStyle(teks).fontFamily.split(',')[0]; return Promise.race([d.fonts ? Promise.all(['400 17px ', 'italic 400 17px ', '700 17px '].map(function (x) { return d.fonts.load(x + kf).catch(function () { /* pakai huruf cadangan */ }); })) : Promise.resolve(), new Promise(function (r) { setTimeout(r, 1500); })]);
  }
  /* gambar digeser ke akhir paragraf terdekat supaya tidak menyisakan halaman kosong */
  function letakGambar(b, hitung) {
    teks.dataset.hj = $('.hj', teks) ? (b.dua ? 2 : 1) : 0; var ub = false;
    $$('figure.gb', teks).forEach(function (f) {
      if (f.closest('.hj') || !f._asal || !f._asal.isConnected) return; f._asal.insertAdjacentElement('afterend', f); f.style.display = 'none'; var c = [f._asal], n = f; while (c.length < 14 && (n = n.nextElementSibling)) { if (n.classList.contains('gb') || !/^(p|blockquote|ul|ol|div)$/.test(n.localName)) break; c.push(n); } n = f._asal; var y0 = teks.getBoundingClientRect().top;
      var z = c.map(function (x) { var r = x.getClientRects(); return r.length ? r[r.length - 1].bottom - y0 : 0; }); f.style.display = ''; var t = f.getBoundingClientRect().height + b.lh, pilih = 0, rugi = 1e9; if (!t) return;
      z.forEach(function (v, i) { var s = b.ih - v, g = (s >= t ? 0 : Math.max(0, s)) + i * b.lh * .35; if (g < rugi) { rugi = g; pilih = i; } }); if (pilih) { c[pilih].insertAdjacentElement('afterend', f); } ub = true;
    });
    if (ub) hitung();
  }
  teks.addEventListener('click', function (e) { var g = e.target.closest('figure.gb'); if (!g) return; e.stopPropagation(); var i = $('img', g), k = $('figcaption', g), dl = el('dialog', { class: 'gb-besar', 'aria-label': 'Gambar' }, [el('button', { type: 'button', 'aria-label': 'Tutup gambar', html: IK.x, onclick: function () { dl.close(); } }), el('img', { src: i.src, alt: i.alt }), el('p', { teks: (k ? k.textContent + '. ' : '') + 'Gambar: ' + DT.gb.o + (DT.gb.th ? ', ' + DT.gb.th : '') + '.' })]); d.body.appendChild(dl); dl.addEventListener('close', function () { dl.remove(); }); dl.addEventListener('click', function (x) { if (x.target === dl) dl.close(); }); dl.showModal(); });

  /* ---------- panel ---------- */
  var kini = null;
  function tutupPanel() { if (bc.classList.contains('hp') && S && !panel.hidden) bc.classList.add('sembunyi'); panel.hidden = true; panel.textContent = ''; $$('.bc-alat [aria-expanded]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); kini = null; }
  function bukaPanel(tb, isi) { var sama = tb && kini === tb; tutupPanel(); if (sama) return false; kini = tb; if (tb && tb.hasAttribute('aria-expanded')) tb.setAttribute('aria-expanded', 'true'); panel.textContent = ''; isi.forEach(function (x) { panel.appendChild(x); }); panel.hidden = false; panel.scrollTop = 0; return true; }
  d.addEventListener('click', function (e) { if (!panel.hidden && !e.target.closest('#panel') && !e.target.closest('.bc-alat') && !e.target.closest('.cat')) tutupPanel(); });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') tutupPanel(); if (!S || e.target.closest('input,select,textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (B.aktif) { var mj = e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey), md = e.key === 'ArrowLeft' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey); if (e.key === ' ' && e.target.closest('button,a,summary,[tabindex="0"]')) return; if (B.tutup) { if (mj || e.key === 'Enter') bukaSampul(); return; } if (mj || md) { e.preventDefault(); B.balik(mj ? 1 : -1); } if (e.key === 'Home') B.ke(0); if (e.key === 'End') B.ke(B.jml - 1); return; }
    if (e.key === 'ArrowRight' && S.i < S.h.length - 1) buka(S.i + 1); if (e.key === 'ArrowLeft' && S.i > 0) buka(S.i - 1);
  });
  $('#b-isi').addEventListener('click', function () {
    if (!S) return; var u = S.h[S.i], ul = el('ul', { class: 'di' });
    S.l.forEach(function (x) { ul.appendChild(el('li', { class: 'd' + Math.min(2, x.d) + (x.g ? ' grp' : '') }, [el('button', { type: 'button', teks: x.j, 'aria-current': x.u.split('#')[0] === u && (x.u.indexOf('#') < 0) ? 'true' : null, onclick: function () { var p = x.u.split('#'); tutupPanel(); buka(S.h.indexOf(p[0]), { id: p[1] }); } })])); });
    var isi = [el('h2', { teks: 'Daftar isi' })];
    if (S.l.length > 30) { var c = el('input', { type: 'search', placeholder: S.l.length > 900 ? 'Ketik nama masakan' : 'Cari judul bab', 'aria-label': 'Cari di daftar isi' }); c.addEventListener('input', function () { var v = c.value.toLowerCase().trim(); Array.prototype.forEach.call(ul.children, function (l) { var t = l.textContent.toLowerCase(); l.hidden = v && t.indexOf(v) < 0 && ejaan(t).indexOf(v) < 0; }); }); isi.push(el('div', { class: 'sar' }, [c])); }
    isi.push(ul); if (!bukaPanel(this, isi)) return; var a = $('[aria-current=true]', panel); if (a) panel.scrollTop = a.offsetTop - 140;
  });
  $('#b-huruf').addEventListener('click', function () {
    function pil(jd, nama, opsi, nilai, ubah) { return el('fieldset', {}, [el('legend', { teks: jd }), el('div', { class: 'pil' }, opsi.map(function (o) { var i = el('input', { type: 'radio', name: nama, value: o[0] }); i.checked = String(nilai) === String(o[0]); i.addEventListener('change', function () { ubah(o[0]); terap(); if (nama !== 'mb' && nama !== 'sk' && nama !== 'wr') tataUlang(); }); return el('label', {}, [i, el('span', { teks: o[1], style: o[2] || null })]); }))]); }
    var r = el('input', { type: 'range', min: 15, max: 30, step: 1, value: A.uk, 'aria-label': 'Ukuran huruf' }); r.addEventListener('input', function () { A.uk = +r.value; terap(); tataUlang(); });
    bukaPanel(this, [el('h2', { teks: 'Tampilan' }), pil('Cara membaca', 'mb', [['buku', 'Buku dibalik'], ['gulir', 'Gulir ke bawah']], modeBuku() ? 'buku' : 'gulir', gantiMode), B.aktif ? pil('Suara kertas', 'sk', [['', 'Mati'], ['1', 'Nyala']], J.kertas ? '1' : '', function (v) { J.kertas = !!v; if (v) bunyi(); }) : null, el('fieldset', {}, [el('legend', { teks: 'Ukuran huruf' }), r]),
      pil('Bentuk huruf', 'hr', [['literata', 'Literata', 'font-family:Literata'], ['figtree', 'Figtree', 'font-family:Figtree'], ['atkinson', 'Atkinson', 'font-family:Atkinson'], ['disleksia', 'Disleksia', 'font-family:OpenDyslexic']], A.huruf, function (v) { A.huruf = v; }),
      pil('Warna halaman', 'wr', [['auto', 'Ikut perangkat'], ['terang', 'Terang'], ['krem', 'Krem'], ['gelap', 'Gelap']], A.tema, function (v) { A.tema = v; }),
      pil('Jarak baris', 'jb', [[1.5, 'Rapat'], [1.75, 'Sedang'], [2.05, 'Longgar']], A.jb, function (v) { A.jb = +v; }),
      pil('Paragraf', 'pr', [['', 'Menjorok'], ['1', 'Berjarak']], J.jarak ? '1' : '', function (v) { J.jarak = !!v; }),
      B.aktif ? null : pil('Lebar teks', 'lb', [[34, 'Sempit'], [42, 'Sedang'], [54, 'Lebar']], J.lebar || 42, function (v) { J.lebar = +v; })].filter(Boolean));
  });

  /* ---------- terjemahan: penerjemah bawaan peramban, bekerja di perangkat pembaca ---------- */
  var mesin = null, tugas = 0; // J.bahasa: '' asli, 'id' halamannya berbahasa Indonesia, 'dua' terjemahan di bawah tiap paragraf
  function adaMesin() { return 'Translator' in w; }
  function pilihBahasa(v, tb) {
    if (!v) { J.bahasa = ''; terap(); tugas++; if (S.tj) { S.tj = ''; siap = {}; ulangBab(); } tandaBahasa(); return; }
    if (!adaMesin()) { caraTerjemah(tb); return; }
    if (mesin) { nyala(v); return; }
    Promise.race([w.Translator.availability({ sourceLanguage: 'en', targetLanguage: 'id' }), new Promise(function (r) { setTimeout(function () { r('unavailable'); }, 3500); })]).then(function (a) {
      if (a === 'unavailable') { caraTerjemah(tb); return; }
      var mj = el('i'), ket = el('p', { class: 'bantu', role: 'status', teks: 'Menyiapkan penerjemah.' });
      if (a !== 'available') bukaPanel(null, [el('h2', { teks: 'Menyiapkan penerjemah' }), el('p', { teks: 'Peramban mengunduh paket bahasa Indonesia sekali saja. Setelah itu terjemahannya bekerja di perangkatmu, tanpa mengirim teks ke mana pun.' }), el('div', { class: 'maju' }, [mj]), ket, el('button', { type: 'button', class: 'tx-tb', teks: 'Pakai cara lain', onclick: function () { tutupPanel(); caraTerjemah(tb); } })]);
      return buatMesin(function (f) { mj.style.width = Math.round(f * 100) + '%'; ket.textContent = Math.round(f * 100) + '% terunduh.'; }).then(function () { tutupPanel(); nyala(v); });
    }).catch(function () { caraTerjemah(tb); });
  }
  function buatMesin(maju) { return w.Translator.create({ sourceLanguage: 'en', targetLanguage: 'id', monitor: function (m) { if (maju) m.addEventListener('downloadprogress', function (e) { maju(e.loaded); }); } }).then(function (t) { mesin = t; }); }
  /* pilihan yang diingat: menyala sendiri kalau paket bahasanya sudah ada di perangkat */
  function bahasaAwal() { if (!J.bahasa || S.s.ws || !adaMesin()) return Promise.resolve(); return Promise.race([w.Translator.availability({ sourceLanguage: 'en', targetLanguage: 'id' }).then(function (a) { return a === 'available' ? buatMesin().then(function () { S.tj = J.bahasa; }) : null; }), new Promise(function (r) { setTimeout(r, 5000); })]).catch(function () { /* tetap bahasa aslinya */ }).then(tandaBahasa); }
  function nyala(v) { var dulu = S.tj; J.bahasa = v; terap(); S.tj = v; siap = {}; tandaBahasa(); if (dulu) ulangBab(); else { simpanPos(); terjemahBab(); } U.hitung('buku terjemah'); }
  function ulangBab() { simpanPos(); var x = rakAmbil(); suara.henti(); buka(S.i, { p: x && x.p, diam: true }); }
  function tandaBahasa() { var tb = $('#b-terjemah'); if (S.s.ws) return; $('span', tb).textContent = S.tj === 'id' ? 'Indonesia' : S.tj ? 'Dua bahasa' : 'Terjemahkan'; tb.setAttribute('aria-pressed', String(!!S.tj)); if (S.tj === 'id') teks.lang = 'id'; }
  $('#b-terjemah').addEventListener('click', function () {
    if (!S) return; var tb = this;
    if (S.s.ws) { if (S.lama) { S.ejaan = !S.ejaan; J.ejaan = S.ejaan; terap(); tb.setAttribute('aria-pressed', String(S.ejaan)); simpanPos(); var x = rakAmbil(); siap = {}; buka(S.i, { p: x && x.p, diam: true }); U.roti(S.ejaan ? 'Teksnya memakai ejaan sekarang.' : 'Kembali ke ejaan aslinya.'); } else U.roti('Buku ini sudah berbahasa Indonesia.'); return; }
    if (!adaMesin()) { caraTerjemah(tb); return; }
    var ps = el('fieldset', { class: 'bhs' }, [el('legend', { teks: 'Bahasa buku' }), el('div', { class: 'pil' }, [['', 'Inggris'], ['id', 'Indonesia'], ['dua', 'Dua bahasa']].map(function (o) { var i = el('input', { type: 'radio', name: 'bb', value: o[0] }); i.checked = (S.tj || '') === o[0]; i.addEventListener('change', function () { tutupPanel(); pilihBahasa(o[0], tb); }); return el('label', {}, [i, el('span', { teks: o[1] })]); }))]);
    bukaPanel(tb, [el('h2', { teks: 'Bahasa buku' }), ps, el('p', { class: 'bantu', teks: 'Pilihanmu diingat, jadi buku berikutnya langsung ikut. Terjemahannya dibuat mesin, kadang kaku.' })]);
  });
  function caraTerjemah(tb) {
    akar.lang = 'en'; // supaya peramban menawarkan terjemahan untuk isi bukunya
    var ip = /iPhone|iPad|Macintosh.*Safari/.test(navigator.userAgent) && !/Chrome|CriOS/.test(navigator.userAgent), hp = /Android/.test(navigator.userAgent);
    var l = ip ? ['Ketuk tombol <b>aA</b> atau ikon halaman di sebelah kotak alamat Safari.', 'Pilih <b>Terjemahkan ke bahasa Indonesia</b>. Kalau belum ada, tambahkan bahasa Indonesia di Pengaturan, Umum, Bahasa dan Wilayah.', 'Seluruh bab berubah ke bahasa Indonesia.'] : hp ? ['Ketuk titik tiga di pojok kanan atas Chrome.', 'Pilih <b>Terjemahkan</b>.', 'Pilih <b>Indonesia</b> di bilah yang muncul. Seluruh bab langsung berubah.'] : ['Klik kanan di halaman ini.', 'Pilih <b>Terjemahkan ke Indonesia</b>. Menu ini ada di Chrome dan Edge.', 'Seluruh bab berubah ke bahasa Indonesia.'];
    bukaPanel(tb, [el('h2', { teks: 'Baca dalam bahasa Indonesia' }), el('ol', { class: 'lgk', html: l.map(function (x) { return '<li>' + x + '</li>'; }).join('') }), el('p', { class: 'bantu', teks: 'Terjemahannya dibuat mesin, jadi kadang kaku. Kalau pindah bab, peramban biasanya meneruskan terjemahannya sendiri.' })]);
  }
  function bahan(r) { return $$(BLOK, r).filter(function (n) { return n.localName !== 'tr' && n.localName !== 'figure' && !n._t && !n.closest('.tamat,.hj,.gb,.tj,.jdb') && !$(BLOK, n) && /[a-z]{2}/i.test(n.textContent) && !/^[IVXLC]+$/.test(n.textContent.trim()); }); }
  function alih(n) { var b = $$(':scope>span', n), rp = function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); }, t = b.length > 1 ? b.map(rp) : [rp(n)], h = []; return (function satu(i) { return i >= t.length ? Promise.resolve(h.join('\n')) : (t[i] ? mesin.translate(t[i]) : Promise.resolve('')).then(function (x) { h.push(x); return satu(i + 1); }); })(0).then(function (t) { n._t = t; }, function () { n._t = ''; }); }
  function pasangT(n) {
    if (!n._t || n._p) return; n._p = 1;
    if (S.tj === 'id') { var c = $$('.cat', n); n.textContent = n._t; if (n._t.indexOf('\n') > 0) n.style.whiteSpace = 'pre-line'; c.forEach(function (x) { n.appendChild(x); }); n.lang = 'id'; return; }
    var li = n.localName === 'li' || n.localName === 'dd', p = el(li ? 'div' : 'p', { class: 'tj', lang: 'id', teks: n._t }); if (li) n.appendChild(p); else n.insertAdjacentElement('afterend', p);
  }
  function antri(l, no) { var i = 0; return (function satu() { if (i >= l.length || no !== tugas) return Promise.resolve(); return alih(l[i++]).then(satu); })(); }
  /* bab yang belum tampil: diterjemahkan dulu sebisanya, sisanya menyusul sesudah halamannya terbuka */
  function siapkanT(f, n) { if (!S.tj || !mesin) return f; var l = bahan(f).slice(0, n), no = tugas; return Promise.race([antri(l, no), new Promise(function (r) { setTimeout(r, 9000); })]).then(function () { l.forEach(pasangT); return f; }); }
  function terjemahBab() {
    if (!mesin || !S.tj) return; var no = ++tugas, bab = kunci; tandaBahasa(); if (S.tj === 'id') mesin.translate(judulDi(S.h[S.i])).then(function (t) { if (bab === kunci && S.tj === 'id') { $('#bc-bab').textContent = t; if (B.aktif && !B.tutup) pindah(); } }).catch(function () { /* judul aslinya tetap */ }); if (!B.aktif) { gulirT(no); return; }
    (function lanjut() {
      if (no !== tugas || bab !== kunci || !S.tj) return; var l = bahan(teks); if (!l.length) return;
      var h = l.map(function (n) { return B.halDari({ n: n }); }), dkt = l.filter(function (n, i) { return h[i] >= B.hal - 1 && h[i] < B.hal + (B.dua ? 4 : 3); }), kel = dkt.length ? dkt : l.filter(function (n, i) { return h[i] >= B.hal; }).slice(0, 24); if (!kel.length) kel = l.slice(0, 24);
      antri(kel, no).then(function () { return tenangDulu(); }).then(function () { if (no !== tugas || bab !== kunci) return; var j = blokAtas(); kel.forEach(pasangT); B.tata(j); S.jk = j; setTimeout(lanjut, 20); });
    })();
  }
  function blokAtas() { var l = blok(); if (B.hal < (+teks.dataset.hj || 0)) return { hal: B.hal }; for (var i = 0; i < l.length; i++) { var r = B.halDari({ n: l[i] }); if (r >= B.hal) return r === B.hal || !i ? { n: l[i] } : { n: l[i - 1] }; } return { hal: B.hal }; }
  function tenangDulu() { return new Promise(function (ya) { (function cek() { if (!bk.classList.contains('gerak') && !S.sibuk) ya(); else setTimeout(cek, 120); })(); }); }
  function gulirT(no) { var l = bahan(teks); l.sort(function (a, b) { var x = a.getBoundingClientRect(), y = b.getBoundingClientRect(); return (x.bottom < 0) - (y.bottom < 0); }); var i = 0; (function satu() { if (i >= l.length || no !== tugas) return; var n = l[i++]; alih(n).then(function () { if (no === tugas && n.isConnected) { var t0 = n.getBoundingClientRect().bottom < 0 ? akar.scrollHeight : 0; pasangT(n); if (t0) scrollBy(0, akar.scrollHeight - t0); } satu(); }); })(); }
  /* terjemahan lewat menu peramban mengubah teksnya langsung: hitung ulang halamannya */
  new MutationObserver(function () { if (B && B.aktif && /translated-/.test(akar.className)) tataUlang(); }).observe(teks, { childList: true, subtree: true });

  /* ---------- dibacakan ---------- */
  function bs() { return S.tj === 'id' ? 'id' : S.bhs; }
  var suara = (function () {
    var o = {}, sy = w.speechSynthesis, l = [], i = 0, jalan = false, bar = null, laju = J.laju || 1, no = 0, suaraku = J.suara || '';
    function pecah(t) { var k = t.replace(/\s+/g, ' ').match(/[^.!?…]+[.!?…]*["”’)]*\s*/g) || [t], r = [], b = ''; k.forEach(function (x) { if ((b + x).length > 190 && b) { r.push(b); b = ''; } b += x; while (b.length > 230) { var p = b.lastIndexOf(' ', 190); r.push(b.slice(0, p)); b = b.slice(p); } }); if (b.trim()) r.push(b); return r; }
    function daftar() { return sy.getVoices().filter(function (v) { return v.lang.slice(0, 2).toLowerCase() === bs() || (bs() === 'id' && v.lang.slice(0, 2) === 'in'); }); }
    function ucap() {
      if (!jalan) return; if (i >= l.length) { if (S.i < S.h.length - 1) buka(S.i + 1, { suara: true }); else o.henti(); return; }
      $$('.kini', teks).forEach(function (n) { n.classList.remove('kini'); }); var n = l[i], k = pecah(n.textContent), a = 0, me = ++no, r = n.getBoundingClientRect(); n.classList.add('kini'); if (B.aktif) { var hp = B.halDari({ n: n }); if (!B.terlihat(hp)) B.ke(hp); } else if (r.top < atasPx() || r.bottom > innerHeight - 110) scrollTo({ top: r.top + scrollY - atasPx() - 60, behavior: 'smooth' });
      (function satu() { if (me !== no || !jalan) return; if (a >= k.length) { i++; ucap(); return; } var u = new SpeechSynthesisUtterance(k[a++]), v = daftar().filter(function (x) { return x.voiceURI === suaraku; })[0] || daftar()[0]; u.lang = bs() === 'id' ? 'id-ID' : 'en-GB'; if (v) { u.voice = v; u.lang = v.lang; } u.rate = laju; u.onend = satu; u.onerror = function (e) { if (e.error !== 'interrupted' && e.error !== 'canceled') satu(); }; sy.speak(u); })();
    }
    function gbr() { if (bar) $('.jln', bar).innerHTML = jalan ? IK.pause : IK.play; $('#b-suara').setAttribute('aria-pressed', String(!!bar)); }
    function lompat(n) { i = Math.max(0, Math.min(l.length - 1, i + n)); no++; sy.cancel(); jalan = true; gbr(); setTimeout(ucap, 60); }
    o.mulai = function (dari) {
      if (!sy) { U.roti('Peramban ini belum bisa membacakan teks.'); return; } l = blok().filter(function (n) { return n.textContent.trim() && !$(BLOK, n); }); if (!l.length) return;
      if (dari == null && B.aktif) { for (i = 0; i < l.length - 1; i++) if (B.halDari({ n: l[i] }) >= B.hal) break; } else if (dari == null) { var a = atasPx(); for (i = 0; i < l.length - 1; i++) if (l[i].getBoundingClientRect().bottom > a + 20) break; } else i = dari;
      if (!bar) {
        var pl = el('select', { 'aria-label': 'Kecepatan' }); [.75, .9, 1, 1.15, 1.3, 1.5].forEach(function (x) { var op = el('option', { value: x, teks: String(x).replace('.', ',') + 'x' }); if (x === laju) op.selected = true; pl.appendChild(op); }); pl.addEventListener('change', function () { laju = +pl.value; J.laju = laju; terap(); if (jalan) lompat(0); });
        bar = el('div', { class: 'bc-suara', role: 'group', 'aria-label': 'Pembaca suara', translate: 'no' }, [el('button', { type: 'button', 'aria-label': 'Paragraf sebelumnya', html: IK['skip-back'], onclick: function () { lompat(-1); } }), el('button', { type: 'button', class: 'jln', 'aria-label': 'Putar atau jeda', onclick: function () { if (jalan) { jalan = false; no++; sy.cancel(); gbr(); } else { jalan = true; gbr(); ucap(); } } }), el('button', { type: 'button', 'aria-label': 'Paragraf berikutnya', html: IK['skip-forward'], onclick: function () { lompat(1); } }), pl, el('button', { type: 'button', 'aria-label': 'Tutup pembaca suara', html: IK.x, onclick: function () { o.henti(); } })]);
        d.body.appendChild(bar);
      }
      jalan = true; gbr(); sy.cancel(); setTimeout(ucap, 80);
      if (!daftar().length) setTimeout(function () { if (!daftar().length) U.roti(bs() === 'id' ? 'Suara bahasa Indonesia belum terpasang di perangkat ini.' : 'Suara bahasa Inggris belum terpasang di perangkat ini.'); }, 900);
    };
    o.henti = function (tetap) { no++; jalan = false; if (sy) sy.cancel(); $$('.kini', teks).forEach(function (n) { n.classList.remove('kini'); }); if (!tetap && bar) { bar.remove(); bar = null; } gbr(); };
    o.ada = function () { return !!bar; };
    addEventListener('pagehide', function () { if (sy) sy.cancel(); });
    return o;
  })();
  $('#b-suara').addEventListener('click', function () { if (!S) return; if (suara.ada()) suara.henti(); else suara.mulai(); });

  /* ---------- simpan untuk luring dan unduh EPUB ---------- */
  function daftarBerkas() { if (S.s.ws) return Promise.resolve([S.s.alamat(S.s.jd)].concat(S.h.map(S.s.alamat)).filter(function (x, i, a) { return a.indexOf(x) === i; }).map(function (x) { return [x]; })); return S.s.semua().then(function (l) { return [['toc.xhtml'], ['content.opf']].concat(l.filter(function (x) { return !/cover|titlepage|logo|\.(otf|ttf|woff2?)$/.test(x.u) && x.u !== 'toc.xhtml'; }).map(function (x) { return [x.u]; })).map(function (x) { return [S.s.dasar + x[0], S.s.dasar2 + x[0]]; }).concat(gambarLokal()); }); }
  function gambarLokal() { return K ? ['/buku/data/' + K + '.json', '/buku/sampul/' + K + '.webp'].concat(DT.gb ? [DT.gb.d].concat(DT.gb.g).map(function (g) { return '/buku/gambar/' + K + '/' + g.s; }) : []).map(function (u) { return [u]; }) : []; }
  function berurut(l, n, f, maju) { var i = 0, s = 0; function satu() { if (i >= l.length) return Promise.resolve(); var x = l[i++]; return f(x).then(function () { s++; maju(s / l.length); return satu(); }); } return Promise.all(Array.apply(null, Array(n)).map(satu)); }
  $('#b-simpan').addEventListener('click', function () {
    if (!S) return; var mj = el('i'), kt = el('p', { class: 'bantu', role: 'status' }), bs = el('button', { type: 'button', class: 'tb isi', teks: 'Simpan di perangkat ini' }), be = el('button', { type: 'button', class: 'tb', teks: 'Unduh EPUB' }), hp = el('button', { type: 'button', class: 'tx-tb', teks: 'Hapus simpanan', hidden: true });
    var luring = U.muat('buku-luring', {}), kunciB = K || 'w:' + WS;
    function keadaan() { var a = luring[kunciB]; bs.disabled = !!a; bs.textContent = a ? 'Sudah tersimpan' : 'Simpan di perangkat ini'; hp.hidden = !a; }
    keadaan();
    if (!bukaPanel(this, [el('h2', { teks: 'Baca tanpa internet' }), el('p', { teks: 'Seluruh bab disimpan di peramban ini. Buka lagi dari Rak saya, walaupun sedang tanpa sinyal.' }), el('div', { class: 'baris' }, [bs, hp]), el('h3', { teks: 'Untuk aplikasi lain' }), el('p', { teks: 'EPUB bisa dibuka di Google Play Buku, Apple Books, Moon+ Reader, dan Kindle.' }), be, el('div', { class: 'maju', hidden: true }, [mj]), kt])) return;
    var pj = mj.parentNode; function maju(f) { pj.hidden = false; mj.style.width = Math.round(f * 100) + '%'; kt.textContent = Math.round(f * 100) + '%'; }
    bs.addEventListener('click', function () {
      if (!w.caches) { kt.textContent = 'Peramban ini belum mendukung penyimpanan luring.'; return; } bs.disabled = true; maju(0);
      Promise.all([daftarBerkas(), gudang()]).then(function (x) { return berurut(x[0], S.s.ws ? 1 : 6, function (a) { return x[1].match(a[0]).then(function (ada) { if (ada) return; return (S.s.ws ? new Promise(function (r) { setTimeout(r, 350); }) : Promise.resolve()).then(function () { return ambil(a[0], a[1]); }).then(function (r) { return x[1].put(a[0], r); }); }); }, maju); })
        .then(function () { luring[kunciB] = Date.now(); U.simpan('buku-luring', luring); keadaan(); kt.textContent = 'Selesai. Buku ini bisa dibaca tanpa internet.'; var r = U.muat('buku-rak', { b: {}, s: {} }); if (K && !r.s[K]) { r.s[K] = Date.now(); U.simpan('buku-rak', r); } if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () { /* abaikan */ }); U.hitung('buku simpan'); })
        .catch(function () { bs.disabled = false; kt.textContent = 'Penyimpanan terhenti karena sambungan putus. Tekan lagi untuk melanjutkan dari bab terakhir.'; });
    });
    hp.addEventListener('click', function () { Promise.all([daftarBerkas(), gudang()]).then(function (x) { return Promise.all(x[0].map(function (a) { return x[1].delete(a[0]); })); }).then(function () { delete luring[kunciB]; U.simpan('buku-luring', luring); keadaan(); kt.textContent = 'Simpanan dihapus dari perangkat ini.'; }).catch(function () { kt.textContent = 'Belum bisa menghapus simpanan.'; }); });
    be.addEventListener('click', function () { be.disabled = true; maju(0); epub(maju).then(function (b) { U.unduh((K || 'buku') + '.epub', b, 'application/epub+zip'); kt.textContent = 'EPUB terunduh. Cari di folder Download.'; U.hitung('buku epub'); }).catch(function () { kt.textContent = 'EPUB belum bisa dibuat. Periksa sambungan internet, lalu coba lagi.'; }).then(function () { be.disabled = false; }); });
  });
  function muatSkrip(u) { return new Promise(function (ya, tidak) { if (w.fflate) return ya(); d.head.appendChild(el('script', { src: u, onload: ya, onerror: tidak })); }); }
  function sampulJpg() { if (!K) return Promise.resolve(null); return new Promise(function (ya) { var i = new Image(); i.onload = function () { var c = el('canvas', { width: 720, height: 1080 }); c.getContext('2d').drawImage(i, 0, 0, 720, 1080); c.toBlob(function (b) { b ? b.arrayBuffer().then(function (a) { ya(new Uint8Array(a)); }) : ya(null); }, 'image/jpeg', .9); }; i.onerror = function () { ya(null); }; i.src = '/buku/sampul/' + K + '.webp'; }); }
  function epub(maju) {
    var X = function (t) { return new TextEncoder().encode(t); }, z = {}, am = U.aman;
    return muatSkrip('/baca/aset/fflate.js').then(sampulJpg).then(function (sm) {
      z.mimetype = [X('application/epub+zip'), { level: 0 }]; z['META-INF/container.xml'] = X('<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="epub/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>');
      if (sm) z['epub/images/sampul.jpg'] = [sm, { level: 0 }];
      if (!S.s.ws) return Promise.all([S.s.semua(), S.s.berkas('content.opf')]).then(function (r) {
        var opf = r[1], l = r[0].filter(function (x) { return !/images\/cover\.(svg|jpg)|images\/titlepage\.svg/.test(x.u); });
        opf = opf.replace(/<item href="images\/cover\.[^>]+>/, sm ? '<item href="images/sampul.jpg" id="sampul" media-type="image/jpeg" properties="cover-image"/>' : '').replace(/<meta content="cover[^"]*" name="cover"\/>/, sm ? '<meta content="sampul" name="cover"/>' : '');
        z['epub/content.opf'] = X(opf);
        return berurut(l.concat([{ u: 'images/titlepage.svg' }]), 6, function (x) { return ambil(S.s.dasar + x.u, S.s.dasar2 + x.u).then(function (a) { return a.arrayBuffer(); }).then(function (a) { z['epub/' + x.u] = new Uint8Array(a); }).catch(function (e) { if (/titlepage|\.svg$|\.(png|jpe?g)$/.test(x.u)) return; throw e; }); }, maju);
      });
      var ids = [], nav = ''; return berurut(S.h.map(function (u, i) { return [u, i]; }), 1, function (x) { return S.s.bab(x[0]).then(function (f) { var b = el('div', {}, [f]), t = judulDi(x[0]), n = 'b' + x[1]; Array.prototype.slice.call(b.querySelectorAll('img,button')).forEach(function (g) { g.remove(); }); ids[x[1]] = n; z['epub/' + n + '.xhtml'] = X('<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xml:lang="id"><head><title>' + am(t) + '</title></head><body><h2>' + am(t) + '</h2>' + new XMLSerializer().serializeToString(b) + '</body></html>'); return S.s.ws && S.h.length > 1 ? new Promise(function (r) { setTimeout(r, 300); }) : null; }); }, maju).then(function () {
        ids.forEach(function (n, i) { nav += '<li><a href="' + n + '.xhtml">' + am(judulDi(S.h[i])) + '</a></li>'; }); z['epub/nav.xhtml'] = X('<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Daftar isi</title></head><body><nav epub:type="toc"><h1>Daftar isi</h1><ol>' + nav + '</ol></nav></body></html>');
        z['epub/content.opf'] = X('<?xml version="1.0" encoding="utf-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="uid">urusanku-' + am(K || 'ws') + '</dc:identifier><dc:title>' + am(S.jd) + '</dc:title><dc:creator>' + am(S.pn) + '</dc:creator><dc:language>id</dc:language><dc:source>https://id.wikisource.org/</dc:source><meta property="dcterms:modified">' + new Date().toISOString().slice(0, 19) + 'Z</meta></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>' + (sm ? '<item id="sampul" href="images/sampul.jpg" media-type="image/jpeg" properties="cover-image"/>' : '') + ids.map(function (n) { return '<item id="' + n + '" href="' + n + '.xhtml" media-type="application/xhtml+xml"/>'; }).join('') + '</manifest><spine>' + ids.map(function (n) { return '<itemref idref="' + n + '"/>'; }).join('') + '</spine></package>');
      });
    }).then(function () { return new Blob([w.fflate.zipSync(z, { level: 6 })], { type: 'application/epub+zip' }); });
  }

  /* ---------- catatan kaki dan tautan antarbab ---------- */
  teks.addEventListener('click', function (e) {
    var c = e.target.closest('.cat'), a = e.target.closest('a[data-ke]');
    if (c) { e.preventDefault(); S.s.berkas('text/endnotes.xhtml').then(function (t) { var x = new DOMParser().parseFromString(t, 'application/xhtml+xml'), n = x.getElementById(c.dataset.cat); if (!n) return; Array.prototype.slice.call(n.querySelectorAll('a')).forEach(function (b) { if (/backlink/.test(b.getAttributeNS('http://www.idpf.org/2007/ops', 'type') || '')) b.remove(); }); bukaPanel(null, [el('h2', { teks: 'Catatan ' + c.textContent }), el('div', { class: 'bacaan-b', style: 'padding:0;font-size:1.0625rem', lang: 'en' }, [bersihSE(n, S.s)])]); }).catch(function () { U.roti('Catatannya belum bisa diambil.'); }); }
    else if (a) { e.preventDefault(); var p = a.dataset.ke.split('#'), i = S.h.indexOf(p[0]); if (i === S.i && p[1]) { var t = d.getElementById(p[1]); if (t) { if (B.aktif) B.ke(B.halDari({ n: t })); else t.scrollIntoView(); } } else if (i >= 0) buka(i, { id: p[1] }); }
  });
  $('#b-maju').addEventListener('click', function () { buka(S.i + 1); }); $('#b-mundur').addEventListener('click', function () { buka(S.i - 1); });
  if (navigator.wakeLock) { var layar = function () { if (d.visibilityState === 'visible') navigator.wakeLock.request('screen').catch(function () { /* abaikan */ }); }; layar(); d.addEventListener('visibilitychange', layar); }

  /* ---------- mulai ---------- */
  function mulai(x) {
    var se = x[0].slice(0, 3) !== 'ws:', s = se ? SE(x[0]) : WSrc(x[0].slice(3), x[3]);
    S = { s: s, jd: x[1], pn: x[2], bhs: s.bhs, sv: x[5], jenis: x[3], lama: !!x[4], ejaan: !!x[4] && J.ejaan !== false, i: 0, sibuk: true };
    $('#bc-buku').textContent = x[1]; $('#bc-balik').href = K ? '/buku/' + K + '/' : '/buku/cari/';
    if (!se) { var tb = $('#b-terjemah'); if (S.lama) { $('span', tb).textContent = 'Ejaan sekarang'; tb.title = 'Ejaan sekarang'; tb.setAttribute('aria-label', 'Ejaan sekarang'); tb.setAttribute('aria-pressed', String(S.ejaan)); } else tb.hidden = true; }
    pasangBuku(); var data = K ? ambil('/buku/data/' + K + '.json').then(function (r) { return r.json(); }).catch(function () { return {}; }) : Promise.resolve({});
    return Promise.all([s.isi(), data, s.gaya()]).then(function (r) { return bahasaAwal().then(function () { return r; }); }).then(function (r) { DT = r[1]; if (DT.w) bk.style.setProperty('--papan', DT.w); return r[0]; }).then(function (l) {
      if (!l.length) throw new Error('kosong'); if (S.ejaan) l.forEach(function (y) { y.j = ejaan(y.j); }); S.l = l; S.h = l.map(function (y) { return y.u.split('#')[0]; }).filter(function (y, i, a) { return a.indexOf(y) === i; });
      var h = (q.get('h') || '').split('#'), p = rakAmbil(), i = S.h.indexOf(h[0]);
      var a = 0; if (se) while (a < S.h.length - 1 && /^(dedication|epigraph|preface|foreword|introduction|note|acknowledg|advertisement|part-|book-1\.|frontispiece)/.test(S.h[a]) && a < 6) a++; S.a = se && /^(dedication|epigraph|part-|book-1\.|frontispiece)/.test(S.h[0]) ? a : 0;
      if (i >= 0) return buka(i, { id: h[1], p: p && p.h === h[0] ? p.p : 0, q: p && p.h === h[0] ? p.q : 0, riwayat: true });
      if (p && S.h.indexOf(p.h) >= 0 && !p.tamat) return buka(S.h.indexOf(p.h), { p: p.p, q: p.q });
      return buka(S.a, { hal: 0 });
    }).then(bukaSampul);
  }
  function tidakAda(t) { $('#bc-buku').textContent = 'Buku tidak ditemukan'; teks.innerHTML = '<div class="kosong"><p><b>' + t + '</b></p><p><a href="/buku/">Kembali ke Toko Buku</a></p></div>'; }
  if (WS) { d.title = WS; mulai(['ws:' + WS, WS, 'Wikisumber', '', 0]).catch(function (e) { S = null; tidakAda(/404|kosong/.test(e.message) ? 'Naskah itu tidak ada di Wikisumber.' : 'Wikisumber belum bisa dihubungi. Coba lagi sebentar lagi.'); }); }
  else fetch('/buku/aset/sumber.json').then(function (r) { return r.json(); }).then(function (j) { if (!K || !j[K]) { tidakAda('Alamat bukunya tidak lengkap.'); return; } var x = j[K]; return mulai(x).catch(function () { S = null; teks.innerHTML = ''; teks.appendChild(el('div', { class: 'kosong' }, [el('p', { html: '<b>Daftar isinya belum bisa diambil.</b>' }), el('p', { teks: 'Periksa sambungan internet, lalu muat ulang halaman ini.' }), el('button', { type: 'button', class: 'tb isi', teks: 'Muat ulang', onclick: function () { location.reload(); } })])); }); }).catch(function () { tidakAda('Daftar buku belum bisa dibuka. Periksa sambungan internet.'); });
  if ('serviceWorker' in navigator && location.hostname !== 'localhost') navigator.serviceWorker.register('/buku/sw.js', { scope: '/buku/' }).catch(function () { /* tanpa mode luring */ });
})();
