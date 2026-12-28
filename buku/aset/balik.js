/* Mesin buku yang dibalik, dibuat sendiri untuk Toko Buku. Satu bab ditata menjadi halaman dengan kolom CSS (teksnya tetap teks biasa),
   lalu lembar yang sedang dibalik digambar dari salinan halaman itu. */
(function () {
  'use strict';
  var d = document, w = window, WADAH = /^(section|div|article|header|blockquote|ul|dl|main|center|aside|footer|hgroup)$/;
  function buat(k, p) { var n = d.createElement('div'); n.className = k; if (p) p.appendChild(n); return n; }
  function jepit(v, a, b) { return v < a ? a : v > b ? b : v; }

  /* o: meja, bk, isi, teks, lap, huruf() -> {uk, jb}, tepi(hal) -> {a, n}, batas(arah) -> Promise|null, pulih() -> Promise, pindah(), tengah(), tata() */
  w.Balik = function (o) {
    var B = { hal: 0, jml: 1, dua: false, aktif: false, sibuk: false }, sat = [], G = null, tarik = null, tenang = w.matchMedia('(prefers-reduced-motion:reduce)');

    /* ---------- ukuran dan tata halaman ---------- */
    function ukur() {
      var W = o.meja.clientWidth, H = o.meja.clientHeight, f = o.huruf(), penuh;
      B.dua = (W >= 760 && W / H > 1.12) || (W >= 600 && W / H > 1.5); penuh = !B.dua && W < 640;
      if (penuh) { B.w = W; B.h = H; }
      else { var sisi = B.dua ? (W >= 1000 ? 78 : W >= 860 ? 56 : 14) : 26, ab = H > 560 ? 18 : 8; B.h = Math.min(H - 2 * ab, 900); B.w = Math.floor(Math.min((W - 2 * sisi) / (B.dua ? 2 : 1), B.h * (B.dua ? .83 : .74))); if (H < 430) B.w = Math.floor((W - 2 * sisi) / 2); }
      B.penuh = penuh; B.m = Math.round(jepit(B.w * .1, 18, 72)); B.iw = B.w - 2 * B.m;
      B.fs = Math.round(f.uk * jepit(B.iw / 440, .9, 1.06) * 10) / 10; B.lh = Math.round(B.fs * f.jb * .9);
      B.mt = B.h < 430 ? 30 : 46; var mb = B.h < 430 ? 28 : 42; B.ih = Math.max(3, Math.floor((B.h - B.mt - mb) / B.lh)) * B.lh;
      var s = o.bk.style; [['w', B.w], ['h', B.h], ['m', B.m], ['mt', B.mt], ['iw', B.iw], ['ih', B.ih], ['fs', B.fs], ['lh', B.lh]].forEach(function (x) { s.setProperty('--' + x[0], x[1] + 'px'); });
      s.setProperty('--n', B.dua ? 2 : 1); o.bk.classList.toggle('dua', B.dua); o.bk.classList.toggle('penuh', penuh); o.bk.classList.toggle('ratakan', B.iw / B.fs > 19.5);
    }
    function kolom(x) { return Math.floor((x + B.m * .9) / B.w); }
    function teksLangsung(n) { for (var c = n.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && c.data.trim()) return true; return false; }
    function kumpul(akar) {
      var l = [], k = akar.getBoundingClientRect();
      (function jalan(n) {
        for (var c = n.firstElementChild; c; c = c.nextElementSibling) {
          var r = c.getClientRects(); if (!r.length) continue; var z = r[r.length - 1], a = kolom(r[0].left - k.left), b = kolom(z.left - k.left);
          if (b > a && WADAH.test(c.localName) && c.firstElementChild && !teksLangsung(c)) jalan(c); else l.push({ n: c, a: a, b: Math.max(a, b), y: r[0].top - k.top, z: z.bottom - k.top });
        }
      })(akar); return l;
    }
    function hitung() { sat = kumpul(o.teks); B.jml = sat.reduce(function (m, x) { return Math.max(m, x.b + 1); }, 1); }
    /* tk: { t: simpul teks, o: huruf ke } | { n: elemen } | { hal } | { akhir: true } */
    B.tata = function (tk) {
      if (!(G && G.lewat && !G.siap)) buang(); ukur(); o.teks.style.transform = 'none'; hitung(); if (o.tata) { o.tata(B, hitung); }
      atur(tk && tk.akhir ? B.jml - 1 : tk ? cari(tk) : 0);
    };
    function cari(tk) {
      if (tk.hal != null) return tk.hal; var k = o.teks.getBoundingClientRect(), r;
      if (tk.t && tk.t.isConnected && o.teks.contains(tk.t)) { var g = d.createRange(), a = Math.min(tk.o || 0, tk.t.data.length); g.setStart(tk.t, a); g.setEnd(tk.t, Math.min(a + 1, tk.t.data.length)); r = g.getClientRects()[0]; }
      if (!r && tk.n && tk.n.isConnected) r = tk.n.getClientRects()[0]; return r ? kolom(r.left - k.left) : 0;
    }
    B.halDari = cari;
    B.jangkar = function () {
      var r = o.isi.getBoundingClientRect(), x = r.left + B.m + 3, c;
      for (var i = 0; i < 6; i++) { var y = r.top + B.mt + B.lh * (i + .5); if (d.caretPositionFromPoint) { c = d.caretPositionFromPoint(x, y); c = c && { t: c.offsetNode, o: c.offset }; } else if (d.caretRangeFromPoint) { c = d.caretRangeFromPoint(x, y); c = c && { t: c.startContainer, o: c.startOffset }; } if (c && c.t.nodeType === 3 && o.teks.contains(c.t) && cari(c) === B.hal) return c; }
      var u = sat.filter(function (s) { return s.b >= B.hal; })[0]; return u ? { n: u.n } : { hal: B.hal };
    };
    function langkah() { return B.dua ? 2 : 1; }
    function atur(p) { p = jepit(p, 0, B.jml - 1); if (B.dua) p -= p % 2; B.hal = p; o.isi.scrollLeft = 0; o.isi.scrollTop = 0; o.teks.style.transform = 'translateX(' + -p * B.w + 'px)'; o.pindah(); }
    B.terlihat = function (p) { return p >= B.hal && p < B.hal + langkah(); };
    /* pencarian di halaman (Ctrl+F) dan tautan menggeser wadahnya: ikuti dengan pindah halaman */
    o.isi.addEventListener('scroll', function () { if (!B.aktif) return; var n = Math.round(o.isi.scrollLeft / B.w); if (o.isi.scrollLeft || o.isi.scrollTop) { o.isi.scrollLeft = 0; o.isi.scrollTop = 0; if (n && !G) atur(B.hal + n); } });

    /* ---------- salinan satu halaman ---------- */
    function salinTeks(p) {
      var i0 = -1, i1 = -1; sat.forEach(function (u, i) { if (i0 < 0 && u.b >= p) i0 = i; if (u.a <= p) i1 = i; }); if (i0 < 0 || i1 < i0 || p >= B.jml) return null;
      var a = sat[i0], g = d.createRange(); g.setStartBefore(a.n); g.setEndAfter(sat[i1].n);
      var bks = g.cloneContents(), anc = g.commonAncestorContainer, k = o.teks.cloneNode(false), jarak = d.createElement('div');
      while (anc !== o.teks) { var s = anc.cloneNode(false); s.appendChild(bks); bks = s; anc = anc.parentNode; }
      k.removeAttribute('id'); jarak.style.cssText = 'height:' + Math.max(0, a.y) + 'px;margin:0;padding:0'; k.appendChild(jarak); k.appendChild(bks); k.style.transform = 'translateX(' + -(p - a.a) * B.w + 'px)';
      var cs = getComputedStyle(a.n), n = jarak.nextElementSibling, asal = a.n, jalur = []; for (; asal !== o.teks; asal = asal.parentNode) jalur.unshift(asal);
      jalur.forEach(function (x, i) { if (!n) return; n.style.marginTop = '0'; if (i < jalur.length - 1) { n.style.paddingTop = '0'; n.style.borderTopWidth = '0'; n = n.firstElementChild; } else n.style.textIndent = cs.textIndent; });
      k._periksa = function () { var q = kumpul(k), z = q[q.length - 1], y = sat[i1], x = q[1]; if (!z || !x) return true; return Math.abs(z.y - y.y) < 1.5 && z.a === y.a - a.a && Math.abs(x.y - a.y) < 1.5; };
      return k;
    }
    function halaman(p, sisi, kelas) {
      var n = buat('bk-hal ' + sisi + ' ' + (kelas || ''), o.lap), k = p == null ? null : salinTeks(p); if (p == null) return n;
      if (k) { n.appendChild(k); if (!k._periksa()) { k.remove(); k = o.teks.cloneNode(true); k.removeAttribute('id'); k.style.transform = 'translateX(' + -p * B.w + 'px)'; n.appendChild(k); } Array.prototype.forEach.call(k.querySelectorAll('img'), function (g) { g.loading = 'eager'; g.decoding = 'sync'; }); }
      var t = o.tepi(p); buat('kp', n).textContent = t.a; buat('hl', n).textContent = t.n; return n;
    }

    /* ---------- hitungan lipatan ---------- */
    function potong(M, n, t) { // persegi halaman [0,w]x[0,h] dipotong garis lipat
      var q = [[0, 0], [B.w, 0], [B.w, B.h], [0, B.h]], r = [], i, a, b, x, y; function s(p) { return ((p[0] - M[0]) * n[0] + (p[1] - M[1]) * n[1]) * t; }
      for (i = 0; i < 4; i++) { a = q[i]; b = q[(i + 1) % 4]; x = s(a); y = s(b); if (x >= 0) r.push(a); if (x * y < 0) { var f = x / (x - y); r.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); } } return r;
    }
    function poli(l) { return l.length < 3 ? 'polygon(0 0,0 0,0 0)' : 'polygon(' + l.map(function (p) { return p[0].toFixed(2) + 'px ' + p[1].toFixed(2) + 'px'; }).join(',') + ')'; }
    function batasi(L, P) { // kertas tidak bisa melar
      var y = L.C[1], x = P[0], v = P[1], j = Math.hypot(x, v - y); if (j > B.w) { x *= B.w / j; v = y + (v - y) * B.w / j; }
      var y2 = B.h - y, m = Math.hypot(B.w, B.h), k = Math.hypot(x, v - y2); if (k > m) { x *= m / k; v = y2 + (v - y2) * m / k; } return [x, v];
    }
    function lukis(L, P) {
      P = L.P = batasi(L, P); var dx = L.C[0] - P[0], dy = L.C[1] - P[1], j = Math.hypot(dx, dy);
      if (j < .6) { L.dpn.style.clipPath = 'none'; L.bks.style.visibility = L.by.style.visibility = L.bd.style.visibility = 'hidden'; return; }
      L.bks.style.visibility = L.by.style.visibility = L.bd.style.visibility = ''; var n = [dx / j, dy / j], M = [(L.C[0] + P[0]) / 2, (L.C[1] + P[1]) / 2], c = L.cermin, W = B.w;
      function rumah(p) { return c ? [W - p[0], p[1]] : p; } // sisi kiri adalah cermin sisi kanan
      function dalam(p) { return c ? p : [W - p[0], p[1]]; }
      L.dpn.style.clipPath = poli(potong(M, n, -1).map(rumah)); L.blk.style.clipPath = poli(potong(M, n, 1).map(dalam));
      var nx = c ? -n[0] : n[0], ny = n[1], mx = c ? -M[0] : M[0], s0 = c ? 0 : W, t = ((s0 - mx) * nx - M[1] * ny) * 2;
      L.blk.style.transform = 'matrix(' + [2 * nx * nx - 1, 2 * nx * ny, -2 * nx * ny, 1 - 2 * ny * ny, s0 - t * nx, -t * ny].map(function (v) { return v.toFixed(5); }).join(',') + ')';
      var kuat = Math.sin(Math.PI * jepit((W - P[0]) / (2 * W), 0, 1)), sd = Math.atan2(ny, nx), lb = Math.min(W * .42, j * .5 + 8), mr = rumah(M), md = dalam(M);
      L.by.style.cssText = 'opacity:' + (.25 + .75 * kuat).toFixed(3) + ';width:' + Math.max(24, W * .2 * (.35 + kuat)).toFixed(1) + 'px;transform:translate(' + mr[0].toFixed(1) + 'px,' + mr[1].toFixed(1) + 'px) rotate(' + sd.toFixed(4) + 'rad)';
      L.bd.style.cssText = 'opacity:' + kuat.toFixed(3) + ';transform:translate(' + mr[0].toFixed(1) + 'px,' + mr[1].toFixed(1) + 'px) rotate(' + (sd + Math.PI).toFixed(4) + 'rad)';
      L.kl.style.cssText = 'opacity:' + (.3 + .7 * kuat).toFixed(3) + ';width:' + lb.toFixed(1) + 'px;transform:translate(' + md[0].toFixed(1) + 'px,' + md[1].toFixed(1) + 'px) rotate(' + Math.atan2(ny, -nx).toFixed(4) + 'rad)';
    }

    /* ---------- satu lembar yang dibalik ---------- */
    function buang() { if (G) { cancelAnimationFrame(G.raf); G = null; } tarik = null; o.lap.textContent = ''; o.bk.classList.remove('gerak'); }
    function lembar(arah, atas, ke) {
      var lama = B.hal, baru = ke == null ? lama + arah * langkah() : ke, lewat = baru < 0 || baru >= B.jml, L = { arah: arah, lama: lama, cermin: B.dua && arah < 0, C: [B.w, atas ? 0 : B.h], lewat: lewat, naik: !B.dua && arah < 0, siap: false };
      if (B.dua) { L.diam = halaman(arah > 0 ? lama : lama + 1, arah > 0 ? 'kr' : 'kn'); L.dpn = halaman(arah > 0 ? lama + 1 : lama, arah > 0 ? 'kn' : 'kr'); } else { L.diam = halaman(lama, 'st'); if (arah > 0) L.dpn = L.diam; }
      var ganti; if (lewat) { ganti = o.batas(arah); if (!ganti) { o.lap.textContent = ''; return null; } } else { atur(baru); ganti = Promise.resolve(); }
      G = L; o.bk.classList.add('gerak');
      L.janji = ganti.then(function () {
        if (G !== L) return; if (L.naik) L.dpn = halaman(B.hal, 'st');
        L.bwh = buat('bk-hal bening ' + (L.cermin ? 'kr' : B.dua ? 'kn' : 'st')); o.lap.insertBefore(L.bwh, L.dpn); L.by = buat('by', L.bwh); L.bd = buat('bd', L.dpn);
        L.bks = buat('bks', o.lap); L.blk = halaman(B.dua ? (arah > 0 ? B.hal : B.hal + 1) : null, L.cermin ? 'kn' : 'kr', 'blk'); L.bks.appendChild(L.blk); L.kl = buat('kl', L.blk);
        L.siap = true; lukis(L, L.naik ? [-B.w, L.C[1]] : L.mau || [B.w, L.C[1]]);
      }); return L;
    }
    function jalan(L, jadi, lama) { // jadi: lembarnya pindah, atau kembali ke tempatnya
      var kiri = jadi !== L.naik, A = L.P.slice(), Z = [kiri ? -B.w : B.w, L.C[1]], t0 = 0, ang = L.C[1] ? -1 : 1, x0 = Math.acos(jepit(A[0] / B.w, -1, 1)), x1 = kiri ? Math.PI : 0, dy = A[1] - L.C[1], lift = B.h * (B.dua ? .13 : .07) * Math.abs(x1 - x0) / Math.PI;
      L.jadi = jadi; lama = Math.max(150, lama * Math.pow(Math.abs(x1 - x0) / Math.PI, .7));
      return new Promise(function (ya) {
        L.beres = function () { cancelAnimationFrame(L.raf); if (G !== L) return ya(); if (jadi) { buang(); ya(); } else if (L.lewat) { L.siap = false; o.pulih(L.lama).then(function () { buang(); ya(); }); } else { atur(L.lama); buang(); ya(); } };
        (function bingkai(t) { if (G !== L) return ya(); if (!t0) t0 = t || 0; var f = t ? Math.min(1, (t - t0) / lama) : 0, e = f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2; lukis(L, f >= 1 ? Z : [B.w * Math.cos(x0 + (x1 - x0) * e), L.C[1] + dy * (1 - e) + ang * lift * Math.sin(Math.PI * e)]); if (f < 1) L.raf = requestAnimationFrame(bingkai); else L.beres(); })();
      });
    }
    B.balik = function (arah) {
      if (!B.aktif || B.tutup) return Promise.resolve(); if (G) { if (!G.siap || !G.beres) return Promise.resolve(); G.beres(); }
      if (tenang.matches) { var p = B.hal + arah * langkah(); if (p < 0 || p >= B.jml) return o.batas(arah) || Promise.resolve(); atur(p); return Promise.resolve(); }
      var L = lembar(arah, false); if (!L) return Promise.resolve(); if (o.bunyi) o.bunyi(); return L.janji.then(function () { return G === L ? jalan(L, true, B.dua ? 720 : 460) : null; });
    };
    /* lompat jauh: satu lembar dibalik sebagai tanda arah */
    B.ke = function (p) {
      p = jepit(p, 0, B.jml - 1); if (B.dua) p -= p % 2; if (p === B.hal) return Promise.resolve(); if (G) buang(); if (tenang.matches) { atur(p); return Promise.resolve(); }
      var L = lembar(p > B.hal ? 1 : -1, false, p); return L.janji.then(function () { return G === L ? jalan(L, true, 620) : null; });
    };

    /* ---------- jari, tetikus, roda ---------- */
    function posisi(e) { var r = o.bk.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    function keKertas(L, p) { var x = p[0] - (B.dua ? B.w : 0); return [L.cermin ? -x : x, p[1]]; }
    o.meja.addEventListener('pointerdown', function (e) {
      if (!B.aktif || B.tutup || !e.isPrimary || e.button || e.target.closest('button,a,input,figure.gb')) return; var p = posisi(e), W = B.w * (B.dua ? 2 : 1), tp = Math.max(B.m, 34);
      tarik = { id: e.pointerId, x: e.clientX, y: e.clientY, p: p, t: e.timeStamp, tetikus: e.pointerType === 'mouse', tepi: p[0] > -10 && p[0] < tp ? -1 : p[0] > W - tp && p[0] < W + 10 ? 1 : 0 };
      if (tarik.tetikus && tarik.tepi) e.preventDefault();
    });
    w.addEventListener('pointermove', function (e) {
      var T = tarik; if (!T || e.pointerId !== T.id) return; var dx = e.clientX - T.x, dy = e.clientY - T.y;
      if (!T.L) {
        if (T.gagal || Math.hypot(dx, dy) < 9) return; var arah = dx < 0 ? 1 : -1; if (tenang.matches || (T.tetikus ? T.tepi !== arah : Math.abs(dx) < Math.abs(dy) || String(w.getSelection()))) { T.gagal = true; return; }
        if (G) { if (!G.beres) { T.gagal = true; return; } G.beres(); tarik = T; } T.L = lembar(arah, T.p[1] < B.h * .3); if (!T.L) { T.gagal = true; return; } try { o.meja.setPointerCapture(e.pointerId); } catch (x) { /* jarinya sudah lepas */ }
      }
      var L = T.L, P; T.v = (e.clientX - (T.lx || T.x)) / Math.max(1, e.timeStamp - (T.lt || T.t)); T.lx = e.clientX; T.lt = e.timeStamp;
      if (T.tetikus) P = keKertas(L, posisi(e)); else { var a = 1.7 * (L.cermin ? -dx : dx); P = [(L.naik ? -B.w : B.w) + a, L.C[1] + dy * .5]; }
      P[0] = jepit(P[0], -B.w, B.w); L.mau = P; if (L.siap && G === L) lukis(L, P); else if (G !== L) tarik = null;
    });
    function lepas(e) {
      var T = tarik; if (!T || e.pointerId !== T.id) return; tarik = null; if (!T.L) return; T.usai = true; usai = e.timeStamp; var L = T.L;
      L.janji.then(function () { if (G !== L) return; var f = (B.w - L.P[0]) / (2 * B.w), cp = (T.v || 0) * (L.arah > 0 ? -1 : 1), jadi = e.type !== 'pointercancel' && (cp > .35 || (cp > -.2 && (L.naik ? 1 - f : f) > .3)); if (jadi && o.bunyi) o.bunyi(); jalan(L, jadi, B.dua ? 620 : 420); });
    }
    var usai = -1e4; w.addEventListener('pointerup', lepas); w.addEventListener('pointercancel', lepas);
    o.meja.addEventListener('click', function (e) {
      if (!B.aktif || e.timeStamp - usai < 350) return; if (B.tutup) { if (o.bukaSampul) o.bukaSampul(); return; } if (e.target.closest('button,a,input,summary,figure.gb') || String(w.getSelection())) return;
      var p = posisi(e), W = B.w * (B.dua ? 2 : 1), jari = e.pointerType ? e.pointerType !== 'mouse' : w.matchMedia('(pointer:coarse)').matches, z = jari ? W * (B.dua ? .16 : .3) : Math.max(B.m, 34);
      if (p[0] < z) B.balik(-1); else if (p[0] > W - z) B.balik(1); else if (jari) o.tengah();
    });
    var rd = 0, rt = 0, rk = 0;
    o.meja.addEventListener('wheel', function (e) {
      if (!B.aktif || e.ctrlKey) return; e.preventDefault(); var n = e.timeStamp; if (n - rk > 220) rd = 0; rk = n; if (n - rt < 480) return;
      rd += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX; if (Math.abs(rd) > 45) { B.balik(rd > 0 ? 1 : -1); rd = 0; rt = n; }
    }, { passive: false });

    /* ---------- sampul ---------- */
    B.pasangSampul = function (gb) {
      ukur(); B.tutup = true; o.bk.classList.add('tutup'); var s = buat('bk-spl', o.bk), a = buat('mk dp', s), b = buat('mk bl', s); a.appendChild(gb); B.spl = s; B.bl = b;
    };
    B.lepasSampul = function () {
      if (!B.spl) return Promise.resolve(); var s = B.spl; B.spl = null;
      if (tenang.matches) { s.remove(); B.tutup = false; o.bk.classList.remove('tutup'); return Promise.resolve(); }
      if (B.dua) { var k = halaman(B.hal, 'kr'); k.style.left = '0'; B.bl.appendChild(k); }
      return new Promise(function (ya) { var sl = function () { if (!s.parentNode) return; s.remove(); o.bk.classList.remove('tutup', 'buka'); B.tutup = false; ya(); }; void o.bk.offsetWidth; o.bk.classList.add('buka'); s.addEventListener('transitionend', function (e) { if (e.target === s) sl(); }); setTimeout(sl, 1500); });
    };
    B._uji = { lembar: lembar, lukis: lukis, buang: buang, kini: function () { return G; } };
    return B;
  };
})();
