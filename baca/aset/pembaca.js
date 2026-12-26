/* Ruang Baca: rak buku milik pembaca dan layar bacanya. Buku, posisi, penanda, stabilo, dan catatan disimpan di IndexedDB perangkat ini. */
(function () {
  'use strict';
  var d = document, w = window, B = w.Baca;
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  var bk = $('#bk'), kertas = $('#kertas'), alir = $('#alir'), panel = $('#bk-panel'), pilihan = $('#bk-pilih');
  var A = Object.assign({ cara: 'halaman', lebar: 1, rata: false, pas: 'layar', arah: 'kiri', zoom: 1 }, B.ambil('baca-atur', {}));
  function simpanAtur() { B.simpan('baca-atur', A); }
  var gerak = !matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- penyimpanan ---------- */
  var ingat = { buku: {}, isi: {}, catatan: {} }, janjiDB = null, tanpaDB = false;
  function db() {
    return janjiDB = janjiDB || new Promise(function (ya) {
      try {
        var r = indexedDB.open('ruang-baca', 1);
        r.onupgradeneeded = function () { ['buku', 'isi', 'catatan'].forEach(function (n) { r.result.createObjectStore(n, { keyPath: 'id' }); }); };
        r.onsuccess = function () { ya(r.result); }; r.onerror = r.onblocked = function () { tanpaDB = true; ya(null); };
      } catch (e) { tanpaDB = true; ya(null); }
    });
  }
  function kerja(st, mode, f) {
    return db().then(function (x) {
      if (!x) return f(null);
      return new Promise(function (ya, tidak) { var t = x.transaction(st, mode), r = f(t.objectStore(st)); t.oncomplete = function () { ya(r && r.result); }; t.onerror = t.onabort = function () { tidak(t.error || new Error('Penyimpanan penuh')); }; });
    });
  }
  function simpan(st, o) { return kerja(st, 'readwrite', function (s) { if (!s) { ingat[st][o.id] = o; return; } return s.put(o); }); }
  function ambil(st, id) { return kerja(st, 'readonly', function (s) { return s ? s.get(id) : ingat[st][id]; }).then(function (x) { return x || ingat[st][id]; }); }
  function semua(st) { return kerja(st, 'readonly', function (s) { return s ? s.getAll() : null; }).then(function (x) { return (x || []).concat(tanpaDB ? Object.keys(ingat[st]).map(function (k) { return ingat[st][k]; }) : []); }); }
  function hapus(st, id) { return kerja(st, 'readwrite', function (s) { if (!s) { delete ingat[st][id]; return; } return s.delete(id); }); }
  function sidik(t) { var h = 5381, g = 52711; for (var i = 0; i < t.length; i++) { h = (h * 33) ^ t.charCodeAt(i); g = (g * 31) ^ t.charCodeAt(i); } return (h >>> 0).toString(36) + (g >>> 0).toString(36); }
  function acak() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  /* ---------- rak ---------- */
  var KAIN = 'songket kawung parang sasak sasirangan ikat gayo arabes ulos asmat megamendung sarung'.split(' '), urls = [];
  function url(b) { var u = URL.createObjectURL(b); urls.push(u); return u; }
  function gambarRak() {
    return semua('buku').then(function (l) {
      var ul = $('#rakku'); urls.forEach(function (u) { URL.revokeObjectURL(u); }); urls = []; ul.textContent = '';
      l.sort(function (a, b) { return (b.buka || b.tgl) - (a.buka || a.tgl); });
      l.forEach(function (m) {
        var a = B.el('a', { class: 'sampul' + (m.sampul ? ' foto' : ' k-' + m.kain), href: '#' + m.id }, m.sampul ? B.el('img', { src: url(m.sampul), alt: '' }) : B.el('span', { class: 'label', html: '<b>' + B.aman(m.judul.slice(0, 60)) + '</b>' + (m.penulis ? '<small>' + B.aman(m.penulis.slice(0, 40)) + '</small>' : '') }));
        a.setAttribute('aria-label', m.judul); if (m.maju >= .995) a.appendChild(B.el('span', { class: 'tamat', teks: 'Tamat' }));
        ul.appendChild(B.el('li', null, [a, B.el('div', { class: 'maju', html: '<i style="width:' + Math.round((m.maju || 0) * 100) + '%"></i>' }), B.el('p', { class: 'ket', html: '<b>' + B.aman(m.judul) + '</b><br>' + (m.buka ? Math.round((m.maju || 0) * 100) + '% dibaca' : 'Belum dibaca') }),
          B.el('div', { class: 'baris' }, [B.el('button', { type: 'button', class: 'tx-tb', teks: 'Ganti nama', onclick: function () { gantiNama(m, this); } }), B.el('button', { type: 'button', class: 'tx-tb', teks: 'Hapus', onclick: function () { tanyaHapus(m, this); } })])]));
      });
      $('#milikku').hidden = !l.length;
      if (navigator.storage && navigator.storage.estimate) navigator.storage.estimate().then(function (x) { $('#ruang').textContent = l.length + ' buku tersimpan di peramban ini' + (x.usage > 1e5 ? ', memakai ' + B.angka(x.usage / 1048576, x.usage < 1e7 ? 1 : 0) + ' MB' : '') + '. Buku ikut hilang kalau data peramban dibersihkan, jadi simpan juga berkas aslinya.'; });
      return l;
    });
  }
  function gantiNama(m, tb) {
    var li = tb.closest('li'), i = B.el('input', { type: 'text', 'aria-label': 'Nama buku' }); i.value = m.judul; var f = B.el('form', { class: 'baris' }, [i, B.el('button', { class: 'tb kecil isi', teks: 'Simpan' })]);
    f.addEventListener('submit', function (e) { e.preventDefault(); m.judul = i.value.trim() || m.judul; simpan('buku', m).then(gambarRak); });
    tb.parentNode.replaceWith(f); i.focus(); i.select(); void li;
  }
  function tanyaHapus(m, tb) {
    var bar = tb.parentNode; bar.textContent = '';
    bar.append(B.el('span', { class: 'bantu', teks: 'Hapus buku dan catatannya?' }), B.el('button', { type: 'button', class: 'tb kecil', teks: 'Ya, hapus', onclick: function () { Promise.all([hapus('buku', m.id), hapus('isi', m.id), hapus('catatan', m.id)]).then(function () { B.simpan('baca-riwayat', B.riwayat().filter(function (r) { return r.u !== '/baca/pembaca/#' + m.id; })); gambarRak(); }); } }), B.el('button', { type: 'button', class: 'tb kecil', teks: 'Batal', onclick: gambarRak }));
    bar.querySelector('button:last-child').focus();
  }
  function status(t, sibuk) { var p = $('#proses'); p.textContent = t || ''; p.hidden = !t; p.classList.toggle('sibuk', !!sibuk); }
  function gagal(e) { status(e && e.untukPembaca ? e.message : 'Buku ini tidak bisa dibuka' + (e && /quota|penuh/i.test(e.name + e.message) ? ' karena penyimpanan peramban penuh. Hapus dulu buku yang sudah selesai.' : '. Pastikan berkasnya utuh, lalu coba lagi.')); if (!(e && e.untukPembaca)) console.error(e); }
  function tambah(o, ukuran) {
    var id = sidik(o.judul + '|' + o.penulis + '|' + o.jenis + '|' + ukuran), pj = (o.bab || []).map(function (b) { return panjang(b.h); });
    return ambil('buku', id).then(function (lama) {
      var m = Object.assign({ id: id, judul: o.judul.slice(0, 200), penulis: (o.penulis || '').slice(0, 200), jenis: o.jenis, bhs: o.bhs || '', sampul: o.sampul || null, kain: KAIN[parseInt(sidik(o.judul), 36) % KAIN.length], tgl: Date.now(), maju: 0, pos: null, n: pj, jml: o.jml || (o.halaman ? o.halaman.length : 0) }, lama ? { maju: lama.maju, pos: lama.pos, tgl: lama.tgl, judul: lama.judul, detik: lama.detik } : {});
      return simpan('isi', { id: id, bab: o.bab, toc: o.toc, gambar: o.gambar, berkas: o.berkas, halaman: o.halaman }).then(function () { return simpan('buku', m); }).then(function () {
        if (navigator.storage && navigator.storage.persist && !/Firefox/.test(navigator.userAgent)) navigator.storage.persist().catch(function () { /* abaikan */ });
        return id;
      });
    });
  }
  function panjang(h) { var t = d.createElement('template'); t.innerHTML = h; return t.content.textContent.length; }
  function terima(berkas) {
    if (!berkas || !berkas.length) return;
    var l = Array.prototype.slice.call(berkas), gbr = l.every(function (f) { return /^image\/|\.(jpe?g|png|webp|gif)$/i.test(f.type || f.name); }), antre = gbr ? [l] : l.map(function (f) { return [f]; }), id = null, i = 0, galat = null;
    status('Membuka ' + l[0].name + '…', true);
    (function lanjut() {
      if (i >= antre.length) { gambarRak().then(function () { if (galat) gagal(galat); else status(''); if (id && antre.length === 1) location.hash = id; else if (id && !galat) status(antre.length + ' buku masuk ke rakmu.'); }); return; }
      var k = antre[i++]; status('Membuka ' + k[0].name + '…', true);
      setTimeout(function () { B.buka(k).then(function (o) { return tambah(o, k.reduce(function (a, f) { return a + f.size; }, 0)); }).then(function (x) { id = x; }, function (e) { galat = e; }).then(lanjut); }, 40);
    })();
  }
  var masukan = $('#berkas'), jatuh = $('#jatuh');
  masukan.setAttribute('accept', B.TERIMA);
  $('#pilih').addEventListener('click', function () { masukan.click(); });
  masukan.addEventListener('change', function () { terima(masukan.files); masukan.value = ''; });
  ['dragover', 'dragleave', 'drop'].forEach(function (n) { d.addEventListener(n, function (e) { if (bk.hidden === false || !e.dataTransfer || Array.prototype.indexOf.call(e.dataTransfer.types, 'Files') < 0) return; e.preventDefault(); jatuh.classList.toggle('siap', n === 'dragover'); if (n === 'drop') terima(e.dataTransfer.files); }); });
  $('#tb-tempel').addEventListener('click', function () { var f = $('#f-tempel'); f.hidden = !f.hidden; this.setAttribute('aria-expanded', String(!f.hidden)); if (!f.hidden) $('#isi-tempel').focus(); });
  $('#f-tempel').addEventListener('submit', function (e) { e.preventDefault(); var t = $('#isi-tempel').value; if (t.trim().length < 20) { status('Tempel dulu teksnya, minimal satu kalimat.'); return; } var j = $('#jdl-tempel').value.trim() || t.trim().split(/\n/)[0].slice(0, 60); tambah(B.dariTeks(t, '', j), t.length).then(function (id) { $('#isi-tempel').value = $('#jdl-tempel').value = ''; $('#f-tempel').hidden = true; $('#tb-tempel').setAttribute('aria-expanded', 'false'); gambarRak(); location.hash = id; }, gagal); });
  $('#contoh').addEventListener('click', function (e) { e.preventDefault(); var u = this.href; status('Mengambil buku contoh…', true); fetch(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(function (b) { terima([new File([b], 'Cerita Nusantara.epub', { type: 'application/epub+zip' })]); }).catch(function () { status('Buku contoh gagal diambil. Periksa sambungan internet.'); }); });
  $('#cadang').addEventListener('click', function () { Promise.all([semua('buku'), semua('catatan')]).then(function (x) { B.unduh('ruang-baca-catatan-' + B.isoLokal() + '.json', JSON.stringify({ app: 'ruang-baca', v: 1, buku: x[0].map(function (m) { return { id: m.id, judul: m.judul, penulis: m.penulis, maju: m.maju, pos: m.pos, detik: m.detik }; }), catatan: x[1] }), 'application/json'); }); });
  $('#pulih').addEventListener('change', function () {
    var f = this.files[0]; this.value = ''; if (!f) return;
    f.text().then(function (t) { var j = JSON.parse(t); if (j.app !== 'ruang-baca' || !Array.isArray(j.catatan)) throw 0; return Promise.all(j.catatan.map(function (c) { return simpan('catatan', { id: String(c.id), tanda: c.tanda || [], stabilo: c.stabilo || [] }); }).concat(j.buku.map(function (b) { return ambil('buku', b.id).then(function (m) { if (m) { m.maju = b.maju; m.pos = b.pos; m.judul = String(b.judul); return simpan('buku', m); } }); }))); }).then(function () { gambarRak(); status('Catatan dan posisi baca sudah dipulihkan. Buka lagi berkas bukunya kalau belum ada di rak.'); }, function () { status('Itu bukan berkas cadangan dari Ruang Baca.'); });
  });

  /* ---------- keadaan layar baca ---------- */
  var S = null, simpanNanti = 0, kunciLayar = null, terakhirGerak = 0;
  function rinci() { return S && S.tampil; } // 'teks' | 'pdf' | 'gambar'
  function bukaBuku(id) {
    Promise.all([ambil('buku', id), ambil('isi', id), ambil('catatan', id)]).then(function (x) {
      if (!x[0] || !x[1]) { history.replaceState(null, '', location.pathname); if (x[0] == null) status('Buku itu sudah tidak ada di rak ini.'); return; }
      S = { m: x[0], i: x[1], c: x[2] || { id: id, tanda: [], stabilo: [] }, tampil: x[0].jenis, tk: {}, url: {}, b: 0, h: 0, nh: 1 };
      if (S.m.jenis === 'pdf' && S.m.modeTeks && S.i.teks) S.tampil = 'teks';
      S.m.buka = Date.now(); terakhirGerak = Date.now();
      bk.hidden = false; d.documentElement.classList.add('sedang-baca'); $('#bk-judul').textContent = S.m.judul; d.title = S.m.judul + ' | Ruang Baca';
      tutupPanel(); pasangCara(); tahanLayar(); siapkan();
    }).catch(gagal);
  }
  function siapkan() {
    alir.textContent = ''; alir.removeAttribute('style'); alir.className = 'alir'; kertas.scrollTop = 0;
    var p = S.m.pos || {};
    if (rinci() === 'teks') { naskah(); tampilBab(p.b < S.t.bab.length ? p.b || 0 : 0, p.o || 0, p.f); }
    else if (rinci() === 'pdf') bukaPdf(p);
    else { S.h = Math.min(p.h || 0, S.i.halaman.length - 1); komik(); }
    perbaruiTombol();
  }
  function naskah() { S.t = S.m.jenis === 'pdf' ? S.i.teks : { bab: S.i.bab, toc: S.i.toc }; S.n = S.t.bab.map(function (b) { return S.m.jenis !== 'pdf' && S.m.n ? 0 : panjang(b.h); }); if (S.m.jenis !== 'pdf' && S.m.n) S.n = S.m.n; S.total = Math.max(1, S.n.reduce(function (a, b) { return a + b; }, 0)); }
  function tutupBuku() {
    if (!S) return; hentikanSuara(); simpanPos(true);
    Object.keys(S.url).forEach(function (k) { URL.revokeObjectURL(S.url[k]); }); if (S.tugas) S.tugas.destroy(); if (S.amat) S.amat.disconnect();
    S = null; bk.hidden = true; pilihan.hidden = true; d.documentElement.classList.remove('sedang-baca'); alir.textContent = ''; d.title = JUDUL; if (kunciLayar) { kunciLayar.release().catch(function () { /* abaikan */ }); kunciLayar = null; }
    if (d.fullscreenElement) d.exitFullscreen().catch(function () { /* abaikan */ });
    gambarRak();
  }
  var JUDUL = d.title;
  function dariAlamat() { var id = location.hash.slice(1); if (/^[a-z0-9]{6,20}$/.test(id)) { if (!S || S.m.id !== id) { if (S) tutupBuku(); bukaBuku(id); } } else if (S) tutupBuku(); }
  w.addEventListener('hashchange', dariAlamat);
  $('#bk-rak').addEventListener('click', function () { history.pushState(null, '', location.pathname); dariAlamat(); });
  function tahanLayar() { if (navigator.wakeLock && S) navigator.wakeLock.request('screen').then(function (k) { kunciLayar = k; }, function () { /* tidak diizinkan */ }); }
  d.addEventListener('visibilitychange', function () { if (d.visibilityState === 'visible') tahanLayar(); else simpanPos(true); });
  w.addEventListener('pagehide', function () { simpanPos(true); });
  /* lama membaca per hari, dipakai Jurnal membaca */
  setInterval(function () { if (!S || d.hidden || Date.now() - terakhirGerak > 150000 && !(pel && pel.jalan)) return; var t = B.ambil('baca-waktu', {}), k = B.isoLokal(); t[k] = (t[k] || 0) + 15; B.simpan('baca-waktu', t); S.m.detik = (S.m.detik || 0) + 15; }, 15000);

  function maju() { return S ? S.m.maju || 0 : 0; }
  function simpanPos(segera) {
    if (!S) return; clearTimeout(simpanNanti);
    var m = S.m, kerjakan = function () { simpan('buku', m).catch(function () { /* penyimpanan penuh */ }); B.catat({ u: '/baca/pembaca/#' + m.id, j: m.judul, p: m.maju, s: m.maju >= .995 ? 1 : 0 }); };
    if (segera) kerjakan(); else simpanNanti = setTimeout(kerjakan, 700);
  }
  function ket(t, f) { $('#bk-ket').textContent = t; var g = $('#bk-geser'); if (d.activeElement !== g || !g._tahan) g.value = Math.round(f * 1000); g.setAttribute('aria-valuetext', Math.round(f * 100) + ' persen'); }

  /* ---------- teks ---------- */
  function indeks() { var j = d.createTreeWalker(alir, NodeFilter.SHOW_TEXT), n, p = 0; S.s = []; while ((n = j.nextNode())) { S.s.push({ n: n, p: p }); p += n.data.length; } S.pj = p; }
  function titik(o) { var a = 0, z = S.s.length - 1; if (z < 0) return null; while (a < z) { var t = (a + z + 1) >> 1; if (S.s[t].p <= o) a = t; else z = t - 1; } return [S.s[a].n, Math.min(o - S.s[a].p, S.s[a].n.data.length)]; }
  function kotakDi(o) { for (var k = 0; k < 12 && o + k < S.pj; k++) { var t = titik(o + k); if (!t || t[1] >= t[0].data.length) continue; var r = d.createRange(); r.setStart(t[0], t[1]); r.setEnd(t[0], t[1] + 1); var q = r.getClientRects(); if (q.length && (q[0].width || q[0].height)) return q[0]; } return null; }
  function posKe(n, o) { var r = d.createRange(); r.selectNodeContents(alir); try { r.setEnd(n, o); } catch (e) { return 0; } return r.toString().length; }
  function halDari(o) { var r = kotakDi(o); if (!r) return o > 0 ? S.nh - 1 : 0; return Math.max(0, Math.min(S.nh - 1, Math.floor((r.left + Math.min(r.width, 4) / 2 - alir.getBoundingClientRect().left + S.pad) / S.W))); }
  function awalHal(h) { if (!h) return 0; var a = 0, z = S.pj; while (a < z) { var t = (a + z) >> 1; if (halDari(t) >= h) z = t; else a = t + 1; } return a; }
  function gulirkah() { return A.cara === 'gulir'; }
  function pasangCara() { bk.classList.toggle('gulir', gulirkah() && rinci() === 'teks'); alir.classList.toggle('ratakan', !!A.rata); }
  function tata() {
    var W = kertas.clientWidth, H = kertas.clientHeight, uk = B.tampilan.uk, maks = Math.round(uk * 35 * A.lebar);
    alir.style.transition = 'none';
    if (gulirkah()) { alir.style.cssText = 'max-width:' + maks + 'px;margin:0 auto;padding:28px ' + (W < 560 ? 20 : 30) + 'px 40px'; S.nh = 1; return; }
    var dua = W >= 1060 && W > H * 1.1, pad = Math.round(dua ? Math.max(34, (W / 2 - maks) / 2) : Math.max(W < 560 ? 20 : 40, (W - maks) / 2)), kw = (dua ? W / 2 : W) - 2 * pad, pv = Math.round(H < 520 ? 12 : Math.min(46, H * .055));
    S.W = W; S.pad = pad;
    alir.style.cssText = 'height:' + (H - 2 * pv) + 'px;margin:' + pv + 'px ' + pad + 'px;width:' + (W - 2 * pad) + 'px;column-width:' + kw + 'px;column-count:' + (dua ? 2 : 1) + ';column-gap:' + 2 * pad + 'px;column-fill:auto;--tg:' + (H - 2 * pv) + 'px';
    S.nh = Math.max(1, Math.ceil(Math.round((alir.scrollWidth + 2 * pad) / (kw + 2 * pad)) / (dua ? 2 : 1)));
  }
  function pasangGambar() {
    var gb = S.i.gambar || {};
    return Promise.all($$('img[data-g]', alir).map(function (i) { var k = i.getAttribute('data-g'); if (!gb[k]) { i.remove(); return 0; } S.url[k] = S.url[k] || URL.createObjectURL(gb[k]); i.src = S.url[k]; return i.decode ? i.decode().catch(function () { /* gambar rusak */ }) : 0; }));
  }
  var urutanBab = 0;
  function tampilBab(b, o, f) {
    var ini = ++urutanBab, bab = S.t.bab[b]; if (!bab) return Promise.resolve();
    S.b = b; pilihan.hidden = true; alir.lang = S.m.bhs || 'id'; alir.innerHTML = bab.h; S.kal = null;
    S.c.stabilo.filter(function (x) { return x.b === b && x.h == null; }).forEach(function (x) { bungkus(x.a, x.z, 'mark', 'stb st-' + x.w, x.id); });
    if (gulirkah()) alir.appendChild(B.el('nav', { class: 'antar jgn', 'aria-label': 'Pindah bab' }, [b ? B.el('button', { type: 'button', class: 'tb', teks: 'Bab sebelumnya', onclick: function () { tampilBab(b - 1, 0); } }) : null, b < S.t.bab.length - 1 ? B.el('button', { type: 'button', class: 'tb isi', teks: 'Bab berikutnya', onclick: function () { tampilBab(b + 1, 0); } }) : null]));
    alir.style.visibility = 'hidden';
    return pasangGambar().then(function () { return d.fonts && d.fonts.ready; }).then(function () {
      if (ini !== urutanBab || !S) return;
      indeks(); if (gulirkah()) { var nv = $('.antar', alir); if (nv) { S.s = S.s.filter(function (x) { return !nv.contains(x.n); }); S.pj = S.s.length ? S.s[S.s.length - 1].p + S.s[S.s.length - 1].n.data.length : 0; } }
      tata(); alir.style.visibility = '';
      if (o && o.id != null) { var e = o.id && alir.querySelector('[data-id="' + CSS.escape(o.id) + '"]'); o = e ? posKe(e, 0) : 0; }
      if (o === 'akhir') { if (gulirkah()) kertas.scrollTop = kertas.scrollHeight; ke(S.nh - 1, true); } else keTeks(o || 0, f);
    });
  }
  function keTeks(o, f) {
    if (gulirkah()) { var r = kotakDi(o); kertas.scrollTop = o && r ? Math.max(0, kertas.scrollTop + r.top - kertas.getBoundingClientRect().top - 30) : 0; catatPos(); return; }
    ke(S.pj ? halDari(o) : Math.floor((f || 0) * S.nh), true);
  }
  function ke(h, diam) {
    S.h = Math.max(0, Math.min(S.nh - 1, h));
    if (!gulirkah()) { alir.style.transition = diam || !gerak ? 'none' : 'transform .22s ease-out'; alir.style.transform = 'translateX(' + -S.h * S.W + 'px)'; kertas.scrollLeft = 0; }
    catatPos();
  }
  function catatPos() {
    if (!S || rinci() !== 'teks') return;
    var o; if (gulirkah()) { var atas = kertas.getBoundingClientRect().top + 24, a = 0, z = S.pj; while (a < z) { var t = (a + z) >> 1, r = kotakDi(t); if (!r || r.bottom > atas) z = t; else a = t + 1; } o = a; } else o = awalHal(S.h);
    var lalu = S.n.slice(0, S.b).reduce(function (a, b) { return a + b; }, 0), habis = S.b === S.t.bab.length - 1 && (gulirkah() ? kertas.scrollTop + kertas.clientHeight > kertas.scrollHeight - 60 : S.h === S.nh - 1);
    var f = habis ? 1 : Math.min(.994, (lalu + o) / S.total), sisa = Math.max(0, (S.total - lalu - o) / 6.2 / B.ambil('baca-kpm', 200));
    S.m.pos = { b: S.b, o: o, f: S.h / S.nh }; S.m.maju = f; S.m.modeTeks = S.m.jenis === 'pdf';
    var kecil = innerWidth < 640;
    ket((gulirkah() ? '' : (kecil ? S.h + 1 + '/' + S.nh : 'Halaman ' + (S.h + 1) + ' dari ' + S.nh + ' di bab ini') + ', ') + Math.floor(f * 100) + '%' + (kecil || habis ? '' : ', sisa ' + (sisa < 60 ? Math.max(1, Math.round(sisa)) + ' menit' : B.angka(sisa / 60, 1) + ' jam')), f);
    tandaiTombol(); simpanPos();
  }
  /* membungkus rentang huruf a..z dengan unsur tanpa mengubah isi teks */
  function bungkus(a, z, tag, kls, id) {
    indeks(); var hasil = [];
    S.s.filter(function (x) { return x.p < z && x.p + x.n.data.length > a; }).forEach(function (x) {
      var n = x.n, s = Math.max(0, a - x.p), e = Math.min(n.data.length, z - x.p);
      if (!n.data.slice(s, e).trim() && n.data.length > 1 && !kls.indexOf('stb')) return;
      if (e < n.data.length) n.splitText(e); if (s) n = n.splitText(s);
      var b = B.el(tag, { class: kls }); if (id) b.setAttribute('data-st', id); n.parentNode.insertBefore(b, n); b.appendChild(n); hasil.push(b);
    });
    indeks(); return hasil;
  }
  function lepas(sel) { $$(sel, alir).forEach(function (x) { var p = x.parentNode; while (x.firstChild) p.insertBefore(x.firstChild, x); p.removeChild(x); p.normalize(); }); indeks(); }

  /* ---------- PDF ---------- */
  function bukaPdf(p) {
    alir.className = 'alir pdf'; alir.appendChild(B.el('p', { class: 'tunggu', teks: 'Menyiapkan PDF…' }));
    var saya = S;
    Promise.all([B.pdfjs(), S.i.berkas.arrayBuffer()]).then(function (r) { S.lib = r[0]; S.tugas = r[0].getDocument({ data: new Uint8Array(r[1]), isEvalSupported: false }); return S.tugas.promise; }).then(function (dok) { return dok.getPage(1).then(function (h1) { return [dok, h1]; }); }).then(function (r) {
      if (S !== saya) return; var dok = S.dok = r[0]; S.nh = r[0].numPages; S.rasio = r[1].view; alir.textContent = ''; S.hl = [];
      for (var i = 0; i < S.nh; i++) { var k = B.el('div', { class: 'hpdf', 'data-h': i, role: 'group', 'aria-label': 'Halaman ' + (i + 1) }); alir.appendChild(k); S.hl.push(k); }
      ukurPdf(); S.amat = new IntersectionObserver(function (e) { e.forEach(function (x) { x.target._dekat = x.isIntersecting; }); antrePdf(); }, { root: kertas, rootMargin: '900px 0px' }); S.hl.forEach(function (x) { S.amat.observe(x); });
      kePdf(Math.min(p.h || 0, S.nh - 1), p.s || 0);
      dok.getOutline().then(function (l) { S.tocPdf = []; return (function turun(l, t) { return (l || []).reduce(function (j, x) { return j.then(function () { return Promise.resolve(typeof x.dest === 'string' ? dok.getDestination(x.dest) : x.dest).then(function (ds) { return ds && ds[0] && typeof ds[0] === 'object' ? dok.getPageIndex(ds[0]) : ds && typeof ds[0] === 'number' ? ds[0] : null; }).then(function (h) { if (h != null) S.tocPdf.push({ j: x.title.trim(), h: h, t: t }); return turun(x.items, t + 1); }, function () { /* tautan rusak */ }); }); }, Promise.resolve()); })(l, 0); }).catch(function () { S.tocPdf = []; });
    }).catch(function (e) { alir.textContent = ''; alir.appendChild(B.el('p', { class: 'tunggu', teks: e.untukPembaca ? e.message : 'PDF ini tidak bisa dibuka.' })); if (!e.untukPembaca) console.error(e); });
  }
  function lebarPdf() { return Math.round(Math.min(kertas.clientWidth - (kertas.clientWidth < 700 ? 8 : 40), 900) * A.zoom); }
  function ukurPdf() { var l = lebarPdf(); S.hl.forEach(function (k) { var v = k._v || S.rasio, a = v[2] - v[0], t = v[3] - v[1]; if (k._putar) { var x = a; a = t; t = x; } k.style.width = l + 'px'; k.style.height = Math.round(l * t / a) + 'px'; }); alir.style.minWidth = l + 8 + 'px'; }
  var gambarJalan = false;
  function antrePdf() {
    if (gambarJalan || !S || !S.dok) return;
    var c = S.h, l = lebarPdf(), perlu = S.hl.filter(function (k) { return k._dekat && k._l !== l; }).sort(function (a, b) { return Math.abs(+a.dataset.h - c) - Math.abs(+b.dataset.h - c); })[0];
    S.hl.forEach(function (k) { if (!k._dekat && k._l && Math.abs(+k.dataset.h - c) > 5) { k.textContent = ''; k._l = 0; } });
    if (!perlu) return;
    gambarJalan = true; var saya = S, i = +perlu.dataset.h;
    S.dok.getPage(i + 1).then(function (p) {
      var v1 = p.getViewport({ scale: 1 }), sk = l / v1.width, dpr = Math.min(w.devicePixelRatio || 1, 2.5), luas = v1.width * v1.height * sk * sk; if (luas * dpr * dpr > 14e6) dpr = Math.sqrt(14e6 / luas);
      var v = p.getViewport({ scale: sk * dpr }), k = B.el('canvas'); k.width = Math.round(v.width); k.height = Math.round(v.height);
      var beda = Math.abs(v1.height / v1.width - (perlu.offsetHeight / perlu.offsetWidth)) > .01; if (beda) { var atas = perlu.offsetTop < kertas.scrollTop, lama = perlu.offsetHeight; perlu._v = p.view; perlu._putar = p.rotate % 180 !== 0; perlu.style.height = Math.round(l * v1.height / v1.width) + 'px'; if (atas) kertas.scrollTop += perlu.offsetHeight - lama; }
      return p.render({ canvas: k, canvasContext: k.getContext('2d', { alpha: false }), viewport: v }).promise.then(function () {
        if (S !== saya) return; perlu.textContent = ''; perlu.appendChild(k); perlu._l = l;
        var tl = B.el('div', { class: 'textLayer' }); perlu.style.setProperty('--total-scale-factor', sk); perlu.appendChild(tl);
        return new S.lib.TextLayer({ textContentSource: p.streamTextContent(), container: tl, viewport: p.getViewport({ scale: sk }) }).render().catch(function () { /* tanpa lapisan teks */ }).then(function () { stabiloPdf(perlu, i); if (S && S.cariPdf) sorotPdf(perlu); });
      });
    }).catch(function (e) { perlu._l = l; if (e && e.name !== 'RenderingCancelledException') console.error(e); }).then(function () { gambarJalan = false; if (S === saya) antrePdf(); });
  }
  function stabiloPdf(k, i) { $$('.stp', k).forEach(function (x) { x.remove(); }); S.c.stabilo.filter(function (x) { return x.h === i; }).forEach(function (x) { x.r.forEach(function (r) { k.appendChild(B.el('i', { class: 'stp st-' + x.w, 'data-st': x.id, style: 'left:' + r[0] * 100 + '%;top:' + r[1] * 100 + '%;width:' + r[2] * 100 + '%;height:' + r[3] * 100 + '%' })); }); }); }
  function sorotPdf(k) { $$('.textLayer span', k).forEach(function (s) { s.classList.toggle('temu', !!S.cariPdf && s.textContent.toLowerCase().indexOf(S.cariPdf) >= 0); }); }
  function kePdf(h, s) { S.h = Math.max(0, Math.min(S.nh - 1, h)); var k = S.hl[S.h]; kertas.scrollTop = k.offsetTop - 6 + (s || 0) * k.offsetHeight; if (kertas.scrollWidth > kertas.clientWidth) kertas.scrollLeft = (kertas.scrollWidth - kertas.clientWidth) / 2; posPdf(); }
  function posPdf() {
    if (!S || !S.hl) return; var y = kertas.scrollTop + kertas.clientHeight * .4, a = 0, z = S.hl.length - 1; while (a < z) { var t = (a + z + 1) >> 1; if (S.hl[t].offsetTop <= y) a = t; else z = t - 1; }
    S.h = a; var f = kertas.scrollTop + kertas.clientHeight > kertas.scrollHeight - 30 ? 1 : a / S.nh; S.m.pos = { h: a, s: Math.max(0, (kertas.scrollTop - S.hl[a].offsetTop) / S.hl[a].offsetHeight) }; S.m.maju = f; S.m.modeTeks = false;
    ket((innerWidth < 640 ? a + 1 + '/' + S.nh : 'Halaman ' + (a + 1) + ' dari ' + S.nh) + ', ' + Math.round(f * 100) + '%', f); tandaiTombol(); simpanPos();
  }
  function zum(z) { var h = S.h, s = S.m.pos ? S.m.pos.s : 0; A.zoom = Math.max(.5, Math.min(5, z)); simpanAtur(); ukurPdf(); kePdf(h, s); antrePdf(); }
  function keModeTeks() {
    var h = S.h, saya = S;
    if (S.i.teks) { S.tampil = 'teks'; S.m.pos = { b: 0, o: 0 }; lanjut(); return; }
    B.pesan('Mengambil teks dari PDF…', 60000);
    B.pdfKeTeks(S.dok, function (f) { if (f < 1) B.pesan('Mengambil teks dari PDF… ' + Math.round(f * 100) + '%', 60000); }).then(function (t) { if (S !== saya) return; S.i.teks = t; S.tampil = 'teks'; simpan('isi', S.i).catch(function () { /* penuh */ }); B.pesan('Selesai. Ukuran huruf sekarang bisa diatur.'); lanjut(); }, function (e) { B.pesan(e.untukPembaca ? e.message : 'Teks PDF ini tidak bisa diambil.', 8000); });
    function lanjut() { if (S.amat) S.amat.disconnect(); S.hl = null; alir.textContent = ''; alir.removeAttribute('style'); alir.className = 'alir'; pasangCara(); naskah(); var b = 0; S.t.bab.some(function (x, i) { for (var k = h + 1; k > Math.max(0, h - 3); k--) if (x.h.indexOf('data-id="hal-' + k + '"') >= 0) { b = i; S.idHal = 'hal-' + k; return true; } return false; }); tampilBab(b, { id: S.idHal || '' }); perbaruiTombol(); }
  }
  function keModePdf() { var h = 0, r = $$('[data-id^="hal-"]', alir).filter(function (x) { return posKe(x, 0) <= (S.m.pos.o || 0) + 5; }).pop(); if (r) h = +r.getAttribute('data-id').slice(4) - 1; S.tampil = 'pdf'; S.m.pos = { h: h, s: 0 }; pasangCara(); siapkan(); }

  /* ---------- komik dan gambar ---------- */
  function urlHal(i) { return S.url['h' + i] = S.url['h' + i] || URL.createObjectURL(S.i.halaman[i]); }
  function komik() {
    alir.className = 'alir komik pas-' + A.pas; alir.textContent = ''; var n = S.i.halaman.length; S.nh = n; if (S.amat) S.amat.disconnect();
    if (A.pas === 'gulir') {
      S.hl = S.i.halaman.map(function (_, i) { var im = B.el('img', { alt: 'Halaman ' + (i + 1), 'data-h': i }); alir.appendChild(im); return im; });
      S.amat = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting && !x.target.src) x.target.src = urlHal(+x.target.dataset.h); }); }, { root: kertas, rootMargin: '2000px 0px' }); S.hl.forEach(function (x) { S.amat.observe(x); });
      var h = S.h; Promise.all(S.hl.slice(Math.max(0, h - 1), h + 2).map(function (x) { x.src = urlHal(+x.dataset.h); return x.decode().catch(function () { /* rusak */ }); })).then(function () { kertas.scrollTop = S.hl[h].offsetTop; posKomik(); }); return;
    }
    S.hl = null; keKomik(S.h);
  }
  function duaHal() { return A.dua !== false && A.pas === 'layar' && kertas.clientWidth > kertas.clientHeight * 1.25 && S.nh > 3; }
  function keKomik(h) {
    if (A.pas === 'gulir') { kertas.scrollTop = S.hl[Math.max(0, Math.min(S.nh - 1, h))].offsetTop; return; }
    S.h = Math.max(0, Math.min(S.nh - 1, h)); alir.textContent = ''; var l = [S.h]; if (duaHal() && S.h > 0 && S.h < S.nh - 1) { if (S.h % 2 === 0) S.h--; l = [S.h, S.h + 1]; if (S.h + 1 >= S.nh) l.pop(); }
    if (A.arah === 'kanan') l.reverse(); l.forEach(function (i) { alir.appendChild(B.el('img', { src: urlHal(i), alt: 'Halaman ' + (i + 1) })); }); alir.classList.toggle('dua', l.length > 1); S.langkah = l.length; kertas.scrollTop = 0; posKomik();
    [1, 2].forEach(function (k) { if (S.h + k < S.nh) new Image().src = urlHal(S.h + k); });
    Object.keys(S.url).forEach(function (k) { if (k[0] === 'h' && Math.abs(+k.slice(1) - S.h) > 12) { URL.revokeObjectURL(S.url[k]); delete S.url[k]; } });
  }
  function posKomik() {
    if (A.pas === 'gulir' && S.hl) { var y = kertas.scrollTop + kertas.clientHeight * .4, h = 0; S.hl.some(function (x, i) { if (x.offsetTop > y) return true; h = i; return false; }); S.h = h; }
    var akhir = S.h + (S.langkah || 1) >= S.nh; S.m.pos = { h: S.h }; S.m.maju = akhir ? 1 : S.h / S.nh; ket((innerWidth < 640 ? S.h + 1 + '/' + S.nh : 'Halaman ' + (S.h + 1) + ' dari ' + S.nh) + ', ' + Math.round(S.m.maju * 100) + '%', S.m.maju); tandaiTombol(); simpanPos();
  }

  /* ---------- pindah halaman ---------- */
  function geserHal(k) {
    if (!S) return; terakhirGerak = Date.now(); pilihan.hidden = true;
    if (rinci() === 'teks') {
      if (gulirkah()) { var t = kertas.scrollTop, mx = kertas.scrollHeight - kertas.clientHeight; if (k > 0 && t >= mx - 4) return S.b < S.t.bab.length - 1 ? tampilBab(S.b + 1, 0) : tamat(); if (k < 0 && t <= 2) return S.b ? tampilBab(S.b - 1, 'akhir') : null; kertas.scrollBy({ top: k * (kertas.clientHeight - 60), behavior: gerak ? 'smooth' : 'auto' }); return; }
      if (S.h + k >= 0 && S.h + k < S.nh) ke(S.h + k); else if (k > 0) S.b < S.t.bab.length - 1 ? tampilBab(S.b + 1, 0) : tamat(); else if (S.b) tampilBab(S.b - 1, 'akhir');
    } else if (rinci() === 'pdf') { if (S.hl) kertas.scrollBy({ top: k * (kertas.clientHeight - 50), behavior: gerak ? 'smooth' : 'auto' }); }
    else if (A.pas === 'gulir') kertas.scrollBy({ top: k * (kertas.clientHeight - 50), behavior: gerak ? 'smooth' : 'auto' });
    else if (k > 0 && S.h + (S.langkah || 1) >= S.nh) tamat(); else keKomik(S.h + (k > 0 ? S.langkah || 1 : duaHal() ? -2 : -1));
  }
  function tamat() { S.m.maju = 1; ket('Selesai, 100%', 1); simpanPos(true); B.pesan('Kamu sudah sampai di halaman terakhir. Catat bacaan ini di Jurnal membaca kalau mau.'); }
  function kePecahan(f) {
    if (rinci() === 'teks') { var t = f * S.total, b = 0; while (b < S.n.length - 1 && t >= S.n[b]) { t -= S.n[b]; b++; } if (b === S.b) keTeks(Math.min(t, S.pj - 1)); else tampilBab(b, Math.round(t)); }
    else if (rinci() === 'pdf') { if (S.hl) kePdf(Math.min(S.nh - 1, Math.floor(f * S.nh))); } else keKomik(Math.min(S.nh - 1, Math.floor(f * S.nh)));
  }
  $('#bk-mundur').addEventListener('click', function () { geserHal(-1); });
  $('#bk-maju').addEventListener('click', function () { geserHal(1); });
  var geser = $('#bk-geser'); geser.addEventListener('input', function () { geser._tahan = true; $('#bk-ket').textContent = Math.round(geser.value / 10) + '%'; }); geser.addEventListener('change', function () { geser._tahan = false; kePecahan(geser.value / 1000); });
  var jamGulir; kertas.addEventListener('scroll', function () {
    if (!S) return; terakhirGerak = Date.now();
    if (rinci() === 'teks' && !gulirkah()) { if (kertas.scrollLeft) { var h = Math.round(kertas.scrollLeft / S.W); kertas.scrollLeft = 0; ke(S.h + h, true); } return; }
    clearTimeout(jamGulir); jamGulir = setTimeout(function () { if (!S) return; if (rinci() === 'teks') catatPos(); else if (rinci() === 'pdf') { posPdf(); antrePdf(); } else if (A.pas === 'gulir') posKomik(); }, 120);
  }, { passive: true });
  var x0 = null, y0, jepit = 0, z0;
  kertas.addEventListener('touchstart', function (e) { if (e.touches.length === 2 && rinci() === 'pdf') { jepit = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); z0 = A.zoom; x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  kertas.addEventListener('touchmove', function (e) { if (jepit && e.touches.length === 2) S._z = z0 * Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY) / jepit; }, { passive: true });
  kertas.addEventListener('touchend', function (e) {
    if (jepit) { if (!e.touches.length) { jepit = 0; if (S._z && Math.abs(S._z - z0) > .05) zum(S._z); S._z = 0; } return; }
    if (x0 == null || !S) return; var gx = e.changedTouches[0].clientX - x0, gy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(gx) < 48 || Math.abs(gx) < Math.abs(gy) * 1.6 || String(getSelection())) return;
    if (rinci() === 'teks' && !gulirkah() || rinci() === 'gambar' && A.pas !== 'gulir') { S._usap = Date.now(); geserHal((gx < 0 ? 1 : -1) * (rinci() === 'gambar' && A.arah === 'kanan' ? -1 : 1)); }
  }, { passive: true });
  kertas.addEventListener('click', function (e) {
    if (!S || Date.now() - (S._usap || 0) < 400) return;
    var a = e.target.closest('a[data-ke]'), st = e.target.closest('[data-st]');
    if (a) { e.preventDefault(); var k = a.getAttribute('data-ke').split('#'); S.balik = { b: S.b, o: S.m.pos.o }; tampilBab(+k[0], { id: k[1] }); B.pesan('Tekan Backspace atau tombol mundur untuk kembali membaca.'); return; }
    if (e.target.closest('a,button')) return;
    if (st) { bukaStabilo(st.getAttribute('data-st'), e); return; }
    if (String(getSelection()).trim() || !pilihan.hidden) { pilihan.hidden = true; return; }
    if (!panel.hidden) { tutupPanel(); return; }
    var r = kertas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, bisa = rinci() === 'teks' && !gulirkah() || rinci() === 'gambar' && A.pas !== 'gulir', arah = rinci() === 'gambar' && A.arah === 'kanan' ? -1 : 1;
    if (bisa && x < .28) geserHal(-arah); else if (bisa && x > .72) geserHal(arah); else bk.classList.toggle('sunyi');
  });
  d.addEventListener('keydown', function (e) {
    if (!S || e.ctrlKey || e.metaKey || e.altKey) return; terakhirGerak = Date.now();
    if (e.key === 'Escape') { if (!pilihan.hidden) pilihan.hidden = true; else if (!panel.hidden) tutupPanel(); else if (pemutar && !pemutar.hidden) hentikanSuara(); return; }
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || !panel.hidden && panel.contains(e.target)) return;
    var arah = rinci() === 'gambar' && A.arah === 'kanan' ? -1 : 1, tb = e.target.tagName === 'BUTTON';
    if (e.key === 'ArrowRight') geserHal(arah); else if (e.key === 'ArrowLeft') geserHal(-arah); else if (e.key === 'PageDown' || e.key === ' ' && !e.shiftKey && !tb) geserHal(1); else if (e.key === 'PageUp' || e.key === ' ' && e.shiftKey && !tb) geserHal(-1);
    else if (e.key === 'Home') kePecahan(0); else if (e.key === 'End') kePecahan(.9999); else if (e.key === 'b') $('#bk-tanda').click(); else if (e.key === 'f') layarPenuh(); else if (e.key === '/') { bukaPanel('cari'); } else if (e.key === 't') bukaPanel('isi');
    else if (e.key === 'Backspace' && S.balik) { tampilBab(S.balik.b, S.balik.o); S.balik = null; } else if (rinci() === 'pdf' && (e.key === '+' || e.key === '=')) zum(A.zoom * 1.15); else if (rinci() === 'pdf' && e.key === '-') zum(A.zoom / 1.15); else return;
    e.preventDefault();
  });
  var jamUkur; w.addEventListener('resize', function () { if (!S) return; clearTimeout(jamUkur); jamUkur = setTimeout(susunUlang, 160); });
  function susunUlang() { if (!S) return; if (rinci() === 'teks') { var o = S.m.pos ? S.m.pos.o : 0; tata(); keTeks(o); } else if (rinci() === 'pdf' && S.hl) { ukurPdf(); kePdf(S.m.pos.h, S.m.pos.s); antrePdf(); } else if (rinci() === 'gambar') komik(); }
  function layarPenuh() { if (d.fullscreenElement) d.exitFullscreen(); else if (bk.requestFullscreen) bk.requestFullscreen().catch(function () { B.pesan('Peramban ini tidak mengizinkan layar penuh.'); }); else B.pesan('Peramban ini belum mendukung layar penuh.'); }

  /* ---------- penanda, stabilo, catatan ---------- */
  function cuplikDi(o) { return kalimatBab().filter(function (k) { return k.z > o + 1; }).slice(0, 3).map(function (k) { return k.teks; }).join(' ').slice(0, 90); }
  function simpanCatatan() { return simpan('catatan', S.c).catch(function () { B.pesan('Catatan gagal disimpan karena penyimpanan peramban penuh.'); }); }
  function tandaKini() { return S.c.tanda.filter(function (t) { return rinci() === 'teks' ? t.h == null && t.b === S.b && (gulirkah() ? Math.abs(t.o - S.m.pos.o) < 600 : S.pj ? halDari(t.o) === S.h : true) : t.h === S.h && t.b == null; })[0]; }
  function tandaiTombol() { var t = tandaKini(); $('#bk-tanda').setAttribute('aria-pressed', String(!!t)); }
  $('#bk-tanda').addEventListener('click', function () {
    var t = tandaKini();
    if (t) { S.c.tanda = S.c.tanda.filter(function (x) { return x !== t; }); B.pesan('Penanda dilepas.'); }
    else { S.c.tanda.push(rinci() === 'teks' ? { id: acak(), b: S.b, o: S.m.pos.o, t: cuplikDi(S.m.pos.o), d: Date.now() } : { id: acak(), h: S.h, t: 'Halaman ' + (S.h + 1), d: Date.now() }); B.pesan('Halaman ini ditandai.'); }
    simpanCatatan(); tandaiTombol(); if (!panel.hidden && panel._j === 'catatan') bukaPanel('catatan');
  });
  var pilih = null, jamPilih;
  d.addEventListener('selectionchange', function () { if (!S || rinci() === 'gambar') return; clearTimeout(jamPilih); jamPilih = setTimeout(cekPilihan, 260); });
  function cekPilihan() {
    if (!S) return; var s = getSelection(); if (!s.rangeCount || s.isCollapsed || !alir.contains(s.anchorNode) || !alir.contains(s.focusNode)) { if (pilih && !pilih.id && !pilihan.contains(d.activeElement)) { pilihan.hidden = true; pilih = null; } return; }
    var r = s.getRangeAt(0), t = s.toString().replace(/\s+/g, ' ').trim(); if (!t) return;
    if (rinci() === 'pdf') {
      var k = (r.startContainer.nodeType === 1 ? r.startContainer : r.startContainer.parentNode).closest('.hpdf'); if (!k) return; var kt = k.getBoundingClientRect();
      var rs = Array.prototype.filter.call(r.getClientRects(), function (q) { return q.width > 1 && q.height > 3 && q.height < kt.height * .3 && q.top >= kt.top - 2 && q.bottom <= kt.bottom + 2; }).map(function (q) { return [(q.left - kt.left) / kt.width, (q.top - kt.top) / kt.height, q.width / kt.width, q.height / kt.height].map(function (v) { return Math.round(v * 1e4) / 1e4; }); });
      var unik = {}; rs = rs.filter(function (q) { var u = q.join(); if (unik[u]) return false; unik[u] = 1; return true; }); if (!rs.length) return; pilih = { h: +k.dataset.h, r: rs, t: t };
    } else { var a = posKe(r.startContainer, r.startOffset), z = posKe(r.endContainer, r.endOffset); if (z <= a) return; pilih = { b: S.b, a: a, z: z, t: t }; }
    gambarPilihan(r.getBoundingClientRect());
  }
  var WARNA = [['kuning', 'Kuning'], ['hijau', 'Hijau'], ['biru', 'Biru'], ['merah', 'Merah muda']];
  function gambarPilihan(r) {
    var lama = pilih.id, kata = pilih.t.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, ''), sekata = /^[\p{L}-]{2,30}$/u.test(kata);
    pilihan.innerHTML = '<div class="baris">' + WARNA.map(function (x) { return '<button type="button" class="wr st-' + x[0] + '" data-w="' + x[0] + '" aria-label="Stabilo ' + x[1].toLowerCase() + '"' + (pilih.w === x[0] ? ' aria-pressed="true"' : '') + '></button>'; }).join('') + '<button type="button" class="tb kecil" data-p="catat">' + (pilih.c ? 'Ubah catatan' : 'Catatan') + '</button><button type="button" class="tb kecil" data-p="salin">Salin</button>' + (sekata ? '<a class="tb kecil" target="_blank" rel="noopener noreferrer" href="https://kbbi.web.id/' + encodeURIComponent(kata.toLowerCase()) + '">Arti kata</a>' : '') + (lama ? '<button type="button" class="tb kecil" data-p="hapus">Hapus</button>' : '<button type="button" class="tb kecil" data-p="baca">Dengarkan</button>') + '</div>' + (pilih.c ? '<p>' + B.aman(pilih.c) + '</p>' : '') + '<form hidden><textarea aria-label="Catatanmu" placeholder="Tulis catatanmu"></textarea><button class="tb kecil isi">Simpan catatan</button></form>';
    pilihan.hidden = false; pilihan._r = { left: r.left, width: r.width, top: r.top, bottom: r.bottom }; letakPilihan();
  }
  function letakPilihan() {
    var r = pilihan._r, L = pilihan.offsetWidth, T = pilihan.offsetHeight, sentuh = matchMedia('(pointer:coarse)').matches;
    if (sentuh || innerWidth < 700) { pilihan.style.left = Math.max(8, (innerWidth - L) / 2) + 'px'; pilihan.style.top = innerHeight - T - 78 + 'px'; }
    else { pilihan.style.left = Math.max(8, Math.min(innerWidth - L - 8, r.left + r.width / 2 - L / 2)) + 'px'; pilihan.style.top = (r.top - T - 12 > 60 ? r.top - T - 12 : Math.min(innerHeight - T - 70, r.bottom + 12)) + 'px'; }
  }
  function buatStabilo(warna) {
    var p = pilih; if (!p) return null;
    if (!p.id) { p = { id: acak(), b: p.b, a: p.a, z: p.z, h: p.h, r: p.r, t: p.t, w: warna || 'kuning', c: '', d: Date.now() }; S.c.stabilo.push(p); getSelection().removeAllRanges(); if (p.h == null) bungkus(p.a, p.z, 'mark', 'stb st-' + p.w, p.id); else stabiloPdf(S.hl[p.h], p.h); }
    else if (warna) { p.w = warna; if (p.h == null) $$('[data-st="' + p.id + '"]', alir).forEach(function (x) { x.className = 'stb st-' + warna; }); else stabiloPdf(S.hl[p.h], p.h); }
    pilih = p; simpanCatatan(); return p;
  }
  function bukaStabilo(id, e) { pilih = S.c.stabilo.filter(function (x) { return x.id === id; })[0]; if (pilih) gambarPilihan({ left: e.clientX, width: 0, top: e.clientY - 10, bottom: e.clientY + 10 }); }
  pilihan.addEventListener('mousedown', function (e) { if (!/TEXTAREA/.test(e.target.tagName)) e.preventDefault(); });
  pilihan.addEventListener('click', function (e) {
    var b = e.target.closest('[data-w],[data-p]'); if (!b || !pilih) return; var a = b.getAttribute('data-p');
    if (b.hasAttribute('data-w')) { buatStabilo(b.getAttribute('data-w')); pilihan.hidden = true; pilih = null; }
    else if (a === 'salin') { B.salin(pilih.t); pilihan.hidden = true; }
    else if (a === 'hapus') { S.c.stabilo = S.c.stabilo.filter(function (x) { return x !== pilih; }); if (pilih.h == null) lepas('[data-st="' + pilih.id + '"]'); else stabiloPdf(S.hl[pilih.h], pilih.h); simpanCatatan(); pilihan.hidden = true; pilih = null; }
    else if (a === 'baca') { var o = pilih.a; pilihan.hidden = true; getSelection().removeAllRanges(); mulaiSuara(o); }
    else if (a === 'catat') { var p = buatStabilo(); var f = $('form', pilihan); f.hidden = false; $('textarea', f).value = p.c || ''; letakPilihan(); $('textarea', f).focus(); }
  });
  pilihan.addEventListener('submit', function (e) { e.preventDefault(); if (!pilih) return; pilih.c = $('textarea', pilihan).value.trim(); simpanCatatan(); pilihan.hidden = true; pilih = null; B.pesan('Catatan tersimpan.'); if (!panel.hidden && panel._j === 'catatan') bukaPanel('catatan'); });

  /* ---------- panel samping ---------- */
  function tutupPanel() { panel.hidden = true; $$('.bk-atas [aria-expanded]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); }
  function daftarIsi() { return rinci() === 'teks' ? S.t.toc : rinci() === 'pdf' ? S.tocPdf || [] : []; }
  function bukaPanel(j) {
    panel._j = j; panel.hidden = false; panel.textContent = ''; pilihan.hidden = true;
    $$('.bk-atas [data-panel]').forEach(function (b) { b.setAttribute('aria-expanded', String(b.getAttribute('data-panel') === j)); });
    var NAMA = { isi: 'Daftar isi', cari: 'Cari di buku ini', catatan: 'Penanda dan catatan', tampilan: 'Tampilan' };
    panel.appendChild(B.el('header', null, [B.el('h2', { teks: NAMA[j] }), B.el('button', { type: 'button', class: 'tb kecil', teks: 'Tutup', onclick: tutupPanel })]));
    var isi = panel.appendChild(B.el('div', { class: 'bk-pisi' }));
    if (j === 'isi') {
      var l = daftarIsi();
      if (rinci() !== 'teks') isi.appendChild(lompatHal());
      if (!l.length) isi.appendChild(B.el('p', { class: 'bantu', teks: rinci() === 'teks' ? 'Buku ini hanya satu bagian, jadi tidak ada daftar isi.' : rinci() === 'pdf' ? 'PDF ini tidak membawa daftar isi. Loncat lewat nomor halaman.' : 'Loncat lewat nomor halaman.' }));
      else { var kini = null; l.forEach(function (x, i) { if (rinci() === 'teks' ? x.b <= S.b : x.h <= S.h) kini = i; }); isi.appendChild(B.el('ol', { class: 'bk-toc' }, l.map(function (x, i) { return B.el('li', null, B.el('button', { type: 'button', style: 'padding-left:' + (12 + x.t * 16) + 'px', 'aria-current': i === kini ? 'true' : null, teks: x.j, onclick: function () { if (rinci() === 'teks') tampilBab(x.b, { id: x.id || '' }); else kePdf(x.h); if (innerWidth < 900) tutupPanel(); } })); }))); var c = $('[aria-current]', isi); if (c) setTimeout(function () { isi.scrollTop = c.offsetTop - 140; }, 0); }
    } else if (j === 'cari') {
      if (rinci() === 'gambar') { isi.appendChild(B.el('p', { class: 'bantu', teks: 'Komik dan gambar tidak punya teks yang bisa dicari.' })); return; }
      var q = B.el('input', { type: 'search', placeholder: 'Kata atau kalimat', 'aria-label': 'Cari di buku ini' }), h = B.el('div', { role: 'status' }), t0; q.value = S.kunci || '';
      q.addEventListener('input', function () { clearTimeout(t0); t0 = setTimeout(function () { cari(q.value, h); }, 300); }); isi.append(q, h); q.focus(); if (q.value) cari(q.value, h);
    } else if (j === 'catatan') panelCatatan(isi);
    else panelTampilan(isi);
  }
  function lompatHal() { var i = B.el('input', { type: 'number', min: 1, max: S.nh, value: S.h + 1, 'aria-label': 'Nomor halaman' }), f = B.el('form', { class: 'baris', style: 'flex-wrap:nowrap;margin-bottom:14px' }, [i, B.el('button', { class: 'tb', teks: 'Buka halaman' })]); f.addEventListener('submit', function (e) { e.preventDefault(); var h = Math.max(1, Math.min(S.nh, +i.value || 1)) - 1; if (rinci() === 'pdf') kePdf(h); else keKomik(h); if (innerWidth < 900) tutupPanel(); }); return f; }
  function teksBab(b) { if (S.tk[b] == null) { var t = d.createElement('template'); t.innerHTML = S.t.bab[b].h; S.tk[b] = t.content.textContent; } return S.tk[b]; }
  function cuplik(t, a, n) { var x = Math.max(0, a - 45), y = Math.min(t.length, a + n + 70); var rapi = function (s) { return B.aman(s.replace(/([.!?”"])(?=[A-ZÀ-Þ“"])/g, '$1 ')); }; return (x ? '…' : '') + rapi(t.slice(x, a)) + '<b>' + B.aman(t.slice(a, a + n)) + '</b>' + rapi(t.slice(a + n, y)) + (y < t.length ? '…' : ''); }
  function cari(q, wadah) {
    S.kunci = q; q = q.trim().toLowerCase(); wadah.textContent = ''; if (rinci() === 'pdf') { S.cariPdf = q.length > 1 ? q : ''; S.hl.forEach(function (k) { if (k._l) sorotPdf(k); }); } if (q.length < 2) return;
    var ul = B.el('ul', { class: 'bk-temu' }), n = 0, saya = S;
    function beres() { wadah.textContent = ''; wadah.append(B.el('p', { class: 'bantu', teks: n ? (n >= 300 ? 'Lebih dari 300' : n) + ' temuan' : 'Tidak ditemukan. Coba kata dasarnya.' }), ul); }
    function baris(judul, html, f) { n++; ul.appendChild(B.el('li', null, B.el('button', { type: 'button', html: '<small>' + B.aman(judul) + '</small>' + html, onclick: function () { f(); if (innerWidth < 900) tutupPanel(); } }))); }
    if (rinci() === 'teks') {
      S.t.bab.forEach(function (b, bi) { var t = teksBab(bi), k = t.toLowerCase(), a = -1; while (n < 300 && (a = k.indexOf(q, a + 1)) >= 0) (function (a) { baris(b.j, cuplik(t, a, q.length), function () { tampilBab(bi, a).then(function () { lepas('.temu'); bungkus(a, a + q.length, 'span', 'temu'); }); }); })(a); }); beres(); return;
    }
    wadah.appendChild(B.el('p', { class: 'bantu', teks: 'Mencari…' })); var i = 0;
    (function lanjut() { if (S !== saya || S.kunci.trim().toLowerCase() !== q) return; if (i >= S.nh || n >= 300) return beres(); teksHal(i).then(function (t) { var k = t.toLowerCase(), a = -1; while (n < 300 && (a = k.indexOf(q, a + 1)) >= 0) (function (h, a) { baris('Halaman ' + (h + 1), cuplik(t, a, q.length), function () { kePdf(h); }); })(i, a); i++; lanjut(); }); })();
  }
  function teksHal(i) { S.th = S.th || {}; if (S.th[i] != null) return Promise.resolve(S.th[i]); return S.dok.getPage(i + 1).then(function (p) { return p.getTextContent(); }).then(function (c) { return S.th[i] = c.items.map(function (x) { return x.str + (x.hasEOL ? ' ' : ''); }).join('').replace(/\s+/g, ' '); }, function () { return S.th[i] = ''; }); }
  function namaTempat(x) { return x.h != null ? 'Halaman ' + (x.h + 1) : S.t && S.t.bab[x.b] ? S.t.bab[x.b].j : S.i.teks && S.i.teks.bab[x.b] ? S.i.teks.bab[x.b].j : 'Bagian ' + (x.b + 1); }
  function keCatatan(x) { if (x.h != null && rinci() === 'teks') { S.tampil = 'pdf'; S.m.pos = { h: x.h, s: 0 }; pasangCara(); siapkan(); } else if (x.h == null && rinci() === 'pdf') { S.tampil = 'teks'; pasangCara(); alir.className = 'alir'; naskah(); tampilBab(x.b, x.a != null ? x.a : x.o); perbaruiTombol(); } else if (x.h != null) { if (rinci() === 'pdf') kePdf(x.h, x.r ? Math.max(0, x.r[0][1] - .1) : 0); else keKomik(x.h); } else tampilBab(x.b, x.a != null ? x.a : x.o); if (innerWidth < 900) tutupPanel(); }
  function urutCatatan() { return S.c.stabilo.slice().sort(function (a, b) { return (a.h != null ? a.h : a.b) - (b.h != null ? b.h : b.b) || (a.a || 0) - (b.a || 0); }); }
  function panelCatatan(isi) {
    var st = urutCatatan(), tn = S.c.tanda;
    if (!st.length && !tn.length) { isi.appendChild(B.el('p', { class: 'bantu', teks: rinci() === 'gambar' ? 'Belum ada penanda. Ketuk ikon pita di atas untuk menandai halaman.' : 'Belum ada catatan. Blok kalimat yang menarik untuk memberi stabilo atau catatan, dan ketuk ikon pita untuk menandai halaman.' })); return; }
    if (tn.length) { isi.appendChild(B.el('h3', { teks: 'Penanda halaman' })); isi.appendChild(B.el('ul', { class: 'bk-temu' }, tn.map(function (x) { return B.el('li', null, [B.el('button', { type: 'button', html: '<small>' + B.aman(namaTempat(x)) + '</small>' + B.aman(x.h != null ? 'Ditandai ' + B.tanggal(x.d) : x.t + (x.t.length > 85 ? '…' : '')), onclick: function () { keCatatan(x); } }), B.el('button', { type: 'button', class: 'buang', 'aria-label': 'Hapus penanda', html: B.ikon('hapus'), onclick: function () { S.c.tanda = S.c.tanda.filter(function (y) { return y !== x; }); simpanCatatan(); tandaiTombol(); bukaPanel('catatan'); } })]); }))); }
    if (st.length) {
      isi.appendChild(B.el('h3', { teks: 'Stabilo dan catatan' })); isi.appendChild(B.el('ul', { class: 'bk-temu' }, st.map(function (x) { return B.el('li', null, B.el('button', { type: 'button', html: '<small>' + B.aman(namaTempat(x)) + '</small><q class="st-' + x.w + '">' + B.aman(x.t.slice(0, 260)) + '</q>' + (x.c ? '<em>' + B.aman(x.c) + '</em>' : ''), onclick: function () { keCatatan(x); } })); })));
      isi.appendChild(B.el('div', { class: 'baris' }, [B.el('button', { type: 'button', class: 'tb kecil', teks: 'Unduh catatan', onclick: function () { B.unduh('Catatan ' + S.m.judul.replace(/[\\/:*?"<>|]+/g, ' ').slice(0, 80) + '.txt', '\uFEFF' + naskahCatatan()); } }), B.el('button', { type: 'button', class: 'tb kecil', teks: 'Salin semua', onclick: function () { B.salin(naskahCatatan()); } })]));
    }
  }
  function naskahCatatan() { return 'Catatan dari ' + S.m.judul + (S.m.penulis ? ', ' + S.m.penulis : '') + '\n\n' + urutCatatan().map(function (x) { return namaTempat(x) + '\n"' + x.t + '"' + (x.c ? '\nCatatanku: ' + x.c : ''); }).join('\n\n') + '\n'; }
  function panelTampilan(isi) {
    function pil(nama, judul, opsi, nilai, f) { var s = B.el('fieldset', { html: '<legend>' + judul + '</legend><div class="pil">' + opsi.map(function (o) { return '<label><input type="radio" name="' + nama + '" value="' + o[0] + '"' + (String(nilai) === String(o[0]) ? ' checked' : '') + '><span>' + o[1] + '</span></label>'; }).join('') + '</div>' }); s.addEventListener('change', function (e) { f(e.target.value); }); return s; }
    if (rinci() === 'teks') {
      var a = B.el('div', { class: 'bk-tp' }); isi.appendChild(a); B.panelTampilan(a, function () { clearTimeout(jamUkur); jamUkur = setTimeout(function () { (d.fonts ? d.fonts.ready : Promise.resolve()).then(susunUlang); }, 60); });
      isi.append(pil('cara', 'Cara membaca', [['halaman', 'Per halaman'], ['gulir', 'Gulir ke bawah']], A.cara, function (v) { A.cara = v; simpanAtur(); var o = S.m.pos.o; pasangCara(); alir.style.transform = ''; tampilBab(S.b, o); }), pil('lebar', 'Lebar baris', [[.8, 'Sempit'], [1, 'Sedang'], [1.35, 'Lebar']], A.lebar, function (v) { A.lebar = +v; simpanAtur(); susunUlang(); }), pil('rata', 'Perataan', [['', 'Rata kiri'], ['1', 'Rata kiri kanan']], A.rata ? '1' : '', function (v) { A.rata = !!v; simpanAtur(); pasangCara(); susunUlang(); }));
      if (S.m.jenis === 'pdf') isi.appendChild(B.el('button', { type: 'button', class: 'tb', teks: 'Kembali ke halaman PDF asli', onclick: function () { tutupPanel(); keModePdf(); } }));
    } else {
      isi.appendChild(pil('tp', 'Warna halaman', [['auto', 'Ikut perangkat'], ['terang', 'Terang'], ['krem', 'Krem'], ['gelap', 'Gelap']], B.tampilan.tema, function (v) { B.tampilan.tema = v; B.terapkan(); }));
      if (rinci() === 'pdf') { isi.append(B.el('fieldset', null, [B.el('legend', { teks: 'Perbesaran' }), B.el('div', { class: 'baris' }, [['Perkecil', function () { zum(A.zoom / 1.2); }], ['Pas lebar', function () { zum(1); }], ['Perbesar', function () { zum(A.zoom * 1.2); }]].map(function (x) { return B.el('button', { type: 'button', class: 'tb kecil', teks: x[0], onclick: x[1] }); }))]), B.el('div', null, [B.el('button', { type: 'button', class: 'tb isi', teks: 'Ubah jadi teks', onclick: function () { tutupPanel(); keModeTeks(); } }), B.el('p', { class: 'bantu', style: 'margin:8px 0 0', teks: 'Tulisan PDF disusun ulang mengikuti lebar layar, jadi tidak perlu digeser ke samping di HP. Huruf, stabilo, dan warnanya ikut bisa diatur.' })])); }
      else isi.append(pil('pas', 'Ukuran gambar', [['layar', 'Pas layar'], ['lebar', 'Pas lebar'], ['gulir', 'Gulir panjang']], A.pas, function (v) { A.pas = v; simpanAtur(); komik(); }), pil('arah', 'Arah baca', [['kiri', 'Kiri ke kanan'], ['kanan', 'Kanan ke kiri (manga)']], A.arah, function (v) { A.arah = v; simpanAtur(); komik(); }), pil('dua', 'Di layar lebar', [['1', 'Dua halaman'], ['', 'Satu halaman']], A.dua === false ? '' : '1', function (v) { A.dua = !!v; simpanAtur(); komik(); }));
    }
    isi.appendChild(B.el('button', { type: 'button', class: 'tb', teks: 'Layar penuh', onclick: function () { tutupPanel(); layarPenuh(); } }));
  }
  $$('.bk-atas [data-panel]').forEach(function (b) { b.addEventListener('click', function () { var j = b.getAttribute('data-panel'); if (!panel.hidden && panel._j === j) tutupPanel(); else bukaPanel(j); }); });
  function perbaruiTombol() { $('#bk-suara').hidden = rinci() === 'gambar' || !B.suaraAda; $('.bk-atas [data-panel=cari]').hidden = rinci() === 'gambar'; bk.setAttribute('data-jenis', rinci()); }

  /* ---------- dibacakan ---------- */
  var pel = null, pemutar = $('#bk-pemutar'), dasar = 0, bisuTunggu = false;
  function kalimatBab() {
    if (S.kal) return S.kal; indeks(); var urut = [], peta = new Map(), nv = $('.antar', alir);
    S.s.forEach(function (x) { if (nv && nv.contains(x.n)) return; var p = x.n.parentNode; while (p !== alir && !B.BLOK[p.localName] && p.localName !== 'div') p = p.parentNode; var g = urut[urut.length - 1]; if (!g || g.p !== p) urut.push({ p: p, a: x.p, t: x.n.data }); else g.t += x.n.data; }); void peta;
    S.kal = []; urut.forEach(function (g) { B.kalimat(g.t).forEach(function (r) { var t = g.t.slice(r[0], r[1]), k = t.replace(/\s+$/, ''); if (/[\p{L}\p{N}]/u.test(k)) S.kal.push({ a: g.a + r[0] + (k.length - k.replace(/^\s+/, '').length), z: g.a + r[0] + k.length, teks: k.trim() }); }); });
    return S.kal;
  }
  function bhsBuku() { return /^(id|en|jv|su|ms|ar|ja|fr|de|es|nl)$/.test(S.m.bhs) ? S.m.bhs : S._bhs = S._bhs || (function () { var t = ' ' + (rinci() === 'teks' ? alir.textContent : (S.kalP || []).map(function (k) { return k.teks; }).join(' ')).toLowerCase().slice(0, 8000) + ' ', n = function (l) { return l.reduce(function (a, k) { return a + t.split(' ' + k + ' ').length; }, 0); }; return n(['the', 'and', 'of', 'was', 'with', 'that']) > n(['yang', 'dan', 'di', 'itu', 'dengan', 'untuk']) * 1.4 ? 'en' : 'id'; })(); }
  function mulaiSuara(o) {
    if (!B.suaraAda) { B.pesan('Peramban ini belum bisa membacakan teks.'); return; }
    B.tungguSuara().then(function () {
      if (!pel) pel = B.Pelantun({
        ambil: function (i) {
          if (!S) return null;
          if (rinci() === 'teks') { var l = kalimatBab(), k = i - dasar; if (k < 0) { dasar = i; k = 0; } if (k < l.length) return { teks: l[k].teks, bhs: bhsBuku() }; if (S.b < S.t.bab.length - 1) { dasar = i; tampilBab(S.b + 1, 0).then(function () { if (S && pel) pel.mulai(i); }); return undefined; } return null; }
          if (!S.kalP) { ambilHalSuara(S.h, i); return undefined; } var kp = i - dasar; if (kp >= 0 && kp < S.kalP.length) return { teks: S.kalP[kp].teks, bhs: bhsBuku() };
          if (S.hs < S.nh - 1) { ambilHalSuara(S.hs + 1, i); return undefined; } return null;
        },
        saat: function (i) { tombolSuara(); if (rinci() !== 'teks') return; var k = kalimatBab()[i - dasar]; lepas('.kini'); if (!k) return; bungkus(k.a, k.z, 'span', 'kini'); if (gulirkah()) { var r = kotakDi(k.a), q = kertas.getBoundingClientRect(); if (r && (r.top < q.top + 20 || r.bottom > q.bottom - 60)) kertas.scrollTop += r.top - q.top - q.height * .3; } else { var h = halDari(k.a); if (h !== S.h) ke(h); } },
        henti: tombolSuara, habis: function () { hentikanSuara(); B.pesan('Selesai dibacakan.'); }
      });
      var bhs = bhsBuku(), v = B.daftarSuara(bhs), s = $('#bk-suara-pilih'); s.innerHTML = v.map(function (x) { return '<option value="' + B.aman(x.name) + '">' + B.aman(x.name.replace(/^(Microsoft|Google|Android)\s+/, '').replace(/\s+Online.*$|\s+-\s+.*$/, '')) + '</option>'; }).join(''); s.hidden = v.length < 2; if (pel.suara[bhs]) s.value = pel.suara[bhs];
      if (!v.length) B.pesan(bhs === 'id' ? B.CARA_SUARA : 'Suara untuk bahasa buku ini belum terpasang di perangkatmu.', 9000);
      pemutar.hidden = false; $('#bk-laju').value = String(pel.laju); dasar = 0; S.kalP = null; if (rinci() === 'teks') { S.kal = null; var l = kalimatBab(), a = o != null ? o : S.m.pos.o, k = 0; l.some(function (x, i) { k = i; return x.z > a + 1; }); pel.mulai(k); } else pel.mulai(0); tombolSuara();
      if (rinci() === 'teks') setTimeout(susunUlangSuara, 30);
    });
  }
  function susunUlangSuara() { if (S && !gulirkah()) { var o = S.m.pos.o; tata(); keTeks(o); } }
  function ambilHalSuara(h, i) { if (bisuTunggu) return; bisuTunggu = true; teksHal(h).then(function (t) { bisuTunggu = false; if (!S || !pel) return; S.hs = h; S.kalP = B.kalimat(t).map(function (r) { return { teks: t.slice(r[0], r[1]).trim() }; }); dasar = i; if (h !== S.h) kePdf(h); pel.mulai(i); }); }
  function tombolSuara() { var b = $('#bk-putar'), j = pel && pel.jalan; b.innerHTML = B.ikon(j ? 'jeda' : 'putar'); b.setAttribute('aria-label', j ? 'Jeda' : 'Lanjutkan'); }
  function hentikanSuara() { if (!pel || pemutar.hidden) return; pel.jeda(); pemutar.hidden = true; if (S) { if (rinci() === 'teks') lepas('.kini'); S.kalP = null; if (rinci() === 'teks') susunUlangSuara(); } }
  $('#bk-suara').addEventListener('click', function () { if (pemutar.hidden) mulaiSuara(); else hentikanSuara(); });
  $('#bk-putar').addEventListener('click', function () { if (pel.jalan) pel.jeda(); else pel.mulai(); tombolSuara(); });
  $('#bk-kmundur').addEventListener('click', function () { if (pel.i > dasar) pel.loncat(-1); });
  $('#bk-kmaju').addEventListener('click', function () { pel.loncat(1); });
  $('#bk-laju').addEventListener('change', function () { pel.aturLaju(this.value); });
  $('#bk-suara-pilih').addEventListener('change', function () { pel.aturSuara(bhsBuku(), this.value); });
  $('#bk-stop').addEventListener('click', hentikanSuara);

  /* ---------- mulai ---------- */
  gambarRak(); dariAlamat();
  if ('launchQueue' in w) w.launchQueue.setConsumer(function (p) { if (p.files && p.files.length) Promise.all(p.files.map(function (h) { return h.getFile(); })).then(terima); });
  w.__baca = { S: function () { return S; }, terima: terima, geser: geserHal, ke: kePecahan, maju: maju };
})();
