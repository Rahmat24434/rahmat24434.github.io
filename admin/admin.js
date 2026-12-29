/* Halaman admin urusanku.id. Semua data diambil dari Google Sheet "Pantauan Urusanku" lewat Apps Script
   setelah kata sandi benar. Teks dari pengunjung selalu dipasang sebagai teks, tidak pernah sebagai HTML. */
(function () {
  'use strict';
  var ALAMAT = 'https://script.google.com/macros/s/AKfycbyxatUoM5xxk0IE5680m5nX-nSIeG5L8fJA-3bL7lEzKsxYkc8nQaVaeKMOF3EetdLf/exec';
  var SAWERIA = 'https://saweria.co/transactions';
  var APP = { alatku: 'Alatku', hitungku: 'Hitungku', siapcpns: 'SiapCPNS', cvku: 'CVku', pasfotoku: 'PasFotoku', suratku: 'Suratku', psikotesku: 'Psikotesku', tanahku: 'Tanahku', pangkatku: 'Pangkatku', bendaharaku: 'Bendaharaku', baca: 'Ruang Baca', depan: 'Halaman depan' };
  var d = document, akar = d.getElementById('app');
  var S = { token: '', hari: 30, lihat: 'ringkasan', data: null, saring: 'baru', app: '', cari: '', urut: ['pakai', -1] };
  var MENU = [['ringkasan', 'Ringkasan'], ['pengunjung', 'Pengunjung'], ['alat', 'Pemakaian alat'], ['masukan', 'Masukan'], ['saldo', 'Sumbangan dan saldo'], ['error', 'Error'], ['server', 'Kesehatan server'], ['kapasitas', 'Kapasitas']];
  var DOMAIN_HABIS = '2027-12-25'; // tanggal habis urusanku.id di Rumahweb; ubah setelah diperpanjang

  /* ---------- pembantu ---------- */
  function h(t, a) {
    var n = d.createElement(t), i, isi = [].slice.call(arguments, 2);
    if (a) Object.keys(a).forEach(function (k) {
      var v = a[k];
      if (v == null || v === false) return;
      if (k === 'teks') n.textContent = v;
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
      else if (k === 'gaya') n.style.cssText = v;
      else n.setAttribute(k, v === true ? '' : v);
    });
    for (i = 0; i < isi.length; i++) (Array.isArray(isi[i]) ? isi[i] : [isi[i]]).forEach(function (x) { if (x != null && x !== false) n.appendChild(typeof x === 'object' ? x : d.createTextNode(String(x))); });
    return n;
  }
  function svg(t, a) { var n = d.createElementNS('http://www.w3.org/2000/svg', t); Object.keys(a || {}).forEach(function (k) { if (k === 'teks') n.textContent = a[k]; else n.setAttribute(k, a[k]); }); return n; }
  function angka(n) { return Math.round(+n || 0).toLocaleString('id-ID'); }
  function rp(n) { n = Math.round(+n || 0); return (n < 0 ? '-' : '') + 'Rp' + Math.abs(n).toLocaleString('id-ID'); }
  function persen(a, b) { return b ? (a / b * 100).toLocaleString('id-ID', { maximumFractionDigits: a / b < 0.1 ? 1 : 0 }) + '%' : '-'; }
  function waktu(t) { var m = /^(\d{4})-(\d\d)-(\d\d)(?:T(\d\d):(\d\d))?/.exec(t || ''); return m ? new Date(+m[1], m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0)) : null; }
  function kapan(t) {
    var w = waktu(t); if (!w) return '';
    var menit = (Date.now() - w) / 60000;
    if (menit < 1.5) return 'baru saja';
    if (menit < 60) return Math.round(menit) + ' menit lalu';
    if (menit < 60 * 20) return Math.round(menit / 60) + ' jam lalu';
    return w.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: w.getFullYear() === new Date().getFullYear() ? undefined : 'numeric' }) + (menit < 60 * 24 * 7 ? ' pukul ' + w.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) : '');
  }
  function tglPendek(t) { return waktu(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }); }
  function appDari(p) { return String(p || '/').split('/')[1] || 'depan'; }
  function namaApp(k) { return APP[k] || k; }
  var judulHal = {};
  function namaHal(p) {
    if (p === '/' || !p) return 'Halaman depan';
    var t = judulHal[p]; if (t) return t;
    var s = p.replace(/^\/[^/]+\//, '').replace(/(index)?\.html$|\/$/g, '').replace(/[-_/]+/g, ' ').trim();
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : namaApp(appDari(p));
  }
  function tautHal(p) { return h('a', { href: p, target: '_blank', rel: 'noopener', teks: namaHal(p) }); }
  function roti(t) { var r = h('div', { class: 'roti', role: 'status', teks: t }); d.body.appendChild(r); setTimeout(function () { r.remove(); }, 3600); }
  function kirim(o) {
    if (!ALAMAT) return Promise.reject(new Error('Halaman admin belum tersambung ke penyimpanannya.'));
    return fetch(ALAMAT, { method: 'POST', body: JSON.stringify(o), credentials: 'omit' }).then(function (r) { return r.json(); });
  }
  function simpanToken(t, habis, ingat) {
    S.token = t;
    try { sessionStorage.setItem('adm', t || ''); if (t && ingat) localStorage.setItem('adm', JSON.stringify([t, habis])); if (!t) localStorage.removeItem('adm'); } catch (e) { /* abaikan */ }
  }
  function ambilToken() {
    try {
      var t = sessionStorage.getItem('adm'); if (t) return t;
      var j = JSON.parse(localStorage.getItem('adm') || 'null'); if (j && j[1] > Date.now()) return j[0];
    } catch (e) { /* abaikan */ }
    return '';
  }

  /* ---------- masuk ---------- */
  function layarMasuk(pesan) {
    S.data = null;
    var sandi = h('input', { type: 'password', id: 'sandi', autocomplete: 'current-password', required: true });
    var ingat = h('input', { type: 'checkbox', checked: true });
    var galat = h('p', { class: 'galat', role: 'alert', teks: pesan || '' });
    var tombol = h('button', { class: 'utama', type: 'submit', teks: 'Masuk' });
    var form = h('form', { onsubmit: function (e) {
      e.preventDefault();
      if (!sandi.value) { galat.textContent = 'Isi kata sandinya dulu.'; sandi.focus(); return; }
      tombol.disabled = true; tombol.textContent = 'Memeriksa'; galat.textContent = '';
      kirim({ a: 'masuk', sandi: sandi.value, ingat: ingat.checked }).then(function (r) {
        if (!r.ok) throw new Error(r.pesan || 'Tidak bisa masuk.');
        simpanToken(r.token, r.habis, ingat.checked);
        muat(false);
      }).catch(function (err) {
        galat.textContent = /fetch|network|load/i.test(err.message) ? 'Tidak tersambung. Periksa internetmu lalu coba lagi.' : err.message;
        tombol.disabled = false; tombol.textContent = 'Masuk'; sandi.select();
      });
    } },
      h('img', { src: '/favicon.svg?v=3', alt: '' }),
      h('div', null, h('h1', { teks: 'Admin Urusanku' }), h('p', { teks: 'Pengunjung, masukan, sumbangan, dan error semua aplikasi.' })),
      h('input', { type: 'text', name: 'username', value: 'admin', autocomplete: 'username', hidden: true }),
      h('label', { class: 'isian', for: 'sandi' }, 'Kata sandi', sandi),
      h('label', { class: 'centang' }, ingat, 'Ingat perangkat ini selama 30 hari'),
      galat, tombol);
    akar.replaceChildren(h('main', { class: 'masuk' }, form));
    sandi.focus();
  }
  function keluar() { kirim({ a: 'keluar', token: S.token }).catch(function () {}); simpanToken('', 0); layarMasuk('Kamu sudah keluar.'); }

  /* ---------- ambil dan olah data ---------- */
  function muat(segar) {
    if (!S.data) akar.replaceChildren(h('p', { class: 'muat', role: 'status', teks: 'Mengambil data terbaru' }));
    else { var tb = d.getElementById('segarkan'); if (tb) { tb.disabled = true; tb.textContent = 'Mengambil data'; } }
    return kirim({ a: 'data', token: S.token, hari: S.hari, segar: !!segar }).then(function (r) {
      if (!r.ok) { if (r.kode === 'masuk') { simpanToken('', 0); layarMasuk('Sesi sudah berakhir. Masuk lagi.'); return; } throw new Error(r.pesan); }
      S.data = olah(r); gambar();
    }).catch(function (e) {
      if (S.data) { roti('Data terbaru belum bisa diambil.'); gambar(); return; }
      akar.replaceChildren(h('div', { class: 'muat' }, h('p', { teks: 'Data belum bisa diambil: ' + (e.message || 'koneksi terputus') }), h('p', null, h('button', { class: 'tepi', teks: 'Coba lagi', onclick: function () { muat(false); } }), ' ', h('button', { class: 'tepi', teks: 'Keluar', onclick: keluar }))));
    });
  }
  function olah(r) {
    var k = r.kunjungan || { ada: false }, o = { asli: r, k: k };
    var baru = {};
    function hal(p) { return baru[p] || (baru[p] = { p: p, app: appDari(p), kunjung: 0, pakai: 0, unduh: 0, saweria: 0, bagikan: 0, suka: 0, belum: 0 }); }
    judulHal = {};
    (k.halaman || []).forEach(function (x) { hal(x[0]).kunjung += x[1]; if (x[2]) judulHal[x[0]] = x[2]; });
    (k.kejadian || []).forEach(function (x) { var n = hal(x[1]); if (n[x[0]] != null) n[x[0]] += x[2]; });
    r.masukan.forEach(function (m) { if (m[6] && !judulHal[m[5]]) judulHal[m[5]] = m[6]; });
    var batas = k.tanggal ? k.tanggal[0] : '';
    r.reaksi.forEach(function (x) { var n = hal(x[1]); n.suka += +x[2] || 0; n.belum += +x[3] || 0; });
    o.hal = Object.keys(baru).map(function (p) { return baru[p]; });
    function jum(f) { return o.hal.reduce(function (s, x) { return s + x[f]; }, 0); }
    o.pakai = jum('pakai'); o.unduh = jum('unduh'); o.klik = jum('saweria'); o.suka = jum('suka'); o.belum = jum('belum');
    o.sukaRentang = r.reaksi.reduce(function (s, x) { return s + (!batas || String(x[0]) >= batas ? +x[2] || 0 : 0); }, 0);
    o.masukan = r.masukan.map(function (m) { return { id: m[0], w: m[1], j: m[2], isi: m[3], k: m[4], h: m[5], t: m[6], p: m[7], s: m[8] || 'baru', c: m[9] }; });
    o.galat = r.galat.map(function (g) { return { id: g[0], awal: g[1], w: g[2], n: +g[3] || 1, h: g[4], m: g[5], l: g[6], b: g[7], s: g[8] || 'baru' }; }).sort(function (a, b) { return a.w < b.w ? 1 : -1; });
    o.nihil = r.nihil.map(function (n) { return { q: String(n[0]), n: +n[1] || 1, w: n[2], s: n[3] || 'baru' }; }).sort(function (a, b) { return b.n - a.n; });
    o.sumbang = r.sumbangan.map(function (x) { return { id: x[0], w: x[1], nama: x[2], jml: +x[3] || 0, pot: +x[4] || 0, net: +x[5] || 0, pesan: x[6], src: x[7] }; }).sort(function (a, b) { return a.w < b.w ? 1 : -1; });
    o.kas = r.kas.map(function (x) { return { id: x[0], w: x[1], j: x[2], jml: +x[3] || 0, c: x[4] }; }).sort(function (a, b) { return a.w < b.w ? 1 : -1; });
    var sah = o.sumbang.filter(function (x) { return x.src !== 'tes'; });
    o.masuk = sah.reduce(function (s, x) { return s + x.net; }, 0);
    o.kotor = sah.reduce(function (s, x) { return s + x.jml; }, 0);
    o.penyumbang = sah.length;
    o.awal = o.kas.reduce(function (s, x) { return s + (x.j === 'awal' || x.j === 'koreksi' ? x.jml : 0); }, 0);
    o.cair = o.kas.reduce(function (s, x) { return s + (x.j === 'cair' ? x.jml : 0); }, 0);
    o.saldo = o.awal + o.masuk - o.cair;
    o.server = r.server || { alamat: [], laju: [], terakhir: '', baris: 0 };
    o.mati = o.server.alamat.filter(function (a) { return a[2] != null && !normal(a[2]); });
    o.belumBaca = o.masukan.filter(function (m) { return m.s === 'baru'; }).length;
    o.galatBuka = o.galat.filter(function (g) { return g.s !== 'selesai' && g.s !== 'abaikan'; }).length;
    return o;
  }
  function normal(kode) { return kode >= 200 && kode < 400; }
  function deret(jenis, app) {
    var k = S.data.k, n = (k.tanggal || []).length, out = [];
    for (var i = 0; i < n; i++) out.push(0);
    Object.keys(k.harian || {}).forEach(function (x) { var b = x.split('|'); if (b[0] !== jenis || (app && b[1] !== app)) return; k.harian[x].forEach(function (v, i) { out[i] += v; }); });
    return out;
  }

  /* ---------- potongan tampilan ---------- */
  function tilik(label, nilai, ket, ekstra) { return h('div', null, h('dt', { teks: label }), h('dd', null, nilai, ket || ekstra ? h('small', null, ket, ekstra) : null)); }
  function buka(v, t, saring) { return h('button', { type: 'button', teks: t, onclick: function () { if (saring) S.saring = saring; pindah(v); } }); }
  function batang(baris, kosong) {
    if (!baris.length) return h('p', { class: 'kosong', teks: kosong || 'Belum ada data pada rentang ini.' });
    var maks = Math.max.apply(null, baris.map(function (b) { return b[1]; })) || 1;
    return h('ul', { class: 'batang' }, baris.map(function (b) {
      return h('li', { title: b[2] || '' }, h('span', { class: 'nm' }, b[3] ? tautHal(b[3]) : b[0]), h('span', { class: 'nl', teks: angka(b[1]) }), h('span', { class: 'rel', 'aria-hidden': 'true' }, h('i', { gaya: 'width:' + Math.max(0.5, b[1] / maks * 100) + '%' })));
    }));
  }
  function langkah(maks) { var p = Math.pow(10, Math.floor(Math.log10(Math.max(1, maks)))); return [1, 2, 2.5, 5, 10].map(function (x) { return x * p; }).filter(function (x) { return maks / x <= 4 && (x >= 1 && x % 1 === 0); })[0] || 1; }

  /** Grafik garis: seri = [[nama, nilai[], var warna]]. */
  function grafik(tgl, seri, judul) {
    var fig = h('figure', { class: 'grafik' });
    if (!tgl || !tgl.length) return h('p', { class: 'kosong', teks: 'Belum ada data kunjungan.' });
    var maks = Math.max(1, Math.max.apply(null, seri.map(function (s) { return Math.max.apply(null, s[1]); })));
    var st = langkah(maks), atas = Math.ceil(maks / st) * st;
    if (seri.length > 1) fig.appendChild(h('div', { class: 'legenda' }, seri.map(function (s) { return h('span', null, h('i', { gaya: '--w:var(' + s[2] + ')' }), s[0]); })));
    var kotak = h('div', { gaya: 'position:relative' }), petik = h('div', { class: 'petik', hidden: true });
    var gbr = svg('svg', { role: 'img', 'aria-label': judul, tabindex: '0' });
    kotak.appendChild(gbr); kotak.appendChild(petik); fig.appendChild(kotak);
    var geo = null, kini = -1;
    function lukis() {
      var W = kotak.clientWidth || 640, H = 270, kiri = 12 + String(angka(atas)).length * 8, kanan = 14, bawah = 28, atasnya = 10;
      gbr.setAttribute('viewBox', '0 0 ' + W + ' ' + H); gbr.replaceChildren();
      var lebar = W - kiri - kanan, tinggi = H - bawah - atasnya, n = tgl.length;
      var X = function (i) { return kiri + (n === 1 ? lebar / 2 : lebar * i / (n - 1)); }, Y = function (v) { return atasnya + tinggi * (1 - v / atas); };
      for (var v = 0; v <= atas + 0.001; v += st) {
        gbr.appendChild(svg('line', { x1: kiri, x2: W - kanan, y1: Y(v), y2: Y(v), stroke: v === 0 ? 'var(--sumbu)' : 'var(--grid)', 'stroke-width': 1 }));
        gbr.appendChild(svg('text', { x: kiri - 8, y: Y(v) + 4, 'text-anchor': 'end', teks: angka(v) }));
      }
      var muat = Math.max(2, Math.floor(lebar / 78)), lompat = Math.max(1, Math.ceil((n - 1) / (muat - 1)));
      for (var i = n - 1; i >= 0; i -= lompat) gbr.appendChild(svg('text', { x: X(i), y: H - 6, 'text-anchor': i === n - 1 && n > 1 ? 'end' : i === 0 ? 'start' : 'middle', teks: tglPendek(tgl[i]) }));
      seri.slice().reverse().forEach(function (s) {
        gbr.appendChild(svg('path', { d: s[1].map(function (v, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); }).join(''), fill: 'none', stroke: 'var(' + s[2] + ')', 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
        gbr.appendChild(svg('circle', { cx: X(n - 1), cy: Y(s[1][n - 1]), r: 4.5, fill: 'var(' + s[2] + ')', stroke: 'var(--dasar)', 'stroke-width': 2 }));
      });
      var garis = svg('line', { y1: atasnya, y2: atasnya + tinggi, stroke: 'var(--sumbu)', 'stroke-width': 1, visibility: 'hidden' }); gbr.appendChild(garis);
      var titik = seri.map(function (s) { var c = svg('circle', { r: 4.5, fill: 'var(' + s[2] + ')', stroke: 'var(--dasar)', 'stroke-width': 2, visibility: 'hidden' }); gbr.appendChild(c); return c; });
      geo = { X: X, Y: Y, n: n, kiri: kiri, lebar: lebar, garis: garis, titik: titik, W: W };
    }
    function tunjuk(i) {
      kini = i;
      if (i < 0) { petik.hidden = true; geo.garis.setAttribute('visibility', 'hidden'); geo.titik.forEach(function (t) { t.setAttribute('visibility', 'hidden'); }); return; }
      var x = geo.X(i);
      geo.garis.setAttribute('x1', x); geo.garis.setAttribute('x2', x); geo.garis.setAttribute('visibility', 'visible');
      geo.titik.forEach(function (t, s) { t.setAttribute('cx', x); t.setAttribute('cy', geo.Y(seri[s][1][i])); t.setAttribute('visibility', 'visible'); });
      petik.replaceChildren(h('p', { teks: waktu(tgl[i]).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' }) }));
      seri.forEach(function (s) { petik.appendChild(h('div', null, h('i', { gaya: '--w:var(' + s[2] + ')' }), h('b', { teks: angka(s[1][i]) }), h('span', { teks: s[0] }))); });
      petik.hidden = false;
      var lb = petik.offsetWidth; petik.style.top = '6px'; petik.style.left = (x + 14 + lb > geo.W ? Math.max(0, x - lb - 14) : x + 14) + 'px';
    }
    gbr.addEventListener('pointermove', function (e) { var r = gbr.getBoundingClientRect(), x = e.clientX - r.left; tunjuk(Math.max(0, Math.min(geo.n - 1, Math.round((x - geo.kiri) / (geo.lebar || 1) * (geo.n - 1))))); });
    gbr.addEventListener('pointerleave', function () { tunjuk(-1); });
    gbr.addEventListener('blur', function () { tunjuk(-1); });
    gbr.addEventListener('keydown', function (e) { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); tunjuk(Math.max(0, Math.min(geo.n - 1, (kini < 0 ? geo.n - 1 : kini) + (e.key === 'ArrowLeft' ? -1 : 1)))); });
    var ro = new ResizeObserver(function () { lukis(); petik.hidden = true; }); ro.observe(kotak);
    var tb = h('table', null, h('thead', null, h('tr', null, h('th', { teks: 'Tanggal' }), seri.map(function (s) { return h('th', { class: 'a', teks: s[0] }); }))),
      h('tbody', null, tgl.map(function (t, i) { return h('tr', null, h('td', { teks: tglPendek(t) }), seri.map(function (s) { return h('td', { class: 'a', teks: angka(s[1][i]) }); })); }).reverse()));
    fig.appendChild(h('details', { class: 'tabel' }, h('summary', { teks: 'Lihat sebagai tabel' }), h('div', { class: 'gulung' }, tb)));
    return fig;
  }
  function salin(teks, el) {
    var asli = el.textContent;
    function jadi() { el.textContent = 'Tersalin'; setTimeout(function () { el.textContent = asli; }, 2500); }
    function manual() {
      var i = h('input', { type: 'text', readonly: true, value: teks, 'aria-label': 'Alamat webhook' });
      el.replaceWith(i); i.focus(); i.select();
      try { if (d.execCommand('copy')) roti('Tersalin.'); else roti('Tekan Ctrl + C untuk menyalin.'); } catch (e) { roti('Tekan Ctrl + C untuk menyalin.'); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(teks).then(jadi, manual); else manual();
  }
  /** Petunjuk memasang webhook Saweria; hilang sendiri setelah kabar pertama masuk. */
  function sambungSaweria() {
    var o = S.data, alamat = o.asli.webhook, kabar = o.sumbang.filter(function (x) { return x.src === 'saweria' || x.src === 'tes'; })[0];
    if (!alamat) return null;
    var tbSalin = h('button', { class: 'utama', type: 'button', teks: 'Salin alamat', onclick: function () { salin(alamat, tbSalin); } });
    if (kabar) return h('details', { class: 'pasang' }, h('summary', null, h('span', { class: 'tanda' }, h('i', { gaya: '--t:var(--baik-t)' }), 'Saweria tersambung'), h('small', { teks: 'Kabar terakhir ' + kapan(kabar.w) })), h('p', { teks: 'Kalau suatu saat perlu memasang ulang, salin alamat ini ke kolom Webhook URL di Saweria.' }), tbSalin);
    var cek = h('button', { class: 'tepi', type: 'button', teks: 'Cek sambungan', onclick: function () {
      cek.disabled = true; cek.textContent = 'Memeriksa';
      muat(false).then(function () { if (S.data && !S.data.sumbang.some(function (x) { return x.src === 'saweria' || x.src === 'tes'; })) roti('Belum ada kabar dari Saweria. Pastikan sudah klik Simpan, lalu Munculkan Notifikasi.'); else roti('Saweria sudah tersambung.'); });
    } });
    return h('section', { class: 'pasang' }, h('h2', { teks: 'Sambungkan Saweria' }), h('p', { class: 'ket', teks: 'Cukup sekali. Setelah ini setiap sumbangan tercatat sendiri di halaman ini.' }),
      h('ol', null,
        h('li', null, h('p', { teks: 'Salin alamat ini.' }), tbSalin),
        h('li', null, h('p', null, 'Buka Saweria, lalu klik ', h('b', { teks: 'Webhook' }), ' di sebelah kiri.'), h('a', { class: 'tepi', href: 'https://saweria.co/admin/integrations', target: '_blank', rel: 'noopener', teks: 'Buka Saweria' })),
        h('li', null, h('p', null, 'Klik kolom ', h('b', { teks: 'Webhook URL' }), ', lalu tekan ', h('b', { teks: 'Ctrl + V' }), '. Di HP: tekan lama kolomnya, pilih Tempel.')),
        h('li', null, h('p', null, 'Geser ', h('b', { teks: 'Nyalakan' }), ' sampai aktif, klik ', h('b', { teks: 'Simpan' }), ', lalu klik ', h('b', { teks: 'Munculkan Notifikasi' }), '.')),
        h('li', null, h('p', { teks: 'Kembali ke halaman ini dan cek hasilnya.' }), cek)),
      h('p', { class: 'ket', teks: 'Alamat ini berisi kunci rahasia. Jangan dibagikan ke orang lain.' }));
  }
  function belumGc() {
    var k = S.data.k;
    if (k.ada) return null;
    return h('p', { class: 'kabar' }, k.pesan ? 'Data pengunjung belum bisa diambil: ' + k.pesan : 'Jumlah pengunjung belum tampil karena token GoatCounter belum diisi. Buka ', k.pesan ? null : h('a', { href: S.data.asli.lembar, target: '_blank', rel: 'noopener', teks: 'Sheet Pantauan Urusanku' }), k.pesan ? null : ', menu Pantauan, lalu Pengaturan.');
  }

  /* ---------- halaman-halaman ---------- */
  var LIHAT = {
    ringkasan: function () {
      var o = S.data, k = o.k, beda = k.ada && k.lalu ? (k.total - k.lalu) / k.lalu : null;
      var lama = 'dari ' + S.hari + ' hari sebelumnya';
      var isi = [belumGc(), h('dl', { class: 'angka' },
        tilik('Kunjungan halaman', k.ada ? angka(k.total) : '-', beda == null ? 'dalam ' + S.hari + ' hari' : null, beda == null ? null : h('span', null, h('span', { class: beda >= 0 ? 'naik' : 'turun', teks: (beda >= 0 ? 'naik ' : 'turun ') + Math.abs(beda * 100).toLocaleString('id-ID', { maximumFractionDigits: 0 }) + '%' }), ' ' + lama)),
        tilik('Alat dipakai', k.ada ? angka(o.pakai) : '-', k.ada ? persen(o.pakai, k.total) + ' dari kunjungan' : null),
        tilik('Hasil diunduh atau dicetak', k.ada ? angka(o.unduh) : '-', k.ada ? persen(o.unduh, o.pakai) + ' dari yang memakai' : null),
        tilik('Suka', angka(o.suka), o.belum ? angka(o.belum) + ' menekan Belum' : 'sejak tombolnya dipasang'),
        tilik('Masukan belum dibaca', angka(o.belumBaca), null, buka('masukan', 'Buka masukan', 'baru')),
        tilik('Error belum beres', angka(o.galatBuka), null, buka('error', 'Lihat error')),
        tilik('Klik ke Saweria', k.ada ? angka(o.klik) : '-', angka(o.penyumbang) + ' sumbangan tercatat'),
        tilik('Perkiraan saldo', rp(o.saldo), null, buka('saldo', 'Rincian saldo')))];
      if (k.ada) isi.push(h('section', { class: 'bagian' }, h('h2', { teks: 'Kunjungan dan pemakaian per hari' }), h('p', { class: 'ket', teks: 'Satu orang yang membuka tiga halaman dihitung tiga kunjungan. Kunjunganmu sendiri tidak ikut dihitung, dan angka hari ini masih berjalan.' }), grafik(k.tanggal, [['Kunjungan', deret('kunjungan'), '--seri-1'], ['Alat dipakai', deret('pakai'), '--seri-2']], 'Grafik kunjungan dan pemakaian alat per hari')));
      var top = o.hal.filter(function (x) { return x.pakai; }).sort(function (a, b) { return b.pakai - a.pakai; }).slice(0, 8);
      var tindak = [];
      if (o.mati.length) tindak.push(h('li', null, h('div', { class: 'atasnya' }, h('span', { class: 'tanda' }, h('i', { gaya: '--t:var(--buruk-t)' }), 'Server')), h('blockquote', null, o.mati.map(function (a) { return a[0]; }).join(', ') + ' tidak menjawab dengan benar. ', buka('server', 'Lihat kesehatan server'))));
      o.galat.filter(function (g) { return g.s !== 'selesai' && g.s !== 'abaikan'; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 3).forEach(function (g) { tindak.push(h('li', null, h('div', { class: 'atasnya' }, h('span', { class: 'tanda' }, h('i', { gaya: '--t:var(--buruk-t)' }), 'Error ' + angka(g.n) + ' kali'), tautHal(g.h)), h('blockquote', { teks: g.m }))); });
      o.masukan.filter(function (m) { return m.s === 'baru'; }).slice(0, 4).forEach(function (m) { tindak.push(h('li', null, h('div', { class: 'atasnya' }, tandaJenis(m.j), h('span', { teks: kapan(m.w) }), tautHal(m.h)), h('blockquote', { teks: m.isi.length > 180 ? m.isi.slice(0, 180) + '…' : m.isi }))); });
      isi.push(h('div', { class: 'dua' },
        h('section', null, h('h2', { teks: 'Perlu kamu lihat' }), h('p', { class: 'ket', teks: 'Error yang masih terbuka dan masukan terbaru.' }), tindak.length ? h('ul', { class: 'surat' }, tindak) : h('p', { class: 'kosong', teks: 'Tidak ada error terbuka dan semua masukan sudah dibaca.' })),
        h('section', null, h('h2', { teks: 'Alat yang paling banyak dipakai' }), h('p', { class: 'ket', teks: 'Berapa kali alatnya benar-benar dipakai, bukan sekadar dibuka.' }), batang(top.map(function (x) { return [namaHal(x.p), x.pakai, namaApp(x.app), x.p]; })))));
      return isi;
    },
    pengunjung: function () {
      var o = S.data, k = o.k; if (!k.ada) return [belumGc()];
      var per = {}; o.hal.forEach(function (x) { per[x.app] = (per[x.app] || 0) + x.kunjung; });
      var app = Object.keys(per).filter(function (a) { return per[a]; }).sort(function (a, b) { return per[b] - per[a]; }).map(function (a) { return [namaApp(a), per[a], '', '/' + (a === 'depan' ? '' : a + '/')]; });
      app.forEach(function (a) { judulHal[a[3]] = a[0]; });
      var hal = o.hal.filter(function (x) { return x.kunjung; }).sort(function (a, b) { return b.kunjung - a.kunjung; }).slice(0, 12);
      var UKUR = { phone: 'HP', largephone: 'HP besar', tablet: 'Tablet', desktop: 'Laptop', desktophd: 'Layar besar', unknown: 'Tidak diketahui' };
      function bag(j, ket, rows, kosong) { return h('section', null, h('h2', { teks: j }), h('p', { class: 'ket', teks: ket }), batang(rows, kosong)); }
      return [h('section', null, h('p', { class: 'ket', gaya: 'color:var(--redup);margin-bottom:14px', teks: angka(k.total) + ' kunjungan halaman dalam ' + S.hari + ' hari, dibanding ' + angka(k.lalu) + ' pada ' + S.hari + ' hari sebelumnya.' }), grafik(k.tanggal, [['Kunjungan', deret('kunjungan'), '--seri-1']], 'Grafik kunjungan per hari')),
        h('div', { class: 'dua' },
          bag('Per aplikasi', 'Kunjungan ke semua halaman di tiap aplikasi.', app),
          bag('Halaman yang paling banyak dibuka', 'Dua belas teratas.', hal.map(function (x) { return [namaHal(x.p), x.kunjung, x.p, x.p]; })),
          bag('Datang dari mana', 'Situs atau aplikasi yang mengirim pengunjung.', k.perujuk.slice(0, 12).map(function (x) { return [x[0] === '(unknown)' || x[0] === '(tidak diketahui)' ? 'Langsung atau tidak diketahui' : x[0], x[1]]; })),
          bag('Negara', 'Berdasarkan alamat jaringan pengunjung.', k.negara.map(function (x) { return [x[0], x[1]]; })),
          bag('Ukuran layar', 'Untuk menentukan tampilan mana yang diutamakan.', k.layar.map(function (x) { return [UKUR[x[0]] || x[0], x[1]]; }).filter(function (x) { return x[1]; })),
          bag('Sistem dan peramban', 'Lima teratas dari masing-masing.', k.sistem.slice(0, 5).concat(k.peramban.slice(0, 5))))];
    },
    alat: function () {
      var o = S.data, kol = [['p', 'Alat'], ['kunjung', 'Dibuka'], ['pakai', 'Dipakai'], ['unduh', 'Diunduh'], ['suka', 'Suka'], ['belum', 'Belum']];
      var wadah = h('div', { class: 'gulung' });
      function isi() {
        var q = S.cari.toLowerCase(), rows = o.hal.filter(function (x) { return (!S.app || x.app === S.app) && (!q || (namaHal(x.p) + ' ' + x.p).toLowerCase().indexOf(q) >= 0) && (x.kunjung + x.pakai + x.unduh + x.suka + x.belum > 0); });
        rows.sort(function (a, b) { var f = S.urut[0], v = f === 'p' ? namaHal(a.p).localeCompare(namaHal(b.p)) : a[f] - b[f]; return v * S.urut[1] || b.kunjung - a.kunjung; });
        if (!rows.length) { wadah.replaceChildren(h('p', { class: 'kosong', teks: 'Tidak ada alat yang cocok.' })); return; }
        wadah.replaceChildren(h('table', null, h('thead', null, h('tr', null, kol.map(function (c) {
          var on = S.urut[0] === c[0];
          return h('th', { class: c[0] === 'p' ? null : c[0] === 'unduh' || c[0] === 'belum' ? 'a hanya-lebar' : 'a', 'aria-sort': on ? (S.urut[1] < 0 ? 'descending' : 'ascending') : 'none' }, h('button', { type: 'button', teks: c[1], onclick: function () { S.urut = [c[0], on ? -S.urut[1] : c[0] === 'p' ? 1 : -1]; isi(); } }));
        }))), h('tbody', null, rows.slice(0, 200).map(function (x) {
          return h('tr', null, h('td', null, tautHal(x.p), h('small', { teks: namaApp(x.app) })), ['kunjung', 'pakai', 'unduh', 'suka', 'belum'].map(function (f) { return h('td', { class: f === 'unduh' || f === 'belum' ? 'a hanya-lebar' : 'a', teks: x[f] ? angka(x[f]) : '-' }); }));
        }))));
      }
      var pilih = h('select', { 'aria-label': 'Saring aplikasi', onchange: function () { S.app = this.value; isi(); } }, h('option', { value: '', teks: 'Semua aplikasi' }), Object.keys(APP).map(function (a) { return h('option', { value: a, selected: S.app === a, teks: APP[a] }); }));
      var cari = h('input', { type: 'search', placeholder: 'Cari alat', 'aria-label': 'Cari alat', value: S.cari, oninput: function () { S.cari = this.value; isi(); } });
      isi();
      return [belumGc(), h('p', { class: 'ket', gaya: 'color:var(--redup);margin-bottom:14px;max-width:70ch', teks: 'Alat yang sering dibuka tetapi jarang dipakai biasanya perlu diperjelas. Klik judul kolom untuk mengurutkan.' }), h('div', { class: 'saring' }, pilih, cari), wadah];
    },
    masukan: function () {
      var o = S.data, P = [['baru', 'Belum dibaca'], ['error', 'Laporan error'], ['usul', 'Minta alat baru'], ['komentar', 'Komentar'], ['selesai', 'Selesai'], ['nihil', 'Dicari, belum ada']];
      function cocok(f) { return function (m) { return f === 'baru' ? m.s === 'baru' : f === 'selesai' ? m.s === 'selesai' : m.j === f && m.s !== 'abaikan'; }; }
      function hitung(f) { return f === 'nihil' ? o.nihil.filter(function (n) { return n.s === 'baru'; }).length : o.masukan.filter(cocok(f)).length; }
      var pil = h('div', { class: 'pil', role: 'group', 'aria-label': 'Saring masukan' }, P.map(function (p) { return h('button', { type: 'button', 'aria-pressed': String(S.saring === p[0]), teks: p[1] + ' ' + angka(hitung(p[0])), onclick: function () { S.saring = p[0]; gambar(); } }); }));
      if (S.saring === 'nihil') {
        var n = o.nihil.filter(function (x) { return x.s === 'baru'; });
        return [pil, h('p', { class: 'ket', gaya: 'color:var(--redup);margin:10px 0 14px;max-width:70ch', teks: 'Kata yang diketik pengunjung di halaman depan tetapi tidak menemukan alat. Yang paling sering muncul layak dibuatkan alatnya.' }),
          n.length ? h('div', { class: 'gulung' }, h('table', null, h('thead', null, h('tr', null, h('th', { teks: 'Kata pencarian' }), h('th', { class: 'a', teks: 'Berapa kali' }), h('th', { class: 'a hanya-lebar', teks: 'Terakhir' }), h('th', { teks: '' }))), h('tbody', null, n.slice(0, 200).map(function (x) {
            return h('tr', null, h('td', { teks: x.q }), h('td', { class: 'a', teks: angka(x.n) }), h('td', { class: 'a hanya-lebar', teks: kapan(x.w) }), h('td', { class: 'a' }, h('button', { class: 'tepi', teks: 'Selesai', onclick: function () { ubah('nihil', x.q, 'selesai', this, function () { x.s = 'selesai'; }); } })));
          })))) : h('p', { class: 'kosong', teks: 'Belum ada pencarian yang gagal. Semua yang dicari pengunjung sudah ada alatnya.' })];
      }
      var isi = o.masukan.filter(cocok(S.saring));
      var kosong = { baru: 'Semua masukan sudah dibaca.', error: 'Belum ada laporan error dari pengunjung.', usul: 'Belum ada permintaan alat baru.', komentar: 'Belum ada komentar.', selesai: 'Belum ada masukan yang ditandai selesai.' }[S.saring];
      return [pil, isi.length ? h('ul', { class: 'surat' }, isi.slice(0, 150).map(function (m) {
        var wa = /^(\+?62|0)8[\d\s-]{7,14}$/.test(m.k || ''), surel = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.k || '');
        return h('li', { class: m.s === 'selesai' ? 'beres' : '' },
          h('div', { class: 'atasnya' }, tandaJenis(m.j), h('span', { teks: kapan(m.w) }), tautHal(m.h), h('span', { teks: m.p })),
          h('blockquote', { teks: m.isi }),
          m.k ? h('p', null, 'Kontak: ', wa || surel ? h('a', { class: 'kontak', target: '_blank', rel: 'noopener', href: wa ? 'https://wa.me/' + m.k.replace(/\D/g, '').replace(/^0/, '62') : 'mailto:' + m.k, teks: m.k }) : h('span', { class: 'kontak', teks: m.k })) : null,
          m.c ? h('p', { class: 'catatan', teks: 'Catatan: ' + m.c }) : null,
          h('div', { class: 'tombol' },
            m.s === 'selesai' ? h('button', { class: 'tepi', teks: 'Buka lagi', onclick: function () { ubah('masukan', m.id, 'baru', this, function () { m.s = 'baru'; }); } }) : h('button', { class: 'tepi', teks: 'Tandai selesai', onclick: function () { ubah('masukan', m.id, 'selesai', this, function () { m.s = 'selesai'; }); } }),
            m.s === 'baru' ? h('button', { class: 'tepi', teks: 'Sudah dibaca', onclick: function () { ubah('masukan', m.id, 'dibaca', this, function () { m.s = 'dibaca'; }); } }) : null,
            m.s !== 'selesai' ? h('button', { class: 'tepi', teks: 'Abaikan', onclick: function () { ubah('masukan', m.id, 'abaikan', this, function () { m.s = 'abaikan'; }); } }) : null));
      })) : h('p', { class: 'kosong', teks: kosong })];
    },
    saldo: function () {
      var o = S.data, hariIni = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      function formulir(judul, ket, kolom, tombol, kirimkan) {
        var f = h('form', { class: 'formulir', onsubmit: function (e) {
          e.preventDefault(); var b = f.querySelector('.utama'), v = {}; kolom.forEach(function (c) { v[c[0]] = f.elements[c[0]].value.trim(); });
          b.disabled = true;
          kirim(Object.assign({ token: S.token }, kirimkan(v))).then(function (r) { if (!r.ok) throw new Error(r.pesan || 'Belum tersimpan.'); roti('Tersimpan.'); return muat(false); }).catch(function (err) { roti(err.message || 'Belum tersimpan.'); b.disabled = false; });
        } }, kolom.map(function (c) { return h('label', { class: 'isian' }, c[1], h('input', Object.assign({ name: c[0], type: c[2], value: c[3] || null, required: c[4] || null }, c[2] === 'number' ? { min: c[5] || 0, step: 1, inputmode: 'numeric' } : {}))); }), h('button', { class: 'utama', type: 'submit', teks: tombol }));
        return h('section', { class: 'bagian' }, h('h2', { teks: judul }), h('p', { class: 'ket', teks: ket }), f);
      }
      function hapus(lembar, id, el) { el.disabled = true; kirim({ a: 'hapus', token: S.token, lembar: lembar, id: id }).then(function (r) { if (!r.ok) throw new Error(r.pesan); roti('Catatan dihapus.'); return muat(false); }).catch(function (e) { roti(e.message || 'Belum terhapus.'); el.disabled = false; }); }
      var JK = { awal: 'Saldo awal', cair: 'Pencairan', koreksi: 'Koreksi' };
      return [sambungSaweria(), h('dl', { class: 'angka' },
          tilik('Perkiraan saldo', rp(o.saldo), null, h('a', { href: SAWERIA, target: '_blank', rel: 'noopener', teks: 'Cocokkan di Saweria' })),
          tilik('Sumbangan masuk', rp(o.kotor), angka(o.penyumbang) + ' sumbangan'),
          tilik('Potongan Saweria', rp(o.kotor - o.masuk), 'diterima bersih ' + rp(o.masuk)),
          tilik('Sudah dicairkan', rp(o.cair), o.awal ? 'saldo awal dan koreksi ' + rp(o.awal) : 'belum ada saldo awal')),
        h('p', { class: 'ket', gaya: 'color:var(--redup);margin-top:12px;max-width:72ch', teks: 'Saldo dihitung dari saldo awal ditambah sumbangan bersih, dikurangi pencairan yang kamu catat. Angka resminya tetap di Saweria.' }),
        h('section', { class: 'bagian' }, h('h2', { teks: 'Sumbangan' }), h('p', { class: 'ket', teks: 'Sumbangan lewat Saweria masuk sendiri ke sini.' }),
          o.sumbang.length ? h('div', { class: 'gulung' }, h('table', null, h('thead', null, h('tr', null, h('th', { teks: 'Dari' }), h('th', { class: 'a', teks: 'Jumlah' }), h('th', { class: 'a hanya-lebar', teks: 'Bersih' }), h('th', { teks: '' }))), h('tbody', null, o.sumbang.slice(0, 150).map(function (x) {
            return h('tr', null, h('td', null, x.nama, h('small', { teks: kapan(x.w) + (x.src === 'tes' ? ', kiriman percobaan (tidak dihitung)' : x.src === 'manual' ? ', dicatat manual' : '') }), x.pesan ? h('small', { teks: x.pesan }) : null), h('td', { class: 'a', teks: rp(x.jml) }), h('td', { class: 'a hanya-lebar', teks: rp(x.net) }), h('td', { class: 'a' }, x.src === 'saweria' ? null : h('button', { class: 'tepi', teks: 'Hapus', onclick: function () { hapus('sumbangan', x.id, this); } })));
          })))) : h('p', { class: 'kosong', teks: 'Belum ada sumbangan yang tercatat.' })),
        formulir('Catat pencairan', 'Isi setiap kali kamu menarik saldo dari Saweria ke rekening atau e-wallet.', [['jumlah', 'Jumlah (Rp)', 'number', '', true, 1], ['tanggal', 'Tanggal', 'date', hariIni, true], ['catatan', 'Catatan', 'text']], 'Simpan pencairan', function (v) { return { a: 'kas', jenis: 'cair', jumlah: +v.jumlah, tanggal: v.tanggal, catatan: v.catatan }; }),
        formulir('Catat saldo awal', 'Isi sekali dengan saldo Saweria sebelum halaman ini dipakai.', [['jumlah', 'Saldo (Rp)', 'number', '', true, 1], ['tanggal', 'Tanggal', 'date', hariIni, true]], 'Simpan saldo awal', function (v) { return { a: 'kas', jenis: 'awal', jumlah: +v.jumlah, tanggal: v.tanggal }; }),
        formulir('Catat sumbangan lain', 'Untuk sumbangan di luar Saweria, misalnya transfer langsung.', [['nama', 'Nama', 'text'], ['jumlah', 'Jumlah (Rp)', 'number', '', true, 1], ['tanggal', 'Tanggal', 'date', hariIni, true], ['pesan', 'Pesan', 'text']], 'Simpan sumbangan', function (v) { return { a: 'sumbang', nama: v.nama, jumlah: +v.jumlah, tanggal: v.tanggal, pesan: v.pesan }; }),
        o.kas.length ? h('section', { class: 'bagian' }, h('h2', { teks: 'Riwayat pencairan dan saldo awal' }), h('div', { class: 'gulung' }, h('table', null, h('thead', null, h('tr', null, h('th', { teks: 'Catatan' }), h('th', { class: 'a', teks: 'Jumlah' }), h('th', { teks: '' }))), h('tbody', null, o.kas.map(function (x) {
          return h('tr', null, h('td', null, JK[x.j] || x.j, h('small', { teks: tglPendek(x.w) + (x.c ? ', ' + x.c : '') })), h('td', { class: 'a', teks: rp(x.j === 'cair' ? -x.jml : x.jml) }), h('td', { class: 'a' }, h('button', { class: 'tepi', teks: 'Hapus', onclick: function () { hapus('kas', x.id, this); } })));
        }))))) : null];
    },
    error: function () {
      var g = S.data.galat, buka = g.filter(function (x) { return x.s !== 'selesai' && x.s !== 'abaikan'; }), beres = g.filter(function (x) { return x.s === 'selesai'; });
      function baris(x) {
        return h('li', { class: x.s === 'selesai' ? 'beres' : '' }, h('div', { class: 'atasnya' }, h('span', { class: 'tanda' }, h('i', { gaya: '--t:var(--' + (x.s === 'selesai' ? 'baik-t' : x.s === 'muncul lagi' ? 'awas-t' : 'buruk-t') + ')' }), x.s === 'selesai' ? 'Sudah diperbaiki' : x.s === 'muncul lagi' ? 'Muncul lagi' : 'Belum diperbaiki'), h('span', { teks: angka(x.n) + ' kali, terakhir ' + kapan(x.w) }), tautHal(x.h)),
          h('blockquote', { teks: x.m }), h('p', null, h('code', { teks: x.l || 'lokasi tidak tercatat' }), ' di ' + (x.b || 'peramban tidak dikenal')),
          h('div', { class: 'tombol' }, x.s === 'selesai' ? h('button', { class: 'tepi', teks: 'Buka lagi', onclick: function () { ubah('galat', x.id, 'baru', this, function () { x.s = 'baru'; }); } }) : h('button', { class: 'tepi', teks: 'Sudah diperbaiki', onclick: function () { ubah('galat', x.id, 'selesai', this, function () { x.s = 'selesai'; }); } }), x.s === 'selesai' ? null : h('button', { class: 'tepi', teks: 'Abaikan', onclick: function () { ubah('galat', x.id, 'abaikan', this, function () { x.s = 'abaikan'; }); } })));
      }
      return [h('p', { class: 'ket', gaya: 'color:var(--redup);max-width:72ch', teks: 'Dicatat sendiri saat ada alat yang gagal di perangkat pengunjung. Salin pesannya ke Claude untuk minta diperbaiki.' }),
        buka.length ? h('ul', { class: 'surat' }, buka.map(baris)) : h('p', { class: 'kosong', teks: 'Tidak ada error yang terbuka.' }),
        beres.length ? h('details', { class: 'tabel' }, h('summary', { teks: angka(beres.length) + ' error sudah diperbaiki' }), h('ul', { class: 'surat' }, beres.map(baris))) : null];
    }
  };
  LIHAT.server = function () {
    var o = S.data, sv = o.server, bulan = [], i, jumOk = 0, jumAll = 0;
    for (i = 29; i >= 0; i--) bulan.push(tglIso(new Date(Date.now() - i * 86400000)));
    sv.alamat.forEach(function (a) { bulan.forEach(function (t) { var x = a[4][t]; if (x) { jumOk += x[0]; jumAll += x[1]; } }); });
    var hariIni = sv.laju.slice(-48), rata = hariIni.length ? hariIni.reduce(function (s, x) { return s + x[1]; }, 0) / hariIni.length : 0;
    var sisa = Math.ceil((waktu(DOMAIN_HABIS) - Date.now()) / 86400000), otomatis = sv.laju.filter(function (x) { return Date.now() - waktu(x[0]) < 4 * 3600000; }).length >= 5;
    var utama = !sv.terakhir ? ['--sumbu', 'Belum pernah diperiksa'] : o.mati.length ? ['--buruk-t', o.mati.length + ' alamat bermasalah: ' + o.mati.map(function (a) { return a[0]; }).join(', ')] : ['--baik-t', 'Semua ' + sv.alamat.length + ' alamat normal'];
    var gh = h('dd', null, 'Memeriksa'), ghKet = h('small', { teks: 'tempat semua situsmu berjalan' }); gh.appendChild(ghKet);
    cekGithub(gh, ghKet);
    var tombol = h('button', { class: 'tepi', type: 'button', teks: 'Periksa sekarang', onclick: function () {
      tombol.disabled = true; tombol.textContent = 'Memeriksa';
      kirim({ a: 'periksa', token: S.token }).then(function (r) { if (!r.ok) throw new Error(r.pesan); o.asli.server = r.server; S.data = olah(o.asli); gambar(); }).catch(function (e) { roti(e.message || 'Belum bisa diperiksa.'); tombol.disabled = false; tombol.textContent = 'Periksa sekarang'; });
    } });
    var baris = sv.alamat.map(function (a) {
      var ok = 0, all = 0, sel = bulan.map(function (t) {
        var x = a[4][t]; if (x) { ok += x[0]; all += x[1]; }
        var w = !x ? '--grid' : x[0] === x[1] ? '--baik-t' : x[0] / x[1] >= 0.9 ? '--awas-t' : '--buruk-t';
        return h('i', { gaya: 'background:var(' + w + ')', title: tglPendek(t) + ': ' + (x ? x[0] === x[1] ? 'normal' : 'gagal ' + (x[1] - x[0]) + ' dari ' + x[1] + ' pemeriksaan' : 'belum ada data') });
      });
      var sini = h('td', { class: 'a hanya-lebar', teks: '...' });
      ukur(a[1], sini);
      return h('tr', null,
        h('td', null, h('a', { href: a[1], target: '_blank', rel: 'noopener', teks: a[0] }), h('small', { class: 'tanda-s' }, h('i', { gaya: 'background:var(' + (a[2] == null ? '--sumbu' : normal(a[2]) ? '--baik-t' : '--buruk-t') + ')' }), a[2] == null ? 'Belum diperiksa' : normal(a[2]) ? 'Normal' : a[2] === 0 ? 'Tidak bisa dihubungi' : a[2] === 1 ? 'Terbuka, isinya tidak utuh' : 'Menjawab kode ' + a[2])),
        h('td', { class: 'strip-sel' }, h('div', { class: 'strip', role: 'img', 'aria-label': 'Riwayat 30 hari ' + a[0] + ', normal ' + (all ? persenTepat(ok, all) : 'belum ada data') }, sel), h('small', { teks: all ? persenTepat(ok, all) + ' normal' : 'belum ada data' })),
        h('td', { class: 'a', teks: a[3] == null ? '-' : angka(a[3]) + ' ms' }), sini,
        h('td', { class: 'a hanya-lebar' }, /^https:\/\/urusanku\.id\//.test(a[1]) ? null : h('button', { class: 'tepi', teks: 'Hapus', onclick: function () { alamat({ op: 'hapus', nama: a[0] }, this); } })));
    });
    function alamat(isi, el) { el.disabled = true; kirim(Object.assign({ a: 'alamat', token: S.token }, isi)).then(function (r) { if (!r.ok) throw new Error(r.pesan); roti('Tersimpan.'); return muat(false); }).catch(function (e) { roti(e.message || 'Belum tersimpan.'); el.disabled = false; }); }
    var f = h('form', { class: 'formulir', onsubmit: function (e) { e.preventDefault(); alamat({ op: 'tambah', nama: f.elements.nama.value.trim(), url: f.elements.url.value.trim() }, f.querySelector('.utama')); } },
      h('label', { class: 'isian' }, 'Nama', h('input', { type: 'text', name: 'nama', required: true, maxlength: 40, placeholder: 'VPS' })), h('label', { class: 'isian' }, 'Alamat', h('input', { type: 'text', name: 'url', required: true, maxlength: 200, placeholder: 'https://', inputmode: 'url' })), h('button', { class: 'utama', type: 'submit', teks: 'Pantau alamat ini' }));
    return [h('div', { class: 'sehat' }, h('p', { class: 'besar' }, h('i', { gaya: 'background:var(' + utama[0] + ')' }), utama[1]), h('p', { class: 'ket', teks: sv.terakhir ? 'Pemeriksaan terakhir ' + kapan(sv.terakhir) + (otomatis ? ', otomatis setiap 30 menit.' : '. Pemeriksaan otomatis belum berjalan, jadi tekan Periksa sekarang untuk hasil terbaru.') : 'Tekan tombol di samping untuk pemeriksaan pertama.' }), tombol),
      h('dl', { class: 'angka' },
        tilik('Normal dalam 30 hari', jumAll ? persenTepat(jumOk, jumAll) : '-', jumAll ? angka(jumAll - jumOk) + ' kali gagal dari ' + angka(jumAll) + ' pemeriksaan' : 'belum ada data'),
        tilik('Rata-rata waktu buka', rata ? angka(rata) + ' ms' : '-', 'dalam 24 jam, diukur dari server Google'),
        h('div', null, h('dt', { teks: 'GitHub Pages' }), gh),
        tilik('Domain urusanku.id', sisa > 0 ? angka(sisa) + ' hari lagi' : 'Sudah habis', 'aktif sampai ' + waktu(DOMAIN_HABIS).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }))),
      h('section', { class: 'bagian' }, h('h2', { teks: 'Setiap alamat' }), h('p', { class: 'ket', teks: 'Satu kotak mewakili satu hari, yang paling kanan hari ini. Hijau normal, kuning sesekali gagal, merah sering gagal.' }),
        h('div', { class: 'gulung' }, h('table', { class: 'tserver' }, h('thead', null, h('tr', null, h('th', { teks: 'Alamat' }), h('th', { teks: '30 hari terakhir' }), h('th', { class: 'a', teks: 'Dari Google' }), h('th', { class: 'a hanya-lebar', teks: 'Dari perangkatmu' }), h('th', { class: 'hanya-lebar' }, h('span', { class: 'sr', teks: 'Tindakan' })))), h('tbody', null, baris)))),
      sv.laju.length > 1 ? h('section', { class: 'bagian' }, h('h2', { teks: 'Waktu buka rata-rata' }), h('p', { class: 'ket', teks: 'Dalam milidetik, rata-rata per hari dari semua halaman urusanku.id. Di bawah 1.000 ms tergolong cepat.' }), (function () {
        var per = {}; sv.laju.forEach(function (x) { var t = x[0].slice(0, 10), p = per[t] || (per[t] = [0, 0]); p[0] += x[1]; p[1]++; });
        var t = Object.keys(per).sort(); return grafik(t, [['ms', t.map(function (x) { return per[x][0] / per[x][1]; }), '--seri-1']], 'Grafik waktu buka rata-rata per hari');
      })()) : null,
      h('section', { class: 'bagian' }, h('h2', { teks: 'Pantau alamat lain' }), h('p', { class: 'ket', teks: 'Misalnya VPS atau situs kantor. Yang dicek hanya apakah alamatnya menjawab dan berapa lama.' }), f),
      h('p', { class: 'ket', gaya: 'color:var(--redup);margin-top:28px', teks: 'Catatan di Google Sheet: ' + angka(sv.baris) + ' baris. Batasnya jauh di atas itu, dan riwayat pemeriksaan lama dibersihkan sendiri.' }), h('p', { class: 'ket', gaya: 'color:var(--redup);margin-top:8px' }, 'Penyimpanan situs, CPU, dan RAM ada di halaman ', buka('kapasitas', 'Kapasitas'), '.')];
  };
  /* ---------- kapasitas: masih aman menambah alat atau sudah waktunya berhenti ----------
     Batasnya dari docs.github.com, halaman "GitHub Pages limits": situs terbit paling besar 1 GB, repo disarankan di bawah 1 GB,
     kunjungan 100 GB per bulan (batas lunak), dan pemasangan paling lama 10 menit. */
  var GH = 'Rahmat24434', DEPAN = 'rahmat24434.github.io', GB = 1024 * 1024, REPO = ['alatku', DEPAN, 'hitungku', 'pasfotoku', 'bendaharaku', 'suratku', 'cvku', 'siapcpns', 'psikotesku', 'pangkatku', 'tanahku'], TAHAN = 60, STOP = 80;
  function api(u) {
    return fetch('https://api.github.com/' + u, { credentials: 'omit' }).then(function (r) {
      if (r.status === 403 || r.status === 429) { var t = +r.headers.get('x-ratelimit-reset') * 1000; throw new Error('GitHub membatasi pemeriksaan. Coba lagi ' + (t ? 'pukul ' + new Date(t).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) : 'satu jam lagi') + '.'); }
      if (!r.ok) throw new Error('GitHub menjawab kode ' + r.status + '.');
      return r.json();
    });
  }
  // semua angka ukuran dalam KB
  function ambilKapasitas(paksa) {
    var simpan = null; try { simpan = JSON.parse(localStorage.getItem('admin-kapasitas') || 'null'); } catch (e) { /* abaikan */ }
    if (!paksa && simpan && simpan.v === 2 && Date.now() - simpan.w < 36e5) return Promise.resolve(simpan);
    return Promise.all([api('users/' + GH + '/repos?per_page=100'), api('repos/' + GH + '/alatku/actions/runs?per_page=30')].concat(REPO.map(function (r) { return api('repos/' + GH + '/' + r + '/git/trees/main?recursive=1'); }))).then(function (x) {
      var o = { v: 2, w: Date.now(), situs: [], pasang: [], alat: 0 };
      REPO.forEach(function (r, i) {
        var f = (x[i + 2].tree || []).filter(function (t) { return t.type === 'blob'; }), info = x[0].filter(function (z) { return z.name === r; })[0] || {};
        var t0 = Math.round(f.reduce(function (s, t) { return s + (t.size || 0); }, 0) / 1024); o.situs.push({ r: r, terbit: t0, riwayat: info.size || 0, isi: Math.max(t0, info.size || 0), n: f.length, besar: f.sort(function (a, b) { return b.size - a.size; }).slice(0, 4).map(function (t) { return [t.path, Math.round(t.size / 1024)]; }) });
        if (r === 'alatku') o.alat = f.filter(function (t) { return /^[a-z0-9-]+\.html$/.test(t.path) && !/^(index|404|tentang|privasi)\.html$/.test(t.path); }).length;
      });
      (x[1].workflow_runs || []).forEach(function (r) { if (/pages/i.test(r.name) && r.conclusion === 'success') o.pasang.push([r.updated_at, Math.round((new Date(r.updated_at) - new Date(r.run_started_at)) / 1000)]); });
      try { localStorage.setItem('admin-kapasitas', JSON.stringify(o)); } catch (e) { /* abaikan */ }
      return o;
    });
  }
  function mb(kb) { return kb >= 1024 * 1000 ? (kb / GB).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' GB' : kb >= 1024 ? (kb / 1024).toLocaleString('id-ID', { maximumFractionDigits: kb < 10240 ? 1 : 0 }) + ' MB' : angka(kb) + ' KB'; }
  function rona(p) { return p >= STOP ? '--buruk-t' : p >= TAHAN ? '--awas-t' : '--baik-t'; }
  function meter(nama, ket, p, nilai) {
    return h('li', null, h('span', { class: 'nm' }, nama), h('span', { class: 'nl', teks: nilai }), h('span', { class: 'jalur', role: 'img', 'aria-label': persen(p, 100) + ' terisi' }, h('i', { gaya: 'width:' + Math.max(0.6, Math.min(100, p)) + '%;background:var(' + rona(p) + ')' })), ket ? h('small', { teks: ket }) : null);
  }
  function unduhanBeranda() {
    // ukuran yang benar-benar diunduh pengunjung (sudah dipadatkan)
    return Promise.all(['/alatku/', '/cari.json', '/'].map(function (u) {
      var a = u + '?ukur=' + Date.now();
      return fetch(a, { credentials: 'omit' }).then(function (r) { return r.arrayBuffer(); }).then(function (b) { var e = performance.getEntriesByName(location.origin + a)[0]; return Math.round(((e && e.encodedBodySize) || b.byteLength) / 1024); });
    }));
  }
  LIHAT.kapasitas = function () {
    var o = S.data, wadah = h('div', null, h('p', { class: 'kosong', role: 'status', teks: 'Menghitung ukuran sebelas situs di GitHub' }));
    function tampil(paksa) {
      Promise.all([ambilKapasitas(paksa), fetch('berat.json').then(function (r) { return r.json(); }), unduhanBeranda()]).then(function (x) { if (S.lihat === 'kapasitas') wadah.replaceChildren.apply(wadah, susun(x[0], x[1], x[2])); })
        .catch(function (e) { wadah.replaceChildren(h('p', { class: 'kosong', teks: 'Belum bisa dihitung. ' + (e.message || '') }), h('button', { class: 'tepi', type: 'button', teks: 'Coba lagi', onclick: function () { wadah.replaceChildren(h('p', { class: 'kosong', teks: 'Mencoba lagi' })); tampil(true); } })); });
    }
    function susun(K, B, U) {
      var urut = K.situs.slice().sort(function (a, b) { return b.terbit - a.terbit; }), al = K.situs[0], puncak = urut[0];
      function nm(r) { return r === DEPAN ? 'Halaman depan' : namaApp(r); }
      // kuota kunjungan: kunjungan 30 hari x unduhan halaman rata-rata bila semua pengunjung baru pertama kali datang
      var kali = 30 / S.hari, per = {}, kuota = 0, puncakKuota = ['', 0]; o.hal.forEach(function (x) { per[x.app] = (per[x.app] || 0) + x.kunjung * kali; });
      Object.keys(per).forEach(function (a) { var kb = per[a] * (B.rata[a] || B.rata.alatku)[0]; kuota += kb; if (kb > puncakKuota[1]) puncakKuota = [a, kb]; });
      var pasang = K.pasang.length ? K.pasang.slice(0, 5).reduce(function (s, p) { return Math.max(s, p[1]); }, 0) : 0;
      var rw = K.situs.slice().sort(function (a, b) { return b.riwayat - a.riwayat; })[0], p = Math.max(puncak.terbit / GB, puncakKuota[1] / (100 * GB), pasang / 600) * 100, perAlat = K.alat ? al.terbit / K.alat : 400, muat = Math.max(0, Math.floor((GB * STOP / 100 - al.terbit) / perAlat));
      var putusan = p >= STOP ? ['--buruk-t', 'Hentikan dulu penambahan alat', 'Bagian yang paling penuh sudah lewat ' + STOP + '%. Rapikan dulu berkas besar sebelum menambah lagi.'] : p >= TAHAN ? ['--awas-t', 'Mulai penuh, tambah seperlunya', 'Tambahkan hanya alat yang benar-benar dicari, dan hindari berkas besar seperti video dan model AI.'] : ['--baik-t', 'Masih longgar, aman menambah alat', 'Dengan ukuran rata-rata sekarang, masih muat sekitar ' + angka(Math.floor(muat / 50) * 50) + ' alat lagi sebelum terisi ' + STOP + '%.'];
      var ulang = h('button', { class: 'tepi', type: 'button', teks: 'Hitung ulang', onclick: function () { ulang.disabled = true; ulang.textContent = 'Menghitung'; tampil(true); } });
      return [h('div', { class: 'sehat' }, h('p', { class: 'besar' }, h('i', { gaya: 'background:var(' + putusan[0] + ')' }), putusan[1]), h('p', { class: 'ket', teks: putusan[2] + ' Dihitung ' + kapan(tglJam(K.w)) + '.' }), ulang),
        h('dl', { class: 'angka' },
          tilik('Yang tampil di situs', persen(puncak.terbit, GB), mb(puncak.terbit) + ' dari 1 GB, di ' + nm(puncak.r) + ' yang paling penuh'),
          tilik('Riwayat berkas', mb(rw.riwayat), rw.riwayat > GB ? 'di ' + nm(rw.r) + ', di atas anjuran 1 GB. Situs tetap jalan, tetapi sebaiknya dirapikan.' : 'terbanyak di ' + nm(rw.r) + ', anjurannya di bawah 1 GB'),
          tilik('Kuota kunjungan', o.k.ada ? (puncakKuota[1] / GB < 0.1 ? 'di bawah 0,1%' : persen(puncakKuota[1], 100 * GB)) : '-', o.k.ada ? 'paling banyak ' + mb(puncakKuota[1]) + ' dari 100 GB per bulan' : 'data pengunjung belum ada'),
          tilik('Lama pemasangan', pasang ? angka(pasang) + ' detik' : '-', 'batasnya 10 menit'),
          tilik('Jumlah alat di Alatku', angka(K.alat), 'rata-rata ' + mb(Math.round(perAlat)) + ' per alat')),
        h('section', { class: 'bagian' }, h('h2', { teks: 'Penyimpanan tiap situs' }), h('p', { class: 'ket', teks: 'Batasnya 1 GB untuk yang tampil di situs, dan tiap aplikasi punya jatah sendiri. Riwayat berkas hanya dianjurkan di bawah 1 GB, bukan batas mati.' }),
          h('ul', { class: 'meter' }, urut.map(function (s) { return meter(nm(s.r), mb(s.terbit) + ' tampil di situs (' + angka(s.n) + ' berkas), ' + mb(s.riwayat) + ' tersimpan dengan riwayatnya', s.terbit / GB * 100, mb(s.terbit)); })),
          h('details', { class: 'tabel' }, h('summary', { teks: 'Berkas terbesar di Alatku' }), h('table', null, h('tbody', null, al.besar.map(function (b) { return h('tr', null, h('td', { teks: b[0] }), h('td', { class: 'a', teks: mb(b[1]) })); }))))),
        h('section', { class: 'bagian' }, h('h2', { teks: 'CPU dan RAM' }), h('p', { class: 'ket', teks: 'Situsmu tidak memakai server sendiri. GitHub hanya mengirim berkasnya, lalu semua alat bekerja di HP atau laptop pengunjung. Jadi berapa pun jumlah alatnya, CPU dan RAM server tidak ikut naik. Yang perlu dijaga adalah berat tiap halaman di HP pengunjung.' }),
          h('dl', { class: 'angka tiga' },
            tilik('Unduhan per halaman', mb(B.semua[0]), 'rata-rata saat pertama dibuka'),
            tilik('Kerja CPU', (B.semua[1] / 1000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' detik', 'rata-rata di HP murah'),
            tilik('RAM', angka(B.semua[2]) + ' MB', 'rata-rata per halaman')),
          h('p', { class: 'ket', gaya: 'margin:16px 0 0', teks: 'Diukur ' + kapan(B.tgl) + ' dari ' + angka(B.n) + ' halaman, dengan prosesor yang diperlambat empat kali supaya mirip HP murah. Belum termasuk saat alatnya mengolah berkas besar.' })),
        h('section', { class: 'bagian' }, h('h2', { teks: 'Halaman terberat' }), h('p', { class: 'ket', teks: 'Kalau pengunjung mengeluh lambat, mulai periksa dari sini.' }),
          h('div', { class: 'gulung' }, h('table', null, h('thead', null, h('tr', null, h('th', { teks: 'Halaman' }), h('th', { class: 'a', teks: 'Unduhan' }), h('th', { class: 'a', teks: 'CPU' }), h('th', { class: 'a', teks: 'RAM' }))), h('tbody', null, B.berat.slice(0, 12).map(function (x) {
            if (x[4]) judulHal[x[0]] = x[4];
            return h('tr', null, h('td', null, tautHal(x[0]), h('small', { teks: namaApp(appDari(x[0])) })), h('td', { class: 'a', teks: mb(x[1]) }), h('td', { class: 'a', teks: (x[2] / 1000).toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' dtk' }), h('td', { class: 'a', teks: angka(x[3]) + ' MB' }));
          }))))),
        ukurPerangkat(),
        h('section', { class: 'bagian' }, h('h2', { teks: 'Yang ikut membesar bila alat bertambah' }), h('p', { class: 'ket', teks: 'Diunduh setiap pengunjung baru. Batasnya kutetapkan sendiri supaya halamannya tetap cepat di HP.' }),
          h('ul', { class: 'meter' }, meter('Beranda Alatku', 'batas nyaman 400 KB', U[0] / 400 * 100, mb(U[0])), meter('Halaman depan', 'batas nyaman 100 KB', U[2] / 100 * 100, mb(U[2])), meter('Indeks pencarian', 'batas nyaman 300 KB, baru diunduh saat orang mulai mencari', U[1] / 300 * 100, mb(U[1])), meter('Lama pemasangan', 'batas GitHub 10 menit', pasang / 600 * 100, angka(pasang) + ' detik'))),
        h('section', { class: 'bagian' }, h('h2', { teks: 'Kapan harus berhenti' }), h('div', { class: 'gulung' }, h('table', null, h('tbody', null,
          h('tr', null, h('td', null, h('span', { class: 'tanda' }, h('i', { gaya: '--t:var(--baik-t)' }), 'Di bawah ' + TAHAN + '%')), h('td', { teks: 'Bebas menambah alat.' })),
          h('tr', null, h('td', null, h('span', { class: 'tanda' }, h('i', { gaya: '--t:var(--awas-t)' }), TAHAN + ' sampai ' + STOP + '%')), h('td', { teks: 'Pilih alat yang benar-benar dicari orang, hindari berkas besar.' })),
          h('tr', null, h('td', null, h('span', { class: 'tanda' }, h('i', { gaya: '--t:var(--buruk-t)' }), 'Di atas ' + STOP + '%')), h('td', { teks: 'Berhenti menambah. Rapikan riwayat, atau pindahkan berkas besar ke tempat lain.' }))))),
          h('p', { class: 'ket', gaya: 'color:var(--redup);margin-top:12px' }, 'Batas resmi ada di ', h('a', { href: 'https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits', target: '_blank', rel: 'noopener', teks: 'dokumentasi GitHub Pages' }), '.'))];
    }
    tampil(false);
    return [wadah];
  };
  function tglJam(t) { return new Date(t - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16); }
  // membuka beberapa halaman di bingkai tersembunyi, lalu mencatat waktu siap dan macetnya prosesor di perangkat ini
  function ukurPerangkat() {
    var UJI = ['/', '/alatku/', '/alatku/edit-video.html', '/alatku/desainku.html', '/alatku/kompres-pdf.html', '/alatku/kasir-gratis.html', '/psikotesku/tes-kraepelin/'];
    var hasil = h('div'), inti = navigator.hardwareConcurrency, ram = navigator.deviceMemory;
    var tb = h('button', { class: 'tepi', type: 'button', teks: 'Ukur di perangkat ini', onclick: function () {
      tb.disabled = true; var rows = [], i = 0;
      (function lanjut() {
        if (i >= UJI.length) { tb.disabled = false; tb.textContent = 'Ukur lagi'; return; }
        tb.textContent = 'Mengukur ' + (i + 1) + ' dari ' + UJI.length;
        satu(UJI[i++]).then(function (r) { rows.push(r); hasil.replaceChildren(h('div', { class: 'gulung' }, h('table', null, h('thead', null, h('tr', null, h('th', { teks: 'Halaman' }), h('th', { class: 'a', teks: 'Siap dalam' }), h('th', { class: 'a', teks: 'CPU sibuk' }))), h('tbody', null, rows.map(function (x) {
          return h('tr', null, h('td', null, tautHal(x[0])), h('td', { class: 'a', teks: x[1] == null ? 'gagal' : angka(x[1]) + ' ms' }), h('td', { class: 'a', teks: x[2] == null ? '-' : angka(x[2]) + ' ms' }));
        }))))); lanjut(); });
      })();
    } });
    function satu(u) {
      return new Promise(function (selesai) {
        var f = h('iframe', { src: u, title: 'Pengukuran', 'aria-hidden': 'true', tabindex: '-1', gaya: 'position:fixed;left:-9999px;top:0;width:390px;height:844px;border:0;visibility:hidden' });
        var t0 = performance.now(), lalu = t0, sibuk = 0, hidup = true, siap = null, ch = new MessageChannel();
        ch.port1.onmessage = function () { var n = performance.now(); if (n - lalu > 16) sibuk += n - lalu; lalu = n; if (hidup) setTimeout(function () { lalu = performance.now(); ch.port2.postMessage(0); }, 0); };
        ch.port2.postMessage(0);
        function beres() { if (!hidup) return; hidup = false; f.remove(); selesai([u, siap, siap == null ? null : sibuk]); }
        f.addEventListener('load', function () { siap = performance.now() - t0; setTimeout(beres, 900); });
        setTimeout(beres, 15000);
        d.body.appendChild(f);
      });
    }
    return h('section', { class: 'bagian' }, h('h2', { teks: 'Coba ukur langsung' }), h('p', { class: 'ket', teks: 'Membuka tujuh halaman di belakang layar untuk melihat bebannya di perangkat yang sedang kamu pakai' + (inti ? ' (' + inti + ' inti prosesor' + (ram ? ', RAM ' + (ram >= 8 ? '8 GB atau lebih' : ram.toLocaleString('id-ID') + ' GB') : '') + ')' : '') + '. Paling tepat dibuka dari HP. Di bawah 1.000 ms tergolong ringan.' }), tb, hasil);
  }
  function persenTepat(a, b) { var p = a / b * 100; return (p === 100 ? '100' : Math.min(99.99, p).toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 2 })) + '%'; }
  function tglIso(t) { return new Date(t - t.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
  function ukur(url, sel) {
    var sendiri = url.indexOf(location.origin + '/') === 0, t0 = performance.now();
    fetch(url + (url.indexOf('?') < 0 ? '?' : '&') + 'cek=' + Date.now(), { cache: 'no-store', credentials: 'omit', mode: sendiri ? 'same-origin' : 'no-cors' }).then(function (r) {
      sel.textContent = sendiri && !r.ok ? 'kode ' + r.status : angka(performance.now() - t0) + ' ms';
    }).catch(function () { sel.textContent = 'gagal'; });
  }
  function cekGithub(dd, ket) {
    fetch('https://www.githubstatus.com/api/v2/components.json', { credentials: 'omit' }).then(function (r) { return r.json(); }).then(function (j) {
      var c = (j.components || []).filter(function (x) { return x.name === 'Pages'; })[0]; if (!c) throw 0;
      var T = { operational: ['Normal', 'menurut status resmi GitHub'], degraded_performance: ['Melambat', 'GitHub sedang ada gangguan'], partial_outage: ['Terganggu', 'sebagian layanan GitHub mati'], major_outage: ['Mati', 'GitHub sedang gangguan besar'], under_maintenance: ['Perawatan', 'GitHub sedang dirawat'] }[c.status] || [c.status, ''];
      dd.firstChild.nodeValue = T[0]; ket.textContent = T[1];
    }).catch(function () { dd.firstChild.nodeValue = '-'; ket.replaceChildren(h('a', { href: 'https://www.githubstatus.com/', target: '_blank', rel: 'noopener', teks: 'Lihat status GitHub' })); });
  }
  function tandaJenis(j) { var T = { error: ['Laporan error', '--buruk-t'], usul: ['Minta alat baru', '--seri-1'], komentar: ['Komentar', '--sumbu'] }[j] || ['Komentar', '--sumbu']; return h('span', { class: 'tanda' }, h('i', { gaya: '--t:var(' + T[1] + ')' }), T[0]); }
  function ubah(lembar, id, status, el, ok) {
    el.disabled = true;
    kirim({ a: 'ubah', token: S.token, lembar: lembar, id: id, status: status }).then(function (r) {
      if (!r.ok) { if (r.kode === 'masuk') { simpanToken('', 0); layarMasuk('Sesi sudah berakhir. Masuk lagi.'); return; } throw new Error(r.pesan); }
      ok(); var o = S.data; o.belumBaca = o.masukan.filter(function (m) { return m.s === 'baru'; }).length; o.galatBuka = o.galat.filter(function (g) { return g.s !== 'selesai' && g.s !== 'abaikan'; }).length; gambar();
    }).catch(function (e) { roti(e.message || 'Belum tersimpan.'); el.disabled = false; });
  }

  /* ---------- kerangka ---------- */
  function pindah(v) { S.lihat = v; try { history.replaceState(null, '', '#' + v); } catch (e) { /* abaikan */ } gambar(); scrollTo(0, 0); }
  function gambar() {
    var o = S.data, n = { masukan: o.belumBaca, error: o.galatBuka, server: o.mati.length };
    var nav = h('nav', { 'aria-label': 'Menu admin' }, MENU.map(function (m) { return h('button', { type: 'button', 'aria-current': S.lihat === m[0] ? 'page' : null, onclick: function () { pindah(m[0]); } }, m[1], n[m[0]] ? h('span', { class: 'n', teks: angka(n[m[0]]) }) : null); }), h('button', { class: 'hanya-hp', type: 'button', teks: 'Keluar', onclick: keluar }));
    var pakaiRentang = { ringkasan: 1, pengunjung: 1, alat: 1 }[S.lihat];
    var kepala = h('div', { class: 'kepala' }, h('h1', { teks: MENU.filter(function (m) { return m[0] === S.lihat; })[0][1] }),
      pakaiRentang ? h('div', { class: 'rentang', role: 'group', 'aria-label': 'Rentang waktu' }, [[7, '7 hari'], [30, '30 hari'], [90, '90 hari']].map(function (r) { return h('button', { type: 'button', 'aria-pressed': String(S.hari === r[0]), teks: r[1], onclick: function () { if (S.hari === r[0]) return; S.hari = r[0]; muat(false); } }); })) : null,
      h('button', { class: 'tepi', id: 'segarkan', type: 'button', teks: 'Segarkan', onclick: function () { muat(true); } }));
    akar.replaceChildren(h('div', { class: 'kerangka' },
      h('aside', { class: 'samping' }, h('a', { class: 'merek', href: '/', 'aria-label': 'Buka halaman depan Urusanku' }, h('img', { src: '/favicon.svg?v=3', alt: '' }), h('span', { teks: 'Urusanku' })), nav,
        h('div', { class: 'bawah' }, h('span', { teks: 'Data ' + kapan(o.asli.waktu) }), h('a', { href: o.asli.lembar, target: '_blank', rel: 'noopener', teks: 'Buka Google Sheet' }), h('button', { class: 'tepi', type: 'button', teks: 'Keluar', onclick: keluar }))),
      h('main', { class: 'isi' }, kepala, LIHAT[S.lihat]())));
    var aktif = nav.querySelector('[aria-current]');
    if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = aktif.offsetLeft - nav.offsetLeft - 12;
  }

  var tuju = location.hash.slice(1);
  if (LIHAT[tuju]) S.lihat = tuju;
  S.token = ambilToken();
  if (S.token) muat(false); else layarMasuk('');
})();
