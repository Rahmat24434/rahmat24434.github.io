/* Studio komik: naskah menjadi panel, lalu tokoh, balon, benda, latar, dan efek bisa digeser dan diganti. Semua di perangkat pembuatnya. */
(function () {
  'use strict';
  var d = document, w = window, B = w.Baca, M = w.KomikMesin;
  function $(s) { return d.getElementById(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  var DEWASA = /^(ibu|ayah|kakek|nenek|guru|pedagang|penipu)$/, KUNCI = 'baca-komikku';
  var K = null, i = 0, pilih = null, tab = 'tokoh', lalu = [], nanti = [], catat = {};
  var NAMAEKS = { biasa: 'Biasa', senang: 'Senang', tawa: 'Tertawa', sedih: 'Sedih', nangis: 'Menangis', marah: 'Marah', kesal: 'Kesal', kaget: 'Kaget', takut: 'Takut', licik: 'Licik', bingung: 'Bingung', ngantuk: 'Mengantuk', tidur: 'Tidur', malu: 'Malu', bangga: 'Bangga', semangat: 'Semangat', pusing: 'Pusing', pikir: 'Berpikir', teriak: 'Berteriak' };
  var NAMAPOSE = { berdiri: 'Berdiri', sapa: 'Melambai', tunjuk: 'Menunjuk', tunjukatas: 'Telunjuk ke atas', angkat: 'Angkat tangan', pinggang: 'Berkacak pinggang', pikir: 'Berpikir', lari: 'Berlari', jalan: 'Berjalan', pegang: 'Memegang', sodor: 'Mengulurkan', lipat: 'Bersedekap', pipi: 'Pegang pipi', duduk: 'Duduk', lompat: 'Melompat', salam: 'Menyatukan tangan', jatuh: 'Terjatuh', hp: 'Pegang HP' };
  var POSEKUCING = { duduk: 'Duduk', jalan: 'Berjalan', lompat: 'Melompat', rebah: 'Rebahan', tidur: 'Tidur', pinggang: 'Berdiri', tunjuk: 'Menunjuk', sodor: 'Mengulurkan' };
  var NAMABENDA = { hp: 'HP', buku: 'Buku', bola: 'Bola', timun: 'Timun', ikan: 'Ikan', ikangoreng: 'Ikan goreng', kardus: 'Kardus', sampah: 'Sampah', botol: 'Botol', tongsampah: 'Tong sampah', sapu: 'Sapu', payung: 'Payung', celengan: 'Celengan', koin: 'Koin', laptop: 'Laptop', kue: 'Kue', piring: 'Nasi', pohonkecil: 'Bibit', pot: 'Pot', bunga: 'Bunga', tas: 'Tas', sandal: 'Sandal', tv: 'TV', lampu: 'Lampu', kunci: 'Gembok', amplop: 'Pesan', nasibungkus: 'Nasi bungkus', obor: 'Obor', batu: 'Batu', kasur: 'Kasur kucing', mangkuk: 'Mangkuk', rambutan: 'Rambutan', kuman: 'Kuman', keran: 'Keran', jam: 'Jam', ember: 'Ember', pecahan: 'Pot pecah', hujan: 'Hujan', sepeda: 'Sepeda' };
  var JENIS = { bicara: 'Bicara', pikir: 'Pikiran', teriak: 'Teriak', bisik: 'Bisik', narasi: 'Narasi' }, WARNAEF = ['#ffcb45', '#ff5a3c', '#ff8a3c', '#5fb7ee', '#8be07a', '#ffffff', '#ff8fc0'], WARNALT = ['#ffe9b8', '#ffd36b', '#cfe3ff', '#cdebd8', '#ffd0c2', '#e6d6ff', '#4b5170', '#ffffff'];
  function lebar(p) { return p.lebar ? 820 : 400; }
  function salin(o) { return JSON.parse(JSON.stringify(o)); }
  function P() { return K.p[i]; }
  function skalaTokoh(n) { return DEWASA.test(n) ? .7 : /^(ayam|burung|siput)$/.test(n) ? .8 : n === 'buayaair' ? .6 : n === 'kucing' ? .68 : .74; }

  /* ---------- simpan, urung ---------- */
  function simpan() { if (!B.simpan(KUNCI, K)) B.pesan('Komiknya terlalu besar untuk disimpan otomatis. Unduh gambarnya sebelum menutup halaman ini.'); }
  function ubah(f) { lalu.push(JSON.stringify(K)); if (lalu.length > 80) lalu.shift(); nanti = []; f(); simpan(); }
  function kembalikan(dari, ke) { if (!dari.length) return; ke.push(JSON.stringify(K)); K = JSON.parse(dari.pop()); daftarkanTokoh(); i = Math.min(i, K.p.length - 1); pilih = null; simpan(); segarkan(); }
  $('urung').addEventListener('click', function () { kembalikan(lalu, nanti); }); $('ulang').addEventListener('click', function () { kembalikan(nanti, lalu); });
  function daftarkanTokoh() { Object.keys(K.tokoh || {}).forEach(function (n) { M.tambahTokoh(n, K.tokoh[n].nama, K.tokoh[n].o); }); }

  /* ---------- naskah menjadi komik ---------- */
  var CONTOH = 'Latar: sekolah\nRaka (sedih): Botol minumku ketinggalan di rumah.\nNaya: Tenang, aku bawa dua.\n\nLatar: sekolah\nRaka (senang): Terima kasih, Naya!\nNaya (malu): Sama-sama.\n\nNarasi: Keesokan harinya\nLatar: kelas\nNaya (kaget): Aduh, pensilku hilang!\n\nLatar: kelas\nRaka (bangga): Tenang. Aku bawa dua.';
  function norm(s) { return s.toLowerCase().replace(/[^a-z]/g, ''); }
  function cariTokoh(nama, peta, pakai) {
    var k = norm(nama); if (peta[k]) return peta[k];
    var ketemu = Object.keys(M.TOKOH).filter(function (t) { return norm(M.TOKOH[t].n) === k || t === k || norm(M.TOKOH[t].n.replace(/ \(.+\)/, '')) === k; })[0];
    if (!ketemu) { var P1 = /^(ibu|bunda|mama|emak|mbak|kak|bibi|tante)/.test(k) ? ['ibu', 'kakak', 'nenek'] : /^(ayah|bapak|papa|pak|om|paman)/.test(k) ? ['ayah', 'pedagang', 'abang'] : /^(bu|guru|ustazah)/.test(k) ? ['guru', 'ibu'] : /^(kakek|mbah|opa|kai)/.test(k) ? ['kakek'] : /^(nenek|oma|nini)/.test(k) ? ['nenek'] : /(a|i|ti|ah|ni|wi)$/.test(k) ? ['naya', 'salma', 'putrisd', 'kakak', 'bimo', 'raka'] : ['bimo', 'raka', 'anaksd', 'abang', 'naya', 'salma']; ketemu = P1.filter(function (x) { return !pakai[x]; })[0] || P1[0]; }
    pakai[ketemu] = 1; peta[k] = ketemu; return ketemu;
  }
  function tebakEks(t) { return /ha(ha)+|he(he)+|hore|asyik|lucu/i.test(t) ? 'tawa' : /maaf|sedih|hiks|kecewa|kalah|hilang/i.test(t) ? 'sedih' : /awas|tolong|gawat|aduh|astaga/i.test(t) ? 'kaget' : /!!|^[A-Z !?,.]{6,}$/.test(t) ? 'marah' : /!$/.test(t) ? 'semangat' : /\?$/.test(t) ? 'bingung' : 'senang'; }
  function dariNaskah(t) {
    var peta = {}, pakai = {}, panel = [], latarLalu = 'halaman', LT = {}; Object.keys(M.NAMALATAR).forEach(function (k) { LT[norm(M.NAMALATAR[k])] = k; LT[k] = k; }); LT.rumah = 'ruangtamu'; LT.taman = 'halaman'; LT.jalanan = 'jalan'; LT.hutanrimba = 'hutan'; LT.laut = 'pantai'; LT.pasar = 'warung'; LT.toko = 'warung';
    t.replace(/\r/g, '').split(/\n\s*\n+/).forEach(function (blok) {
      var p = { latar: latarLalu, t: [], b: [], d: [], f: [] }, siapa = {};
      blok.split('\n').forEach(function (b) {
        b = b.trim(); if (!b || /^(panel|halaman|adegan)\s*\d*\s*[:.]?$/i.test(b)) return; var m = /^([^:(]{1,30})\s*(?:\(([^)]*)\))?\s*:\s*(.+)$/.exec(b), n, e, x;
        if (!m) { x = /^\(?([A-Z][A-Z!? ]{2,18})\)?$/.exec(b); if (x) p.f.push({ t: x[1].trim(), x: .5, y: .82, uk: 60, w: '#ffcb45' }); else p.b.push({ t: b, j: 'narasi' }); return; }
        if (/^latar$/i.test(m[1].trim())) { x = LT[norm(m[3])]; if (x) p.latar = latarLalu = x; return; }
        if (/^(narasi|narator|keterangan)$/i.test(m[1].trim())) { p.b.push({ t: m[3], j: 'narasi' }); return; }
        if (/^(efek|suara|sfx)$/i.test(m[1].trim())) { p.f.push({ t: m[3].toUpperCase().slice(0, 18), x: .5, y: .82, uk: 60, w: '#ffcb45' }); return; }
        if (/^benda$/i.test(m[1].trim())) { x = Object.keys(NAMABENDA).filter(function (k) { return norm(NAMABENDA[k]) === norm(m[3]) || k === norm(m[3]); })[0]; if (x) p.d.push({ n: x, x: .5, y: .84, s: 1 }); return; }
        n = cariTokoh(m[1].trim(), peta, pakai); e = m[2] ? norm(m[2]) : ''; e = Object.keys(NAMAEKS).filter(function (k) { return k === e || norm(NAMAEKS[k]) === e; })[0] || (/bisik/.test(e) ? 'biasa' : tebakEks(m[3]));
        if (siapa[n] == null) { siapa[n] = p.t.length; p.t.push({ n: n, eks: e, pose: { semangat: 'angkat', sedih: 'berdiri', kaget: 'pipi', bingung: 'pikir', marah: 'pinggang', bangga: 'pinggang', malu: 'salam', tawa: 'sapa' }[e] || 'berdiri', nama: m[1].trim() }); }
        p.b.push({ o: siapa[n], t: m[3], j: /bisik/i.test(m[2] || '') ? 'bisik' : /pikir|batin/i.test(m[2] || '') ? 'pikir' : /teriak/i.test(m[2] || '') || /^[^a-z]{4,}$/.test(m[3]) ? 'teriak' : 'bicara' });
      });
      var L = p.t.length, X = [[], [.5], [.28, .74], [.2, .5, .8], [.15, .38, .62, .85]][Math.min(L, 4)], kc = p.b.length > 2 ? .86 : 1;
      p.t.forEach(function (q, k) { q.x = X[k % 4]; q.y = .97; q.s = skalaTokoh(q.n) * (L > 2 ? .84 : 1) * kc; if (k && q.x > .5) q.hadap = 'kiri'; if (q.n === 'kucing' && !KUC(q.pose)) q.pose = 'duduk'; });
      if (p.t.length || p.b.length || p.f.length) panel.push(p);
    });
    return panel;
  }
  function KUC(p) { return POSEKUCING[p]; }
  function mulai(k) { K = Object.assign({ judul: '', kolom: 2, p: [], tokoh: {} }, k); if (!K.p.length) K.p.push(kosong()); daftarkanTokoh(); i = 0; pilih = null; lalu = []; nanti = []; $('kt-naskah').hidden = true; $('studio').hidden = false; $('jdl-komik').value = K.judul; $('kolom').value = K.kolom; simpan(); segarkan(); }
  /* tempat paling lega untuk tokoh baru */
  function tempat() { var ada = P().t.map(function (q) { return q.x; }); if (!ada.length) return .5; return [.5, .26, .74, .12, .88].map(function (x) { return [x, Math.min.apply(null, ada.map(function (y) { return Math.abs(x - y); }))]; }).sort(function (a, b) { return b[1] - a[1]; })[0][0]; }
  function kosong() { return { latar: 'halaman', t: [], b: [], d: [], f: [] }; }
  $('f-naskah').addEventListener('submit', function (e) { e.preventDefault(); var p = dariNaskah($('naskah').value); if (!p.length) { B.pesan('Tulis dulu naskahnya. Contohnya: Bimo: Halo, Naya!'); return; } B.simpan('baca-naskah', $('naskah').value); mulai({ p: p.slice(0, 24), tokoh: simpananTokoh() }); $('studio').scrollIntoView({ block: 'start' }); });
  $('contoh-naskah').addEventListener('click', function () { $('naskah').value = CONTOH; $('naskah').focus(); });
  $('lewati').addEventListener('click', function () { mulai({ p: [kosong(), kosong(), kosong(), kosong()], tokoh: simpananTokoh() }); });
  $('ke-naskah').addEventListener('click', function () { $('kt-naskah').hidden = false; $('kt-naskah').scrollIntoView({ block: 'start' }); $('naskah').focus({ preventScroll: true }); });
  $('naskah').setAttribute('placeholder', CONTOH);
  function simpananTokoh() { return B.ambil('baca-tokoh', {}); }

  /* ---------- panel besar ---------- */
  var st = $('st-panel');
  function gambarPanel() {
    var p = P(), W = lebar(p), H = 400; catat = {};
    st.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + B.aman(M.naskah(p) || 'Panel kosong') + '">' + M.panel(p, W, H, { catat: catat }) + '</svg>';
    tandai();
  }
  function tandai() {
    if (!pilih) return; var s = st.firstChild, q = s.querySelector('[data-' + pilih.j + '="' + pilih.n + '"]'); if (!q) { pilih = null; return; }
    var b = q.getBBox(), NS = 'http://www.w3.org/2000/svg', g = d.createElementNS(NS, 'g'), W = lebar(P());
    var x = Math.max(3, b.x - 5), y = Math.max(3, b.y - 5), x2 = Math.min(W - 3, b.x + b.width + 5), y2 = Math.min(397, b.y + b.height + 5);
    g.innerHTML = '<rect x="' + x + '" y="' + y + '" width="' + Math.max(8, x2 - x) + '" height="' + Math.max(8, y2 - y) + '" fill="none" stroke="#2b3d9b" stroke-width="2.4" stroke-dasharray="7 5" pointer-events="none"/>' + (pilih.j === 'b' ? '' : '<circle class="pegangan" cx="' + (x2 - 3) + '" cy="' + (y2 - 3) + '" r="12" fill="#ffcb45" stroke="#2b3d9b" stroke-width="3"/>');
    s.appendChild(g);
  }
  function unsur(a) { var p = P(); return (p[(a || pilih).j] || [])[(a || pilih).n]; }
  function titikSvg(e) { var s = st.firstChild, m = s.getScreenCTM().inverse(), q = s.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; return q.matrixTransform(m); }
  var seret = null;
  st.addEventListener('pointerdown', function (e) {
    var t = e.target, pg = t.closest('.pegangan'), q = t.closest('[data-t],[data-b],[data-d],[data-f]'), a = titikSvg(e), u;
    if (pg && pilih) { u = unsur(); var bx = st.firstChild.querySelector('[data-' + pilih.j + '="' + pilih.n + '"]').getBBox(), pusat = pilih.j === 't' ? [u.x * lebar(P()), u.y * 400] : [bx.x + bx.width / 2, bx.y + bx.height / 2]; seret = { m: 'ukur', p: pusat, d0: Math.max(12, Math.hypot(a.x - pusat[0], a.y - pusat[1])), s0: pilih.j === 'f' ? u.uk || 52 : u.s || 1, awal: JSON.stringify(K) }; }
    else if (q) { var j = ['t', 'b', 'd', 'f'].filter(function (k) { return q.hasAttribute('data-' + k); })[0], baru = { j: j, n: +q.getAttribute('data-' + j) }, sama = pilih && pilih.j === baru.j && pilih.n === baru.n; pilih = baru; u = unsur(); if (j === 'b' && u.x == null) { var bl = catat.balon[baru.n]; seret = { m: 'geser', a: a, x: (bl.x + bl.w / 2) / lebar(P()), y: (bl.y + bl.h / 2) / 400, awal: JSON.stringify(K) }; } else seret = { m: 'geser', a: a, x: u.x, y: u.y, awal: JSON.stringify(K) }; if (!sama) { gambarPanel(); lembar(); aksi(); } }
    else { if (pilih) { pilih = null; gambarPanel(); lembar(); aksi(); } return; }
    e.preventDefault(); st.setPointerCapture(e.pointerId);
  });
  var bingkai = 0;
  st.addEventListener('pointermove', function (e) {
    if (!seret || !pilih) return; var a = titikSvg(e), u = unsur();
    if (seret.m === 'geser') { var dx = a.x - seret.a.x, dy = a.y - seret.a.y; if (!seret.jalan && Math.hypot(dx, dy) < 4) return; seret.jalan = 1; u.x = Math.round(Math.max(-.1, Math.min(1.1, seret.x + dx / lebar(P()))) * 1000) / 1000; u.y = Math.round(Math.max(0, Math.min(1.6, seret.y + dy / 400)) * 1000) / 1000; }
    else { seret.jalan = 1; var k = Math.hypot(a.x - seret.p[0], a.y - seret.p[1]) / seret.d0; if (pilih.j === 'f') u.uk = Math.round(Math.max(20, Math.min(170, seret.s0 * k))); else u.s = Math.round(Math.max(.2, Math.min(3, seret.s0 * k)) * 100) / 100; }
    cancelAnimationFrame(bingkai); bingkai = requestAnimationFrame(gambarPanel);
  });
  function lepas() { if (!seret) return; if (seret.jalan) { lalu.push(seret.awal); nanti = []; simpan(); film(); lembar(); } seret = null; tombolUrung(); }
  st.addEventListener('pointerup', lepas); st.addEventListener('pointercancel', lepas);
  d.addEventListener('keydown', function (e) {
    if ($('studio').hidden || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || d.querySelector('.dlg')) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); if (e.shiftKey) kembalikan(nanti, lalu); else kembalikan(lalu, nanti); return; }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); kembalikan(nanti, lalu); return; }
    if (!pilih || !st.contains(e.target) && e.target !== d.body) return; var u = unsur(), g = { ArrowLeft: [-.01, 0], ArrowRight: [.01, 0], ArrowUp: [0, -.01], ArrowDown: [0, .01] }[e.key];
    if (g) { e.preventDefault(); ubah(function () { if (u.x == null) { var b = catat.balon[pilih.n]; u.x = (b.x + b.w / 2) / lebar(P()); u.y = (b.y + b.h / 2) / 400; } u.x += g[0]; u.y += g[1]; }); gambarPanel(); film(); } else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); hapusUnsur(); }
  });
  function hapusUnsur() { ubah(function () { var p = P(); if (pilih.j === 't') p.b = p.b.filter(function (b) { return b.o !== pilih.n; }).map(function (b) { if (b.o > pilih.n) b.o--; return b; }); p[pilih.j].splice(pilih.n, 1); }); pilih = null; segarkan(); }
  function tambahUnsur(j, u) { ubah(function () { P()[j].push(u); }); pilih = { j: j, n: P()[j].length - 1 }; segarkan(); }

  /* ---------- tombol untuk unsur terpilih dan panel ---------- */
  function tbl(t, f, k) { return B.el('button', { type: 'button', class: 'tb kecil' + (k ? ' ' + k : ''), teks: t, onclick: f }); }
  function aksi() {
    var a = $('st-aksi'); a.textContent = '';
    if (pilih) {
      var u = unsur();
      if (pilih.j === 't') a.append(tbl('Balik arah', function () { ubah(function () { u.hadap = u.hadap === 'kiri' ? 'kanan' : 'kiri'; }); segarkan(); }), tbl('Beri ucapan', function () { tambahUnsur('b', { o: pilih.n, t: 'Tulis di sini', j: 'bicara' }); }));
      if (pilih.j === 'd') a.append(tbl('Balik arah', function () { ubah(function () { u.balik = !u.balik; }); segarkan(); }), tbl(u.depan ? 'Ke belakang tokoh' : 'Ke depan tokoh', function () { ubah(function () { u.depan = !u.depan; }); segarkan(); }));
      if (pilih.j !== 'b') a.append(tbl('Gandakan', function () { var c = salin(u); c.x = Math.min(1, c.x + .12); tambahUnsur(pilih.j, c); }));
      if (pilih.j === 't' && P().t.length > 1) a.append(tbl('Paling depan', function () { ubah(function () { var p = P(), n = pilih.n, z = p.t.length - 1; p.t.push(p.t.splice(n, 1)[0]); p.b.forEach(function (b) { if (b.o === n) b.o = z; else if (b.o > n) b.o--; }); pilih.n = z; }); segarkan(); }));
      a.append(tbl('Hapus', hapusUnsur));
    } else {
      a.append(tbl(P().lebar ? 'Jadikan panel biasa' : 'Jadikan panel lebar', function () { ubah(function () { P().lebar = P().lebar ? 0 : 1; }); segarkan(); }), tbl('Gandakan panel', function () { ubah(function () { K.p.splice(i + 1, 0, salin(P())); }); i++; segarkan(); }));
      if (K.p.length > 1) a.append(tbl('Hapus panel', function () { ubah(function () { K.p.splice(i, 1); }); i = Math.max(0, i - 1); segarkan(); }));
      if (i > 0) a.append(tbl('Geser ke depan', function () { ubah(function () { K.p.splice(i - 1, 0, K.p.splice(i, 1)[0]); }); i--; segarkan(); }));
      if (i < K.p.length - 1) a.append(tbl('Geser ke belakang', function () { ubah(function () { K.p.splice(i + 1, 0, K.p.splice(i, 1)[0]); }); i++; segarkan(); }));
    }
    tombolUrung();
  }
  function tombolUrung() { $('urung').disabled = !lalu.length; $('ulang').disabled = !nanti.length; }
  function film() {
    var f = $('st-film'), pos = f.scrollLeft; f.textContent = '';
    K.p.forEach(function (p, n) { f.appendChild(B.el('li', { style: p.lebar ? 'width:200px' : null }, B.el('button', { type: 'button', class: 'kc', 'aria-label': 'Panel ' + (n + 1), 'aria-current': n === i ? 'true' : null, html: M.svg(p, lebar(p), 400), onclick: function () { i = n; pilih = null; segarkan(); } }))); });
    if (K.p.length < 24) f.appendChild(B.el('li', null, B.el('button', { type: 'button', class: 'tambah', teks: 'Tambah panel', onclick: function () { ubah(function () { var b = kosong(); b.latar = K.p[K.p.length - 1].latar; b.warna = K.p[K.p.length - 1].warna; K.p.push(b); }); i = K.p.length - 1; pilih = null; segarkan(); } })));
    f.scrollLeft = pos;
  }

  /* ---------- lembar pilihan ---------- */
  var TAB = [['latar', 'Latar'], ['tokoh', 'Tokoh'], ['balon', 'Balon kata'], ['benda', 'Benda'], ['efek', 'Efek suara']], gambarKecil = {};
  function kecil(k, s, W, H) { return gambarKecil[k] = gambarKecil[k] || M.svg(s, W || 200, H || 200); }
  function galeri(isi, aktif, f) { return B.el('div', { class: 'gal' }, isi.map(function (x) { return B.el('button', { type: 'button', 'aria-pressed': aktif == null ? null : String(x[0] === aktif), html: x[2] + '<span>' + B.aman(x[1]) + '</span>', onclick: function () { f(x[0]); } }); })); }
  function kelompok(j, isi) { return B.el('fieldset', null, [B.el('legend', { teks: j }), isi]); }
  function geserNilai(j, min, max, step, v, f) { var a = B.el('input', { type: 'range', min: min, max: max, step: step, 'aria-label': j }), awal; a.value = v; a.addEventListener('pointerdown', function () { awal = JSON.stringify(K); }); a.addEventListener('input', function () { if (!awal) awal = JSON.stringify(K); f(+a.value); gambarPanel(); }); a.addEventListener('change', function () { lalu.push(awal || JSON.stringify(K)); awal = null; nanti = []; simpan(); film(); tombolUrung(); }); return B.el('label', { class: 'geser' }, [B.el('span', { teks: j }), a]); }
  function warna(l, v, f) { var c = B.el('input', { type: 'color', 'aria-label': 'Warna lain' }); c.value = /^#[0-9a-f]{6}$/i.test(v || '') ? v : '#ffcb45'; c.addEventListener('change', function () { f(c.value); }); return B.el('div', { class: 'warna' }, l.map(function (x) { return B.el('button', { type: 'button', style: 'background:' + x, 'aria-label': 'Warna ' + x, 'aria-pressed': String(x === v), onclick: function () { f(x); } }); }).concat(c)); }
  function pil(nama, l, v, f) { var s = B.el('div', { class: 'pil' }, l.map(function (o) { return B.el('label', { html: '<input type="radio" name="' + nama + '" value="' + o[0] + '"' + (o[0] === v ? ' checked' : '') + '><span>' + o[1] + '</span>' }); })); s.addEventListener('change', function (e) { f(e.target.value); }); return s; }
  function lembar() {
    var t = $('st-tab'), l = $('st-lembar'), atas = l.scrollTop; t.textContent = ''; l.textContent = '';
    TAB.forEach(function (x) { t.appendChild(B.el('button', { type: 'button', role: 'tab', 'aria-selected': String(!pilih && tab === x[0]), teks: x[1], onclick: function () { tab = x[0]; pilih = null; gambarPanel(); aksi(); lembar(); } })); });
    if (pilih) { ({ t: lembarTokoh, b: lembarBalon, d: lembarBenda, f: lembarEfek })[pilih.j](l); l.scrollTop = atas; return; }
    var p = P();
    if (tab === 'latar') {
      var polos = /^(polos|titik|ledak|laju|suram)$/;
      if (polos.test(p.latar) && !p.foto) l.appendChild(kelompok('Warna latar', warna(WARNALT, p.warna, function (v) { ubah(function () { p.warna = v; }); segarkan(); })));
      l.appendChild(galeri(Object.keys(M.NAMALATAR).map(function (k) { return [k, M.NAMALATAR[k], kecil('l' + k, { latar: k }, 400, 400)]; }), p.foto ? '' : p.latar, function (k) { ubah(function () { p.latar = k; delete p.foto; if (polos.test(k) && !p.warna) p.warna = { polos: '#ffe9b8', titik: '#ffd36b', ledak: '#ffcf45', laju: '#bfe3ff', suram: '#4b5170' }[k]; }); segarkan(); }));
      var f = B.el('input', { type: 'file', accept: 'image/*' }); f.addEventListener('change', function () { if (f.files[0]) pakaiFoto(f.files[0]); }); l.appendChild(B.el('label', { class: 'isian' }, [B.el('span', { teks: 'Pakai foto sendiri sebagai latar' }), f]));
      if (K.p.length > 1) l.appendChild(tbl('Pakai latar ini di semua panel', function () { ubah(function () { K.p.forEach(function (q) { q.latar = p.latar; q.warna = p.warna; if (p.foto) q.foto = p.foto; else delete q.foto; }); }); segarkan(); }));
    } else if (tab === 'tokoh') {
      l.appendChild(B.el('div', { class: 'baris' }, [tbl('Buat tokoh baru', function () { pembuatTokoh(); }, 'isi')]));
      var urut = Object.keys(M.TOKOH).sort(function (a, b) { return (M.TOKOH[b].kustom || 0) - (M.TOKOH[a].kustom || 0); });
      l.appendChild(galeri(urut.map(function (k) { var T1 = M.TOKOH[k]; return [k, T1.n, T1.kustom ? M.svg({ latar: 'polos', warna: '#e9eef8', t: [{ n: k, x: .5, y: .96, s: .5, eks: 'senang' }] }, 200, 200) : kecil('t' + k, { latar: 'polos', warna: '#e9eef8', t: [{ n: k, x: k === 'buayaair' ? .52 : .5, y: k === 'buayaair' ? .7 : .96, s: DEWASA.test(k) || /kakak|abang/.test(k) ? .5 : k === 'buayaair' ? .46 : k === 'kelinci' ? .52 : .64, eks: 'senang', pose: k === 'kucing' ? 'duduk' : '' }] })]; }), null, function (k) { var x = tempat(); tambahUnsur('t', { n: k, x: x, y: k === 'buayaair' ? .8 : .97, s: M.TOKOH[k].kustom ? (K.tokoh[k].o.u === 'anak' ? .74 : .7) : skalaTokoh(k), eks: 'senang', pose: k === 'kucing' ? 'duduk' : 'berdiri', hadap: x > .55 ? 'kiri' : 'kanan' }); }));
    } else if (tab === 'balon') {
      l.appendChild(B.el('p', { class: 'bantu', teks: p.t.length ? 'Balon menempel pada tokoh terakhir yang kamu tambahkan. Pembicaranya bisa diganti.' : 'Tambahkan tokoh dulu supaya ekor balonnya menunjuk ke mulutnya, atau pakai Narasi.' }));
      l.appendChild(galeri(Object.keys(JENIS).map(function (j) { return [j, JENIS[j], kecil('b' + j, { latar: 'polos', warna: '#e9eef8', t: j === 'narasi' ? [] : [{ n: 'bimo', x: .5, y: 1.42, s: .9, eks: { teriak: 'teriak', pikir: 'pikir' }[j] || 'senang' }], b: [{ o: j === 'narasi' ? undefined : 0, t: { bicara: 'Halo!', pikir: 'Hmm...', teriak: 'HEI!', bisik: 'Ssst...', narasi: 'Esok harinya' }[j], j: j, uk: 24 }] })]; }), null, function (j) { tambahUnsur('b', { o: j === 'narasi' || !p.t.length ? undefined : p.t.length - 1, t: j === 'narasi' ? 'Keesokan harinya' : 'Tulis di sini', j: j }); }));
    } else if (tab === 'benda') l.appendChild(galeri(Object.keys(NAMABENDA).map(function (k) { return [k, NAMABENDA[k], kecil('d' + k, { latar: 'polos', warna: '#e9eef8', d: [{ n: k, x: .5, y: .54, s: .92 }] })]; }), null, function (k) { tambahUnsur('d', { n: k, x: .5, y: k === 'hujan' ? .5 : .82, s: 1, depan: k === 'hujan' }); }));
    else l.appendChild(galeri(['BRUK!', 'HAP!', 'WUSSS', 'PRANG!', 'DUAR!', 'HOREEE!', 'KRUYUK', 'TOK TOK', 'BYUR!', 'ZZZ', 'NYAM!', '?!'].map(function (x, n) { return [x, x, kecil('f' + x, { latar: 'polos', warna: '#e9eef8', f: [{ t: x, x: .5, y: .6, uk: x.length > 6 ? 40 : 52, w: WARNAEF[n % 5] }] })]; }), null, function (x) { tambahUnsur('f', { t: x, x: .5, y: .8, uk: 64, w: WARNAEF[Math.floor(Math.random() * 5)] }); }));
  }
  function lembarTokoh(l) {
    var u = unsur(), kuc = u.n === 'kucing', diam = /^(ayam|burung|siput|buayaair)$/.test(u.n), bw = M.TOKOH[u.n].kustom, dw = DEWASA.test(u.n) || /kakak|abang/.test(u.n) || bw && K.tokoh[u.n].o.u !== 'anak';
    l.appendChild(B.el('h3', { teks: M.TOKOH[u.n].n }));
    l.appendChild(geserNilai('Ukuran', .2, 2.2, .02, u.s || 1, function (v) { u.s = v; }));
    l.appendChild(kelompok('Ekspresi', galeri(Object.keys(NAMAEKS).map(function (k) { return [k, NAMAEKS[k], M.svg({ latar: 'polos', warna: '#e9eef8', t: [Object.assign({}, u, { x: .5, y: diam ? .9 : dw ? 1.88 : 1.48, s: diam ? .8 : dw ? .92 : 1, eks: k, pose: kuc ? 'pinggang' : '', hadap: u.hadap, pegang: '' })] }, 200, 200)]; }), u.eks, function (k) { ubah(function () { u.eks = k; }); segarkan(); })));
    if (!diam) {
      var ps = kuc ? POSEKUCING : NAMAPOSE;
      l.appendChild(kelompok('Pose', galeri(Object.keys(ps).map(function (k) { return [k, ps[k], M.svg({ latar: 'polos', warna: '#e9eef8', t: [Object.assign({}, u, { x: .5, y: .96, s: dw ? .5 : kuc ? .6 : .64, pose: k, pegang: '' })] }, 200, 200)]; }), u.pose || 'berdiri', function (k) { ubah(function () { u.pose = k; }); segarkan(); })));
      var s = B.el('select', { html: '<option value="">Tidak memegang apa-apa</option>' + Object.keys(NAMABENDA).filter(function (k) { return k !== 'hujan'; }).map(function (k) { return '<option value="' + k + '"' + (u.pegang === k ? ' selected' : '') + '>' + NAMABENDA[k] + '</option>'; }).join('') }); s.addEventListener('change', function () { ubah(function () { u.pegang = s.value; if (s.value && /^(berdiri|)$/.test(u.pose || '')) u.pose = 'sodor'; }); segarkan(); }); l.appendChild(B.el('label', { class: 'isian' }, [B.el('span', { teks: 'Yang dipegang' }), s]));
    }
    if (bw) l.appendChild(tbl('Ubah penampilan tokoh ini', function () { pembuatTokoh(u.n); }));
  }
  function lembarBalon(l) {
    var u = unsur(), p = P(), t = B.el('textarea', { rows: 3, maxlength: 240 }), awal; t.value = u.t; t.addEventListener('focus', function () { awal = JSON.stringify(K); }); t.addEventListener('input', function () { u.t = t.value || ' '; gambarPanel(); }); t.addEventListener('change', function () { lalu.push(awal || JSON.stringify(K)); nanti = []; awal = JSON.stringify(K); simpan(); film(); tombolUrung(); });
    l.appendChild(B.el('label', { class: 'isian' }, [B.el('span', { teks: 'Isi balon' }), t]));
    l.appendChild(kelompok('Bentuk', pil('jb', Object.keys(JENIS).map(function (j) { return [j, JENIS[j]]; }), u.j || 'bicara', function (v) { ubah(function () { u.j = v; }); segarkan(); })));
    if (p.t.length && u.j !== 'narasi') { var s = B.el('select', { html: '<option value="">Tidak ada</option>' + p.t.map(function (x, n) { return '<option value="' + n + '"' + (u.o === n ? ' selected' : '') + '>' + B.aman((x.nama || M.TOKOH[x.n].n)) + (p.t.filter(function (y) { return y.n === x.n; }).length > 1 ? ' ' + (n + 1) : '') + '</option>'; }).join('') }); s.addEventListener('change', function () { ubah(function () { u.o = s.value === '' ? undefined : +s.value; delete u.x; delete u.y; }); segarkan(); }); l.appendChild(B.el('label', { class: 'isian' }, [B.el('span', { teks: 'Yang bicara' }), s])); }
    l.appendChild(geserNilai('Ukuran huruf', 13, 34, 1, u.uk || 20, function (v) { u.uk = v; })); l.appendChild(geserNilai('Lebar balon', 90, 340, 10, u.maks || 286, function (v) { u.maks = v; }));
    if (u.x != null) l.appendChild(tbl('Kembalikan ke tempat otomatis', function () { ubah(function () { delete u.x; delete u.y; }); segarkan(); }));
    if (u.t === 'Tulis di sini') setTimeout(function () { t.focus({ preventScroll: innerWidth < 960 }); t.select(); }, 0);
  }
  function lembarBenda(l) { var u = unsur(); l.append(B.el('h3', { teks: NAMABENDA[u.n] || u.n }), geserNilai('Ukuran', .2, 3, .05, u.s || 1, function (v) { u.s = v; }), geserNilai('Putar', -180, 180, 5, u.putar || 0, function (v) { u.putar = v; })); }
  function lembarEfek(l) {
    var u = unsur(), t = B.el('input', { type: 'text', maxlength: 24 }); t.value = u.t; t.addEventListener('input', function () { u.t = t.value || ' '; gambarPanel(); }); t.addEventListener('change', function () { simpan(); film(); });
    l.append(B.el('label', { class: 'isian' }, [B.el('span', { teks: 'Tulisan efek' }), t]), kelompok('Warna', warna(WARNAEF, u.w, function (v) { ubah(function () { u.w = v; }); segarkan(); })), geserNilai('Ukuran', 20, 160, 2, u.uk || 52, function (v) { u.uk = v; }), geserNilai('Putar', -45, 45, 1, u.putar == null ? -7 : u.putar, function (v) { u.putar = v; }));
  }
  function pakaiFoto(f) {
    var u = URL.createObjectURL(f), im = new Image(); im.onload = function () { var W = lebar(P()) * 1.6, H = 640, k = Math.max(W / im.width, H / im.height), c = B.el('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(im, (W - im.width * k) / 2, (H - im.height * k) / 2, im.width * k, im.height * k); URL.revokeObjectURL(u); ubah(function () { P().foto = c.toDataURL('image/jpeg', .74); }); segarkan(); };
    im.onerror = function () { B.pesan('Foto itu tidak bisa dibuka. Coba JPG atau PNG.'); }; im.src = u;
  }
  function segarkan() { gambarPanel(); aksi(); film(); lembar(); }

  /* ---------- dialog ---------- */
  function dialog(judul, isi) { var kini = d.activeElement, k = B.el('div', { class: 'dlg', role: 'dialog', 'aria-modal': 'true', 'aria-label': judul }, B.el('div', null, [B.el('header', null, [B.el('h2', { teks: judul }), B.el('button', { type: 'button', class: 'tb kecil', teks: 'Tutup', onclick: function () { tutup(); } })]), isi])); function tutup() { k.remove(); d.removeEventListener('keydown', esc, true); if (kini && kini.focus) kini.focus(); } function esc(e) { if (e.key === 'Escape') { e.stopPropagation(); tutup(); } else if (e.key === 'Tab') { var f = $$('button,input,select,textarea,a[href]', k).filter(function (x) { return x.offsetParent; }), n = f.indexOf(d.activeElement); if (e.shiftKey && n <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && n === f.length - 1) { e.preventDefault(); f[0].focus(); } } } k.addEventListener('click', function (e) { if (e.target === k) tutup(); }); d.addEventListener('keydown', esc, true); d.body.appendChild(k); k.querySelector('button').focus(); return tutup; }
  var KULIT = ['#fbd7b5', '#f2b98a', '#e2a273', '#c98556', '#a8683f', '#7d4a2c'], WRAMBUT = ['#2b2233', '#4a2c22', '#7a4a2a', '#b8763c', '#cfc9d4', '#8a2f3f'], WBAJU = ['#e8503a', '#f2b632', '#2f9d74', '#4f8fe0', '#7b62d6', '#e8678a', '#ffffff', '#2b2a3c'];
  function pembuatTokoh(id) {
    var lama = id && K.tokoh[id], o = lama ? salin(lama.o) : { u: 'anak', kulit: KULIT[1], rambut: 'pendek', wRambut: WRAMBUT[0], baju: { warna: WBAJU[3], jenis: '' }, bawah: '#33507f', celana: 'panjang', sepatu: '#f4f4f4', kaus: 1 }, kiri = B.el('div', { class: 'pratinjau' }), kanan = B.el('div', { class: 'isi' }), nama = B.el('input', { type: 'text', maxlength: 24, placeholder: 'Nama tokoh' }); nama.value = lama ? lama.nama : '';
    function lihat() { M.tambahTokoh('_coba', 'Coba', o); kiri.innerHTML = M.svg({ latar: 'polos', warna: '#e9eef8', t: [{ n: '_coba', x: .5, y: .95, s: o.u === 'anak' ? 1.1 : .84, eks: 'senang', pose: 'sapa' }] }, 300, 360); delete M.TOKOH._coba; }
    function isi() {
      kanan.textContent = ''; var ub = function (f) { return function (v) { f(v); isi(); lihat(); }; };
      kanan.append(B.el('label', { class: 'isian' }, [B.el('span', { teks: 'Nama' }), nama]), kelompok('Umur', pil('bu', [['anak', 'Anak'], ['remaja', 'Remaja'], ['dewasa', 'Dewasa']], o.u, ub(function (v) { o.u = v; }))), kelompok('Warna kulit', warna(KULIT, o.kulit, ub(function (v) { o.kulit = v; }))),
        kelompok('Rambut atau penutup kepala', pil('br', [['pendek', 'Pendek'], ['jambul', 'Jambul'], ['keriting', 'Keriting'], ['bob', 'Bob'], ['panjang', 'Panjang'], ['kuncir', 'Kuncir dua'], ['ekor', 'Ekor kuda'], ['sanggul', 'Sanggul'], ['tipis', 'Tipis'], ['jilbab', 'Jilbab'], ['peci', 'Peci'], ['topi', 'Topi']], o.rambut, ub(function (v) { o.rambut = v; }))));
      if (o.rambut === 'jilbab') kanan.append(kelompok('Warna jilbab', warna(['#f2a6b8', '#3f8f8a', '#7fb7b0', '#8d5fa8', '#33304a', '#e8c26a', '#ffffff'], o.wJilbab, ub(function (v) { o.wJilbab = v; })))); else kanan.append(kelompok('Warna rambut', warna(WRAMBUT, o.wRambut, ub(function (v) { o.wRambut = v; }))));
      if (o.rambut === 'topi') kanan.append(kelompok('Warna topi', warna(WBAJU, o.wTopi, ub(function (v) { o.wTopi = v; }))));
      kanan.append(kelompok('Baju', pil('bj', [['', 'Kaus'], ['garis', 'Bergaris'], ['kemeja', 'Kemeja'], ['batik', 'Batik'], ['seragam', 'Seragam'], ['gamis', 'Gamis']], o.baju.jenis || '', ub(function (v) { o.baju.jenis = v; }))), kelompok('Warna baju', warna(WBAJU, o.baju.warna, ub(function (v) { o.baju.warna = v; }))), kelompok('Lengan', pil('bl', [['', 'Pendek'], ['panjang', 'Panjang']], o.baju.lengan || '', ub(function (v) { o.baju.lengan = v; }))));
      if (!o.baju.jenis) kanan.append(kelompok('Gambar di dada', pil('bg', [['', 'Polos'], ['bintang', 'Bintang'], ['hati', 'Hati'], ['garisdada', 'Garis']], o.baju.gambar || '', ub(function (v) { o.baju.gambar = v; }))));
      if (o.baju.jenis !== 'gamis') kanan.append(kelompok('Bawahan', pil('bb', [['panjang', 'Celana panjang'], ['pendek', 'Celana pendek'], ['rok', 'Rok']], o.celana, ub(function (v) { o.celana = v; }))), kelompok('Warna bawahan', warna(['#33507f', '#4b4452', '#b51f2a', '#5a4630', '#f0a04a', '#8d5fa8', '#1d1c29'], o.bawah, ub(function (v) { o.bawah = v; }))));
      kanan.append(kelompok('Tambahan', B.el('div', { class: 'baris' }, [['kacamata', 'Kacamata', '#24304f'], ['kumis', 'Kumis', o.wRambut], ['jenggot', 'Jenggot', o.wRambut]].map(function (x) { var c = B.el('input', { type: 'checkbox' }); c.checked = !!o[x[0]]; c.addEventListener('change', function () { o[x[0]] = c.checked ? x[2] : ''; lihat(); }); return B.el('label', { class: 'baris', style: 'gap:8px' }, [c, x[1]]); }))));
      kanan.append(tbl(lama ? 'Simpan perubahan' : 'Pakai tokoh ini', function () {
        var n = nama.value.trim() || 'Tokohku', k = id || 'ku' + Date.now().toString(36); ubah(function () { K.tokoh[k] = { nama: n, o: salin(o) }; M.tambahTokoh(k, n, K.tokoh[k].o); }); B.simpan('baca-tokoh', Object.assign(simpananTokoh(), K.tokoh)); tutup(); if (lama) segarkan(); else tambahUnsur('t', { n: k, x: tempat(), y: .97, s: o.u === 'anak' ? .74 : .7, eks: 'senang', pose: 'berdiri', nama: n });
      }, 'isi'));
    }
    isi(); lihat(); var tutup = dialog(lama ? 'Ubah tokoh' : 'Buat tokoh baru', B.el('div', { class: 'bt' }, [kiri, kanan]));
  }
  var naskahJadi = null; function ambilJadi() { return naskahJadi = naskahJadi || fetch('/baca/aset/komik-naskah.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }); }
  function pakaiJadi(k, n) { var s = k.p[n]; mulai({ judul: s.j, p: salin(s.p), tokoh: simpananTokoh() }); }
  $('buka-contoh').addEventListener('click', function () { ambilJadi().then(function (l) { var isi = B.el('div'), tutup; l.forEach(function (k) { isi.append(B.el('h3', { teks: k.j, style: 'margin:0 0 10px' }), B.el('ul', { class: 'dc' }, k.p.map(function (s, n) { return B.el('li', null, B.el('button', { type: 'button', html: M.svg(s.p[0], lebar(s.p[0]), 400) + '<span>' + B.aman(s.j) + '</span>', onclick: function () { tutup(); pakaiJadi(k, n); } })); }))); }); tutup = dialog('Mulai dari komik yang sudah jadi', isi); }, function () { B.pesan('Daftar komik gagal dimuat. Periksa sambungan internet.'); }); });

  /* ---------- hasil ---------- */
  $('jdl-komik').addEventListener('change', function () { var v = this.value; ubah(function () { K.judul = v.trim(); }); tombolUrung(); });
  $('kolom').addEventListener('change', function () { var v = +this.value; ubah(function () { K.kolom = v; }); });
  function png() { return B.komikPng(K.p.map(function (p) { return { svg: M.svg(p, lebar(p), 400), w: lebar(p), h: 400 }; }), { kolom: Math.min(K.kolom, K.p.length), judul: K.judul, kaki: 'Dibuat di urusanku.id/baca' }); }
  function nama() { return 'Komik ' + (K.judul || 'buatanku').replace(/[\\/:*?"<>|,!]+/g, '') + '.png'; }
  function jadikan(b, f) { b.disabled = true; pilih = null; png().then(f).catch(function (e) { B.pesan('Gambar gagal dibuat. Coba lagi, atau pakai Cetak.'); console.error(e); }).then(function () { b.disabled = false; gambarPanel(); aksi(); }); }
  $('unduh').addEventListener('click', function () { jadikan(this, function (b) { B.unduh(nama(), b); B.pesan('Komikmu sudah diunduh.'); }); });
  $('kirim').addEventListener('click', function () { jadikan(this, function (b) { var f = new File([b], nama(), { type: 'image/png' }); return navigator.canShare && navigator.canShare({ files: [f] }) ? navigator.share({ files: [f], title: K.judul || 'Komik buatanku' }).catch(function () { /* dibatalkan */ }) : B.unduh(nama(), b); }); });
  $('cetak').addEventListener('click', function () { var c = $('lembar-cetak'); c.style.setProperty('--kol', Math.min(K.kolom, K.p.length)); c.innerHTML = (K.judul ? '<h1>' + B.aman(K.judul) + '</h1>' : '') + K.p.map(function (p) { return '<div' + (p.lebar && K.kolom > 1 ? ' class="lb"' : '') + '>' + M.svg(p, lebar(p), 400) + '</div>'; }).join(''); (d.fonts ? d.fonts.ready : Promise.resolve()).then(function () { w.print(); }); });

  /* ---------- mulai: alamat #komik.nomor, simpanan lama, atau naskah ---------- */
  var h = /^#([a-z-]+)\.(\d+)$/.exec(location.hash), simpanan = B.ambil(KUNCI, null); $('naskah').value = B.ambil('baca-naskah', '');
  if (h) ambilJadi().then(function (l) { var k = l.filter(function (x) { return x.s === h[1]; })[0]; if (k && k.p[+h[2]]) { pakaiJadi(k, +h[2]); history.replaceState(null, '', location.pathname); } }).catch(function () { B.pesan('Komiknya gagal dimuat. Periksa sambungan internet.'); });
  else if (simpanan && simpanan.p && simpanan.p.some(function (p) { return p.t.length || p.b.length || p.f.length || p.d.length; })) { try { mulai(simpanan); } catch (e) { console.error(e); } }
  w.__komik = { K: function () { return K; }, naskah: dariNaskah, mulai: mulai };
})();
