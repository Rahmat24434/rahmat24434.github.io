/* Mesin gambar komik Ruang Baca. Semua tokoh, latar, benda, dan balon digambar dari bentuk vektor buatan sendiri.
   Dipakai saat membangun halaman (Node) dan di halaman Buat Komik (peramban). Keluarannya teks SVG. */
(function (akar) {
  'use strict';
  var G = '#1f1b33', T = 3.4, no = 0;
  function r(v) { return Math.round(v * 10) / 10; }
  function atr(o) { return Object.keys(o || {}).map(function (k) { return o[k] == null ? '' : ' ' + k + '="' + o[k] + '"'; }).join(''); }
  /* bentuk bergaris luar */
  function P(d, isi, o) { return '<path d="' + d + '" fill="' + (isi || 'none') + '" stroke="' + G + '" stroke-width="' + T + '" stroke-linejoin="round" stroke-linecap="round"' + atr(o) + '/>'; }
  function E(x, y, a, b, isi, o) { return '<ellipse cx="' + r(x) + '" cy="' + r(y) + '" rx="' + r(a) + '" ry="' + r(b) + '" fill="' + isi + '" stroke="' + G + '" stroke-width="' + T + '"' + atr(o) + '/>'; }
  /* bentuk tanpa garis luar */
  function p(d, isi, o) { return '<path d="' + d + '" fill="' + isi + '"' + atr(o) + '/>'; }
  function e(x, y, a, b, isi, o) { return '<ellipse cx="' + r(x) + '" cy="' + r(y) + '" rx="' + r(a) + '" ry="' + r(b) + '" fill="' + isi + '"' + atr(o) + '/>'; }
  function kt(x, y, w, h, isi, o) { return '<rect x="' + r(x) + '" y="' + r(y) + '" width="' + r(w) + '" height="' + r(h) + '" fill="' + isi + '"' + atr(o) + '/>'; }
  function gr(d, w, warna) { return '<path d="' + d + '" fill="none" stroke="' + (warna || G) + '" stroke-width="' + (w || T) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /* anggota badan: garis tebal bergaris luar */
  function lengan(d, w, warna) { return gr(d, w + T * 2, G) + gr(d, w, warna); }
  function g(isi, t) { return '<g' + (t ? ' transform="' + t + '"' : '') + '>' + isi + '</g>'; }
  function gelap(h, k) { // k < 0 menggelapkan, k > 0 menerangkan
    var n = parseInt(h.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(function (v) { return Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); });
    return '#' + ((1 << 24) + (c[0] << 16) + (c[1] << 8) + c[2]).toString(16).slice(1);
  }

  /* ---------- wajah ---------- */
  var EKS = {
    biasa: { m: 'bulat', a: [0, 0], u: 'kecil' }, senang: { m: 'bulat', a: [-3, -4], u: 'senyum', pipi: 1 }, tawa: { m: 'senang', a: [-4, -4], u: 'tawa', pipi: 1 },
    sedih: { m: 'bulat', a: [0, -16], u: 'sedih' }, nangis: { m: 'pejam', a: [0, -18], u: 'gelombang', air: 1 }, marah: { m: 'bulat', a: [5, 22], u: 'teriak', urat: 1 }, kesal: { m: 'sayu', a: [5, 14], u: 'manyun' },
    kaget: { m: 'lebar', a: [-11, -4], u: 'o', sentak: 1 }, takut: { m: 'lebar', a: [-7, -18], u: 'gelombang', keringat: 1 }, licik: { m: 'sayu', a: [2, 16], u: 'miring' }, bingung: { m: 'bulat', a: [-4, -12], a2: [2, 6], u: 'datar', keringat: 1 },
    ngantuk: { m: 'sayu', a: [1, -8], u: 'o2' }, tidur: { m: 'pejam', a: [2, -4], u: 'kecil' }, malu: { m: 'senang', a: [0, -14], u: 'kecil', pipi: 2 }, bangga: { m: 'pejam', a: [-3, 6], u: 'senyum', pipi: 1 }, semangat: { m: 'bintang', a: [-3, 12], u: 'tawa' }, pusing: { m: 'silang', a: [-2, -10], u: 'gelombang' },
    pikir: { m: 'lirik', a: [-2, -8], a2: [3, 6], u: 'datar' }, teriak: { m: 'pejamkuat', a: [4, 16], u: 'teriak' }
  };
  function mata(j, x, y, s, sisi, kulit) {
    var t = 'translate(' + r(x) + ' ' + r(y) + ') scale(' + r(s * 100) / 100 + ')', o = '';
    if (j === 'bulat') o = e(0, 0, 6.6, 9.6, G) + e(2.2, -3.6, 2.7, 3, '#fff') + e(-2, 4, 1.4, 1.5, '#fff');
    else if (j === 'senang') o = gr('M-9 3.500Q0-9.500 9 3.500', 4.4); else if (j === 'pejam') o = gr('M-9-1.500Q0 6.500 9-1.500', 4.2);
    else if (j === 'pejamkuat') o = gr(sisi < 0 ? 'M-8-6 7 0-8 6' : 'M8-6-7 0 8 6', 4.2); else if (j === 'silang') o = gr('M-7-7 7 7M7-7-7 7', 4);
    else if (j === 'lebar') o = E(0, 0, 11.5, 13, '#fff') + e(0, 0, 4, 4.6, G);
    else if (j === 'lirik') o = E(0, 0, 10.5, 11.5, '#fff') + e(4, -4, 4.6, 5, G);
    else if (j === 'sayu') o = E(0, 0, 10.5, 10.5, '#fff') + e(2, 3, 4.6, 5, G) + P('M-10.500 0A10.500 10.500 0 0 1 10.500 0Z', kulit);
    else if (j === 'bintang') o = p('M0-12 3.400-3.600 12.200-3.200 5.300 2.200 7.700 10.800 0 6-7.700 10.800-5.300 2.200-12.200-3.200-3.400-3.600Z', '#ffc928', { stroke: G, 'stroke-width': 2.4, 'stroke-linejoin': 'round' });
    return g(o, t);
  }
  function mulut(j, x, y, s) {
    var o = '', M = '#7a1c30', L = '#ff7f8f';
    if (j === 'senyum') o = gr('M-12-1.500Q0 10 12-1.500', 3.8); else if (j === 'kecil') o = gr('M-7 0Q0 5 7 0', 3.6); else if (j === 'datar') o = gr('M-8 1H8', 3.6); else if (j === 'sedih') o = gr('M-10 6Q0-5 10 6', 3.8); else if (j === 'miring') o = gr('M-9 2Q3 8 12-4', 3.8);
    else if (j === 'manyun') o = gr('M-7 4Q0-3 7 4', 3.8); else if (j === 'gelombang') o = gr('M-12 2q4-7 8 0t8 0 8 0', 3.6);
    else if (j === 'o') o = E(0, 3, 6.5, 8.5, M); else if (j === 'o2') o = E(0, 3, 4.5, 5, M);
    else if (j === 'tawa') o = '<clipPath id="kl' + (++no) + '"><path d="M-15-4H15C15 17-15 17-15-4Z"/></clipPath>' + p('M-15-4H15C15 17-15 17-15-4Z', M) + '<g clip-path="url(#kl' + no + ')">' + e(0, 14, 10, 7, L) + kt(-15, -5, 30, 5, '#fff') + '</g>' + gr('M-15-4H15C15 17-15 17-15-4Z', T);
    else if (j === 'teriak') o = '<clipPath id="kl' + (++no) + '"><path d="M-12-6Q0-13 12-6 17 20 0 21-17 20-12-6Z"/></clipPath>' + p('M-12-6Q0-13 12-6 17 20 0 21-17 20-12-6Z', M) + '<g clip-path="url(#kl' + no + ')">' + e(0, 20, 10, 8, L) + kt(-14, -13, 28, 7, '#fff') + '</g>' + gr('M-12-6Q0-13 12-6 17 20 0 21-17 20-12-6Z', T);
    return g(o, 'translate(' + r(x) + ' ' + r(y) + ') scale(' + r(s * 100) / 100 + ')');
  }
  /* o: {jarak, y, ym, s, dx, kulit, alis, pipi} */
  function wajah(nama, o) {
    var k = EKS[nama] || EKS.biasa, s = o.s || 1, j = o.jarak || 18, y = o.y || 2, dx = o.dx == null ? 5 : o.dx, h = '', a2 = k.a2 || k.a;
    if (k.pipi && o.pipi !== '') h += e(dx - j - 10, y + 15, 8, 5, o.pipi || '#ff8f86', { opacity: k.pipi > 1 ? .9 : .55 }) + e(dx + j + 8, y + 15, 7, 5, o.pipi || '#ff8f86', { opacity: k.pipi > 1 ? .9 : .55 });
    h += mata(k.m, dx - j, y, s, -1, o.kulit) + mata(k.m, dx + j, y, s, 1, o.kulit);
    if (o.alis !== '') { var al = function (x, a, sisi) { return g(gr('M-8 0Q0-4 8 0', 4.4, o.alis || G), 'translate(' + r(x) + ' ' + r(y - 17 * s + a[0]) + ') rotate(' + (sisi < 0 ? a[1] : -a[1]) + ')'); }; h += al(dx - j, k.a, -1) + al(dx + j, a2, 1); }
    h += mulut(k.u, dx + (o.dm || 0), o.ym || 24, s);
    if (k.air) h += p('M' + r(dx - j - 4) + ' ' + (y + 6) + 'q-7 14 0 26 7-12 3-26Z', '#7cc8ff', { stroke: '#2f86c9', 'stroke-width': 1.6 }) + p('M' + r(dx + j + 1) + ' ' + (y + 6) + 'q-4 14 3 26 7-12 0-26Z', '#7cc8ff', { stroke: '#2f86c9', 'stroke-width': 1.6 });
    if (k.keringat) h += p('M' + r(dx + j + 20) + ' ' + (y - 26) + 'c-9 12-9 18 0 19s9-7 0-19Z', '#8fd3ff', { stroke: '#2f86c9', 'stroke-width': 2 });
    if (k.urat) h += gr('M' + r(dx + j + 6) + ' ' + (y - 36) + 'q6 5 1 11m15-9q-7 3-7 9m-10 7q6-2 9 3', 3.4, '#e2332d');
    return h;
  }

  /* ---------- manusia ---------- */
  var UKUR = {
    anak: { rx: 50, ry: 47, cy: -170, at: -126, bw: -60, ba: 27, bb: 33, pg: 13, l1: 28, l2: 27, wl: 14, wk: 17, leher: 0 },
    remaja: { rx: 46, ry: 45, cy: -224, at: -180, bw: -92, ba: 33, bb: 34, pg: 15, l1: 40, l2: 38, wl: 15, wk: 18, leher: 4 },
    dewasa: { rx: 44, ry: 44, cy: -262, at: -217, bw: -114, ba: 38, bb: 40, pg: 17, l1: 49, l2: 45, wl: 17, wk: 20, leher: 5 }
  };
  /* pose: sudut lengan [atas, bawah] dari arah ke bawah, positif ke luar; ka = sisi depan (arah hadap), ki = sisi belakang */
  var POSE = {
    berdiri: { ka: [14, 6], ki: [14, 6] }, sapa: { ka: [120, 172], ki: [14, 6] }, tunjuk: { ka: [82, 92], ki: [16, 4], jari: 1 }, tunjukatas: { ka: [140, 176], ki: [16, 4], jari: 1 }, angkat: { ka: [138, 172], ki: [138, 172] }, pinggang: { ka: [52, -62], ki: [52, -62] },
    pikir: { ka: [38, -168], ki: [30, -88] }, lari: { ka: [62, 150], ki: [-58, 20], kaki: 'lari' }, jalan: { ka: [30, 52], ki: [26, 6], kaki: 'jalan' }, pegang: { ka: [30, -100], ki: [30, -100], depan: 1 }, sodor: { ka: [60, 104], ki: [16, 4] }, lipat: { ka: [28, -98], ki: [28, -98], depan: 1, silang: 1 },
    pipi: { ka: [44, -172], ki: [44, -172], depan: 1 }, duduk: { ka: [22, -30], ki: [22, -30], kaki: 'duduk', depan: 1 }, lompat: { ka: [136, 160], ki: [136, 160], kaki: 'lompat' }, salam: { ka: [26, -112], ki: [26, -112], depan: 1 }, jatuh: { ka: [100, 140], ki: [110, 150], kaki: 'duduk' }, hp: { ka: [24, -126], ki: [14, 6], depan: 1, hp: 1 }
  };
  function sendi(x, y, a, l) { return [x + Math.sin(a * Math.PI / 180) * l, y + Math.cos(a * Math.PI / 180) * l]; }
  function lekuk(a, b, c) { return 'M' + r(a[0]) + ' ' + r(a[1]) + 'Q' + r(2 * b[0] - (a[0] + c[0]) / 2) + ' ' + r(2 * b[1] - (a[1] + c[1]) / 2) + ' ' + r(c[0]) + ' ' + r(c[1]); }
  function naik(U, sd) { return U.rx > U.ba * 1.6 && sd[0] > 100; }
  function buatLengan(U, sisi, sd, o) {
    var l1 = U.l1, l2 = U.l2; if (naik(U, sd)) { sd = [Math.min(sd[0], 112), Math.min(sd[1], 152)]; l1 *= 1.22; l2 *= 1.22; }
    var a = [sisi * (U.ba - 3), U.at + 15], b = sendi(a[0], a[1], sisi * sd[0], l1), c = sendi(b[0], b[1], sisi * sd[1], l2), h = lengan(lekuk(a, b, c), U.wl, o.kulit);
    var bp = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], pj = o.lengan === 'panjang';
    h += E(c[0], c[1], U.wl * .72, U.wl * .72, o.kulit);
    if (o.jari && sisi > 0) h += lengan('M' + r(c[0]) + ' ' + r(c[1]) + 'L' + r(sendi(c[0], c[1], sisi * sd[1], U.wl * 1.25)[0]) + ' ' + r(sendi(c[0], c[1], sisi * sd[1], U.wl * 1.25)[1]), U.wl * .36, o.kulit) + e(c[0], c[1], U.wl * .6, U.wl * .6, o.kulit);
    if (pj) { var cc = sendi(b[0], b[1], sisi * sd[1], l2 * .72); h += lengan(lekuk(a, b, cc), U.wl + 3, o.warna); }
    else if (o.warna) h += lengan('M' + r(a[0]) + ' ' + r(a[1]) + 'L' + r(b[0] * .72 + a[0] * .28) + ' ' + r(b[1] * .72 + a[1] * .28), U.wl + 4.5, o.warna);
    void bp; return { s: h, t: c };
  }
  function kaki(U, j, o) {
    var h = '', y0 = U.bw - 4, L = -y0, a = [-U.pg, y0], b = [U.pg, y0], sp = function (x, y, s, rot) { return g(P('M-10-9Q-11 4-10 4H15Q19 4 17-2 13-9 5-10Z', o.sepatu || '#f4f4f4'), 'translate(' + r(x) + ' ' + r(y) + ') scale(' + r((s || 1) * U.wk / 17 * 100) / 100 + ')' + (rot ? ' rotate(' + rot + ')' : '')); };
    function satu(p0, lt, tl) { var k = o.celana === 'pendek' ? .45 : 1, d = lekuk(p0, lt, tl), s = lengan(d, U.wk, o.celana === 'rok' || o.celana === 'pendek' ? o.kulit : o.bawah); if (o.celana === 'pendek') s += lengan('M' + r(p0[0]) + ' ' + r(p0[1]) + 'L' + r(p0[0] + (lt[0] - p0[0]) * 2 * k) + ' ' + r(p0[1] + (lt[1] - p0[1]) * 2 * k), U.wk + 5, o.bawah); if (o.kaus && o.celana !== 'panjang') { var t1 = [tl[0] * .8 + lt[0] * .2, tl[1] * .8 + lt[1] * .2]; s += lengan('M' + r(t1[0]) + ' ' + r(t1[1]) + 'L' + r(tl[0]) + ' ' + r(tl[1]), U.wk + 1, '#fff'); } return s; }
    if (j === 'lari') { h += satu(a, [a[0] - L * .28, y0 + L * .36], [a[0] - L * .72, y0 + L * .42]) + sp(a[0] - L * .78, y0 + L * .4, 1, 70) + satu(b, [b[0] + L * .42, y0 + L * .4], [b[0] + L * .3, y0 + L * .88]) + sp(b[0] + L * .3, y0 + L * .95, 1, -8); }
    else if (j === 'jalan') { h += satu(a, [a[0] - L * .1, y0 + L * .5], [a[0] - L * .26, y0 + L * .9]) + sp(a[0] - L * .26, y0 + L * .95, 1, 14) + satu(b, [b[0] + L * .12, y0 + L * .5], [b[0] + L * .2, y0 + L * .92]) + sp(b[0] + L * .2, -4, 1, -8); }
    else if (j === 'lompat') { h += satu(a, [a[0] - L * .2, y0 + L * .34], [a[0] - L * .1, y0 + L * .74]) + sp(a[0] - L * .1, y0 + L * .8, 1, 24) + satu(b, [b[0] + L * .26, y0 + L * .3], [b[0] + L * .34, y0 + L * .7]) + sp(b[0] + L * .36, y0 + L * .76, 1, 10); }
    else if (j === 'duduk') { h += satu(a, [a[0] + 6, y0 + 16], [a[0] + L * .62, y0 + 20]) + sp(a[0] + L * .66, y0 + 19, 1, -70) + satu(b, [b[0] + 8, y0 + 22], [b[0] + L * .72, y0 + 26]) + sp(b[0] + L * .78, y0 + 25, 1, -70); }
    else { h += satu(a, [a[0] - 1, y0 / 2], [a[0] - 1, -8]) + sp(a[0] - 2, -4) + satu(b, [b[0] + 1, y0 / 2], [b[0] + 1, -8]) + sp(b[0] + 1, -4); }
    return h;
  }
  function rambut(j, w, bagian, U, o) {
    var h = '', x = U.rx, y = U.ry, t = gelap(w, .16);
    if (bagian === 'belakang') {
      if (j === 'panjang') h = P('M' + -x * 1.1 + ' -6C' + -x * 1.3 + ' ' + y * 1.1 + ' ' + -x * 1.25 + ' ' + y * 1.9 + ' ' + -x * .9 + ' ' + y * 2 + 'H' + x * .9 + 'C' + x * 1.25 + ' ' + y * 1.9 + ' ' + x * 1.3 + ' ' + y * 1.1 + ' ' + x * 1.1 + ' -6Z', w);
      if (j === 'bob') h = P('M' + -x * 1.12 + ' -8C' + -x * 1.32 + ' ' + y * .7 + ' ' + -x * 1.16 + ' ' + y * 1.08 + ' ' + -x * .8 + ' ' + y * 1.08 + 'H' + x * .8 + 'C' + x * 1.16 + ' ' + y * 1.08 + ' ' + x * 1.32 + ' ' + y * .7 + ' ' + x * 1.12 + ' -8Z', w);
      if (j === 'kuncir') h = P('M' + -x * .95 + ' -14C' + -x * 1.75 + ' -38 ' + -x * 2 + ' 6 ' + -x * 1.62 + ' 34 ' + -x * 1.35 + ' 20 ' + -x * 1.16 + ' 14 ' + -x * .95 + ' 6Z', w) + P('M' + x * .95 + ' -14C' + x * 1.75 + ' -38 ' + x * 2 + ' 6 ' + x * 1.62 + ' 34 ' + x * 1.35 + ' 20 ' + x * 1.16 + ' 14 ' + x * .95 + ' 6Z', w) + e(-x * 1.04, -6, 6, 9, o.pita || '#ff5d73') + e(x * 1.04, -6, 6, 9, o.pita || '#ff5d73');
      if (j === 'ekor') h = P('M' + -x * .7 + ' -30C' + -x * 1.9 + ' -46 ' + -x * 2 + ' 20 ' + -x * 1.45 + ' 46 ' + -x * 1.4 + ' 16 ' + -x * 1.1 + ' 0 ' + -x * .8 + ' -4Z', w) + e(-x * .98, -24, 7, 10, o.pita || '#ffcb45');
      if (j === 'sanggul') h = E(-6, -y * 1.24, 21, 18, w);
      return h;
    }
    var poni = {
      pendek: 'M' + -x * 1.06 + ' 2C' + -x * 1.24 + ' ' + -y * 1.14 + ' ' + -x * .4 + ' ' + -y * 1.42 + ' ' + x * .14 + ' ' + -y * 1.32 + 'C' + x * .94 + ' ' + -y * 1.3 + ' ' + x * 1.22 + ' ' + -y * .7 + ' ' + x * 1.06 + ' 2C' + x * .98 + ' ' + -y * .3 + ' ' + x * .86 + ' ' + -y * .46 + ' ' + x * .7 + ' ' + -y * .58 + 'C' + x * .4 + ' ' + -y * .4 + ' ' + -x * .1 + ' ' + -y * .42 + ' ' + -x * .42 + ' ' + -y * .66 + 'C' + -x * .7 + ' ' + -y * .52 + ' ' + -x * .96 + ' ' + -y * .3 + ' ' + -x * 1.06 + ' 2Z',
      jambul: 'M' + -x * 1.05 + ' 2C' + -x * 1.2 + ' ' + -y * .9 + ' ' + -x * .84 + ' ' + -y * 1.2 + ' ' + -x * .5 + ' ' + -y * 1.24 + 'L' + -x * .34 + ' ' + -y * 1.62 + ' ' + -x * .02 + ' ' + -y * 1.3 + ' ' + x * .3 + ' ' + -y * 1.66 + ' ' + x * .46 + ' ' + -y * 1.26 + ' ' + x * .92 + ' ' + -y * 1.34 + ' ' + x * .82 + ' ' + -y * .98 + 'C' + x * 1.12 + ' ' + -y * .8 + ' ' + x * 1.14 + ' ' + -y * .3 + ' ' + x * 1.05 + ' 2C' + x * .98 + ' ' + -y * .34 + ' ' + x * .8 + ' ' + -y * .5 + ' ' + x * .62 + ' ' + -y * .62 + 'L' + x * .34 + ' ' + -y * .42 + ' ' + x * .1 + ' ' + -y * .66 + ' ' + -x * .2 + ' ' + -y * .42 + ' ' + -x * .5 + ' ' + -y * .66 + 'C' + -x * .8 + ' ' + -y * .5 + ' ' + -x * .98 + ' ' + -y * .3 + ' ' + -x * 1.05 + ' 2Z',
      poni: 'M' + -x * 1.08 + ' 12C' + -x * 1.3 + ' ' + -y * 1.1 + ' ' + -x * .5 + ' ' + -y * 1.4 + ' 0 ' + -y * 1.36 + 'C' + x * .5 + ' ' + -y * 1.4 + ' ' + x * 1.3 + ' ' + -y * 1.1 + ' ' + x * 1.08 + ' 12C' + x * 1 + ' -8 ' + x * .96 + ' ' + -y * .34 + ' ' + x * .84 + ' ' + -y * .4 + 'Q0 ' + -y * .62 + ' ' + -x * .84 + ' ' + -y * .4 + 'C' + -x * .96 + ' ' + -y * .34 + ' ' + -x * 1 + ' -8 ' + -x * 1.08 + ' 12Z',
      belah: 'M' + -x * 1.08 + ' 10C' + -x * 1.3 + ' ' + -y * 1.1 + ' ' + -x * .5 + ' ' + -y * 1.4 + ' 0 ' + -y * 1.34 + 'C' + x * .5 + ' ' + -y * 1.4 + ' ' + x * 1.3 + ' ' + -y * 1.1 + ' ' + x * 1.08 + ' 10C' + x * 1.02 + ' ' + -y * .3 + ' ' + x * .5 + ' ' + -y * .5 + ' ' + -x * .2 + ' ' + -y * .92 + 'C' + -x * .5 + ' ' + -y * .5 + ' ' + -x * .98 + ' ' + -y * .4 + ' ' + -x * 1.08 + ' 10Z'
    };
    var peta = { pendek: 'pendek', jambul: 'jambul', panjang: 'belah', bob: 'poni', kuncir: 'poni', ekor: 'belah', sanggul: 'belah' };
    if (peta[j]) { h = P(poni[peta[j]], w); if (j === 'pendek' || j === 'jambul') h += gr('M' + -x * .5 + ' ' + -y * .98 + 'q' + x * .3 + ' ' + -y * .14 + ' ' + x * .6 + ' 0', 4, t); }
    if (j === 'keriting') { var c = [[-1, -.05, .3], [-.98, -.5, .34], [-.72, -.94, .36], [-.28, -1.2, .38], [.24, -1.22, .38], [.7, -.98, .36], [.98, -.54, .34], [1, -.06, .3], [-.4, -.7, .3], [.1, -.78, .32], [.52, -.66, .3]]; h = c.map(function (k) { return E(k[0] * x, k[1] * y, k[2] * x, k[2] * x, w); }).join('') + c.map(function (k) { return e(k[0] * x, k[1] * y, k[2] * x - 2.6, k[2] * x - 2.6, w); }).join(''); }
    if (j === 'tipis') h = P('M' + -x * 1.04 + ' 12C' + -x * 1.3 + ' 0 ' + -x * 1.24 + ' ' + -y * .5 + ' ' + -x * .96 + ' ' + -y * .46 + 'Q' + -x * .92 + ' -4 ' + -x * 1.04 + ' 12Z', w) + P('M' + x * 1.04 + ' 12C' + x * 1.3 + ' 0 ' + x * 1.24 + ' ' + -y * .5 + ' ' + x * .96 + ' ' + -y * .46 + 'Q' + x * .92 + ' -4 ' + x * 1.04 + ' 12Z', w);
    if (j === 'peci') h = P('M' + -x * 1.04 + ' 0C' + -x * 1.12 + ' ' + -y * .4 + ' ' + -x * 1.04 + ' ' + -y * .6 + ' ' + -x * .96 + ' ' + -y * .6 + 'H' + x * .96 + 'C' + x * 1.04 + ' ' + -y * .6 + ' ' + x * 1.12 + ' ' + -y * .4 + ' ' + x * 1.04 + ' 0L' + x * .9 + ' ' + -y * .4 + 'H' + -x * .9 + 'Z', w) + P('M' + -x * .98 + ' ' + -y * .56 + 'L' + -x * .84 + ' ' + -y * 1.42 + 'Q0 ' + -y * 1.62 + ' ' + x * .84 + ' ' + -y * 1.42 + 'L' + x * .98 + ' ' + -y * .56 + 'Q0 ' + -y * .78 + ' ' + -x * .98 + ' ' + -y * .56 + 'Z', o.wPeci || '#23202f') + gr('M' + -x * .6 + ' ' + -y * 1.28 + 'Q0 ' + -y * 1.42 + ' ' + x * .6 + ' ' + -y * 1.28, 3, gelap(o.wPeci || '#23202f', .28));
    if (j === 'topi') h = P(poni.pendek, w) + P('M' + -x * 1.06 + ' ' + -y * .42 + 'C' + -x * 1.06 + ' ' + -y * 1.36 + ' ' + -x * .5 + ' ' + -y * 1.52 + ' 0 ' + -y * 1.52 + 'S' + x * 1.06 + ' ' + -y * 1.36 + ' ' + x * 1.06 + ' ' + -y * .42 + 'Q0 ' + -y * .74 + ' ' + -x * 1.06 + ' ' + -y * .42 + 'Z', o.wTopi || '#c8232c') + P('M' + x * .1 + ' ' + -y * .62 + 'C' + x * .7 + ' ' + -y * .74 + ' ' + x * 1.5 + ' ' + -y * .62 + ' ' + x * 1.72 + ' ' + -y * .3 + 'Q' + x * .9 + ' ' + -y * .5 + ' ' + x * .1 + ' ' + -y * .62 + 'Z', gelap(o.wTopi || '#c8232c', -.18));
    return h;
  }
  function jilbab(U, w, bagian) {
    var x = U.rx, y = U.ry;
    if (bagian === 'belakang') return P('M' + -x * 1.16 + ' 0C' + -x * 1.2 + ' ' + -y * 1.5 + ' ' + x * 1.2 + ' ' + -y * 1.5 + ' ' + x * 1.16 + ' 0C' + x * 1.24 + ' ' + y * .7 + ' ' + x * 1.02 + ' ' + y * 1.5 + ' ' + x * .9 + ' ' + y * 1.76 + 'Q0 ' + y * 2.1 + ' ' + -x * .9 + ' ' + y * 1.76 + 'C' + -x * 1.02 + ' ' + y * 1.5 + ' ' + -x * 1.24 + ' ' + y * .7 + ' ' + -x * 1.16 + ' 0Z', w);
    return '<path fill-rule="evenodd" d="M' + -x * 1.16 + ' 0C' + -x * 1.2 + ' ' + -y * 1.5 + ' ' + x * 1.2 + ' ' + -y * 1.5 + ' ' + x * 1.16 + ' 0C' + x * 1.24 + ' ' + y * .7 + ' ' + x * 1.02 + ' ' + y * 1.5 + ' ' + x * .9 + ' ' + y * 1.76 + 'Q0 ' + y * 2.1 + ' ' + -x * .9 + ' ' + y * 1.76 + 'C' + -x * 1.02 + ' ' + y * 1.5 + ' ' + -x * 1.24 + ' ' + y * .7 + ' ' + -x * 1.16 + ' 0ZM' + (-x * .8 + 4) + ' 4C' + (-x * .8 + 4) + ' ' + y * .7 + ' ' + -x * .34 + ' ' + y * .98 + ' 4 ' + y * .98 + 'S' + (x * .8 + 4) + ' ' + y * .7 + ' ' + (x * .8 + 4) + ' 4C' + (x * .8 + 4) + ' ' + -y * .9 + ' ' + (-x * .8 + 4) + ' ' + -y * .9 + ' ' + (-x * .8 + 4) + ' 4Z" fill="' + w + '" stroke="' + G + '" stroke-width="' + T + '" stroke-linejoin="round"/>' + gr('M' + -x * .5 + ' ' + y * 1.2 + 'Q0 ' + y * 1.6 + ' ' + x * .7 + ' ' + y * 1.06, 3, gelap(w, -.2));
  }
  function manusia(o) {
    var U = UKUR[o.u || 'anak'], ps = POSE[o.pose] || POSE.berdiri, ks = o.kulit || '#f2b98a', bj = o.baju || {}, w = bj.warna || '#4f8fe0', h = '', id = 'kn' + (++no);
    var opsi = { kulit: ks, warna: w, lengan: bj.lengan, jari: ps.jari }, ka = buatLengan(U, 1, ps.ka, opsi), ki = buatLengan(U, -1, ps.ki, { kulit: ks, warna: w, lengan: bj.lengan });
    var ok = { kulit: ks, bawah: o.bawah || '#33507f', celana: o.celana || 'panjang', sepatu: o.sepatu, kaus: o.kaus }, a = U.ba, b = U.bb, gamis = bj.jenis === 'gamis';
    if (!gamis) h += kaki(U, ps.kaki, ok); else h += kaki(U, ps.kaki === 'duduk' ? 'duduk' : '', { kulit: ks, bawah: ok.bawah, celana: 'panjang', sepatu: o.sepatu });
    if (o.celana === 'rok' && !gamis) { var pr = ps.kaki === 'duduk' ? 22 : -U.bw * .56; h += P('M' + -(b - 2) + ' ' + (U.bw - 8) + 'L' + -(b + 11) + ' ' + r(U.bw + pr) + 'Q0 ' + r(U.bw + pr + 8) + ' ' + (b + 11) + ' ' + r(U.bw + pr) + 'L' + (b - 2) + ' ' + (U.bw - 8) + 'Z', ok.bawah) + gr('M-9 ' + (U.bw + 6) + 'l-3 ' + r(pr - 8) + 'M10 ' + (U.bw + 6) + 'l3 ' + r(pr - 8), 2.6, gelap(ok.bawah, -.22)); }
    if (U.leher) h += lengan('M0 ' + (U.at - 6) + 'V' + (U.at + 6), 19, ks);
    var nk = naik(U, ps.ki), na = naik(U, ps.ka);
    if (!ps.depan && !nk) h += ki.s;
    /* badan */
    var bd = gamis ? 'M' + -a + ' ' + (U.at + 12) + 'Q' + -a + ' ' + U.at + ' ' + -a * .5 + ' ' + U.at + 'H' + a * .5 + 'Q' + a + ' ' + U.at + ' ' + a + ' ' + (U.at + 12) + 'L' + (b + 15) + ' -12Q0 -2 ' + -(b + 15) + ' -12Z' : 'M' + -a + ' ' + (U.at + 13) + 'Q' + -a + ' ' + U.at + ' ' + -a * .45 + ' ' + U.at + 'H' + a * .45 + 'Q' + a + ' ' + U.at + ' ' + a + ' ' + (U.at + 13) + 'L' + b + ' ' + U.bw + 'Q0 ' + (U.bw + 7) + ' ' + -b + ' ' + U.bw + 'Z';
    if (bj.jenis === 'batik') { h += '<defs><pattern id="' + id + '" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="' + w + '"/><g fill="' + (bj.motif || '#f1d48f') + '"><ellipse cx="5.500" cy="5.500" rx="5.600" ry="3" transform="rotate(45 5.500 5.500)"/><ellipse cx="16.500" cy="5.500" rx="5.600" ry="3" transform="rotate(-45 16.500 5.500)"/><ellipse cx="5.500" cy="16.500" rx="5.600" ry="3" transform="rotate(-45 5.500 16.500)"/><ellipse cx="16.500" cy="16.500" rx="5.600" ry="3" transform="rotate(45 16.500 16.500)"/></g></pattern></defs>' + P(bd, 'url(#' + id + ')'); }
    else h += P(bd, w);
    if (bj.jenis === 'garis') h += '<clipPath id="' + id + '"><path d="' + bd + '"/></clipPath><g clip-path="url(#' + id + ')">' + [0, 1, 2, 3, 4].map(function (i) { return kt(-60, U.at + 16 + i * 22, 120, 9, bj.motif || '#fff'); }).join('') + '</g>' + gr(bd, T);
    if (bj.jenis === 'kemeja' || bj.jenis === 'seragam' || bj.jenis === 'batik') { h += P('M-13 ' + (U.at - 1) + 'L-3 ' + (U.at + 15) + ' -20 ' + (U.at + 12) + 'Z', bj.jenis === 'batik' ? w : gelap(w, w === '#ffffff' ? -.05 : .2)) + P('M13 ' + (U.at - 1) + 'L3 ' + (U.at + 15) + ' 20 ' + (U.at + 12) + 'Z', bj.jenis === 'batik' ? w : gelap(w, w === '#ffffff' ? -.05 : .2)); if (bj.jenis !== 'seragam') h += [.38, .6, .82].map(function (k) { return e(1, U.at + (U.bw - U.at) * k, 2.2, 2.2, G); }).join(''); }
    if (bj.jenis === 'seragam') h += P('M-6 ' + (U.at + 13) + 'H6L8 ' + (U.at + 22) + ' 5 ' + (U.at + 44) + ' 0 ' + (U.at + 50) + ' -5 ' + (U.at + 44) + ' -8 ' + (U.at + 22) + 'Z', bj.dasi || '#c8232c');
    if (bj.gambar === 'bintang') h += p('M0-13 3.600-4 13-3.500 5.600 2.300 8.200 11.500 0 6.300-8.200 11.500-5.600 2.300-13-3.500-3.600-4Z', bj.motif || '#ffd23f', { transform: 'translate(0 ' + r((U.at + U.bw) / 2 + 4) + ')' });
    if (bj.gambar === 'hati') h += p('M0 11C-20-2-11-15 0-6 11-15 20-2 0 11Z', bj.motif || '#ff6b7d', { transform: 'translate(0 ' + r((U.at + U.bw) / 2 + 4) + ')' });
    if (bj.gambar === 'garisdada') h += '<clipPath id="' + id + '"><path d="' + bd + '"/></clipPath><g clip-path="url(#' + id + ')">' + kt(-60, U.at + 26, 120, 16, bj.motif || '#fff') + '</g>' + gr(bd, T);
    if (bj.celemek) h += P('M-17 ' + (U.at + 24) + 'H17L22 ' + (U.at + 50) + ' ' + (b - 4) + ' ' + (U.bw + 26) + 'Q0 ' + (U.bw + 34) + ' ' + -(b - 4) + ' ' + (U.bw + 26) + 'L-22 ' + (U.at + 50) + 'Z', bj.celemek) + gr('M-17 ' + (U.at + 24) + 'L-13 ' + (U.at + 2) + 'M17 ' + (U.at + 24) + 'L13 ' + (U.at + 2), 4, bj.celemek);
    if (o.tas) h += gr('M' + (-a + 9) + ' ' + (U.at + 3) + 'L' + (-a + 12) + ' ' + (U.bw - 16) + 'M' + (a - 9) + ' ' + (U.at + 3) + 'L' + (a - 12) + ' ' + (U.bw - 16), 8, G) + gr('M' + (-a + 9) + ' ' + (U.at + 3) + 'L' + (-a + 12) + ' ' + (U.bw - 16) + 'M' + (a - 9) + ' ' + (U.at + 3) + 'L' + (a - 12) + ' ' + (U.bw - 16), 4, o.tas);
    if (!ps.depan && !na) h += ka.s;
    /* kepala */
    var x = U.rx, y = U.ry, kp = '', wr = o.wRambut || '#2b2233';
    if (o.rambut === 'jilbab') kp += jilbab(U, o.wJilbab || '#7fb7b0', 'belakang'); else kp += rambut(o.rambut, wr, 'belakang', U, o);
    if (o.rambut !== 'jilbab') kp += E(-x + 1, 6, 9, 11, ks) + E(x - 1, 6, 9, 11, ks) + e(-x + 1, 7, 4, 5, gelap(ks, -.16)) + e(x - 1, 7, 4, 5, gelap(ks, -.16));
    kp += P('M' + -x + ' -6C' + -x + ' ' + -y * 1.26 + ' ' + x + ' ' + -y * 1.26 + ' ' + x + ' -6C' + x + ' ' + y * .66 + ' ' + x * .48 + ' ' + y + ' 0 ' + y + 'S' + -x + ' ' + y * .66 + ' ' + -x + ' -6Z', ks);
    if (o.jenggot) kp += P('M' + -x * .86 + ' 12C' + -x * .84 + ' ' + y * 1.3 + ' ' + x * .84 + ' ' + y * 1.3 + ' ' + x * .86 + ' 12C' + x * .6 + ' 18 ' + x * .4 + ' 12 5 14S' + -x * .6 + ' 18 ' + -x * .86 + ' 12Z', o.jenggot);
    kp += wajah(o.eks, { jarak: x * .37, y: 3, ym: 25, s: .98, dx: 5, kulit: ks, alis: o.rambut === 'jilbab' ? '#3a2c33' : gelap(wr, -.12) }) + gr('M9 13q4 3 0 5', 2.8, gelap(ks, -.34));
    if (o.kumis) kp += P('M5 18C-4 13-14 17-17 23-9 24-2 24 5 21 12 24 19 24 27 23 24 17 14 13 5 18Z', o.kumis);
    if (o.rambut === 'jilbab') kp += jilbab(U, o.wJilbab || '#7fb7b0', 'depan'); else kp += rambut(o.rambut, wr, 'depan', U, o);
    if (o.kacamata) kp += '<g fill="' + (o.hitam ? '#1b1926' : '#fff') + '" fill-opacity="' + (o.hitam ? .94 : .2) + '" stroke="' + o.kacamata + '" stroke-width="3.600"><circle cx="' + r(5 - x * .37) + '" cy="4" r="14"/><circle cx="' + r(5 + x * .37) + '" cy="4" r="14"/></g>' + gr('M' + r(5 - x * .37 + 14) + ' 3H' + r(5 + x * .37 - 14), 3.4, o.kacamata);
    if ((EKS[o.eks] || {}).sentak) kp += gr('M' + -x * .9 + ' ' + -y * 1.5 + 'l-9-13M' + -x * .2 + ' ' + -y * 1.78 + 'l-3-16M' + x * .6 + ' ' + -y * 1.7 + 'l6-15', 4);
    h += g(kp, 'translate(0 ' + U.cy + ')' + (o.miring ? ' rotate(' + o.miring + ')' : ''));
    if (ps.depan) h += ki.s + ka.s; else h += (nk ? ki.s : '') + (na ? ka.s : '');
    var barang = o.pegang || (ps.hp ? 'hp' : '');
    if (barang) h += benda(barang, ps.depan && !ps.hp ? (ka.t[0] + ki.t[0]) / 2 : ka.t[0], ps.depan && !ps.hp ? ka.t[1] - 2 : ka.t[1], .82, { diTangan: 1 });
    var tr = ps.kaki === 'duduk' ? -U.bw - 25 : 0; if (tr) h = g(h, 'translate(0 ' + tr + ')');
    return { s: h, t: U.cy - U.ry * 1.55 + tr, kx: 0, ky: U.cy + tr };
  }

  /* ---------- hewan ---------- */
  function kepalaHewan(j, eks, w) {
    var h = '', k = w || HEWAN[j].w, tr = gelap(k, .5), f = { kulit: k, alis: gelap(k, -.45), pipi: '#ff7b6e' };
    if (j === 'kancil') {
      h = P('M-26-30C-52-66-70-50-60-26-54-10-38-10-28-16Z', k) + P('M26-30C52-66 70-50 60-26 54-10 38-10 28-16Z', k) + p('M-34-30C-48-50-58-42-53-26-48-17-40-18-34-22Z', '#f6b8a4') + p('M34-30C48-50 58-42 53-26 48-17 40-18 34-22Z', '#f6b8a4');
      h += P('M-42-8C-44-52 44-52 42-8 41 12 30 22 24 34 16 46-10 46-18 34-30 20-40 12-42-8Z', k) + p('M-8-44Q0-50 8-44L4-10Q0-6-4-10Z', gelap(k, -.28)) + e(5, 24, 21, 16, '#fff1dc') + P('M-3 13Q5 7 13 13 11 21 5 21-1 21-3 13Z', '#3a2430') + wajah(eks, { jarak: 20, y: -8, ym: 29, s: 1.06, dx: 4, kulit: k, alis: f.alis });
    } else if (j === 'harimau') {
      h = E(-36, -36, 16, 15, k) + E(36, -36, 16, 15, k) + e(-36, -34, 8, 7, '#5b3322') + e(36, -34, 8, 7, '#5b3322') + P('M-52-4C-54-58 54-58 52-4 52 30 28 46 0 46S-52 30-52-4Z', k);
      h += p('M-4-46h8l-2 22h-4ZM-20-43l8-1 2 16-4 1ZM20-43l-8-1-2 16 4 1ZM-52-8l18 5-1 5-17-2ZM-51 8l16 1-2 5-13 2ZM52-8l-18 5 1 5 17-2ZM51 8l-16 1 2 5 13 2Z', '#3a2418') + e(-6, 24, 16, 13, '#fff6e6') + e(16, 24, 16, 13, '#fff6e6') + P('M-4 10H14L5 19Z', '#e8697b') + wajah(eks, { jarak: 20, y: -4, ym: 30, s: 1.05, dx: 5, kulit: k, alis: '#3a2418' }) + gr('M-30 22l-20-4M-30 28l-20 3M40 22l20-4M40 28l20 3', 2.4);
    } else if (j === 'kelinci') {
      h = P('M-22-34C-40-84-34-108-20-106-6-104-6-70-8-38Z', k) + P('M22-34C40-84 34-108 20-106 6-104 6-70 8-38Z', k) + p('M-19-44C-30-80-26-98-20-97-12-96-12-68-13-44Z', '#ffc2cc') + p('M19-44C30-80 26-98 20-97 12-96 12-68 13-44Z', '#ffc2cc') + P('M-46-2C-48-50 48-50 46-2 45 28 24 42 0 42S-45 28-46-2Z', k) + e(-5, 22, 13, 10, '#fff') + e(13, 22, 13, 10, '#fff') + P('M-1 10H9L4 17Z', '#ff8fa0') + wajah(eks, { jarak: 19, y: -4, ym: 27, s: 1, dx: 4, kulit: k, alis: f.alis });
    } else if (j === 'monyet') {
      h = E(-48, -4, 16, 18, k) + E(48, -4, 16, 18, k) + e(-48, -3, 9, 11, '#f7d3ae') + e(48, -3, 9, 11, '#f7d3ae') + P('M-48-6C-50-56 50-56 48-6 47 28 26 44 0 44S-47 28-48-6Z', k) + p('M3-20C-10-40-40-34-36-8-34 4-34 8-32 18-26 38 34 38 40 18 41 6 42 4 43-8 46-34 16-40 3-20Z', '#f7d3ae') + wajah(eks, { jarak: 17, y: -4, ym: 23, s: 1, dx: 4, kulit: '#f7d3ae', alis: gelap(k, -.4) }) + gr('M0 9l0 3M8 9l0 3', 3) + gr('M-4-40q0-16 11-17', 5, k);
    } else if (j === 'gajah') {
      h = P('M-34-30C-88-60-104 6-78 30-62 42-46 26-36 12Z', k) + P('M34-30C88-60 104 6 78 30 62 42 46 26 36 12Z', k) + p('M-42-20C-76-40-88 2-70 20-60 26-48 14-42 4Z', '#f3b6bf') + p('M42-20C76-40 88 2 70 20 60 26 48 14 42 4Z', '#f3b6bf') + P('M-44-10C-44-56 44-56 44-10 44 16 32 30 20 32 22 48 24 60 34 62 40 63 42 56 48 60 52 70 42 78 30 76 10 74 0 56-2 34-26 32-44 18-44-10Z', k) + gr('M4 44q8 2 15-2M8 55q7 2 14-2', 2.8, gelap(k, -.28)) + wajah(eks, { jarak: 21, y: -12, ym: 18, s: 1, dx: 2, dm: -16, kulit: k, alis: gelap(k, -.45) });
    } else if (j === 'kura') {
      h = P('M-34-4C-36-46 36-46 34-4 34 24 18 36 0 36S-34 24-34-4Z', k) + wajah(eks, { jarak: 15, y: -8, ym: 15, s: .98, dx: 4, kulit: k, alis: gelap(k, -.42) }) + gr('M1 3v2M8 3v2', 2.8);
    } else if (j === 'buaya') {
      h = P('M-40-8C-44-40-20-48-6-40 4-54 26-50 26-32 60-34 104-24 110-6 114 8 104 16 92 16L10 24C-20 34-38 20-40-8Z', k) + E(2, -38, 13, 13, '#fff') + E(24, -34, 12, 12, '#fff');
      var mt = { senang: 'senyum', tawa: 'senyum', licik: 'licik', marah: 'licik', kaget: 'kaget', takut: 'kaget', sedih: 'sedih', nangis: 'sedih', kesal: 'licik' }[eks] || 'biasa';
      h += e(mt === 'licik' ? 7 : 5, -36, mt === 'kaget' ? 3.5 : 5.5, mt === 'kaget' ? 3.5 : 6.5, G) + e(mt === 'licik' ? 28 : 27, -32, mt === 'kaget' ? 3.5 : 5, mt === 'kaget' ? 3.500 : 6, G);
      if (mt === 'licik') h += gr('M-12-48L16-40M14-46L37-38', 5, gelap(k, -.4)); if (mt === 'sedih') h += gr('M-10-40L10-52M16-46L36-44', 5, gelap(k, -.4));
      h += (/kaget|takut|tawa|marah|teriak/.test(eks) ? P('M8 0C40 6 80 2 108-2 112 24 92 36 60 34 30 34 8 24 8 0Z', '#7a1c30') + e(62, 24, 26, 8, '#ff7f8f') + p('M16 3l6 11 6-10M36 5l6 11 6-11M57 5l6 11 6-12M78 3l6 10 6-12', '#fff', { stroke: G, 'stroke-width': 2 }) : gr(mt === 'sedih' ? 'M22 8C50 0 84 0 104 8' : 'M20 2C50 12 84 8 106-2', T + .4) + p(mt === 'sedih' ? 'M36 4l5 9 5-10M58 2l5 9 5-9M80 3l5 9 5-8' : 'M36 6l5 10 6-9M58 8l5 9 6-10M80 6l5 9 6-11', '#fff', { stroke: G, 'stroke-width': 2.2, 'stroke-linejoin': 'round' })) + e(98, -10, 3.4, 2.4, G) + e(88, -13, 3, 2.2, G);
    } else if (j === 'kucing') {
      h = P('M-44-14L-46-58Q-44-64-38-60L-10-40Z', k) + P('M44-14L46-58Q44-64 38-60L10-40Z', k) + p('M-38-26L-39-50-20-38Z', '#ffb7a8') + p('M38-26L39-50 20-38Z', '#ffb7a8') + P('M-52-2C-54-50 54-50 52-2 52 28 28 42 0 42S-52 28-52-2Z', k) + p('M-3.500-42h7l-1.500 17h-4ZM-19-39l7-2 2 14-4 1ZM19-39l-7-2-2 14 4 1ZM-52-4l16 4-1 4-15-2ZM-50 10l14 0-1 4-12 2ZM52-4l-16 4 1 4 15-2ZM50 10l-14 0 1 4 12 2Z', gelap(k, -.27)) + e(-6, 22, 14, 11, '#fff4e2') + e(14, 22, 14, 11, '#fff4e2') + P('M-1 11H9L4 17Z', '#f07c86') + wajah(eks, { jarak: 21, y: -4, ym: 27, s: 1.04, dx: 4, kulit: k, alis: /marah|kesal|licik|sedih|nangis|takut|bingung|pikir|semangat|teriak/.test(eks) ? gelap(k, -.45) : '' }) + gr('M-30 20l-19-4M-30 26l-19 3M38 20l19-4M38 26l19 3', 2.4);
    } else if (j === 'ayam') {
      h = P('M-10-34C-18-56-2-58 0-46 4-62 18-58 14-44 26-52 32-40 20-32Z', '#e2332d') + P('M-32 0C-34-42 34-42 34 0 34 24 20 34 2 34S-32 24-32 0Z', k) + P('M22-6L52 4 22 14Z', '#f6a821') + P('M22 16q12 6 4 20-12-2-10-16Z', '#e2332d') + mata((EKS[eks] || EKS.biasa).m, 8, -8, 1, 1, k);
    } else if (j === 'burung') {
      h = P('M-34 0C-36-44 36-44 34 0 34 24 20 34 0 34S-34 24-34 0Z', k) + P('M20-4L50 4 20 12Z', '#f6a821') + mata((EKS[eks] || EKS.biasa).m, 6, -8, 1, 1, k) + gr('M-6-36q-4-14 6-18M2-37q4-10 12-10', 4, k);
    }
    return h;
  }
  var HEWAN = {
    kancil: { w: '#b8763c', perut: '#fff1dc', ekor: 'pendek' }, harimau: { w: '#f29a3a', perut: '#fff1dc', ekor: 'loreng' }, kelinci: { w: '#f3eee9', perut: '#ffffff', ekor: 'bulat' }, monyet: { w: '#8a5a38', perut: '#f7d3ae', ekor: 'panjang' }, gajah: { w: '#9fb1c4', perut: '#c9d5e0', ekor: 'pendek' },
    kura: { w: '#8ccf6a', perut: '#f3e3a4', ekor: '' }, buaya: { w: '#5da34c', perut: '#e6eda4', ekor: 'buaya' }, kucing: { w: '#f49b3f', perut: '#fff4e2', ekor: 'kucing' }, ayam: { w: '#fbf6ea', perut: '#fff', ekor: 'ayam' }, burung: { w: '#4aa8e0', perut: '#dff1fb', ekor: 'burung' }
  };
  function hewan(j, o) {
    var H = HEWAN[j], U = UKUR.anak, ps = POSE[o.pose] || POSE.berdiri, w = o.warna || H.w, h = '', opsi = { kulit: w, warna: '', jari: ps.jari };
    if (j === 'kucing' && KUCING[o.pose]) return KUCING[o.pose](o, w);
    if (j === 'ayam' || j === 'burung') {
      h = P('M-34-46C-58-66-64-50-58-42-70-42-66-28-56-28-60-16-46-14-36-24Z', gelap(w, j === 'ayam' ? -.55 : -.18)) + gr('M-8-10V-2M-8-2h10M10-10V-2M10-2h10', 4.4, '#e58a12') + P('M-42-40C-44-70 34-78 38-40 38-14 20-6 0-6S-40-14-42-40Z', w) + P('M-16-44C6-52 14-34 4-24-6-16-20-22-24-34Z', gelap(w, -.12)) + g(kepalaHewan(j, o.eks, w), 'translate(20 -78)');
      return { s: h, t: -128, kx: 20, ky: -78 };
    }
    var ek = { pendek: P('M-30-72q-16-8-20 4 6 12 20 6Z', w), loreng: lengan('M-28-74C-66-60-74-96-62-118', 11, w) + gr('M-62-100l12 0M-66-112l12-2M-54-82l5-9', 5, '#3a2418'), bulat: E(-32, -72, 12, 12, '#fff'), panjang: lengan('M-28-72C-72-50-92-92-70-112-56-122-50-104-60-100', 8, w), buaya: P('M-24-92C-58-84-82-52-104-8-70-14-42-26-22-58Z', w) + p('M-44-79l-3-13 13 6M-63-60l-7-11 14 1M-80-37l-9-8 14-3', gelap(w, -.3)), kucing: lengan('M-28-74C-70-62-78-100-64-124', 11, w) }[H.ekor] || '';
    var ka = buatLengan(U, 1, ps.ka, opsi), ki = buatLengan(U, -1, ps.ki, { kulit: w, warna: '' });
    h += ek + (j === 'kura' ? E(-4, -92, 48, 46, '#7a9a3c') + E(-4, -92, 40, 38, '#a7bf55') : '');
    var hk = kaki(U, ps.kaki, { kulit: w, bawah: w, celana: 'panjang', sepatu: j === 'kancil' ? '#3d2a22' : gelap(w, .12) }); h += hk;
    var nk = naik(U, ps.ki), na = naik(U, ps.ka); if (!ps.depan && !nk) h += ki.s;
    h += P('M-28-112Q-28-126-12-126H12Q28-126 28-112L34-60Q0-50-34-60Z', o.baju || w) + (o.baju ? '' : p('M-17-116Q0-124 17-116 24-84 21-62 0-56-21-62-24-84-17-116Z', H.perut)); if (j === 'kura') h += gr('M-19-100H19M-22-82H22M0-117V-60', 2.6, gelap(H.perut, -.25));
    if (!ps.depan && !na) h += ka.s;
    var kx = j === 'buaya' ? -14 : 0, ky = j === 'kura' ? -160 : j === 'buaya' ? -146 : -166, sk = j === 'buaya' || j === 'gajah' ? 1 : 1.1; h += g(kepalaHewan(j, o.eks, w), 'translate(' + kx + ' ' + ky + ') scale(' + sk + ')' + (o.miring ? ' rotate(' + o.miring + ')' : ''));
    if (ps.depan) h += ki.s + ka.s; else h += (nk ? ki.s : '') + (na ? ka.s : '');
    var barang = o.pegang || (ps.hp ? 'hp' : ''); if (barang) h += benda(barang, ps.depan && !ps.hp ? (ka.t[0] + ki.t[0]) / 2 : ka.t[0], ka.t[1], .8, { diTangan: 1 });
    var tr = ps.kaki === 'duduk' ? -U.bw - 25 : 0; if (tr) h = g(h, 'translate(0 ' + tr + ')');
    return { s: h, t: ky - (j === 'kelinci' ? 118 : j === 'gajah' ? 56 : 68) + tr, kx: kx, ky: ky + tr };
  }
  /* kucing berkaki empat */
  var garisKucing = function (w) { return gelap(w, -.27); };
  var KUCING = {
    duduk: function (o, w) { var s = garisKucing(w); return { s: lengan('M30-16C74-4 84-40 64-56', 13, w) + gr('M72-30l10-4M70-46l10 2', 5, s) + P('M-34-6C-42-50-26-96 0-96S42-50 34-6Q0 4-34-6Z', w) + p('M-14-78Q0-88 14-78 22-40 12-6-12-6-14-12-22-44-14-78Z', '#fff4e2') + p('M-37-40l14 3-1 5-14-2ZM-38-24l14 1-1 5-13 1ZM37-40l-14 3 1 5 14-2ZM38-24l-14 1 1 5 13 1Z', s) + E(-15, -4, 14, 9, w) + E(17, -4, 14, 9, w) + gr('M-18-1v3M-12-1v3M14-1v3M20-1v3', 2.4) + g(kepalaHewan('kucing', o.eks, w), 'translate(0 -118)' + (o.miring ? ' rotate(' + o.miring + ')' : '')), t: -186, kx: 0, ky: -118 }; },
    jalan: function (o, w) { var s = garisKucing(w); return { s: lengan('M-62-62C-96-70-100-106-84-122', 13, w) + gr('M-97-92l12-3M-94-108l11 3', 5, s) + lengan('M-46-38L-58-6', 14, gelap(w, -.12)) + lengan('M34-38L46-6', 14, gelap(w, -.12)) + P('M-68-52C-70-82-30-84 6-80 48-76 58-58 54-40 50-22 10-24-20-24-52-24-66-30-68-52Z', w) + p('M-44-81l8 0 1 20-6 0ZM-24-82l8 0 0 20-6 0ZM-4-81l8 1-1 19-6 0Z', s) + lengan('M-50-36L-40-6', 14, w) + lengan('M28-36L22-6', 14, w) + E(-37, -4, 11, 7, w) + E(25, -4, 11, 7, w) + g(kepalaHewan('kucing', o.eks, w), 'translate(58 -88) scale(.92)' + (o.miring ? ' rotate(' + o.miring + ')' : '')), t: -152, kx: 58, ky: -88 }; },
    lompat: function (o, w) { var s = garisKucing(w), b = lengan('M-62-62C-100-50-112-74-108-92', 13, w) + lengan('M-50-44L-84-18', 14, gelap(w, -.12)) + lengan('M34-50L76-34', 14, gelap(w, -.12)) + P('M-68-52C-70-82-30-84 6-80 48-76 58-58 54-40 50-22 10-24-20-24-52-24-66-30-68-52Z', w) + p('M-44-81l8 0 1 20-6 0ZM-24-82l8 0 0 20-6 0ZM-4-81l8 1-1 19-6 0Z', s) + lengan('M-46-40L-70-6', 14, w) + lengan('M36-44L82-50', 14, w) + g(kepalaHewan('kucing', o.eks, w), 'translate(58 -86) scale(.92) rotate(10)'); return { s: g(b, 'rotate(-16)'), t: -170, kx: 40, ky: -96 }; },
    rebah: function (o, w) { var s = garisKucing(w); return { s: P('M-74-6C-84-52-40-66 0-64S78-52 72-6Q0 2-74-6Z', w) + p('M-50-59l9-3 4 18-6 2ZM-28-64l9-1 1 19-6 0Z', s) + lengan('M-70-12C-96-10-100 2-60-2', 11, w) + E(8, -6, 14, 8, w) + E(44, -6, 14, 8, w) + g(kepalaHewan('kucing', o.eks, w), 'translate(30 -62) scale(.94)' + (o.miring ? ' rotate(' + o.miring + ')' : '')), t: -128, kx: 30, ky: -62 }; },
    tidur: function (o, w) { var s = garisKucing(w); return { s: P('M-72-8C-84-60-34-72 6-68S80-46 70-8Q0 4-72-8Z', w) + p('M-44-62l9-4 5 18-6 3ZM-20-69l9-1 2 19-6 0ZM6-68l9 2-2 18-6-1Z', s) + lengan('M66-14C40 6-10 2-36-8', 13, w) + gr('M8-6l2 8M-10-8l2 8', 5, s) + g(kepalaHewan('kucing', 'tidur', w), 'translate(-26 -34) scale(.86) rotate(-8)') + '<g fill="' + G + '" font-family="Bangers" font-size="26"><text x="18" y="-84">z</text><text x="36" y="-102" font-size="34">z</text></g>', t: -118, kx: -26, ky: -34 }; }
  };
  function siput(o) { return { s: P('M-52-4C-56-18-20-20-8-18 24-18 40-30 42-60 44-76 62-76 62-58 62-20 40-2 10-2H-46Z', '#e9c08a') + E(-4, -40, 37, 36, '#c9683c') + gr('M-4-40m4 0a5 5 0 0 1-10 0 12 12 0 0 1 24 0 19 19 0 0 1-38 0 26 26 0 0 1 52-2', 4, '#8a3f20') + lengan('M48-72L42-96', 4, '#e9c08a') + lengan('M58-72L66-94', 4, '#e9c08a') + E(42, -98, 7, 7, '#fff') + E(67, -96, 7, 7, '#fff') + e(44, -98, 3, 3.4, G) + e(69, -96, 3, 3.4, G) + g(mulut((EKS[o.eks] || EKS.biasa).u, 0, 0, .62), 'translate(56 -54)'), t: -106, kx: 54, ky: -66 }; }
  function buayaAir(o) { var k = o.warna || '#5da34c'; return { s: P('M-150 6C-146-20-110-34-70-36-30-40 10-36 34-30L34 10H-150Z', k) + p('M-120-26l8-16 10 12M-92-33l8-17 11 14M-62-36l8-17 11 15M-32-37l8-16 11 15M-4-35l8-15 10 14', gelap(k, -.3), { stroke: G, 'stroke-width': 2.6, 'stroke-linejoin': 'round' }) + g(kepalaHewan('buaya', o.eks, k), 'translate(50 -12)') + p('M-170 4q14-10 28 0t28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0V30H-170Z', '#5fb7dd') + gr('M-170 4q14-10 28 0t28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0', 4, '#e9f8ff'), t: -78, kx: 60, ky: -34 }; }

  /* ---------- tokoh siap pakai ---------- */
  var TOKOH = {
    bimo: { n: 'Bimo', f: function (o) { return manusia(ambil({ u: 'anak', rambut: 'jambul', wRambut: '#2b2233', baju: { warna: '#e8503a', jenis: 'garis', motif: '#ffd9a8' }, bawah: '#2f4a7a', celana: 'pendek', sepatu: '#f2f2f2', kaus: 1 }, o)); } },
    naya: { n: 'Naya', f: function (o) { return manusia(ambil({ u: 'anak', rambut: 'kuncir', wRambut: '#3a2430', pita: '#ffcb45', baju: { warna: '#7b62d6', gambar: 'bintang' }, bawah: '#f0a04a', celana: 'rok', sepatu: '#e8503a', kaus: 1 }, o)); } },
    raka: { n: 'Raka', f: function (o) { return manusia(ambil({ u: 'anak', kulit: '#c98556', rambut: 'keriting', wRambut: '#241c26', baju: { warna: '#2f9d74', gambar: 'garisdada', motif: '#fff3c4' }, bawah: '#5a4630', celana: 'pendek', sepatu: '#3d62b0', kaus: 1, kacamata: '#24304f' }, o)); } },
    salma: { n: 'Salma', f: function (o) { return manusia(ambil({ u: 'anak', rambut: 'jilbab', wJilbab: '#f2a6b8', baju: { warna: '#fbe7ec', lengan: 'panjang', gambar: 'hati' }, bawah: '#8d5fa8', celana: 'rok', sepatu: '#6b4a86', kaus: 1 }, o)); } },
    ibu: { n: 'Ibu', f: function (o) { return manusia(ambil({ u: 'dewasa', rambut: 'jilbab', wJilbab: '#3f8f8a', baju: { warna: '#c9e4d8', jenis: 'gamis', lengan: 'panjang' }, sepatu: '#7a4a3a' }, o)); } },
    ayah: { n: 'Ayah', f: function (o) { return manusia(ambil({ u: 'dewasa', kulit: '#e2a273', rambut: 'pendek', wRambut: '#2a2230', baju: { warna: '#3f6fb5', jenis: 'kemeja' }, bawah: '#4b4452', kumis: '#2a2230', sepatu: '#5a3a28' }, o)); } },
    kakek: { n: 'Kakek', f: function (o) { return manusia(ambil({ u: 'dewasa', kulit: '#e0a57c', rambut: 'peci', wRambut: '#e9e6ea', jenggot: '#f2f0f2', baju: { warna: '#6e3a22', jenis: 'batik', motif: '#f1d48f' }, bawah: '#39405c', sepatu: '#4a3020', kacamata: '#3a3340' }, o)); } },
    nenek: { n: 'Nenek', f: function (o) { return manusia(ambil({ u: 'dewasa', kulit: '#eab38a', rambut: 'sanggul', wRambut: '#cfc9d4', baju: { warna: '#a34d6e', jenis: 'batik', motif: '#f7d9b0', lengan: 'panjang' }, bawah: '#5a3a5c', sepatu: '#4a3020', kacamata: '#5a3a4a' }, o)); } },
    guru: { n: 'Bu Guru', f: function (o) { return manusia(ambil({ u: 'dewasa', rambut: 'bob', wRambut: '#2f2430', baju: { warna: '#8a5a2b', jenis: 'batik', motif: '#f5dda6', lengan: 'panjang' }, bawah: '#33304a', celana: 'rok', sepatu: '#2b2536', kacamata: '#7a2c3c' }, o)); } },
    kakak: { n: 'Kakak', f: function (o) { return manusia(ambil({ u: 'remaja', rambut: 'ekor', wRambut: '#4a2c22', baju: { warna: '#2fa3b8' }, bawah: '#3d4f86', sepatu: '#fff' }, o)); } },
    abang: { n: 'Abang', f: function (o) { return manusia(ambil({ u: 'remaja', kulit: '#d79465', rambut: 'pendek', wRambut: '#221c28', baju: { warna: '#f2b632', gambar: 'garisdada', motif: '#fff' }, bawah: '#3a3f52', sepatu: '#e8503a' }, o)); } },
    anaksd: { n: 'Anak SD putra', f: function (o) { return manusia(ambil({ u: 'anak', kulit: '#dc9c6c', rambut: 'topi', wTopi: '#c8232c', baju: { warna: '#ffffff', jenis: 'seragam', dasi: '#c8232c' }, bawah: '#b51f2a', celana: 'pendek', sepatu: '#23202f', kaus: 1, tas: '#2f6fd0' }, o)); } },
    putrisd: { n: 'Anak SD putri', f: function (o) { return manusia(ambil({ u: 'anak', rambut: 'bob', wRambut: '#2b2233', baju: { warna: '#ffffff', jenis: 'seragam', dasi: '#c8232c' }, bawah: '#b51f2a', celana: 'rok', sepatu: '#23202f', kaus: 1, tas: '#e8678a' }, o)); } },
    pedagang: { n: 'Pedagang', f: function (o) { return manusia(ambil({ u: 'dewasa', kulit: '#cf8d5d', rambut: 'topi', wTopi: '#2f7d4f', baju: { warna: '#f4efe4', celemek: '#2f7d4f' }, bawah: '#4b4452', kumis: '#241c26', sepatu: '#5a3a28' }, o)); } },
    penipu: { n: 'Penipu', f: function (o) { return manusia(ambil({ u: 'dewasa', kulit: '#d9b08c', rambut: 'pendek', wRambut: '#15121c', baju: { warna: '#2b2a3c', lengan: 'panjang' }, bawah: '#1d1c29', sepatu: '#15121c', kacamata: '#0d0c14', hitam: 1 }, o)); } }
  };
  Object.keys(HEWAN).forEach(function (k) { TOKOH[k] = { n: { kancil: 'Kancil', harimau: 'Harimau', kelinci: 'Kelinci', monyet: 'Monyet', gajah: 'Gajah', kura: 'Kura-kura', buaya: 'Buaya', kucing: 'Oyen (kucing)', ayam: 'Ayam', burung: 'Burung' }[k], hewan: 1, f: function (o) { return hewan(k, o); } }; });
  TOKOH.siput = { n: 'Siput', hewan: 1, f: siput }; TOKOH.buayaair = { n: 'Buaya di air', hewan: 1, f: buayaAir };
  function ambil(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (b[k] !== undefined) o[k] = b[k]; }); return o; }
  /* ---------- benda ---------- */
  var BENDA = {
    hp: function () { return P('M-13-24Q-13-29-8-29H8Q13-29 13-24V20Q13 25 8 25H-8Q-13 25-13 20Z', '#2a2740') + kt(-9, -23, 18, 40, '#bfe7ff', { rx: 2 }); },
    buku: function () { return P('M0-14Q-18-24-34-16V14Q-18 6 0 16 18 6 34 14V-16Q18-24 0-14Z', '#3f6fb5') + p('M0-10Q-16-19-30-12V9Q-16 2 0 11 16 2 30 9V-12Q16-19 0-10Z', '#fff') + gr('M0-12V12M-24-6q9-3 18 1M-24 1q9-3 18 1M24-6q-9-3-18 1M24 1q-9-3-18 1', 2.2); },
    bola: function () { return E(0, 0, 21, 21, '#fff') + p('M0-9L9-3 5.500 7H-5.500L-9-3Z', G) + gr('M0-9V-20M9-3L19-7M5.500 7L12 17M-5.500 7L-12 17M-9-3L-19-7', 3); },
    timun: function () { return P('M-34 8C-40-6-28-16-14-14 6-12 22-20 32-14 42-6 36 10 22 12 2 14-26 22-34 8Z', '#5fae4a') + gr('M-24 2C-10-6 8-2 26-8', 3, '#a9dc8c'); },
    ikan: function () { return P('M-30 0C-16-20 16-20 28-2L44-14V14L28 2C16 20-16 20-30 0Z', '#6fb6d8') + e(-16, -4, 3.4, 3.8, G) + gr('M-6-8q6 8 0 16M6-9q5 9 0 18', 2.8, '#3f86ad'); },
    ikangoreng: function () { return E(0, 10, 44, 12, '#fff') + e(0, 9, 33, 7, '#e4ecf4') + P('M-26 2C-14-14 12-14 24 0L36-9V11L24 4C12 16-14 14-26 2Z', '#d98b3a') + e(-15, -1, 3, 3, G) + gr('M-4-5q5 6 0 12M8-5q4 6 0 11', 2.6, '#8a4c18'); },
    kardus: function () { return P('M-40-30H40V34H-40Z', '#d9a566') + P('M-40-30L-54-44H-6L0-30ZM40-30L54-44H6L0-30Z', '#e9bf86') + kt(-7, -28, 14, 60, '#c08a48') + gr('M-40-30H40V34H-40Z', T); },
    sampah: function () { return P('M-18-10L-6-20 8-12 20-16 18 4 22 14 4 12-10 18-20 8Z', '#e6e9f2') + gr('M-8-10L2-2 12-8M-10 6L4 2', 2.6, '#9aa2b8'); },
    botol: function () { return P('M-6-34H6V-24Q14-20 14-10V26Q14 32 8 32H-8Q-14 32-14 26V-10Q-14-20-6-24Z', '#a9ddf5') + kt(-14, -4, 28, 14, '#3f8fd0') + kt(-7, -38, 14, 8, '#e8503a', { rx: 2, stroke: G, 'stroke-width': 3 }); },
    tongsampah: function () { return P('M-30-52H30L24 34H-24Z', '#3fa36b') + P('M-36-62H36V-50H-36Z', '#2f8453') + P('M-10-62Q-10-72 0-72T10-62', 'none') + gr('M-13-40l3 62M13-40l-3 62M0-40v62', 4, '#2f8453'); },
    sapu: function () { return lengan('M0-90V6', 6, '#c98a4a') + P('M-22 40L-10 2H10L22 40Q0 48-22 40Z', '#f0c24a') + gr('M-10 14L-14 38M0 12V42M10 14L14 38', 2.8, '#b98818'); },
    payung: function () { return gr('M0-30V44Q0 56 11 54', 7, G) + gr('M0-30V44Q0 56 11 54', 3, '#8a5a38') + P('M-60-22C-54-72 54-72 60-22Q45-34 30-22 15-34 0-22-15-34-30-22-45-34-60-22Z', '#e8503a') + gr('M-30-22Q-22-56 0-61 22-56 30-22', 3, '#fff'); },
    celengan: function () { return E(-28, 20, 7, 11, '#f58ba4') + E(20, 20, 7, 11, '#f58ba4') + P('M-46 0C-46-32 32-38 42-6 52-4 52 10 42 12 32 32-46 34-46 0Z', '#ffa9bd') + P('M10-26L22-42 30-20Z', '#f58ba4') + E(46, 4, 9, 11, '#ffc6d3') + e(43, 3, 2, 3, G) + e(49, 3, 2, 3, G) + e(28, -8, 3.6, 4.4, G) + gr('M-16-27H2', 5) + gr('M-46-2q-14-8-8-16', 4.6, '#f58ba4'); },
    koin: function () { return E(0, 0, 15, 15, '#ffcf3a') + '<text y="5.500" text-anchor="middle" font-family="Bangers" font-size="15" fill="#a06a04">Rp</text>'; },
    laptop: function () { return P('M-38-44H38V8H-38Z', '#3a3f5c') + kt(-32, -38, 64, 40, '#c6ecff') + P('M-48 8H48L42 20H-42Z', '#9aa4bd'); },
    kue: function () { return P('M-34-6H34V22Q0 30-34 22Z', '#fff1d6') + P('M-36-10Q0-22 36-10 36 4 26 2 22 10 14 3 6 12-2 4-10 12-18 3-28 9-36-10Z', '#ff8fa8') + gr('M0-14V-32', 5, '#5fb0e8') + p('M0-46q9 9 0 15-9-6 0-15Z', '#ffb52e', { stroke: G, 'stroke-width': 2.4 }); },
    piring: function () { return E(0, 4, 44, 12, '#fff') + e(0, 3, 30, 7, '#dfe7f0') + P('M-22-2C-20-24 20-26 24-2 10 6-12 6-22-2Z', '#fff') + e(-6, -12, 3, 2, '#e0d6c2') + e(8, -14, 3, 2, '#e0d6c2'); },
    pohonkecil: function () { return lengan('M0 30V-4', 5, '#8a5a38') + P('M0-6C-22-8-30-26-22-36-6-36 2-22 0-6Z', '#6fbf5a') + P('M0-2C20-4 30-18 26-30 8-30 0-18 0-2Z', '#8fd073'); },
    pot: function () { return lengan('M0 4V-14', 5, '#4f9a45') + P('M0-12C-20-14-28-30-22-40-6-38 2-28 0-12Z', '#6fbf5a') + P('M0-10C18-12 26-24 24-36 8-36 0-26 0-10Z', '#8fd073') + P('M-22 2H22L16 34H-16Z', '#d9744a') + P('M-26-6H26V6H-26Z', '#e88a60'); },
    bunga: function () { return lengan('M0 40V6', 4.5, '#4f9a45') + [0, 72, 144, 216, 288].map(function (a) { return g(E(0, -13, 9, 11, '#ff9ec0'), 'rotate(' + a + ')'); }).join('') + E(0, 0, 8, 8, '#ffcf3a'); },
    tas: function () { return P('M-26-20Q-26-40 0-40T26-20V32Q26 38 20 38H-20Q-26 38-26 32Z', '#e8a03a') + P('M-18 6H18V28H-18Z', '#f4bd66') + P('M-10-40Q-10-52 0-52T10-40', 'none') + gr('M-26-12H26', 3); },
    sandal: function () { return P('M-30 0C-32-10-10-12 6-10 24-10 34-4 32 4 28 12-28 12-30 0Z', '#f3e3c0') + gr('M4-10Q14-22 22-6M4-10Q12-14 16 6', 5, '#3f7fd0'); },
    tv: function () { return P('M-58-46H58V32H-58Z', '#2a2740') + kt(-50, -38, 100, 62, '#9fd9f0', { rx: 3 }) + gr('M-30 40L-20 32M30 40L20 32', 6); },
    lampu: function () { return P('M-15 6C-28-4-26-34 0-34S28-4 15 6L11 16H-11Z', '#ffe27a') + P('M-10 16H10V26Q0 32-10 26Z', '#b9bfd0') + gr('M-34-16l-9-3M34-16l9-3M-24-38l-7-7M24-38l7-7M0-46v-10', 4, '#f0b32a'); },
    kunci: function () { return P('M-22-4H22V28Q22 34 16 34H-16Q-22 34-22 28Z', '#ffcb45') + gr('M-13-4V-14Q-13-28 0-28T13-14V-4', 6.4) + e(0, 12, 4.6, 5, G) + gr('M0 14V22', 4.4); },
    amplop: function () { return P('M-32-22H32V22H-32Z', '#fff') + gr('M-32-22L0 6 32-22', T) + E(24, -20, 10, 10, '#e2332d') + '<text x="24" y="-15" text-anchor="middle" font-family="Bangers" font-size="16" fill="#fff">1</text>'; },
    nasibungkus: function () { return P('M-28 14L-18-18Q0-30 18-18L28 14Q0 26-28 14Z', '#c99b5e') + gr('M-18-16L-4 18M18-16L4 18', 2.6, '#8a6230') + gr('M-24 2H24', 3.4, '#e2332d'); },
    mangkuk: function () { return e(-10, -11, 6, 4, '#a8683a') + e(4, -13, 6, 4, '#a8683a') + P('M-34-10H34L24 14H-24Z', '#e8503a') + '<text y="8" text-anchor="middle" font-family="Bangers" font-size="17" fill="#fff">OYEN</text>'; },
    kasur: function () { return P('M-52 6C-54-18-34-26 0-26S54-18 52 6C52 24 34 30 0 30S-52 24-52 6Z', '#8a6fd1') + e(0, 2, 36, 14, '#f4ecff') + gr('M-36 0Q0-16 36 0', 2.6, '#cbb8ee'); },
    rambutan: function () { return [[-14, 4], [12, 6], [-1, -14]].map(function (c) { return g(gr('M-15 0l-7-3M-11-10l-5-6M0-15v-8M11-10l5-6M15 0l7-3M11 10l5 6M0 15v7M-11 10l-5 6', 3, '#5f9a3a') + E(0, 0, 14, 14, '#e0402f') + e(-4, -5, 4, 3, '#f58a74'), 'translate(' + c[0] + ' ' + c[1] + ')'); }).join('') + gr('M-1-28q4-12 14-14', 4, '#6a4a2a'); },
    kuman: function () { return gr('M-22-14l-9-8M22-14l9-8M-27 4h-11M27 4h11M-16 22l-7 9M16 22l7 9M0-26v-11', 5) + E(0, 0, 27, 26, '#9fd04a') + e(-9, 9, 5, 4, '#7fb032') + e(12, -13, 4, 3, '#c9eb86') + E(-9, -4, 7, 8, '#fff') + E(9, -4, 7, 8, '#fff') + e(-7, -3, 3, 3.4, G) + e(11, -3, 3, 3.4, G) + gr('M-9 11Q1 19 11 10', 3.6); },
    keran: function () { return P('M-34-20H8Q26-20 26 0V6H8V0H-34Z', '#b9c3d6') + P('M-16-34H2V-20H-16Z', '#8f9cb5') + gr('M-22-36H8', 7) + p('M10 10h14l3 40H7Z', '#8fd3ff', { opacity: .85 }); },
    jam: function () { return E(0, 0, 26, 26, '#fff') + gr('M0-15V0L10 6', 4.4) + [0, 90, 180, 270].map(function (a) { return g(gr('M0-21v3', 3), 'rotate(' + a + ')'); }).join('') + E(-19, -23, 8, 7, '#e8503a') + E(19, -23, 8, 7, '#e8503a'); },
    ember: function () { return P('M-26-22H26L20 26H-20Z', '#4f8fe0') + E(0, -22, 26, 7, '#a9ddf5') + gr('M-26-22Q0-62 26-22', 3.6); },
    pecahan: function () { return P('M-34 20L-26-4-14 8-10 22Z', '#d9744a') + P('M-4 22L2 0 16 6 14 22Z', '#e88a60') + P('M20 22L26 2 38 20Z', '#d9744a') + lengan('M-4 8L18-14', 4, '#4f9a45') + P('M18-14C10-28 22-36 32-34 34-24 28-16 18-14Z', '#6fbf5a'); },
    hujan: function () { var o = '', a = acakan(4); for (var i = 0; i < 46; i++) { var x = a() * 900 - 450, y = a() * 380 - 190; o += gr('M' + r(x) + ' ' + r(y) + 'l-6 20', 2.6, '#7fb4e6'); } return o; },
    sepeda: function () { return E(-34, 14, 21, 21, 'none') + E(34, 14, 21, 21, 'none') + gr('M-34 14L-14-16H20L4 14H-34M-14-16L4 14M20-16L34 14M20-16l-3-12h12M-14-16l-4-9M-26-25h16', 6) + gr('M-34 14L-14-16H20L4 14H-34M-14-16L4 14M20-16L34 14', 2.6, '#e8503a'); },
    obor: function () { return lengan('M0 40V0', 7, '#8a5a38') + p('M0-34C18-14 14 4 0 4S-18-14 0-34Z', '#ff9a2e', { stroke: G, 'stroke-width': 3 }) + p('M0-16C8-6 6 1 0 1S-8-6 0-16Z', '#ffe27a'); },
    batu: function () { return P('M-34 14C-40-8-20-24 4-22 30-20 40 0 34 14Q0 22-34 14Z', '#a7adbd') + gr('M-16-6q8-8 18-6', 3, '#d3d7e2'); }
  };
  function benda(j, x, y, s, o) { o = o || {}; var f = BENDA[j]; var isi = f ? f() : ''; if (s > 1.15) isi = isi.replace(/stroke-width="([\d.]+)"/g, function (_, v) { return 'stroke-width="' + r(v / Math.pow(s, .8)) + '"'; }); return f ? g(isi, 'translate(' + r(x) + ' ' + r(y) + ')' + (o.putar ? ' rotate(' + o.putar + ')' : '') + ' scale(' + (o.balik ? -s : s) + ' ' + s + ')') : ''; }

  /* ---------- latar ---------- */
  function acakan(b) { var s = b * 9301 + 49297; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function awan(x, y, s, w) { return p('M-44 10C-58 10-58-8-42-8-42-28-14-32-6-18 4-30 30-24 28-8 46-10 48 10 32 10Z', w || '#fff', { transform: 'translate(' + r(x) + ' ' + r(y) + ') scale(' + s + ')' }); }
  function pohon(x, y, s, w) { var d = w || '#5fae5a'; return g(kt(-9, -52, 18, 54, '#9a6a44') + e(0, -98, 46, 44, d) + e(-28, -76, 30, 28, d) + e(28, -76, 30, 28, d) + e(-12, -112, 18, 14, gelap(d, .16)), 'translate(' + r(x) + ' ' + r(y) + ') scale(' + s + ')'); }
  function rumah(x, y, s, d, a) { return g(kt(-50, -62, 100, 62, d) + p('M-64-58L0-108 64-58Z', a) + kt(-14, -38, 28, 38, '#8a5a38') + kt(-42, -48, 20, 20, '#cfeaf7') + kt(22, -48, 20, 20, '#cfeaf7') + kt(-42, -39, 20, 2.6, '#fff') + kt(22, -39, 20, 2.6, '#fff'), 'translate(' + r(x) + ' ' + r(y) + ') scale(' + s + ')'); }
  function semak(x, y, s, w) { return g(e(-22, -10, 22, 18, w) + e(4, -18, 24, 24, w) + e(28, -9, 20, 17, w), 'translate(' + r(x) + ' ' + r(y) + ') scale(' + s + ')'); }
  var LATAR = {
    polos: function (W, H, w) { return kt(0, 0, W, H, w || '#ffe9b8'); },
    titik: function (W, H, w) { var d = w || '#ffd36b', id = 'tt' + (++no); return '<defs><pattern id="' + id + '" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="8" cy="8" r="3.400" fill="' + gelap(d, -.1) + '"/></pattern></defs>' + kt(0, 0, W, H, d) + kt(0, H * .4, W, H * .6, 'url(#' + id + ')'); },
    ledak: function (W, H, w) { var d = w || '#ffcf45', o = kt(0, 0, W, H, d), n = 26, cx = W / 2, cy = H * .56, R = W + H; for (var i = 0; i < n; i++) { var a = i / n * 6.2832, b = a + .11; o += p('M' + r(cx) + ' ' + r(cy) + 'L' + r(cx + Math.cos(a) * R) + ' ' + r(cy + Math.sin(a) * R) + ' ' + r(cx + Math.cos(b) * R) + ' ' + r(cy + Math.sin(b) * R) + 'Z', gelap(d, .5)); } return o; },
    laju: function (W, H, w) { var d = w || '#bfe3ff', o = kt(0, 0, W, H, d), a = acakan(7); for (var i = 0; i < 26; i++) { var y = a() * H, l = 60 + a() * W * .6; o += kt(a() * W - l * .4, y, l, 2 + a() * 5, a() > .5 ? '#fff' : gelap(d, -.14), { rx: 3 }); } return o; },
    suram: function (W, H, w) { var d = w || '#4b5170', o = kt(0, 0, W, H, d), a = acakan(3); for (var i = 0; i < 20; i++) o += kt(a() * W, 0, 3, H * (.2 + a() * .4), gelap(d, -.25)); return o; },
    langit: function (W, H) { return kt(0, 0, W, H, '#bfe8fb') + awan(W * .22, H * .2, 1.1) + awan(W * .76, H * .3, .85) + awan(W * .5, H * .62, 1.4, '#e6f7ff'); },
    kampung: function (W, H) { return kt(0, 0, W, H, '#c9edfb') + awan(W * .2, H * .14, .9) + awan(W * .74, H * .2, 1.1) + p('M0 ' + H * .52 + 'Q' + W * .25 + ' ' + H * .36 + ' ' + W * .5 + ' ' + H * .5 + 'T' + W + ' ' + H * .44 + 'V' + H + 'H0Z', '#b5dfa0') + rumah(W * .2, H * .68, 1, '#fff0d2', '#d9694a') + rumah(W * .82, H * .66, .86, '#e2f0d8', '#c65a5a') + pohon(W * .52, H * .66, .72, '#79bd68') + kt(0, H * .66, W, H * .34, '#a4d58a') + p('M' + W * .3 + ' ' + H + 'Q' + W * .44 + ' ' + H * .8 + ' ' + W * .46 + ' ' + H * .66 + 'H' + W * .54 + 'Q' + W * .58 + ' ' + H * .82 + ' ' + W * .74 + ' ' + H + 'Z', '#f1dfb4'); },
    halaman: function (W, H) { return kt(0, 0, W, H, '#c9edfb') + awan(W * .3, H * .16, 1) + pohon(W * .1, H * .72, 1.1, '#6fb863') + pohon(W * .94, H * .7, .9, '#84c674') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22].filter(function (i) { return i * 38 < W + 20; }).map(function (i) { return p('M' + (i * 38 + 4) + ' ' + H * .72 + 'V' + H * .54 + 'l13-12 13 12V' + H * .72 + 'Z', '#fff6df'); }).join('') + kt(0, H * .6, W, 7, '#eadfbe') + kt(0, H * .7, W, H * .3, '#9fd486') + semak(W * .3, H * .74, .7, '#7cc06a'); },
    sekolah: function (W, H) { return kt(0, 0, W, H, '#c9edfb') + awan(W * .16, H * .16, 1) + kt(W * .12, H * .3, W * .76, H * .42, '#fff2d6') + p('M' + W * .08 + ' ' + H * .31 + 'L' + W * .5 + ' ' + H * .1 + ' ' + W * .92 + ' ' + H * .31 + 'Z', '#cf5a44') + [.18, .3, .62, .74].map(function (k) { return kt(W * k, H * .4, W * .08, H * .14, '#bfe3f4') + kt(W * k, H * .465, W * .08, 3, '#fff'); }).join('') + kt(W * .44, H * .44, W * .12, H * .28, '#9a6238') + kt(0, H * .72, W, H * .28, '#e8d9b4') + kt(0, H * .72, W, 8, '#d9c594') + kt(W * .95, H * .12, 5, H * .62, '#a9aebf') + kt(W * .95 - 46, H * .13, 46, 15, '#e2332d') + kt(W * .95 - 46, H * .13 + 15, 46, 15, '#fff'); },
    kelas: function (W, H) { return kt(0, 0, W, H, '#fdf0d0') + kt(W * .16, H * .1, W * .68, H * .36, '#2f6b56', { stroke: '#a9743f', 'stroke-width': 9 }) + gr('M' + W * .24 + ' ' + H * .2 + 'h' + W * .2 + 'M' + W * .24 + ' ' + H * .27 + 'h' + W * .3, 4, '#dff1e8') + kt(0, H * .7, W, H * .3, '#d9b98a') + kt(0, H * .69, W, 7, '#b98f58') + kt(W * .02, H * .2, W * .1, H * .24, '#bfe3f4', { stroke: '#fff', 'stroke-width': 6 }) + kt(W * .89, H * .2, W * .09, H * .24, '#bfe3f4', { stroke: '#fff', 'stroke-width': 6 }); },
    kamar: function (W, H) { return kt(0, 0, W, H, '#d9e3fb') + kt(0, H * .72, W, H * .28, '#c89a6c') + kt(0, H * .71, W, 7, '#a87a4c') + kt(W * .1, H * .14, W * .24, H * .28, '#a9dcf2', { stroke: '#fff', 'stroke-width': 8 }) + kt(W * .215, H * .14, 6, H * .28, '#fff') + p('M' + W * .06 + ' ' + H * .1 + 'h' + W * .08 + 'q0 ' + H * .24 + ' ' + -W * .05 + ' ' + H * .34 + 'h' + -W * .03 + 'Z', '#f4a261') + p('M' + W * .38 + ' ' + H * .1 + 'h' + -W * .08 + 'q0 ' + H * .24 + ' ' + W * .05 + ' ' + H * .34 + 'h' + W * .03 + 'Z', '#f4a261') + kt(W * .62, H * .56, W * .46, H * .2, '#f7f3ea', { rx: 10 }) + kt(W * .62, H * .6, W * .46, H * .17, '#6f8fd8', { rx: 8 }) + e(W * .72, H * .57, W * .07, H * .035, '#fff') + kt(W * .7, H * .16, W * .16, H * .2, '#ffe6a6', { stroke: '#8a5a38', 'stroke-width': 5 }) + p('M' + W * .71 + ' ' + H * .35 + 'l' + W * .05 + ' ' + -H * .1 + ' ' + W * .04 + ' ' + H * .06 + ' ' + W * .025 + ' ' + -H * .03 + ' ' + W * .035 + ' ' + H * .07 + 'Z', '#7cb68a'); },
    ruangtamu: function (W, H) { return kt(0, 0, W, H, '#fbe3cf') + kt(0, H * .72, W, H * .28, '#caa07a') + kt(0, H * .71, W, 7, '#a87c55') + e(W * .5, H * .92, W * .46, H * .09, '#e8c9b0') + kt(W * .12, H * .44, W * .4, H * .24, '#5d9aa8', { rx: 14 }) + kt(W * .08, H * .54, W * .08, H * .2, '#4c8593', { rx: 10 }) + kt(W * .48, H * .54, W * .08, H * .2, '#4c8593', { rx: 10 }) + kt(W * .14, H * .58, W * .36, H * .12, '#73b0be', { rx: 8 }) + kt(W * .66, H * .16, W * .2, H * .18, '#fff', { stroke: '#8a5a38', 'stroke-width': 5 }) + e(W * .72, H * .27, 9, 9, '#f4a261') + e(W * .8, H * .27, 9, 9, '#6fb863') + g(BENDA.pot(), 'translate(' + W * .84 + ' ' + H * .64 + ') scale(1.250)').replace(/stroke="#1f1b33"/g, 'stroke="#7a5a48"'); },
    ruangtengah: function (W, H) { return LATAR.ruangtamu(W, H).replace(/<g transform="translate\([\d.]+ [\d.]+\) scale\(1\.250\)">[\s\S]*$/, ''); },
    dapur: function (W, H) { return kt(0, 0, W, H, '#fdebc3') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].filter(function (i) { return i * 62 < W; }).map(function (i) { return kt(i * 62, H * .36, 60, 30, '#fff7e4') + kt(i * 62 - 31, H * .36 + 32, 60, 30, '#fff7e4'); }).join('') + kt(0, H * .06, W * .4, H * .2, '#d98f5c', { rx: 5 }) + gr('M' + W * .2 + ' ' + H * .07 + 'V' + H * .25, 4, '#b06c3c') + kt(W * .68, H * .06, W * .32, H * .2, '#d98f5c', { rx: 5 }) + kt(0, H * .54, W, H * .22, '#c67b48') + kt(0, H * .52, W, H * .045, '#f3efe6') + kt(W * .06, H * .6, W * .2, H * .13, '#dd9763', { rx: 5 }) + kt(W * .74, H * .6, W * .2, H * .13, '#dd9763', { rx: 5 }) + kt(W * .44, H * .47, W * .14, H * .05, '#5b6076', { rx: 4 }) + kt(W * .47, H * .42, W * .08, H * .05, '#e2574a', { rx: 6 }) + kt(0, H * .76, W, H * .24, '#e2c69b'); },
    meja: function (W, H) { return LATAR.ruangtamu(W, H) + kt(-5, H * .74, W + 10, H * .05, '#a9693a', { stroke: G, 'stroke-width': T }) + kt(-5, H * .79, W + 10, H * .3, '#c27f4a', { stroke: G, 'stroke-width': T }); },
    hutan: function (W, H) { var o = kt(0, 0, W, H, '#d5efc4') + e(W * .5, H * .3, W * .6, H * .4, '#e6f7d6'); [[.04, .62, 1.25], [.28, .56, .95], [.52, .55, .85], [.76, .57, 1], [.97, .62, 1.3]].forEach(function (k, i) { o += pohon(W * k[0], H * k[1], k[2], i % 2 ? '#8dc97c' : '#74b868'); }); return o + kt(0, H * .62, W, H * .38, '#93c973') + p('M0 ' + H * .62 + 'q' + W * .12 + ' -16 ' + W * .25 + ' 0t' + W * .25 + ' 0 ' + W * .25 + ' 0 ' + W * .25 + ' 0v14H0Z', '#93c973') + semak(W * .1, H * .7, .9, '#5fa551') + semak(W * .92, H * .72, 1, '#5fa551'); },
    sungai: function (W, H) { var o = kt(0, 0, W, H, '#cdeefb') + awan(W * .24, H * .14, .9) + awan(W * .8, H * .1, .7) + p('M0 ' + H * .42 + 'Q' + W * .3 + ' ' + H * .28 + ' ' + W * .6 + ' ' + H * .4 + 'T' + W + ' ' + H * .34 + 'V' + H * .6 + 'H0Z', '#9ed186') + pohon(W * .12, H * .46, .7) + pohon(W * .86, H * .43, .66, '#7fc06d') + kt(0, H * .52, W, H * .48, '#5fb7dd'); var a = acakan(5); for (var i = 0; i < 14; i++) { var x = a() * W, y = H * (.57 + a() * .4); o += gr('M' + r(x) + ' ' + r(y) + 'q10-7 20 0t20 0', 3.4, '#a7dcf2'); } return o; },
    tepisungai: function (W, H) { return LATAR.sungai(W, H) + p('M0 ' + H * .74 + 'Q' + W * .3 + ' ' + H * .68 + ' ' + W * .62 + ' ' + H * .78 + 'T' + W + ' ' + H * .8 + 'V' + H + 'H0Z', '#8cc66f') + semak(W * .06, H * .78, .8, '#63aa54'); },
    sawah: function (W, H) { return kt(0, 0, W, H, '#cdeefb') + awan(W * .3, H * .14, 1) + p('M' + W * .1 + ' ' + H * .5 + 'L' + W * .36 + ' ' + H * .18 + ' ' + W * .62 + ' ' + H * .5 + 'Z', '#8fb7c9') + p('M' + W * .46 + ' ' + H * .5 + 'L' + W * .74 + ' ' + H * .24 + ' ' + W * 1.04 + ' ' + H * .5 + 'Z', '#a6c9d6') + kt(0, H * .48, W, H * .52, '#a8d873') + [.56, .66, .78, .92].map(function (k, i) { return p('M0 ' + H * k + 'Q' + W * .5 + ' ' + H * (k - .05) + ' ' + W + ' ' + H * k + 'v8Q' + W * .5 + ' ' + (H * (k - .05) + 8) + ' 0 ' + (H * k + 8) + 'Z', i % 2 ? '#7fbf52' : '#8bcb5c'); }).join(''); },
    pantai: function (W, H) { return kt(0, 0, W, H, '#c3ecfb') + e(W * .8, H * .16, 34, 34, '#ffe27a') + awan(W * .26, H * .16, 1) + kt(0, H * .44, W, H * .3, '#4fb3dc') + p('M0 ' + H * .7 + 'q' + W * .1 + ' -14 ' + W * .2 + ' 0t' + W * .2 + ' 0 ' + W * .2 + ' 0 ' + W * .2 + ' 0 ' + W * .2 + ' 0V' + H + 'H0Z', '#fff') + p('M0 ' + H * .73 + 'q' + W * .1 + ' -14 ' + W * .2 + ' 0t' + W * .2 + ' 0 ' + W * .2 + ' 0 ' + W * .2 + ' 0 ' + W * .2 + ' 0V' + H + 'H0Z', '#f6e0a8'); },
    lapangan: function (W, H) { return kt(0, 0, W, H, '#c9edfb') + awan(W * .2, H * .16, 1) + awan(W * .7, H * .12, .8) + pohon(W * .06, H * .56, .8) + pohon(W * .95, H * .56, .8) + kt(0, H * .54, W, H * .46, '#8fd070') + [0, 1, 2, 3].map(function (i) { return kt(W * i / 4 + (i % 2 ? 0 : 0), H * .54, W / 8, H * .46, '#9bd97c'); }).join('') + gr('M' + W * .34 + ' ' + H * .56 + 'V' + H * .3 + 'H' + W * .66 + 'V' + H * .56, 7, '#fff'); },
    jalan: function (W, H) { return kt(0, 0, W, H, '#cfeaf7') + [[0, .22, .2, '#f4c7a1'], [.17, .12, .18, '#bcd3ea'], [.38, .26, .2, '#f1dda0'], [.6, .1, .17, '#e5b3b0'], [.79, .22, .24, '#c4dcb6']].map(function (k) { var o = kt(W * k[0], H * k[1], W * k[2], H * (.66 - k[1]), k[3]); for (var y = k[1] + .05; y < .54; y += .11) o += kt(W * (k[0] + k[2] * .16), H * y, W * k[2] * .24, H * .055, '#fff', { opacity: .75 }) + kt(W * (k[0] + k[2] * .6), H * y, W * k[2] * .24, H * .055, '#fff', { opacity: .75 }); return o; }).join('') + kt(0, H * .64, W, H * .08, '#d9d6cf') + kt(0, H * .72, W, H * .28, '#7d8296') + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return kt(i * 130 + 20, H * .85, 70, 7, '#fff'); }).join(''); },
    warung: function (W, H) { return kt(0, 0, W, H, '#cfeaf7') + kt(W * .06, H * .22, W * .88, H * .56, '#f3d9a6') + [.12, .34, .56, .76].map(function (k, i) { return kt(W * k, H * .34, W * .14, H * .05, ['#e8503a', '#3f8fd0', '#f2b632', '#5fae5a'][i], { rx: 4 }) + kt(W * k, H * .42, W * .14, H * .05, ['#5fae5a', '#f2b632', '#3f8fd0', '#e8503a'][i], { rx: 4 }); }).join('') + kt(W * .08, H * .4, W * .84, 5, '#b98852') + kt(W * .08, H * .48, W * .84, 5, '#b98852') + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return p('M' + r(W * (.02 + i * .12)) + ' ' + H * .1 + 'h' + r(W * .12) + 'v' + H * .13 + 'q' + r(-W * .06) + ' ' + H * .06 + ' ' + r(-W * .12) + ' 0Z', i % 2 ? '#fff' : '#e2574a'); }).join('') + kt(0, H * .78, W, H * .22, '#cbbf9f'); },
    perpustakaan: function (W, H) { var o = kt(0, 0, W, H, '#f6e3c6'), a = acakan(11), w = ['#c8503c', '#3f6fb5', '#e0a63a', '#4f9a6b', '#8a5aa8', '#d97a9a', '#3a8c94']; for (var b = 0; b < 3; b++) { var y = H * (.08 + b * .19); o += kt(W * .04, y, W * .92, H * .17, '#d9b483'); for (var x = W * .055; x < W * .93;) { var l = 9 + a() * 11, t = H * (.1 + a() * .055); o += kt(x, y + H * .17 - t, l, t, w[Math.floor(a() * 7)]); x += l + 1.5; } o += kt(W * .03, y + H * .165, W * .94, 9, '#9a6a3c'); } return o + kt(0, H * .7, W, H * .3, '#c99b6c') + kt(0, H * .69, W, 6, '#a87a4c'); },
    malam: function (W, H) { var o = kt(0, 0, W, H, '#27306b') + e(W * .8, H * .18, 30, 30, '#ffe9a6') + e(W * .775, H * .165, 26, 26, '#27306b'), a = acakan(9); for (var i = 0; i < 26; i++) o += e(a() * W, a() * H * .5, 1.4 + a() * 1.8, 1.4 + a() * 1.8, '#fff'); return o + p('M0 ' + H * .6 + 'Q' + W * .3 + ' ' + H * .5 + ' ' + W * .6 + ' ' + H * .6 + 'T' + W + ' ' + H * .56 + 'V' + H + 'H0Z', '#33417f') + rumah(W * .18, H * .74, .95, '#4a568f', '#2f376b').replace(/#cfeaf7/g, '#ffd97a').replace(/#8a5a38/g, '#39437a') + pohon(W * .86, H * .74, .9, '#3f5a86') + kt(0, H * .73, W, H * .27, '#3c4a86'); },
    kamarmalam: function (W, H) { return LATAR.kamar(W, H) + kt(0, 0, W, H, '#1b2355', { opacity: .55 }) + e(W * .28, H * .21, 14, 14, '#ffe9a6'); },
    peta: function (W, H) { return kt(0, 0, W, H, '#1d2140') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return gr('M0 ' + H * i / 8 + 'H' + W, 1.4, '#33407a'); }).join('') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(function (i) { return gr('M' + i * 56 + ' 0V' + H, 1.4, '#33407a'); }).join('') + kt(W * .08, H * .16, W * .3, H * .3, '#2c376e', { stroke: '#57d08f', 'stroke-width': 3 }) + gr('M' + W * .11 + ' ' + H * .24 + 'h' + W * .18 + 'M' + W * .11 + ' ' + H * .3 + 'h' + W * .22 + 'M' + W * .11 + ' ' + H * .36 + 'h' + W * .12, 4, '#57d08f'); }
  };
  var NAMALATAR = { polos: 'Warna polos', titik: 'Titik-titik', ledak: 'Sinar', laju: 'Garis laju', suram: 'Suram', langit: 'Langit', kampung: 'Kampung', halaman: 'Halaman rumah', sekolah: 'Sekolah', kelas: 'Ruang kelas', kamar: 'Kamar tidur', kamarmalam: 'Kamar malam hari', ruangtamu: 'Ruang tamu', ruangtengah: 'Ruang tengah', dapur: 'Dapur', meja: 'Meja makan', perpustakaan: 'Perpustakaan', warung: 'Warung', jalan: 'Jalan kota', lapangan: 'Lapangan', hutan: 'Hutan', sungai: 'Sungai', tepisungai: 'Tepi sungai', sawah: 'Sawah', pantai: 'Pantai', malam: 'Malam', peta: 'Layar komputer' };

  /* ---------- huruf dan balon ---------- */
  var LN = [356, 261, 325, 711, 602, 681, 625, 206, 357, 357, 379, 440, 191, 409, 181, 438, 572, 393, 498, 493, 469, 531, 523, 450, 512, 523, 207, 223, 543, 465, 543, 499, 849, 552, 611, 601, 623, 593, 581, 706, 714, 405, 471, 563, 513, 806, 652, 638, 553, 695, 583, 546, 524, 669, 538, 847, 707, 582, 575, 335, 571, 335, 526, 516, 205, 508, 525, 470, 522, 491, 321, 548, 528, 243, 261, 487, 236, 796, 543, 517, 521, 511, 403, 425, 328, 518, 425, 620, 490, 458, 429, 382, 219, 382, 606];
  var LB = [195, 263, 421, 626, 442, 799, 535, 202, 334, 331, 423, 330, 197, 360, 209, 551, 474, 320, 467, 458, 459, 450, 478, 339, 518, 489, 195, 262, 316, 350, 288, 438, 987, 433, 428, 414, 441, 341, 341, 499, 442, 200, 279, 462, 302, 619, 453, 493, 379, 525, 444, 430, 362, 419, 379, 601, 411, 384, 431, 319, 510, 313, 400, 401, 358, 433, 428, 414, 441, 341, 341, 499, 441, 202, 279, 462, 302, 619, 452, 493, 379, 525, 444, 430, 362, 419, 379, 601, 411, 384, 431, 281, 248, 273, 421];
  function panjang(t, uk, L) { var n = 0; for (var i = 0; i < t.length; i++) { var c = t.charCodeAt(i); n += L[c - 32] || (c === 0x201c || c === 0x201d ? 370 : c === 0x2026 ? 666 : c === 0x2018 || c === 0x2019 ? 204 : 560); } return n * uk / 1000; }
  function aman(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function gulung(t, uk, mk) { var o = []; String(t).split('\n').forEach(function (b) { var k = ''; b.split(/\s+/).forEach(function (w) { var c = k ? k + ' ' + w : w; if (k && panjang(c, uk, LN) > mk) { o.push(k); k = w; } else k = c; }); o.push(k); }); return o; }
  /* lebar baris dicari supaya balonnya tidak terlalu pipih maupun terlalu jangkung */
  function ukurTeks(t, uk, maks) {
    var tot = panjang(t, uk, LN), terpanjang = Math.max.apply(null, String(t).split(/\s+/).map(function (w) { return panjang(w, uk, LN); })), lb = Math.max(terpanjang, Math.min(maks, Math.sqrt(tot * uk * 1.25 * 2.5), tot)), baik = null;
    for (var i = 0; i < 9; i++) { var c = Math.min(maks, lb * (1 + i * .05)), b = gulung(t, uk, c), l = Math.max.apply(null, b.map(function (x) { return panjang(x, uk, LN); })), akhir = panjang(b[b.length - 1], uk, LN) / l, nilai = b.length * 14 + (b.length > 1 && akhir < .4 ? 12 : 0) + i * 2; if (!baik || nilai < baik.nilai) baik = { b: b, w: l, nilai: nilai }; }
    return { baris: baik.b, w: baik.w, h: baik.b.length * uk * 1.2 };
  }
  function tulis(b, cx, y, uk, w) { return '<text font-family="\'Comic Neue\',\'Comic Sans MS\',cursive" font-weight="700" font-size="' + uk + '" fill="' + (w || G) + '" text-anchor="middle">' + b.map(function (x, i) { return '<tspan x="' + r(cx) + '" y="' + r(y + uk * .92 + i * uk * 1.2) + '">' + aman(x) + '</tspan>'; }).join('') + '</text>'; }
  /* balon: {j, t, x, y, w, h, ke: [x, y]}; x,y = pojok kiri atas */
  function gambarBalon(b) {
    var x = b.x, y = b.y, w = b.w, h = b.h, cx = x + w / 2, cy = y + h / 2, o = '', s = b.ke;
    if (b.j === 'narasi') return kt(x, y, w, h, '#fff3c9', { stroke: G, 'stroke-width': 3, rx: 3 }) + tulis(b.baris, cx, y + b.pd, b.uk);
    if (b.j === 'teriak') {
      var n = 22, ds = []; for (var i = 0; i < n * 2; i++) { var a = i / (n * 2) * 6.2832 - 1.57, k = i % 2 ? 1 : 1.17 + (i * 7 % 5) * .025; if (s && !(i % 2)) { var as = Math.atan2(s[1] - cy, s[0] - cx), d = Math.abs(((a - as + 9.4248) % 6.2832) - 3.1416); if (d < .15) k *= 1.32; } ds.push(r(cx + Math.cos(a) * w * .6 * k) + ' ' + r(cy + Math.sin(a) * h * .64 * k)); }
      return P('M' + ds.join('L') + 'Z', '#fff') + tulis(b.baris, cx, y + b.pd, b.uk);
    }
    if (b.j === 'pikir') {
      var m = Math.max(3, Math.round(w / 40)), kl = []; for (var q = 0; q < m; q++) kl.push([x + w * (q + .5) / m, y, w / m * .62], [x + w * (q + .5) / m, y + h, w / m * .62]); kl.push([x, cy, h * .46], [x + w, cy, h * .46]);
      o = kl.map(function (c) { return E(c[0], c[1], c[2], Math.min(c[2], h * .46), '#fff'); }).join('') + kt(x - 2, y, w + 4, h, '#fff', { rx: 14 }) + kl.map(function (c) { return e(c[0], c[1], c[2] - T / 2, Math.min(c[2], h * .46) - T / 2, '#fff'); }).join('');
      if (s) { var dx = s[0] - cx, dy = s[1] - cy, pj = Math.hypot(dx, dy) || 1, ux = dx / pj, uy = dy / pj, tp = 1 / Math.sqrt(Math.pow(ux / (w / 2 + h * .3), 2) + Math.pow(uy / (h / 2 + w / m * .5), 2)), ss = pj - tp; if (ss > 6) o += E(cx + ux * (tp + 13), cy + uy * (tp + 13), 9, 8, '#fff'); if (ss > 36) o += E(cx + ux * (tp + 33), cy + uy * (tp + 33), 6, 5.4, '#fff'); }
      return o + tulis(b.baris, cx, y + b.pd, b.uk);
    }
    /* bicara dan bisik: persegi bulat dengan ekor menyatu */
    var R = Math.min(26, h / 2, w / 2), ek = null, L; if (s && s[1] <= y + h && s[1] >= y) R = Math.max(6, Math.min(R, (h - 24) / 2));
    L = 'M' + r(x + R) + ' ' + r(y);
    if (s) { var sisi = s[1] > y + h ? 'bawah' : s[1] < y ? 'atas' : s[0] < x ? 'kiri' : s[0] > x + w ? 'kanan' : '', lt = 12, px, py, jk, tx, ty;
      if (sisi === 'bawah' || sisi === 'atas') { px = Math.max(x + R + lt - 6, Math.min(x + w - R - lt + 6, s[0] * .55 + cx * .45)); py = sisi === 'bawah' ? y + h : y; jk = Math.hypot(s[0] - px, s[1] - py); var kk = Math.min(1, Math.max(24, Math.min(jk * .62, 62)) / (jk || 1)); tx = px + (s[0] - px) * kk; ty = py + (s[1] - py) * kk; ek = { sisi: sisi, a: px - lt, b: px + lt, t: r(tx) + ' ' + r(ty) }; }
      else if (sisi) { py = Math.max(y + R + 11, Math.min(y + h - R - 11, s[1])); px = sisi === 'kiri' ? x : x + w; jk = Math.hypot(s[0] - px, s[1] - py); var k2 = Math.min(1, Math.max(20, Math.min(jk * .62, 54)) / (jk || 1)); ek = { sisi: sisi, a: py - 10, b: py + 10, t: r(px + (s[0] - px) * k2) + ' ' + r(py + (s[1] - py) * k2) }; } }
    if (ek && ek.sisi === 'atas') L += 'H' + r(ek.a) + 'L' + ek.t + ' ' + r(ek.b) + ' ' + r(y); L += 'H' + r(x + w - R) + 'Q' + r(x + w) + ' ' + r(y) + ' ' + r(x + w) + ' ' + r(y + R);
    if (ek && ek.sisi === 'kanan') L += 'V' + r(ek.a) + 'L' + ek.t + ' ' + r(x + w) + ' ' + r(ek.b); L += 'V' + r(y + h - R) + 'Q' + r(x + w) + ' ' + r(y + h) + ' ' + r(x + w - R) + ' ' + r(y + h);
    if (ek && ek.sisi === 'bawah') L += 'H' + r(ek.b) + 'L' + ek.t + ' ' + r(ek.a) + ' ' + r(y + h); L += 'H' + r(x + R) + 'Q' + r(x) + ' ' + r(y + h) + ' ' + r(x) + ' ' + r(y + h - R);
    if (ek && ek.sisi === 'kiri') L += 'V' + r(ek.b) + 'L' + ek.t + ' ' + r(x) + ' ' + r(ek.a); L += 'V' + r(y + R) + 'Q' + r(x) + ' ' + r(y) + ' ' + r(x + R) + ' ' + r(y) + 'Z';
    return P(L, b.j === 'bisik' ? '#f2f4fa' : '#fff', b.j === 'bisik' ? { 'stroke-dasharray': '7 7' } : null) + tulis(b.baris, cx, y + b.pd, b.uk, b.j === 'bisik' ? '#4a5272' : G);
  }
  function efek(t, x, y, uk, w, putar) { return g('<text text-anchor="middle" font-family="Bangers,Impact,sans-serif" font-size="' + uk + '" fill="' + (w || '#ffcb45') + '" stroke="' + G + '" stroke-width="' + r(uk * .17) + '" stroke-linejoin="round" paint-order="stroke" letter-spacing="1">' + aman(t) + '</text>', 'translate(' + r(x) + ' ' + r(y) + ') rotate(' + (putar == null ? -7 : putar) + ')'); }

  /* ---------- panel ---------- */
  /* s: {latar, warna, t: [{n, x, y, s, eks, pose, hadap, ...}], d: [{n, x, y, s, putar}], b: [{j, t, o (nomor tokoh), x, y}], f: [{t, x, y, uk, w, putar}]} */
  function susunBalon(s, W, H, tk) {
    var y = 14, lalu = null, m = 12;
    return (s.b || []).map(function (b, i) {
      var uk = b.uk || s.uk || 20, j = b.j || 'bicara', maks = Math.min(W - 64, b.maks || (W > 560 ? 330 : 286)), u = ukurTeks(b.t, uk, j === 'narasi' ? W - 60 : maks), px = j === 'narasi' ? 14 : j === 'teriak' ? 26 : 17, pd = j === 'narasi' ? 7 : j === 'teriak' ? 22 : 11;
      var o = { i: i, j: j, baris: u.baris, uk: uk, pd: pd, w: Math.max(u.w + px * 2, 54), h: u.h + pd * 2 }, k = b.o != null ? tk[b.o] : null, tepi = j === 'teriak' ? o.w * .2 : j === 'pikir' ? o.h * .34 : 0, tinggi = j === 'teriak' ? o.h * .2 : j === 'pikir' ? 14 : 0;
      if (b.x != null) { o.x = b.x * W - o.w / 2; o.y = b.y * H - o.h / 2; o.x = Math.max(m + tepi, Math.min(W - m - tepi - o.w, o.x)); o.y = Math.max(8, Math.min(H - o.h - 8, o.y)); }
      else {
        var cx = k ? k.kx : W / 2; o.x = Math.max(m + tepi, Math.min(W - m - tepi - o.w, j === 'narasi' ? m : cx - o.w / 2)); o.y = y + tinggi;
        if (lalu && lalu.j !== 'narasi' && j !== 'narasi') { var sebelah = lalu.x + lalu.w + 10 + tepi; if (cx > lalu.cx && sebelah + o.w <= W - m - tepi) { o.x = Math.max(o.x, sebelah); o.y = Math.max(8 + tinggi, lalu.y + 16); } else o.y = lalu.y + lalu.h + 10 + tinggi; }
        o.cx = cx; y = Math.max(y, o.y + o.h + tinggi + 9); lalu = o;
      }
      if (k && j !== 'narasi') o.ke = [k.kx, k.atas];
      return o;
    });
  }
  function panel(s, W, H, opsi) {
    opsi = opsi || {}; var o = s.foto ? '<image href="' + s.foto + '" width="' + W + '" height="' + H + '" preserveAspectRatio="xMidYMid slice"/>' : (LATAR[s.latar] || LATAR.polos)(W, H, s.warna), tk = [], depan = '';
    function taruh(d) { return '<g data-d="' + (s.d || []).indexOf(d) + '">' + benda(d.n, d.x * W, d.y * H, (d.s || 1) * 1.15, d) + '</g>'; }
    (s.d || []).forEach(function (d) { if (!d.depan) o += taruh(d); });
    (s.t || []).forEach(function (t, i) {
      var T1 = TOKOH[t.n]; if (!T1) return; var sk = (t.s || 1) * 1.12, k = T1.f({ eks: t.eks || 'biasa', pose: t.pose, pegang: t.pegang, miring: t.miring, warna: t.warna, baju: t.baju }), bl = t.hadap === 'kiri' ? -1 : 1, x = t.x * W, y = t.y * H;
      o += '<g data-t="' + i + '">' + (t.bayang === false ? '' : e(x, y + 2, 46 * sk, 8 * sk, '#1f1b33', { opacity: .16 })) + g(k.s, 'translate(' + r(x) + ' ' + r(y) + ')' + (t.putar ? ' rotate(' + t.putar + ')' : '') + ' scale(' + r(bl * sk * 100) / 100 + ' ' + r(sk * 100) / 100 + ')') + '</g>';
      tk[i] = { kx: x + bl * k.kx * sk, atas: y + k.t * sk + 6 };
    });
    (s.d || []).forEach(function (d) { if (d.depan) depan += taruh(d); }); o += depan;
    (s.f || []).forEach(function (f, i) { o += '<g data-f="' + i + '">' + efek(f.t, f.x * W, f.y * H, f.uk || 52, f.w, f.putar) + '</g>'; });
    var bl = susunBalon(s, W, H, tk); bl.forEach(function (b) { o += '<g data-b="' + b.i + '">' + gambarBalon(b) + '</g>'; });
    if (opsi.catat) { opsi.catat.balon = bl; opsi.catat.tokoh = tk; }
    return o;
  }
  /* judul sampul: huruf besar bergaris tebal, dibagi baris, menyesuaikan lebar */
  function judul(t, W, y, w) {
    var kata = t.split(/\s+/), b = [''], tot = panjang(t.toUpperCase(), 100, LB), nb = tot > 900 ? 3 : tot > 480 ? 2 : 1;
    kata.forEach(function (k) { var c = b[b.length - 1]; if (c && b.length < nb && panjang((c + ' ' + k).toUpperCase(), 100, LB) > tot / nb * 1.12) b.push(k); else b[b.length - 1] = c ? c + ' ' + k : k; });
    var o = '', yy = y; b.forEach(function (x) { var uk = Math.min(92, (W - 46) / panjang(x.toUpperCase(), 1, LB)); yy += uk * .86; o += '<text x="' + r(W / 2) + '" y="' + r(yy) + '" text-anchor="middle" font-family="Bangers,Impact,sans-serif" font-size="' + r(uk) + '" fill="' + (w || '#fff') + '" stroke="' + G + '" stroke-width="' + r(uk * .15) + '" stroke-linejoin="round" paint-order="stroke">' + aman(x.toUpperCase()) + '</text>'; yy += 6; });
    return o;
  }
  /* teks panel untuk pembaca layar dan mesin pencari */
  function naskah(s) { return (s.b || []).map(function (b) { var k = b.o != null && s.t && s.t[b.o] ? (s.t[b.o].nama || TOKOH[s.t[b.o].n].n.replace(/ \(.+\)/, '')) + ': ' : ''; return k + b.t.replace(/\n/g, ' '); }).join(' ') || (s.ket || ''); }
  function svg(s, W, H, a) { var id = 'pn' + (++no); return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '"' + (a || '') + '><clipPath id="' + id + '"><rect width="' + W + '" height="' + H + '"/></clipPath><g clip-path="url(#' + id + ')">' + panel(s, W, H) + '</g></svg>'; }
  akar.KomikMesin = { judul: judul, panel: panel, svg: svg, naskah: naskah, TOKOH: TOKOH, BENDA: BENDA, LATAR: LATAR, NAMALATAR: NAMALATAR, EKS: EKS, POSE: POSE, G: G, manusia: manusia, benda: benda, tambahTokoh: function (n, nama, o0) { TOKOH[n] = { n: nama, kustom: 1, f: function (o) { return manusia(ambil(o0, o)); } }; }, setNo: function (n) { no = n; } };
})(typeof window !== 'undefined' ? window : globalThis);
