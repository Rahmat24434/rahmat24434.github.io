/* Bengkel Sendiri: pencarian, kemajuan langkah, mode bengkel, gambar 3D, dan catatan di perangkat. */
(function () {
  'use strict';
  var U = window.Cabang, q = U.q, qa = U.qa, S = U.muat('bengkel', null) || {}; S.p = S.p || {}; S.s = S.s || []; S.c = S.c || [];
  var tulis = function () { U.simpan('bengkel', S); }, B = window.BS, D = window.BSC || [], aman = U.aman, dasar = '/perbaikan/', tenang = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var gbr = function (f) { return f ? dasar + 'g/' + f + '.webp' : ''; };

  /* ---- pencarian */
  var lipat = function (t) { return ' ' + String(t).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' '; };
  var bentuk = function (w) { var h = [w]; [[/^kran$/, 'keran'], [/^colokan$/, 'stopkontak'], [/^bunyi$/, 'berisik'], [/^bocor$/, 'menetes'], [/^rusak$/, ''], [/^mampet$/, 'tersumbat'], [/^nyala$/, 'hidup'], [/^muter$/, 'berputar'], [/^gak$|^ga$|^nggak$|^ngga$/, 'tidak'], [/^ngecas$|^charge$|^charging$/, 'cas'], [/^wc$|^toilet$/, 'kloset'], [/^kendor$|^kendur$|^goyang$/, 'longgar'], [/^double$|^dobel$/, 'ganda'], [/^click$|^klik$/, 'klik'], [/^kedip$|^ngedip$/, 'berkedip'], [/^netes$|^rembes$/, 'menetes'], [/^gosong$/, 'panas'], [/^aki$/, 'aki'], [/^lemot$|^lelet$/, 'lemot'], [/^sedot$|^nyedot$|^isap$/, 'mengisap'], [/^muter$|^mutar$/, 'berputar']].forEach(function (x) { if (x[0].test(w)) h.push(x[1]); }); return h; };
  var ABAI = /^(cara|yang|di|ke|dan|atau|saya|untuk|dengan|memperbaiki|perbaiki|benerin|betulkan|servis|sendiri|kenapa|mengapa|apa|rusak|kok|nya|punya)$/;
  D.forEach(function (d) { d.j = lipat(d[1]); d.a = d.j + lipat(d[2] + ' ' + d[5]); });
  function cari(t, n) {
    var k = lipat(t).trim().split(' ').filter(Boolean), inti = k.filter(function (w) { return !ABAI.test(w); }); if (inti.length) k = inti; if (!k.length) return [];
    var nilai = D.map(function (d) {
      var s = 0, kena = 0; k.forEach(function (w) { var ada = 0; bentuk(w).forEach(function (v) { if (!v) return; if (d.j.indexOf(' ' + v + ' ') >= 0) ada = Math.max(ada, 10); else if (d.j.indexOf(' ' + v) >= 0) ada = Math.max(ada, 7); else if (d.a.indexOf(' ' + v) >= 0) ada = Math.max(ada, 3); else if (v.length > 4 && d.a.indexOf(v.replace(/^(me|ber|ter|di)(ng|ny|n|m)?/, '')) >= 0) ada = Math.max(ada, 1.5); }); if (ada) kena++; s += ada; });
      return kena ? [s / k.length + [2.4, 3, 1.6, 0, -1, 0][d[0]] - (k.length - kena) * 4 - d.j.length / 90, d, kena] : null;
    }).filter(Boolean).sort(function (a, b) { return b[0] - a[0]; }), penuh = nilai.filter(function (x) { return x[2] === k.length; });
    if (penuh.length < 3) { var top = Math.max.apply(0, nilai.map(function (x) { return x[2]; }).concat(0)); penuh = penuh.concat(nilai.filter(function (x) { return x[2] < k.length && x[2] >= top - (penuh.length ? 1 : 0) && x[0] > (k.length > 1 ? .5 : 2); })); }
    return penuh.slice(0, n || 8).map(function (x) { return x[1]; });
  }
  window.BengkelCari = cari;
  qa('form[role=search]').forEach(function (f) {
    var i = q('input[type=search]', f), u = q('.usul', f), k = -1; if (!i || !u) return;
    var tutup = function () { u.hidden = true; k = -1; };
    var isi = function () { var t = i.value.trim(); if (t.length < 2) return tutup(); var h = cari(t, 7); u.innerHTML = h.map(function (d) { return '<li><a href="' + dasar + d[3] + '">' + (d[4] ? '<img src="' + gbr(d[4]) + '" alt="" width="56" height="42">' : '<i></i>') + '<b>' + aman(d[1]) + '</b><small>' + aman(d[2]) + '</small></a></li>'; }).join('') || '<li class="kosong">Belum ada panduannya. Coba nama barangnya saja.</li>'; u.hidden = false; k = -1; };
    i.addEventListener('input', isi); i.addEventListener('focus', isi);
    i.addEventListener('keydown', function (e) { var a = qa('a', u); if (e.key === 'Escape') return tutup(); if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' || u.hidden || !a.length) { if (e.key === 'Enter' && k >= 0 && a[k]) { e.preventDefault(); location.href = a[k].href; } return; } e.preventDefault(); if (k >= 0) a[k].removeAttribute('aria-selected'); k = (k + (e.key === 'ArrowDown' ? 1 : -1) + a.length) % a.length; a[k].setAttribute('aria-selected', 'true'); a[k].scrollIntoView({ block: 'nearest' }); });
    document.addEventListener('pointerdown', function (e) { if (!f.contains(e.target)) tutup(); }); f.addEventListener('focusout', function () { setTimeout(function () { if (!f.contains(document.activeElement)) tutup(); }, 150); });
    f.addEventListener('submit', function () { U.hitung('perbaikan cari'); });
  });
  if (q('#hasil')) { var kata = new URLSearchParams(location.search).get('q') || ''; qa('form[role=search] input[type=search]').forEach(function (i) { i.value = kata; }); if (kata) { var hs = cari(kata, 40); q('#jc').textContent = hs.length ? 'Hasil untuk "' + kata + '"' : 'Belum ada hasil untuk "' + kata + '"'; document.title = q('#jc').textContent + ' - Bengkel Sendiri'; q('#hasil').innerHTML = hs.length ? '<ul class="sc">' + hs.map(function (d) { return '<li><a href="' + dasar + d[3] + '">' + (d[4] ? '<img src="' + gbr(d[4]) + '" alt="" width="92" height="69" loading="lazy">' : '<img alt="" width="92" height="69">') + '<b>' + aman(d[1]) + '</b><span>' + aman(d[2]) + '</span></a></li>'; }).join('') + '</ul>' : '<p class="kotak-kosong">Coba tulis nama barangnya saja, misalnya "setrika" atau "keran". Kalau memang belum ada, minta lewat tautan komentar di bawah halaman.</p>'; } }

  /* ---- gambar 3D */
  var muat3, siap3;
  function tiga(f) { if (window.Tiga) return f(window.Tiga); if (!siap3) siap3 = []; siap3.push(f); if (muat3) return; muat3 = 1; var s = document.createElement('script'); s.src = '/perbaikan/aset/tiga.js?v=3f367c0c02'; s.onload = function () { siap3.forEach(function (g) { g(window.Tiga); }); siap3 = null; }; s.onerror = function () { muat3 = 0; siap3 = null; U.roti('Gambar 3D belum bisa dimuat. Periksa internetmu.'); }; document.head.appendChild(s); }
  function buka3(g, main) {
    if (g._3) return; var b = q('.b3', g), lama = b ? b.innerHTML : ''; if (b) { b.disabled = true; b.textContent = 'Memuat...'; }
    tiga(function (T) {
      if (b) { b.disabled = false; b.innerHTML = lama; } if (!T || !T.bisa()) return U.roti('Peramban ini belum mendukung gambar 3D.');
      var no = qa('.no', g), tk = qa('.ttk', g), gr = qa('.grs line', g), awal = no.map(function (n, i) { return [n.style.left, n.style.top, tk[i].style.left, tk[i].style.top].map(parseFloat); }), a = JSON.parse(g.getAttribute('data-g')), t3 = q('.t3', g), isi = t3 ? t3.innerHTML : '';
      g.classList.add('tiga'); U.hitung('perbaikan 3d');
      var pasang = function (x, y, u, v, i) { no[i].style.left = x + '%'; no[i].style.top = y + '%'; tk[i].style.left = u + '%'; tk[i].style.top = v + '%'; [0, 1].forEach(function (k) { var l = gr[i * 2 + k]; if (!l) return; l.setAttribute('x1', x); l.setAttribute('y1', y); l.setAttribute('x2', u); l.setAttribute('y2', v); }); };
      g._3 = T.buka(g, { m: g.getAttribute('data-m'), g: a, p3: JSON.parse(g.getAttribute('data-p3') || '[]'), mulai: main === false || !a.m || tenang ? 1 : 0, nomor: function (p, tampak) { p.forEach(function (c, i) { if (!awal[i]) return; pasang(c[0] + awal[i][0] - awal[i][2], c[1] + awal[i][1] - awal[i][3], c[0], c[1], i); }); no.concat(tk).forEach(function (n) { n.style.opacity = tampak ? 1 : 0; }); var s = q('.grs', g); if (s) s.style.opacity = tampak ? 1 : 0; }, selesai: function () { g._3 = null; g.classList.remove('tiga'); awal.forEach(function (w, i) { pasang(w[0], w[1], w[2], w[3], i); }); no.concat(tk).forEach(function (n) { n.style.opacity = ''; }); if (t3) { t3.innerHTML = isi; ikat(g); } } });
      if (main !== false && a.m && !tenang) setTimeout(function () { g._3 && g._3.main(1000); }, 250);
      if (t3) { t3.innerHTML = (a.m ? '<button type="button" class="ul">Ulangi gerakan</button>' : '') + '<button type="button" class="tp">Tutup 3D</button>'; q('.tp', t3).onclick = function (e) { e.stopPropagation(); g._3 && g._3.tutup(); }; var ul = q('.ul', t3); if (ul) ul.onclick = function (e) { e.stopPropagation(); g._3 && g._3.main(1000); }; if (!S.t3) { S.t3 = 1; tulis(); U.roti('Geser gambar untuk memutarnya'); } }
    });
  }
  function ikat(g) { var b = q('.b3', g); if (b) b.onclick = function (e) { e.stopPropagation(); buka3(g); }; }
  qa('.gb[data-g]').forEach(ikat);

  /* ---- nomor di teks menyala di gambar */
  document.addEventListener('pointerover', function (e) { var l = e.target.closest && e.target.closest('.pn'); qa('.gb .no.nyala').forEach(function (n) { n.classList.remove('nyala'); }); if (!l) return; var a = l.closest('.lk>li,.isi2,.bdn'); if (!a) return; var n = q('.gb .no[data-n="' + l.getAttribute('data-n') + '"]', a); if (n) n.classList.add('nyala'); });

  /* ---- beranda: bongkar barang dengan meteran */
  var bd = q('#bedah');
  if (bd) {
    var fg = q('.gb', bd), rg = q('.tarik input', bd), BD = window.BEDAH, kini = 0, v3 = null, sedang = 0, buka = function (mulai, lalu) {
      if (v3) return lalu && lalu(); if (sedang) return; sedang = 1;
      tiga(function (T) { sedang = 0; if (!T || !T.bisa()) { rg.disabled = true; return; } fg.classList.add('tiga'); v3 = T.buka(fg, { m: BD[kini].m, g: BD[kini].g, mulai: mulai, selesai: function () { v3 = null; fg.classList.remove('tiga'); } }); U.hitung('perbaikan bongkar'); if (lalu) lalu(); });
    };
    rg.addEventListener('input', function () { var v = rg.value / 100; if (v3) v3.maju(v); else buka(v, function () { v3.maju(rg.value / 100); }); });
    fg.addEventListener('pointerdown', function () { if (!v3) buka(rg.value / 100); });
    qa('.ganti button', bd).forEach(function (b) { b.onclick = function () { qa('.ganti button', bd).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); kini = +b.getAttribute('data-b'); if (v3) v3.tutup(); q('img', fg).src = BD[kini].i; q('img', fg).alt = BD[kini].n + ' yang dibongkar'; rg.value = 100; buka(tenang ? 1 : 0, function () { if (!tenang && v3) v3.main(1100); }); }; });
    qa('.saring input').forEach(function (i) { i.addEventListener('change', function () { qa('#perangkat .pr li').forEach(function (l) { l.hidden = !!i.value && l.getAttribute('data-k') !== i.value; }); }); });
  }

  /* ---- halaman perangkat: buka keluhan dari alamat */
  function kePenyebab() { var m = /^#gejala-\d+$/.exec(location.hash), d = m && q(m[0]); if (!d) return; qa('.gjl details').forEach(function (x) { x.open = x === d; }); d.scrollIntoView({ block: 'center' }); }
  if (q('.gjl')) { kePenyebab(); addEventListener('hashchange', kePenyebab); qa('.sbb li').forEach(function (l) { var t = q('.tj2', l), b = document.createElement('button'); b.type = 'button'; b.className = 'tb kecil'; b.textContent = 'Bukan ini'; b.onclick = function () { var x = l.classList.toggle('bukan'); b.textContent = x ? 'Periksa lagi' : 'Bukan ini'; }; t.appendChild(b); }); }

  /* ---- suku cadang */
  qa('[data-kunci]').forEach(function (b) { b.onclick = function () { U.salin(b.getAttribute('data-kunci'), 'Tersalin. Tempel di kolom pencarian toko.'); }; });

  /* ---- panduan */
  if (B) {
    var P = S.p[B.h] || { l: [], a: [] }, cek = qa('.cek input'), pk = qa('.siap .pk input'), mt = q('.mtr'), li = qa('.lk>li'), nav = qa('.mtr a'); P.a = P.a || [];
    var catat = function () { P.t = Date.now(); P.l = cek.map(function (c, i) { return c.checked ? i + 1 : 0; }).filter(Boolean); P.a = pk.map(function (c, i) { return c.checked ? i : -1; }).filter(function (i) { return i >= 0; }); if (P.l.length || P.a.length) S.p[B.h] = P; else delete S.p[B.h]; tulis(); ukur(); };
    var ukur = function () { var n = cek.filter(function (c) { return c.checked; }).length; qa('.mtr').forEach(function (m) { m.style.setProperty('--maju', n / B.n); qa('li', m).forEach(function (l, i) { l.classList.toggle('sudah', i < n); }); }); };
    cek.forEach(function (c, i) { c.checked = P.l.indexOf(i + 1) >= 0; c.addEventListener('change', function () { catat(); if (c.checked && li[i + 1]) li[i + 1].scrollIntoView({ behavior: tenang ? 'auto' : 'smooth' }); else if (c.checked) { q('#usai').scrollIntoView({ behavior: tenang ? 'auto' : 'smooth', block: 'center' }); U.hitung('perbaikan selesai'); } }); });
    pk.forEach(function (c, i) { c.checked = P.a.indexOf(i) >= 0; c.addEventListener('change', catat); }); ukur();
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting) { var i = li.indexOf(x.target); nav.forEach(function (a, k) { if (k === i) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); }); } }); }, { rootMargin: '-35% 0px -60% 0px' }); li.forEach(function (l) { io.observe(l); }); }
    var bs = q('#b-simpan'), lihatSimpan = function () { var a = S.s.some(function (x) { return x.h === B.h; }); bs.setAttribute('aria-pressed', a); q('span', bs).textContent = a ? 'Tersimpan' : 'Simpan'; }; lihatSimpan();
    bs.onclick = function () { var a = S.s.some(function (x) { return x.h === B.h; }); S.s = S.s.filter(function (x) { return x.h !== B.h; }); if (!a) S.s.unshift({ h: B.h, j: B.j, t: Date.now() }); tulis(); lihatSimpan(); U.roti(a ? 'Dihapus dari simpanan' : 'Tersimpan. Buka lewat menu Punya saya.'); };
    q('#b-cetak').onclick = function () { qa('.gb img').forEach(function (i) { i.loading = 'eager'; }); setTimeout(function () { print(); }, 500); };
    q('#b-bagi').onclick = function () { var d = { title: B.j, text: B.j + ', panduan bergambar ' + B.n + ' langkah', url: location.origin + location.pathname }; if (navigator.share) navigator.share(d).catch(function () { /* batal */ }); else U.salin(d.url, 'Tautan tersalin'); };
    q('#b-beres').onclick = function () { S.c.unshift({ h: B.h, j: B.j, d: B.d, t: Date.now() }); delete S.p[B.h]; P = { l: [], a: [] }; tulis(); U.hitung('perbaikan beres'); this.disabled = true; this.textContent = 'Tercatat'; U.roti('Selamat, satu barang selamat dari tempat sampah. Catatannya ada di Punya saya.'); };

    /* ---- mode bengkel */
    var dl, no = 0, kunci = null, suara = 0;
    var nyala = function () { if ('wakeLock' in navigator) navigator.wakeLock.request('screen').then(function (w) { kunci = w; }).catch(function () { /* abaikan */ }); };
    var diam = function () { suara = 0; if (window.speechSynthesis) speechSynthesis.cancel(); var b = dl && q('.bc', dl); if (b) b.setAttribute('aria-pressed', 'false'); };
    var baca = function () { if (!window.speechSynthesis) return U.roti('Peramban ini belum bisa membacakan.'); speechSynthesis.cancel(); var l = li[no], t = q('h2', l).lastChild.textContent + '. ' + qa('.bt li,.catat', l).map(function (x) { return x.classList.contains('pn') ? x.lastChild.textContent : x.textContent; }).join(' '), u = new SpeechSynthesisUtterance(t); u.lang = 'id-ID'; u.rate = .95; u.onend = function () { if (suara === u) diam(); }; suara = u; speechSynthesis.speak(u); q('.bc', dl).setAttribute('aria-pressed', 'true'); };
    var isi = function (n) {
      var g0 = q('.gb', dl); if (g0 && g0._3) g0._3.tutup(); no = Math.max(0, Math.min(B.n - 1, n)); var l = li[no], g = q('.gb', l).cloneNode(true); qa('.k3', g).forEach(function (k) { k.remove(); }); g.classList.remove('tiga'); g.style.cssText = ''; var im = q('img', g); im.loading = 'eager';
      var tx = q('.tx', l).cloneNode(true); qa('.cek', tx).forEach(function (c) { c.remove(); }); var b = q('.bdn', dl); b.innerHTML = '<div class="wdh"></div>'; b.firstChild.appendChild(g); b.appendChild(tx); b.scrollTop = 0; ikat(g); q('.mu', dl).disabled = !no; q('.la', dl).innerHTML = no === B.n - 1 ? 'Selesai' : 'Lanjut'; qa('.mtr a', dl).forEach(function (a, i) { if (i === no) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); }); if (suara) baca();
      if (li[no + 1]) { var p = new Image(); p.src = q('img', li[no + 1]).getAttribute('src'); }
    };
    var mode = function (n) {
      if (!dl) {
        dl = document.createElement('dialog'); dl.className = 'mb'; dl.setAttribute('aria-label', 'Mode bengkel');
        dl.innerHTML = '<div><div class="ats"><b>' + aman(B.j) + '</b><button type="button" class="tb kecil bc" aria-pressed="false">Bacakan</button><button type="button" class="tb kecil tt">Tutup</button></div><nav class="mtr" aria-label="Langkah">' + mt.innerHTML + '</nav></div><div class="bdn"></div><div class="bwh"><button type="button" class="tb mu">Mundur</button><button type="button" class="tb isi la">Lanjut</button></div>'; document.body.appendChild(dl);
        q('.tt', dl).onclick = function () { dl.close(); }; q('.bc', dl).onclick = function () { if (suara) diam(); else baca(); }; q('.mu', dl).onclick = function () { isi(no - 1); };
        q('.la', dl).onclick = function () { if (!cek[no].checked) { cek[no].checked = true; catat(); } if (no < B.n - 1) isi(no + 1); else { dl.close(); q('#usai').scrollIntoView({ block: 'center' }); } };
        qa('.mtr a', dl).forEach(function (a, i) { a.onclick = function (e) { e.preventDefault(); isi(i); }; });
        dl.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') q('.la', dl).click(); if (e.key === 'ArrowLeft' && no) isi(no - 1); });
        dl.addEventListener('close', function () { diam(); var g = q('.gb', dl); if (g && g._3) g._3.tutup(); if (kunci) { kunci.release(); kunci = null; } document.documentElement.style.overflow = ''; });
      }
      document.documentElement.style.overflow = 'hidden'; dl.showModal(); ukur(); isi(n); nyala(); U.hitung('perbaikan mode bengkel');
    };
    q('#b-mode').onclick = function () { var n = cek.findIndex(function (c) { return !c.checked; }); mode(n < 0 ? 0 : n); };
    li.forEach(function (l, i) { q('.gb', l).addEventListener('click', function (e) { if (e.target.closest('.t3') || this._3) return; mode(i); }); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && dl && dl.open) nyala(); });
  }

  /* ---- punya saya */
  if (q('#simpanan')) {
    var kini2 = function (h) { return D.filter(function (d) { return d[3] === h + '/'; })[0]; }, tgl = function (t) { return new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }); };
    var daftar = function (el, x, kosong, sub) { x = x.map(function (a) { return [a, kini2(a.h)]; }).filter(function (a) { return a[1]; }); el.innerHTML = x.length ? '<ul class="sc">' + x.map(function (a) { return '<li><a href="' + dasar + a[1][3] + '"><img src="' + gbr(a[1][4]) + '" alt="" width="92" height="69"><b>' + aman(a[1][1]) + '</b><span>' + sub(a[0]) + '</span></a></li>'; }).join('') + '</ul>' : '<p class="kotak-kosong">' + kosong + '</p>'; };
    var gambarSaya = function () {
      daftar(q('#jalan'), Object.keys(S.p).map(function (h) { return { h: h, t: S.p[h].t, l: S.p[h].l }; }).sort(function (a, b) { return b.t - a.t; }), 'Belum ada. Centang satu langkah di panduan mana pun, dan kemajuannya muncul di sini.', function (a) { return a.l.length + ' langkah selesai, ' + tgl(a.t); });
      daftar(q('#simpanan'), S.s, 'Belum ada. Tekan Simpan di panduan yang ingin kamu baca nanti.', function (a) { return 'Disimpan ' + tgl(a.t); });
      q('#catatan').innerHTML = S.c.length ? '<ul class="lapor">' + S.c.map(function (c, i) { return '<li><time>' + tgl(c.t) + '</time><a href="' + dasar + c.h + '/">' + aman(c.j) + '</a><button type="button" class="tx-tb" data-i="' + i + '">Hapus</button></li>'; }).join('') + '</ul>' : '<p class="kotak-kosong">Belum ada. Tekan Tandai beres setelah selesai memperbaiki.</p>';
      qa('#catatan [data-i]').forEach(function (b) { b.onclick = function () { S.c.splice(+b.getAttribute('data-i'), 1); tulis(); gambarSaya(); }; });
    }; gambarSaya();
  }

  /* ---- perbaiki atau ganti */
  var fl = q('#layak');
  if (fl) {
    var el = fl.elements, angka = function (t) { return +String(t).replace(/\D/g, '') || 0; }, rp = function (n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); };
    var hitung = function () {
      var s = angka(el.s.value), h = angka(el.h.value), u = +el.u.value || 0, w = Math.max(1, +el.w.value || 7), o = q('#putus'); if (!s || !h) { o.innerHTML = '<h2>Isi biaya dan harganya</h2><p>Hasilnya muncul di sini.</p>'; return; }
      var sisa = Math.max(0, 1 - u / w), bt = h * (.15 + .35 * sisa) * (el.d.checked ? 1.25 : 1), r = s / bt, j, t;
      if (s >= h) { j = 'Beli baru'; t = 'Biaya perbaikannya sudah menyamai harga barang baru.'; } else if (r <= .8) { j = 'Perbaiki saja'; t = 'Biayanya masih jauh di bawah batas wajar untuk barang seumur ini.'; } else if (r <= 1.15) { j = 'Seimbang'; t = 'Perbaiki kalau barangnya masih awet dan kamu suka memakainya. Kalau sudah pernah rusak di tempat yang sama, pertimbangkan yang baru.'; } else { j = 'Lebih baik beli baru'; t = 'Biayanya melewati batas wajar untuk barang seumur ini. Suku cadangnya masih bisa diambil atau dijual.'; }
      o.innerHTML = '<h2>' + j + '</h2><p>' + t + '</p><div class="jr ukur"><i style="left:' + Math.min(100, s / h * 100).toFixed(1) + '%"></i></div><div class="lb"><span>Rp0</span><span>Biaya ' + rp(s) + ' (' + Math.round(s / h * 100) + '% dari harga baru)</span><span>' + rp(h) + '</span></div><p>Batas wajar untuk barang ini sekitar <b>' + rp(bt) + '</b>.</p>';
    };
    ['s', 'h'].forEach(function (k) { el[k].addEventListener('input', function () { var n = angka(this.value); this.value = n ? n.toLocaleString('id-ID') : ''; }); });
    el.b.addEventListener('change', function () { el.w.value = el.b.selectedOptions[0].getAttribute('data-u'); }); fl.addEventListener('input', hitung); fl.addEventListener('submit', function (e) { e.preventDefault(); });
    var pb = new URLSearchParams(location.search).get('b'); if (pb && el.b.querySelector('option[value="' + pb.replace(/[^a-z-]/g, '') + '"]')) { el.b.value = pb; el.w.value = el.b.selectedOptions[0].getAttribute('data-u'); } hitung();
  }
})();
