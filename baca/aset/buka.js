/* Ruang Baca: membuka berkas buku menjadi susunan yang seragam. Semua dikerjakan di perangkat pembaca.
   Hasil: {judul, penulis, jenis: 'teks' | 'pdf' | 'gambar', bab: [{j, h}], toc: [{j, b, id, t}], gambar: {id: Blob}, sampul: Blob, berkas: Blob, halaman: [Blob], bhs} */
(function () {
  'use strict';
  var w = window, d = document, B = w.Baca, DASAR = d.currentScript.src.replace(/[^/]*$/, '');
  function salah(t) { var e = new Error(t); e.untukPembaca = true; return e; }
  var muatan = {};
  B.muat = function (f, nama) {
    if (w[nama]) return Promise.resolve(w[nama]);
    return muatan[f] = muatan[f] || new Promise(function (ya, tidak) {
      var s = d.createElement('script'); s.src = DASAR + f; s.onload = function () { ya(w[nama]); };
      s.onerror = function () { delete muatan[f]; tidak(salah('Gagal memuat bagian pembaca. Periksa sambungan internet, lalu coba lagi.')); }; d.head.appendChild(s);
    });
  };
  B.pdfjs = function () {
    return muatan.pdf = muatan.pdf || import(DASAR + 'pdf.min.js').then(function (m) { m.GlobalWorkerOptions.workerSrc = DASAR + 'pdf.worker.min.js'; return m; }, function () { delete muatan.pdf; throw salah('Gagal memuat pembaca PDF. Periksa sambungan internet, lalu coba lagi.'); });
  };
  function zip(u8, pilih) {
    return B.muat('fflate.js', 'fflate').then(function (f) {
      try { return f.unzipSync(u8, pilih ? { filter: function (x) { return pilih(x.name); } } : {}); } catch (e) { throw salah('Berkasnya rusak atau unduhannya belum selesai. Coba unduh ulang bukunya.'); }
    });
  }
  function teks(u8, paksa) {
    if (!u8) return '';
    if (paksa) { try { return new TextDecoder(paksa).decode(u8); } catch (e) { /* lanjut menebak */ } }
    if (u8[0] === 0xFF && u8[1] === 0xFE) return new TextDecoder('utf-16le').decode(u8);
    if (u8[0] === 0xFE && u8[1] === 0xFF) return new TextDecoder('utf-16be').decode(u8);
    try { return new TextDecoder('utf-8', { fatal: true }).decode(u8); } catch (e) { return new TextDecoder('windows-1252').decode(u8); }
  }
  function xml(t, jenis) {
    var x = new DOMParser().parseFromString(t.replace(/^\uFEFF/, ''), jenis || 'application/xml');
    return x.getElementsByTagName('parsererror').length ? null : x;
  }
  function semua(r, n) { return r ? Array.prototype.slice.call(r.getElementsByTagNameNS('*', n)) : []; }
  function satu(r, n) { return semua(r, n)[0] || null; }
  function isiTeks(r, n) { var x = satu(r, n); return x ? x.textContent.replace(/\s+/g, ' ').trim() : ''; }
  var MIME = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', bmp: 'image/bmp', avif: 'image/avif' };
  function akhiran(n) { return (/\.([a-z0-9]+)$/i.exec(n) || ['', ''])[1].toLowerCase(); }
  function gambarBlob(u8, nama) { return new Blob([u8], { type: MIME[akhiran(nama)] || 'image/jpeg' }); }
  function namaBersih(n) { return n.replace(/\.(epub|pdf|docx|txt|md|html?|fb2(\.zip)?|cbz|zip|mobi|azw3?|prc)$/i, '').replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim(); }

  /* ---------- menyaring HTML: hanya susunan bacaan yang dipertahankan ---------- */
  var BOLEH = {}; 'p h1 h2 h3 h4 h5 h6 ul ol li blockquote em i strong b u s sub sup br hr table thead tbody tfoot tr td th caption figure figcaption pre code ruby rt rp dl dt dd small mark q cite'.split(' ').forEach(function (t) { BOLEH[t] = t; });
  var GANTI = { section: 'div', article: 'div', main: 'div', header: 'div', footer: 'div', aside: 'div', nav: 'div', center: 'div', div: 'div', del: 's', strike: 's', ins: 'u', dfn: 'em', 'var': 'em', kbd: 'code', samp: 'code', tt: 'code', address: 'p' };
  var BUANG = {}; 'script style head title meta link object embed iframe form input button select textarea audio video canvas noscript template math'.split(' ').forEach(function (t) { BUANG[t] = 1; });
  var BLOK = {}; 'p h1 h2 h3 h4 h5 h6 ul ol li blockquote div hr table thead tbody tfoot tr td th caption figure figcaption pre dl dt dd'.split(' ').forEach(function (t) { BLOK[t] = 1; });
  B.BLOK = BLOK;
  function saring(n, c, pra) {
    if (n.nodeType === 3 || n.nodeType === 4) {
      if (pra) return B.aman(n.data);
      var t = n.data.replace(/[ \t\r\n\f]+/g, ' ');
      if (t === ' ') { var a = n.previousSibling, b = n.nextSibling, ba = !a || a.nodeType === 1 && (BLOK[a.localName] || GANTI[a.localName] === 'div'), bb = !b || b.nodeType === 1 && (BLOK[b.localName] || GANTI[b.localName] === 'div'); if (ba || bb) return ''; }
      return B.aman(t);
    }
    if (n.nodeType !== 1) return '';
    var tg = String(n.localName).toLowerCase(), isi, atr = '', m;
    if (BUANG[tg]) return '';
    var g = c.gaya && c.gaya(n);
    if (g && g.hilang) return '';
    if (tg === 'svg') {
      m = satu(n, 'image');
      if (m && c.gambar) { m = c.gambar(m.getAttribute('href') || m.getAttributeNS('http://www.w3.org/1999/xlink', 'href') || ''); return m ? '<img data-g="' + B.aman(m) + '" alt="">' : ''; }
      if (!c.svg) return '';
      m = c.svg(new XMLSerializer().serializeToString(n)); return m ? '<img data-g="' + B.aman(m) + '" alt="">' : '';
    }
    if (tg === 'img') {
      m = c.gambar && c.gambar(n.getAttribute('src') || '', n); if (!m) return n.getAttribute('alt') ? '<em>' + B.aman(n.getAttribute('alt')) + '</em>' : '';
      return '<img data-g="' + B.aman(m) + '" alt="' + B.aman(n.getAttribute('alt') || '') + '">';
    }
    isi = ''; for (var k = n.firstChild; k; k = k.nextSibling) isi += saring(k, c, pra || tg === 'pre');
    if (n.id || tg === 'a' && n.getAttribute('name')) atr += ' data-id="' + B.aman(n.id || n.getAttribute('name')) + '"';
    if (n.getAttribute('dir') === 'rtl') atr += ' dir="rtl"';
    if (g) { if (g.miring) isi = '<em>' + isi + '</em>'; if (g.tebal && !/^h\d$/.test(tg)) isi = '<strong>' + isi + '</strong>'; if (g.rata && (BLOK[tg] || GANTI[tg] === 'div')) atr += ' style="text-align:' + g.rata + '"'; }
    if (tg === 'a') {
      var h = n.getAttribute('href') || '', ke = c.tautan && c.tautan(h);
      if (ke) return '<a href="#" data-ke="' + B.aman(ke) + '"' + atr + '>' + isi + '</a>';
      if (/^https?:|^mailto:/i.test(h)) return '<a href="' + B.aman(h) + '" target="_blank" rel="noopener noreferrer"' + atr + '>' + isi + '</a>';
      return atr ? '<span' + atr + '>' + isi + '</span>' : isi;
    }
    if (tg === 'br' || tg === 'hr') return '<' + tg + (tg === 'hr' && /\bpb\b/.test(n.className) ? ' class="pb"' : '') + '>';
    if (/^t[dh]$/.test(tg)) ['colspan', 'rowspan'].forEach(function (x) { var v = parseInt(n.getAttribute(x), 10); if (v > 1 && v < 60) atr += ' ' + x + '="' + v + '"'; });
    tg = BOLEH[tg] || GANTI[tg] || (atr ? 'span' : '');
    return tg ? '<' + tg + atr + '>' + isi + '</' + tg + '>' : isi;
  }

  /* ---------- membagi satu naskah panjang menjadi bab ---------- */
  function pecah(html, judul) {
    var t = d.createElement('template'); t.innerHTML = html;
    var akar = t.content, bab = [], toc = [], kini = [], n = 0, jdl = '';
    while (akar.childElementCount === 1 && akar.firstElementChild.localName === 'div') akar = akar.firstElementChild;
    function tutup() { var h = kini.map(function (x) { return x.outerHTML || B.aman(x.data || ''); }).join(''); if (h.replace(/<[^>]+>/g, '').trim() || /<img/.test(h)) bab.push({ j: jdl || (bab.length ? 'Bagian ' + (bab.length + 1) : judul || 'Awal'), h: h, a: !!jdl }); kini = []; n = 0; jdl = ''; }
    (function ratakan(isi) { return isi.reduce(function (o, x) { return o.concat(x.localName === 'div' && (x.querySelectorAll('h1,h2').length > 1 || x.textContent.length > 20000) ? ratakan(Array.prototype.slice.call(x.childNodes)) : [x]); }, []); })(Array.prototype.slice.call(akar.childNodes)).forEach(function (x) {
      if (x.nodeType === 3 && !x.data.trim()) return;
      if (x.nodeType === 3) { var p = d.createElement('p'); p.textContent = x.data; x = p; }
      var kepala = /^h[12]$/.test(x.localName) ? x : x.localName === 'div' && x.firstElementChild && /^h[12]$/.test(x.firstElementChild.localName) ? x.firstElementChild : null;
      if (x.localName === 'hr' && x.className === 'pb') { if (n > 1200) tutup(); return; }
      if (kepala && n > 0 && (n > 300 || !jdl)) tutup();
      if (kepala && !jdl) jdl = kepala.textContent.replace(/\s+/g, ' ').trim().slice(0, 120);
      kini.push(x); n += x.textContent.length;
      if (n > 45000) tutup();
    });
    tutup();
    bab.forEach(function (b, i) { if (b.a || bab.length > 1) toc.push({ j: b.j, b: i, t: 0 }); delete b.a; });
    return { bab: bab, toc: toc };
  }

  /* ---------- EPUB ---------- */
  function jalur(dasar, r) {
    r = r.split('#')[0].split('?')[0]; try { r = decodeURIComponent(r); } catch (e) { /* biarkan */ }
    var p = (r[0] === '/' ? r.slice(1) : dasar + r).split('/'), o = [];
    p.forEach(function (x) { if (x === '..') o.pop(); else if (x && x !== '.') o.push(x); });
    return o.join('/');
  }
  function folder(p) { return p.replace(/[^/]*$/, ''); }
  function epub(u8, nama) {
    return zip(u8).then(function (z) {
      var kecil = {}; Object.keys(z).forEach(function (k) { kecil[k.toLowerCase()] = k; });
      function ambil(p) { return z[p] || z[kecil[p.toLowerCase()]]; }
      if (ambil('META-INF/encryption.xml')) {
        var sandi = semua(xml(teks(ambil('META-INF/encryption.xml'))), 'EncryptionMethod').some(function (m) { return !/embedding|enc#RC/.test(m.getAttribute('Algorithm') || ''); });
        if (sandi) throw salah('Buku ini dikunci oleh tokonya (DRM), jadi hanya bisa dibuka di aplikasi tempat kamu membelinya.');
      }
      var kont = xml(teks(ambil('META-INF/container.xml'))), rf = satu(kont, 'rootfile'), op = rf && rf.getAttribute('full-path') || Object.keys(z).filter(function (k) { return /\.opf$/i.test(k); })[0];
      if (!op) throw salah('Ini bukan berkas EPUB yang lengkap.');
      var opf = xml(teks(ambil(op))) || xml(teks(ambil(op)), 'text/html'), dsr = folder(op), mani = {}, spine = [], gb = {}, css = [], ke = {};
      semua(opf, 'item').forEach(function (i) { mani[i.getAttribute('id')] = { p: jalur(dsr, i.getAttribute('href') || ''), t: i.getAttribute('media-type') || '', s: i.getAttribute('properties') || '' }; });
      semua(opf, 'itemref').forEach(function (r) { var m = mani[r.getAttribute('idref')]; if (m && ambil(m.p) && r.getAttribute('linear') !== 'no') spine.push(m); });
      if (!spine.length) Object.keys(mani).forEach(function (k) { if (/xhtml|html/.test(mani[k].t) && ambil(mani[k].p)) spine.push(mani[k]); });
      spine.forEach(function (m, i) { ke[m.p] = i; });
      /* gaya yang berarti saat membaca: miring, tebal, rata tengah/kanan, tersembunyi */
      Object.keys(mani).forEach(function (k) {
        if (!/css/.test(mani[k].t) || !ambil(mani[k].p) || !w.CSSStyleSheet) return;
        try {
          var s = new CSSStyleSheet(); s.replaceSync(teks(ambil(mani[k].p)).replace(/@import[^;]+;/g, ''));
          Array.prototype.forEach.call(s.cssRules, function (r) {
            if (!r.selectorText || !r.style) return; var x = r.style, o = {};
            if (/italic|oblique/.test(x.fontStyle)) o.miring = 1; if (/bold/.test(x.fontWeight) || +x.fontWeight >= 600) o.tebal = 1;
            if (/center|right/.test(x.textAlign)) o.rata = x.textAlign; if (x.display === 'none') o.hilang = 1;
            if (Object.keys(o).length) css.push([r.selectorText, o]);
          });
        } catch (e) { /* gaya tidak terbaca, isi tetap dibuka */ }
      });
      function gambar(p) { if (!p || !ambil(p)) return null; if (!gb[p]) gb[p] = gambarBlob(ambil(p), p); return p; }
      var bab = spine.map(function (m, idx) {
        var t = teks(ambil(m.p)), x = xml(t, 'application/xhtml+xml') || new DOMParser().parseFromString(t, 'text/html'), bd = satu(x, 'body') || x.documentElement, f = folder(m.p), peta = new Map();
        css.forEach(function (r) { try { x.querySelectorAll(r[0]).forEach(function (n) { peta.set(n, Object.assign(peta.get(n) || {}, r[1])); }); } catch (e) { /* pemilih khusus */ } });
        var ns = 0, h = saring(bd, {
          gaya: function (n) { var g = peta.get(n), i = n.getAttribute && n.getAttribute('style') || ''; if (/text-align:\s*(center|right)/i.test(i)) g = Object.assign({}, g, { rata: RegExp.$1 }); if (/font-style:\s*italic/i.test(i)) g = Object.assign({}, g, { miring: 1 }); return g; },
          gambar: function (s) { return /^data:|^https?:/i.test(s) ? null : gambar(jalur(f, s)); },
          svg: function (s) { var id = 'svg-' + idx + '-' + ns++; if (s.length > 3e6) return null; gb[id] = new Blob([s], { type: 'image/svg+xml' }); return id; },
          tautan: function (h2) { if (!h2 || /^[a-z]+:/i.test(h2)) return null; var p = h2[0] === '#' ? m.p : jalur(f, h2), i = ke[p]; return i == null ? null : i + '#' + (h2.split('#')[1] || ''); }
        });
        var kp = /<h[1-4][^>]*>(.*?)<\/h[1-4]>/.exec(h);
        return { j: kp ? kp[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim().slice(0, 120) : '', h: h };
      });
      /* daftar isi: nav EPUB 3, lalu NCX */
      var toc = [], nav = Object.keys(mani).filter(function (k) { return /\bnav\b/.test(mani[k].s); })[0], ncx = Object.keys(mani).filter(function (k) { return /ncx/.test(mani[k].t); })[0];
      function masuk(j, href, f, t) { var p = jalur(f, href), i = ke[p]; j = j.replace(/\s+/g, ' ').trim(); if (i != null && j) toc.push({ j: j, b: i, id: href.split('#')[1] || '', t: t }); }
      if (nav && ambil(mani[nav].p)) {
        var nx = xml(teks(ambil(mani[nav].p)), 'application/xhtml+xml') || new DOMParser().parseFromString(teks(ambil(mani[nav].p)), 'text/html');
        var nv = semua(nx, 'nav').filter(function (x) { return /toc/.test(x.getAttribute('epub:type') || x.getAttribute('role') || ''); })[0] || satu(nx, 'nav');
        if (nv) (function turun(ol, t) { Array.prototype.forEach.call(ol ? ol.children : [], function (li) { var a = Array.prototype.filter.call(li.children, function (x) { return x.localName === 'a'; })[0], o = Array.prototype.filter.call(li.children, function (x) { return x.localName === 'ol'; })[0]; if (a) masuk(a.textContent, a.getAttribute('href') || '', folder(mani[nav].p), t); if (o) turun(o, t + 1); }); })(satu(nv, 'ol'), 0);
      }
      if (!toc.length && ncx && ambil(mani[ncx].p)) {
        var nc = xml(teks(ambil(mani[ncx].p)));
        (function turun(np, t) { Array.prototype.forEach.call(np ? np.children : [], function (x) { if (x.localName !== 'navPoint') return; masuk(isiTeks(satu(x, 'navLabel'), 'text'), (satu(x, 'content') || { getAttribute: function () { return ''; } }).getAttribute('src') || '', folder(mani[ncx].p), t); turun(x, t + 1); }); })(satu(nc, 'navMap'), 0);
      }
      toc.forEach(function (x) { if (!x.id || !bab[x.b].j) bab[x.b].j = x.j; });
      bab.forEach(function (b, i) { if (!b.j) b.j = i ? 'Bagian ' + (i + 1) : 'Sampul'; });
      if (!toc.length) toc = bab.map(function (b, i) { return { j: b.j, b: i, t: 0 }; });
      /* sampul */
      var mc = semua(opf, 'meta').filter(function (x) { return x.getAttribute('name') === 'cover'; })[0], sm = Object.keys(mani).filter(function (k) { return /cover-image/.test(mani[k].s); })[0] || mc && mani[mc.getAttribute('content')] && mc.getAttribute('content') || Object.keys(mani).filter(function (k) { return /image/.test(mani[k].t) && /cover|sampul/i.test(k + mani[k].p); })[0];
      var sp = sm && ambil(mani[sm].p) ? gambarBlob(ambil(mani[sm].p), mani[sm].p) : null;
      if (!sp) { var g1 = /data-g="([^"]+)"/.exec(bab[0] ? bab[0].h : ''); if (g1) sp = gb[g1[1].replace(/&amp;/g, '&')] || null; }
      return { judul: isiTeks(opf, 'title') || namaBersih(nama), penulis: semua(opf, 'creator').map(function (x) { return x.textContent.trim(); }).join(', '), bhs: isiTeks(opf, 'language').slice(0, 2).toLowerCase(), jenis: 'teks', bab: bab, toc: toc, gambar: gb, sampul: sp };
    });
  }

  /* ---------- Word (.docx) ---------- */
  function docx(u8, nama) {
    return zip(u8, function (n) { return /^(word\/(document|styles|numbering|footnotes)\.xml|word\/_rels\/document\.xml\.rels|word\/media\/|docProps\/core\.xml)/.test(n); }).then(function (z) {
      if (!z['word/document.xml']) throw salah('Ini bukan berkas Word .docx yang lengkap. Kalau berkasnya .doc lama, simpan ulang sebagai .docx.');
      var X = function (p) { return z[p] ? xml(teks(z[p])) : null; }, dok = X('word/document.xml'), gaya = {}, nomor = {}, rel = {}, gb = {}, kaki = {}, catatan = [];
      var at = function (e, n) { if (!e) return null; for (var i = 0; i < e.attributes.length; i++) if (e.attributes[i].localName === n) return e.attributes[i].value; return null; };
      var anak = function (e, n) { for (var c = e && e.firstElementChild; c; c = c.nextElementSibling) if (c.localName === n) return c; return null; };
      var nyala = function (e) { return !!e && !/^(0|false|off|none)$/.test(at(e, 'val') || ''); };
      semua(X('word/styles.xml'), 'style').forEach(function (s) { var n = (at(anak(s, 'name'), 'val') || '').toLowerCase(), l = at(anak(anak(s, 'pPr'), 'outlineLvl'), 'val'), m = /^(?:heading|judul) (\d)/.exec(n); gaya[at(s, 'styleId')] = { l: m ? +m[1] : n === 'title' ? 1 : l != null && +l < 6 ? +l + 1 : 0, kutip: /quote|kutipan/.test(n), no: at(anak(anak(anak(s, 'pPr'), 'numPr'), 'numId'), 'val'), dari: at(anak(s, 'basedOn'), 'val') }; });
      Object.keys(gaya).forEach(function (k) { var g = gaya[k], p = gaya[g.dari], n = 0; while (p && n++ < 8) { g.l = g.l || p.l; g.no = g.no || p.no; g.kutip = g.kutip || p.kutip; p = gaya[p.dari]; } });
      var nm = X('word/numbering.xml'), abs = {};
      semua(nm, 'abstractNum').forEach(function (a) { abs[at(a, 'abstractNumId')] = at(anak(anak(a, 'lvl'), 'numFmt'), 'val'); });
      semua(nm, 'num').forEach(function (n) { nomor[at(n, 'numId')] = abs[at(anak(n, 'abstractNumId'), 'val')] === 'bullet' ? 'ul' : 'ol'; });
      semua(X('word/_rels/document.xml.rels'), 'Relationship').forEach(function (r) { rel[r.getAttribute('Id')] = r.getAttribute('Target'); });
      semua(X('word/footnotes.xml'), 'footnote').forEach(function (f) { kaki[at(f, 'id')] = f; });
      function lari(r) {
        var pr = anak(r, 'rPr'), o = '';
        for (var c = r.firstElementChild; c; c = c.nextElementSibling) {
          var t = c.localName;
          if (t === 't') o += B.aman(c.textContent); else if (t === 'tab') o += ' '; else if (t === 'br') o += at(c, 'type') === 'page' ? '\u0001' : '<br>'; else if (t === 'noBreakHyphen') o += '-';
          else if (t === 'drawing' || t === 'pict' || t === 'AlternateContent') { var isi = t === 'AlternateContent' ? anak(c, 'Choice') || c : c, bl = satu(isi, 'blip') || satu(isi, 'imagedata'), id = bl && (at(bl, 'embed') || at(bl, 'id')), p = id && rel[id] && jalur('word/', rel[id]); if (p && z[p] && MIME[akhiran(p)]) { gb[p] = gb[p] || gambarBlob(z[p], p); o += '<img data-g="' + B.aman(p) + '" alt="">'; } else { semua(isi, 'txbxContent').slice(0, 1).forEach(function (x) { o += semua(x, 'p').map(function (q) { return dalam(q); }).join(' '); }); } }
          else if (t === 'footnoteReference' && kaki[at(c, 'id')]) { catatan.push(semua(kaki[at(c, 'id')], 'p').map(dalam).join(' ')); o += '<sup>' + catatan.length + '</sup>'; }
        }
        if (!o || !pr) return o;
        if (nyala(anak(pr, 'vanish'))) return '';
        if (nyala(anak(pr, 'b'))) o = '<strong>' + o + '</strong>'; if (nyala(anak(pr, 'i'))) o = '<em>' + o + '</em>'; if (nyala(anak(pr, 'u'))) o = '<u>' + o + '</u>'; if (nyala(anak(pr, 'strike'))) o = '<s>' + o + '</s>';
        var v = at(anak(pr, 'vertAlign'), 'val'); if (v === 'superscript') o = '<sup>' + o + '</sup>'; else if (v === 'subscript') o = '<sub>' + o + '</sub>';
        return o;
      }
      function dalam(p) {
        var o = '';
        for (var c = p.firstElementChild; c; c = c.nextElementSibling) {
          if (c.localName === 'r') o += lari(c);
          else if (c.localName === 'hyperlink') { var u = rel[at(c, 'id')] || '', t = dalam(c); o += /^https?:|^mailto:/i.test(u) ? '<a href="' + B.aman(u) + '" target="_blank" rel="noopener noreferrer">' + t + '</a>' : t; }
          else if (/^(ins|smartTag|sdt|sdtContent|fldSimple)$/.test(c.localName)) o += dalam(c);
        }
        return o.replace(/<\/(strong|em|u)><\1>/g, '');
      }
      function badan(e) {
        var o = '', dft = '';
        function tutup() { if (dft) { o += '</li></' + dft + '>'; dft = ''; } }
        for (var c = e.firstElementChild; c; c = c.nextElementSibling) {
          if (c.localName === 'p') {
            var pr = anak(c, 'pPr'), g = gaya[at(anak(pr, 'pStyle'), 'val')] || {}, np = anak(pr, 'numPr'), id = np ? at(anak(np, 'numId'), 'val') : g.no, t = dalam(c), rata = at(anak(pr, 'jc'), 'val'), potong = t.indexOf('\u0001') >= 0 || nyala(anak(pr, 'pageBreakBefore'));
            t = t.replace(/\u0001/g, ''); if (potong) { tutup(); o += '<hr class="pb">'; }
            if (id && nomor[id] && !g.l) { if (dft !== nomor[id]) { tutup(); dft = nomor[id]; o += '<' + dft + '><li>' + t; } else o += '</li><li>' + t; continue; }
            tutup(); if (!t.trim()) continue;
            var tg = g.l ? 'h' + Math.min(g.l, 5) : g.kutip ? 'blockquote' : 'p';
            o += '<' + tg + (/center|right|end/.test(rata || '') ? ' style="text-align:' + (rata === 'center' ? 'center' : 'right') + '"' : '') + '>' + t + '</' + tg + '>';
          } else if (c.localName === 'tbl') {
            tutup(); o += '<table>' + semua(c, 'tr').filter(function (r) { return r.parentNode === c; }).map(function (r) { return '<tr>' + Array.prototype.filter.call(r.children, function (x) { return x.localName === 'tc'; }).map(function (tc) { var gs = +at(anak(anak(tc, 'tcPr'), 'gridSpan'), 'val') || 1; return '<td' + (gs > 1 ? ' colspan="' + gs + '"' : '') + '>' + badan(tc) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
          } else if (/^(sdt|sdtContent|ins)$/.test(c.localName)) { tutup(); o += badan(c); }
        }
        tutup(); return o;
      }
      var h = badan(satu(dok, 'body')) + (catatan.length ? '<h2>Catatan kaki</h2><ol>' + catatan.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' : ''), inti = X('docProps/core.xml'), jdl = isiTeks(inti, 'title') || namaBersih(nama), p = pecah(h, jdl);
      return { judul: jdl, penulis: isiTeks(inti, 'creator'), jenis: 'teks', bab: p.bab, toc: p.toc, gambar: gb, sampul: null };
    });
  }

  /* ---------- teks polos, Markdown, HTML, FB2 ---------- */
  var BAB = /^\s*(bab|bagian|chapter|part|prolog|prologue|epilog|epilogue|pendahuluan|kata pengantar|daftar pustaka)\b[^.!?]{0,80}$/i;
  function dariTeks(t, nama, judul) {
    t = t.replace(/\r\n?/g, '\n').replace(/\u00AD/g, '');
    var baris = t.split('\n'), pj = baris.filter(function (x) { return x.trim(); }), rata = pj.reduce(function (a, x) { return a + x.length; }, 0) / (pj.length || 1);
    var kosong = baris.filter(function (x) { return !x.trim(); }).length, bungkus = rata > 45 && rata < 90 && kosong > 0 && pj.filter(function (x) { return x.length > 100; }).length < pj.length * .1;
    var par = bungkus ? t.split(/\n\s*\n+/).map(function (x) { return x.replace(/\s*\n\s*/g, ' '); }) : t.split(/\n+/);
    var h = par.map(function (x) { x = x.trim(); return !x ? '' : BAB.test(x) ? '<h2>' + B.aman(x) + '</h2>' : '<p>' + B.aman(x) + '</p>'; }).join('');
    var j = judul || namaBersih(nama || 'Teks'), p = pecah(h, j);
    return { judul: j, penulis: '', jenis: 'teks', bab: p.bab, toc: p.toc, gambar: {}, sampul: null };
  }
  B.dariTeks = dariTeks;
  function md(t, nama) {
    var kode = [], sebaris = function (s) {
      s = B.aman(s).replace(/`([^`]+)`/g, function (_, x) { kode.push(x); return '\u0002' + (kode.length - 1) + '\u0002'; });
      return s.replace(/!\[([^\]]*)\]\([^)]*\)/g, '<em>$1</em>').replace(/\[([^\]]+)\]\((https?:[^)\s]+)[^)]*\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/(\*\*|__)(?=\S)(.+?)\1/g, '<strong>$2</strong>').replace(/(\*|_)(?=\S)(.+?)\1/g, '<em>$2</em>').replace(/~~(.+?)~~/g, '<s>$1</s>').replace(/\u0002(\d+)\u0002/g, function (_, i) { return '<code>' + kode[i] + '</code>'; });
    };
    var o = '', par = [], dft = '', pra = null, jdl = '';
    function tutup() { if (par.length) { o += '<p>' + sebaris(par.join(' ')) + '</p>'; par = []; } if (dft) { o += '</' + dft + '>'; dft = ''; } }
    t.replace(/\r\n?/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '').split('\n').forEach(function (b) {
      var m;
      if (/^```/.test(b)) { if (pra) { o += '<pre>' + B.aman(pra.join('\n').slice(1)) + '</pre>'; pra = null; } else { tutup(); pra = ['']; } return; }
      if (pra) { pra.push(b); return; }
      if (!b.trim()) { tutup(); return; }
      if ((m = /^(#{1,6})\s+(.*?)\s*#*$/.exec(b))) { tutup(); if (!jdl && m[1].length === 1) jdl = m[2]; o += '<h' + m[1].length + '>' + sebaris(m[2]) + '</h' + m[1].length + '>'; }
      else if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(b)) { tutup(); o += '<hr>'; }
      else if ((m = /^\s*(?:([-*+])|\d+[.)])\s+(.*)$/.exec(b))) { var j = m[1] ? 'ul' : 'ol'; if (par.length) { o += '<p>' + sebaris(par.join(' ')) + '</p>'; par = []; } if (dft !== j) { if (dft) o += '</' + dft + '>'; o += '<' + j + '>'; dft = j; } o += '<li>' + sebaris(m[2]) + '</li>'; }
      else if ((m = /^>\s?(.*)$/.exec(b))) { tutup(); o += '<blockquote>' + sebaris(m[1]) + '</blockquote>'; }
      else { if (dft) tutup(); par.push(b.trim()); }
    });
    tutup(); if (pra) o += '<pre>' + B.aman(pra.join('\n')) + '</pre>';
    var p = pecah(o.replace(/<\/blockquote><blockquote>/g, '<br>'), jdl || namaBersih(nama));
    return { judul: jdl || namaBersih(nama), penulis: '', jenis: 'teks', bab: p.bab, toc: p.toc, gambar: {}, sampul: null };
  }
  function dataGambar(gb) { return function (s) { var m = /^data:(image\/[\w+.-]+);base64,(.+)$/i.exec(s); if (!m || s.length > 2e7) return null; try { var b = atob(m[2].replace(/\s/g, '')), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); var id = 'd' + Object.keys(gb).length; gb[id] = new Blob([u], { type: m[1] }); return id; } catch (e) { return null; } }; }
  function html(t, nama) {
    var x = new DOMParser().parseFromString(t, 'text/html'), gb = {}, inti = x.querySelector('article, main') || x.body;
    var h = saring(inti, { gambar: dataGambar(gb) }), j = (x.title || '').trim() || namaBersih(nama), p = pecah(h, j);
    return { judul: j, penulis: (x.querySelector('meta[name=author]') || { getAttribute: function () { return ''; } }).getAttribute('content') || '', jenis: 'teks', bab: p.bab, toc: p.toc, gambar: gb, sampul: null };
  }
  function fb2(u8, nama) {
    var kode = /encoding=["']([\w-]+)["']/.exec(new TextDecoder('latin1').decode(u8.slice(0, 200))), x = xml(teks(u8, kode && kode[1]));
    if (!x) throw salah('Berkas FB2 ini rusak dan tidak bisa dibaca.');
    var gb = {}, info = satu(x, 'title-info'), pengarang = semua(info, 'author').map(function (a) { return [isiTeks(a, 'first-name'), isiTeks(a, 'last-name')].join(' ').trim(); }).filter(Boolean).join(', ');
    semua(x, 'binary').forEach(function (b) { var g = dataGambar(gb)('data:' + (b.getAttribute('content-type') || 'image/jpeg') + ';base64,' + b.textContent.trim()); if (g) { gb['#' + b.getAttribute('id')] = gb[g]; delete gb[g]; } });
    var h = '', TG = { emphasis: 'em', strong: 'strong', strikethrough: 's', sub: 'sub', sup: 'sup', cite: 'blockquote', epigraph: 'blockquote', subtitle: 'h4', 'text-author': 'p', v: 'p', p: 'p', code: 'code', table: 'table', tr: 'tr', td: 'td', th: 'th' };
    function ub(n, t) {
      if (n.nodeType === 3) return B.aman(n.data.replace(/\s+/g, ' ')); if (n.nodeType !== 1) return '';
      var g = n.localName; if (g === 'image') { var id = n.getAttributeNS('http://www.w3.org/1999/xlink', 'href') || n.getAttribute('href') || ''; return gb[id] ? '<img data-g="' + B.aman(id) + '" alt="">' : ''; }
      if (g === 'empty-line') return '<br>'; var isi = Array.prototype.map.call(n.childNodes, function (k) { return ub(k, g === 'section' ? t + 1 : t); }).join('');
      if (g === 'title') return '<h' + Math.min(t, 4) + '>' + isi.replace(/<\/p>\s*<p>/g, ' ').replace(/<\/?p>/g, '').trim() + '</h' + Math.min(t, 4) + '>';
      return TG[g] ? '<' + TG[g] + '>' + isi.trim() + '</' + TG[g] + '>' : isi;
    }
    semua(x, 'body').forEach(function (b) { h += ub(b, 1); });
    var j = isiTeks(info, 'book-title') || namaBersih(nama), p = pecah(h, j), sm = semua(satu(info, 'coverpage'), 'image')[0], sid = sm && (sm.getAttributeNS('http://www.w3.org/1999/xlink', 'href') || sm.getAttribute('href'));
    return { judul: j, penulis: pengarang, bhs: isiTeks(info, 'lang').slice(0, 2), jenis: 'teks', bab: p.bab, toc: p.toc, gambar: gb, sampul: sid && gb[sid] || null };
  }

  /* ---------- MOBI dan AZW3 tanpa DRM ---------- */
  function mobi(u8, nama) {
    var v = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), n = v.getUint16(76), off = [], i;
    if (!/^(BOOKMOBI|TEXtREAd)$/.test(new TextDecoder('latin1').decode(u8.slice(60, 68)))) throw salah('Berkas ini bukan MOBI atau AZW3 yang dikenali.');
    for (i = 0; i < n; i++) off.push(v.getUint32(78 + 8 * i)); off.push(u8.length);
    var r0 = off[0], kompres = v.getUint16(r0), jumlah = v.getUint16(r0 + 8), sandi = v.getUint16(r0 + 12), ada = off[1] - r0 > 120, kepala = ada ? v.getUint32(r0 + 20) : 0;
    if (sandi) throw salah('Buku ini dikunci oleh tokonya (DRM), jadi hanya bisa dibuka di aplikasi Kindle.');
    if (kompres !== 1 && kompres !== 2) throw salah('Cara pemampatan berkas Kindle ini belum didukung. Ubah dulu ke EPUB memakai aplikasi Calibre.');
    var kode = ada && v.getUint32(r0 + 28) === 65001 ? 'utf-8' : 'windows-1252', ekor = ada && kepala >= 228 ? v.getUint16(r0 + 242) : 0, g1 = ada ? v.getUint32(r0 + 108) : 0, exth = {}, jdl = '';
    if (ada) { var jo = v.getUint32(r0 + 84), jl = v.getUint32(r0 + 88); if (jl < 500) jdl = new TextDecoder(kode).decode(u8.slice(r0 + jo, r0 + jo + jl)); }
    if (ada && v.getUint32(r0 + 128) & 0x40) { var e = r0 + 16 + kepala, c = v.getUint32(e + 8), p = e + 12; for (i = 0; i < c; i++) { var t = v.getUint32(p), l = v.getUint32(p + 4); (exth[t] = exth[t] || []).push(u8.slice(p + 8, p + l)); p += l; } }
    function potongEkor(a, b) {
      var f = ekor >> 1;
      while (f) { if (f & 1) { var s = 0, k = 0, q = b - 1; do { s |= (u8[q] & 0x7F) << k; k += 7; } while (!(u8[q--] & 0x80) && k < 28 && q > a); b -= s; } f >>= 1; }
      if (ekor & 1) b -= (u8[b - 1] & 3) + 1;
      return b;
    }
    var keluar = new Uint8Array(Math.max(4096, jumlah * 4200)), z = 0;
    function sedia(k) { if (z + k > keluar.length) { var b = new Uint8Array(keluar.length * 2 + k); b.set(keluar); keluar = b; } }
    for (i = 1; i <= jumlah && i < n; i++) {
      var a = off[i], b = potongEkor(off[i], off[i + 1]);
      if (kompres === 1) { sedia(b - a); keluar.set(u8.subarray(a, b), z); z += b - a; continue; }
      while (a < b) {
        var x = u8[a++]; sedia(16);
        if (x === 0 || x >= 9 && x <= 0x7F) keluar[z++] = x;
        else if (x <= 8) { while (x-- && a < b) keluar[z++] = u8[a++]; }
        else if (x >= 0xC0) { keluar[z++] = 32; keluar[z++] = x ^ 0x80; }
        else { x = (x << 8 | u8[a++]) & 0x3FFF; var jr = x >> 3, pj = (x & 7) + 3; while (pj--) { keluar[z] = keluar[z - jr]; z++; } }
      }
    }
    var h = new TextDecoder(kode).decode(keluar.subarray(0, z)), gb = {};
    h = h.replace(/<\?xml[^>]*>|<!DOCTYPE[^>]*>/gi, '').replace(/<head[\s>][\s\S]*?<\/head>/gi, '').replace(/<body[^>]*>/gi, '<hr class="pb">').replace(/<\/?(html|body)[^>]*>/gi, '').replace(/<\/?mbp:pagebreak[^>]*>/gi, '<hr class="pb">');
    function rekam(k) { var q = g1 + k; if (!g1 || q >= n) return null; if (gb['r' + k]) return 'r' + k; var s = u8.slice(off[q], off[q + 1]), m = s[0] === 0xFF && s[1] === 0xD8 ? 'jpeg' : s[0] === 0x89 && s[1] === 0x50 ? 'png' : s[0] === 0x47 && s[1] === 0x49 ? 'gif' : ''; if (!m) return null; gb['r' + k] = new Blob([s], { type: 'image/' + m }); return 'r' + k; }
    var dm = new DOMParser().parseFromString(h, 'text/html'), bersih = saring(dm.body, { gambar: function (s, el) { var r = el.getAttribute('recindex'), m = /kindle:embed:([0-9A-V]+)/i.exec(s); return r ? rekam(parseInt(r, 10) - 1) : m ? rekam(parseInt(m[1], 32) - 1) : null; } });
    var baca = function (k) { return exth[k] ? exth[k].map(function (q) { return new TextDecoder(kode).decode(q); }).join(', ') : ''; }, j = baca(503) || jdl || namaBersih(nama), pc = pecah(bersih, j), sm = null;
    if (exth[201]) { var ks = exth[201][0]; sm = rekam((ks[0] << 24 | ks[1] << 16 | ks[2] << 8 | ks[3]) >>> 0); }
    if (!pc.bab.length) throw salah('Isi buku ini kosong atau tidak bisa dibaca.');
    return { judul: j, penulis: baca(100), jenis: 'teks', bab: pc.bab, toc: pc.toc, gambar: gb, sampul: sm ? gb[sm] : null };
  }

  /* ---------- komik (CBZ, ZIP, atau beberapa gambar) ---------- */
  var urutAlami = new Intl.Collator('id', { numeric: true, sensitivity: 'base' }).compare;
  function komik(u8, nama) {
    return zip(u8, function (n) { return MIME[akhiran(n)] && !/(^|\/)(\.|__MACOSX)/.test(n); }).then(function (z) {
      var k = Object.keys(z).sort(urutAlami); if (!k.length) throw salah('Tidak ada gambar di dalam berkas ini.');
      var hal = k.map(function (n) { return gambarBlob(z[n], n); });
      return { judul: namaBersih(nama), penulis: '', jenis: 'gambar', halaman: hal, sampul: hal[0], toc: [] };
    });
  }
  /* ---------- PDF ---------- */
  function pdf(berkas, nama) {
    return Promise.all([B.pdfjs(), berkas.arrayBuffer()]).then(function (r) {
      var tugas = r[0].getDocument({ data: new Uint8Array(r[1]), isEvalSupported: false });
      return tugas.promise.catch(function (e) { throw e && e.name === 'PasswordException' ? salah('PDF ini memakai kata sandi. Buka kuncinya dulu lewat alat Buka Kunci PDF di Urusanku.') : salah('PDF ini rusak atau unduhannya belum selesai.'); }).then(function (dok) {
        return Promise.all([dok.getMetadata().catch(function () { return {}; }), dok.getPage(1)]).then(function (x) {
          var i = x[0].info || {}, vp = x[1].getViewport({ scale: 1 }), s = 360 / vp.width, k = d.createElement('canvas'); vp = x[1].getViewport({ scale: s }); k.width = Math.round(vp.width); k.height = Math.round(vp.height);
          return x[1].render({ canvas: k, canvasContext: k.getContext('2d'), viewport: vp }).promise.then(function () { return new Promise(function (ya) { k.toBlob(ya, 'image/jpeg', .82); }); }).then(function (sm) {
            var j = (i.Title || '').trim(); if (!j || /^(untitled|microsoft word|document\d*)/i.test(j) || j.length < 3) j = namaBersih(nama);
            var h = dok.numPages; tugas.destroy(); return { judul: j, penulis: (i.Author || '').trim(), jenis: 'pdf', berkas: berkas, jml: h, sampul: sm, toc: [] };
          });
        });
      });
    });
  }

  /* ---------- pintu masuk ---------- */
  B.TERIMA = '.epub,.pdf,.docx,.txt,.md,.html,.htm,.fb2,.cbz,.zip,.mobi,.azw,.azw3,.prc,.jpg,.jpeg,.png,.webp';
  B.buka = function (daftar) {
    daftar = Array.prototype.slice.call(daftar);
    var gbr = daftar.filter(function (f) { return MIME[akhiran(f.name)] && akhiran(f.name) !== 'svg'; });
    if (gbr.length && gbr.length === daftar.length) {
      gbr.sort(function (a, b) { return urutAlami(a.name, b.name); });
      return Promise.resolve({ judul: gbr.length > 1 ? 'Gambar ' + namaBersih(gbr[0].name.replace(/\.\w+$/, '')) : gbr[0].name.replace(/\.\w+$/, ''), penulis: '', jenis: 'gambar', halaman: gbr.map(function (f) { return f.slice(0, f.size, f.type || 'image/jpeg'); }), sampul: gbr[0], toc: [] });
    }
    var f = daftar[0], x = akhiran(f.name);
    if (x === 'cbr' || x === 'rar') return Promise.reject(salah('Berkas CBR/RAR belum bisa dibuka. Ekstrak dulu, lalu pilih semua gambarnya, atau jadikan ZIP.'));
    if (x === 'doc') return Promise.reject(salah('Berkas .doc lama belum bisa dibuka. Simpan ulang sebagai .docx di Word atau Google Docs.'));
    if (x === 'pdf' || f.type === 'application/pdf') return pdf(f, f.name);
    return f.arrayBuffer().then(function (b) {
      var u = new Uint8Array(b), zipkah = u[0] === 0x50 && u[1] === 0x4B, h;
      if (!u.length) throw salah('Berkas ini kosong.');
      if (zipkah && (x === 'epub' || /epub/.test(f.type))) return epub(u, f.name);
      if (zipkah && x === 'docx') return docx(u, f.name);
      if (zipkah && x === 'cbz') return komik(u, f.name);
      if (zipkah) return zip(u, function (n) { return /mimetype$|word\/document\.xml$|\.fb2$/i.test(n) || !!MIME[akhiran(n)]; }).then(function (z) {
        var k = Object.keys(z), fb = k.filter(function (n) { return /\.fb2$/i.test(n); })[0];
        return z.mimetype ? epub(u, f.name) : z['word/document.xml'] ? docx(u, f.name) : fb ? fb2(z[fb], f.name) : komik(u, f.name);
      });
      if (/^(epub|docx|cbz)$/.test(x)) throw salah('Berkasnya rusak atau unduhannya belum selesai. Coba unduh ulang bukunya.');
      if (/^(mobi|azw3?|prc)$/.test(x)) return mobi(u, f.name);
      if (x === 'fb2') return fb2(u, f.name);
      if (u[0] === 0x25 && u[1] === 0x50 && u[2] === 0x44) return pdf(new Blob([u], { type: 'application/pdf' }), f.name);
      h = teks(u);
      if (x === 'md' || x === 'markdown') return md(h, f.name);
      if (/^x?html?$/.test(x)) return html(h, f.name);
      if (/^(txt|text|log|csv|srt)$/.test(x) || /^text\//.test(f.type)) return dariTeks(h, f.name);
      throw salah('Jenis berkas ini belum didukung. Yang bisa dibuka: EPUB, PDF, Word .docx, TXT, Markdown, HTML, FB2, MOBI, AZW3, dan komik CBZ.');
    }).then(function (o) { if (o.jenis === 'teks' && !o.bab.length) throw salah('Berkas ini tidak berisi teks yang bisa dibaca.'); return o; });
  };
  /* PDF menjadi teks mengalir: paragraf disusun dari jarak baris dan lekukan */
  B.pdfKeTeks = function (dok, lapor) {
    var hal = [], n = dok.numPages, i = 1;
    function lanjut() {
      if (i > n) return Promise.resolve();
      return dok.getPage(i).then(function (p) { return p.getTextContent().then(function (c) { hal.push({ it: c.items, l: p.view[2] - p.view[0], t: p.view[3] - p.view[1] }); p.cleanup(); if (lapor) lapor(i / n); i++; return lanjut(); }); });
    }
    return lanjut().then(function () {
      var semuaTinggi = {}, brs = hal.map(function (h) {
        var b = [], kini = null;
        h.it.forEach(function (x) {
          if (!x.str && !x.hasEOL) return; var y = x.transform[5], tg = Math.abs(x.transform[3]) || x.height || 10, x0 = x.transform[4];
          if (!kini || Math.abs(kini.y - y) > tg * .5) { kini = { y: y, x: x0, s: '', tg: tg, k: x0 }; b.push(kini); }
          else if (x0 - kini.k > tg * .18 && kini.s && !/\s$/.test(kini.s) && !/^\s/.test(x.str)) kini.s += ' ';
          kini.s += x.str; kini.k = x0 + (x.width || 0); if (x.str.trim()) kini.tg = Math.max(kini.tg, tg);
        });
        b = b.filter(function (z) { return z.s.trim(); }); b.forEach(function (z) { var k = Math.round(z.tg); semuaTinggi[k] = (semuaTinggi[k] || 0) + z.s.length; }); return { b: b, h: h };
      });
      var biasa = +Object.keys(semuaTinggi).sort(function (a, b) { return semuaTinggi[b] - semuaTinggi[a]; })[0] || 11, ulang = {};
      /* kepala dan kaki halaman yang berulang dibuang */
      brs.forEach(function (r) { [r.b[0], r.b[r.b.length - 1]].forEach(function (z) { if (z) { var k = z.s.replace(/\d+/g, '#').trim(); ulang[k] = (ulang[k] || 0) + 1; } }); });
      var o = '', par = '', akhir = null, total = 0;
      function tutup() { if (par.trim()) { o += '<p>' + B.aman(par.trim()) + '</p>'; } par = ''; }
      brs.forEach(function (r, hi) {
        var b = r.b.filter(function (z, i) { var tepi = i === 0 || i === r.b.length - 1; return !(tepi && (ulang[z.s.replace(/\d+/g, '#').trim()] > Math.max(2, n * .3) || /^\s*[-–]?\s*\d{1,4}\s*[-–]?\s*$/.test(z.s))); });
        if (!b.length) return; var kiri = Math.min.apply(null, b.map(function (z) { return z.x; })), kanan = Math.max.apply(null, b.map(function (z) { return z.k; }));
        o += '\u0003' + (hi + 1) + '\u0003';
        b.forEach(function (z, i) {
          var s = z.s.replace(/\s+/g, ' ').trim(), pr = i ? b[i - 1] : null, jarak = pr ? pr.y - z.y : 0; total += s.length;
          if (z.tg > biasa * 1.22 && s.length < 140) { tutup(); o += (z.tg > biasa * 1.5 ? '<h2>' : '<h3>') + B.aman(s) + (z.tg > biasa * 1.5 ? '</h2>' : '</h3>'); akhir = null; return; }
          if (BAB.test(s) && s.length < 60) { tutup(); o += '<h2>' + B.aman(s) + '</h2>'; akhir = null; return; }
          var baru = pr && (jarak > biasa * 1.95 || jarak < 0) || z.x - kiri > biasa * .9 && z.x - kiri < biasa * 5 && (!pr || z.x - pr.x > biasa * .6) || akhir && akhir.k < kanan - (kanan - kiri) * .18 && /[.!?:”"]$/.test(akhir.s.trim()) || /^([•▪●–-]|\d{1,2}[.)])\s/.test(s);
          if (baru) tutup();
          par = /[a-zà-ÿ]-$/.test(par) && /^[a-zà-ÿ]/.test(s) ? par.slice(0, -1) + s : par + (par ? ' ' : '') + s; akhir = z;
        });
      });
      tutup();
      if (total < n * 15) throw salah('PDF ini berisi gambar hasil pindai, jadi tidak ada teks yang bisa diambil. Coba alat Gambar ke Teks (OCR) di Urusanku.');
      o = o.replace(/<h2>([^<]*)<\/h2><h2>([^<]*)<\/h2>/g, '<h2>$1 $2</h2>');
      /* penanda halaman dipindah ke unsur berikutnya */
      o = o.replace(/\u0003(\d+)\u0003((?:\u0003\d+\u0003)*)<(\w+)>/g, '<$3 data-id="hal-$1">').replace(/\u0003\d+\u0003/g, '');
      return pecah(o, 'Awal');
    });
  };
})();
