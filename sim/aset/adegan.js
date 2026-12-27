/* Pelukis adegan jalan dari atas untuk latihan persepsi bahaya dan gambar marka.
   Dipakai di peramban (diputar bergerak) dan di Node (gambar diam). Ukuran bidang 360 x 270.
   Benda: { j: jenis, x, y, a: arah derajat (0 = ke atas), w: warna, k: [[detik, x, y, a], ...] } */
(function (akar, buat) { if (typeof module === 'object' && module.exports) module.exports = buat(); else akar.Adegan = buat(); })(this, function () {
  'use strict';
  var L = 360, T = 270, G = '#16191c', KC = '#22323d';
  var ASPAL = '#4b5157', TEPI = '#c9ccc7', RUMPUT = '#a9c793', PUTIH = '#f7f8f6', KUNING = '#ffc20e';
  function r(x, y, w, h, f, rx, l) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (rx ? ' rx="' + rx + '"' : '') + (l || '') + '/>'; }
  function c(x, y, j, f, l) { return '<circle cx="' + x + '" cy="' + y + '" r="' + j + '" fill="' + f + '"' + (l || '') + '/>'; }
  function p(d, f, l) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (l || '') + '/>'; }
  function g(d, w, t, l) { return '<path d="' + d + '" fill="none" stroke="' + w + '" stroke-width="' + t + '"' + (l || '') + '/>'; }
  var bulat = ' stroke-linecap="round" stroke-linejoin="round"';

  var B = {
    mobil: function (o) {
      var w = o.w || '#3f7fbf', s = o.rem ? '#ff2a1f' : '#9c1f1b';
      return r(-15.5, -25, 31, 52, 'rgba(0,0,0,.22)', 9) + r(-14, -27, 28, 54, w, 8.5) + p('M-14-8-17-6.500V-4L-14-4.500ZM14-8 17-6.500V-4L14-4.500Z', w) + p('M-11-11.500Q0-17 11-11.500L9-3H-9Z', KC) + p('M-9 14.500H9L10.500 20.500Q0 23.500-10.500 20.500Z', KC) + p('M-11.500-7-9.700-1V12L-11.500 17ZM11.500-7 9.700-1V12L11.500 17Z', KC) + r(-9, -3, 18, 17.500, 'rgba(255,255,255,.2)', 3) +
        p('M-12-24.500Q-8-27-6-26L-7-22.500-12.500-21ZM12-24.500Q8-27 6-26L7-22.500 12.500-21Z', '#fff6cf') + r(-12.500, 24, 7, 3, s, 1) + r(5.500, 24, 7, 3, s, 1) + (o.rem ? c(-9, 27, 6, 'rgba(255,50,30,.35)') + c(9, 27, 6, 'rgba(255,50,30,.35)') : '') +
        (o.pintu ? '<g class="pintu">' + g('M14-3 27 5', w, 3.4, bulat) + '</g>' : '') + sein(o, 12, -23, 24);
    },
    motor: function (o) {
      var w = o.w || '#b9313a', h = o.helm || '#22282d', b = o.baju || '#3a5a78';
      return p('M-3-16.500Q0-21 3-16.500V17Q0 21-3 17Z', G) + p('M-4.500-9Q0-15 4.500-9L5.500 9Q0 14-5.500 9Z', w) + g('M-9.500-8.500H9.500', G, 2.4, bulat) + g('M-7.500 3-8.500-7M7.500 3 8.500-7', b, 4, bulat) + (o.dua ? p('M-8 10Q0 5.500 8 10 8.500 15.500 0 16-8.500 15.500-8 10Z', '#8d5a7a') + c(0, 10.500, 5, '#fff') : '') + p('M-9 3.500Q0-2.500 9 3.500 9.500 9 0 9.500-9.500 9-9 3.500Z', b) + c(0, 1.500, 5.4, h) + p('M-4-1.500Q0-5 4-1.500L3 .5H-3Z', '#9fc4d8') + c(0, -15.500, 1.700, '#fff6cf') + r(-2, 17, 4, 2.600, o.rem ? '#ff2a1f' : '#9c1f1b', 1) + (o.rem ? c(0, 19, 6, 'rgba(255,50,30,.35)') : '') + sein(o, 7, -10, 16);
    },
    sepeda: function (o) { return g('M0-15V15', G, 2, bulat) + g('M-6.500-8H6.500', G, 2, bulat) + g('M-5 2-6-7M5 2 6-7', o.w || '#4a8f62', 3.4, bulat) + p('M-7.500 3Q0-2 7.500 3 8 8 0 8.500-8 8-7.500 3Z', o.w || '#4a8f62') + c(0, 1, 4.600, '#5b3a22'); },
    truk: function (o) {
      var w = o.w || '#c98b2b';
      return r(-18, -48, 36, 100, 'rgba(0,0,0,.22)', 5) + r(-15.500, -50, 31, 26, w, 5) + p('M-13-42Q0-47 13-42L11.500-34H-11.500Z', KC) + r(-17, -21, 34, 71, '#d9dcd8', 2) + g('M-17-10H17M-17 4H17M-17 18H17M-17 32H17', '#b7bcb7', 1.4) + r(-15, 48, 7, 3, o.rem ? '#ff2a1f' : '#9c1f1b') + r(8, 48, 7, 3, o.rem ? '#ff2a1f' : '#9c1f1b') + (o.rem ? c(-11, 52, 7, 'rgba(255,50,30,.35)') + c(11, 52, 7, 'rgba(255,50,30,.35)') : '') + p('M-15.500-38-20-36V-31L-15.500-32ZM15.500-38 20-36V-31L15.500-32Z', w) + sein(o, 15, -46, 48);
    },
    bus: function (o) {
      var w = o.w || '#d9534f';
      return r(-18, -46, 36, 96, 'rgba(0,0,0,.22)', 6) + r(-16.500, -48, 33, 96, w, 6) + p('M-14-45Q0-48.500 14-45L13-38H-13Z', KC) + r(-12, -32, 24, 72, 'rgba(255,255,255,.22)', 3) + r(-7, -24, 14, 11, 'rgba(0,0,0,.18)', 2) + r(-7, 14, 14, 11, 'rgba(0,0,0,.18)', 2) + r(-14, 46, 7, 2.600, o.rem ? '#ff2a1f' : '#9c1f1b') + r(7, 46, 7, 2.600, o.rem ? '#ff2a1f' : '#9c1f1b') + sein(o, 15, -44, 44);
    },
    ambulans: function (o) { return B.mobil({ w: '#ffffff', sein: o.sein }) + r(-3, -1, 6, 14, '#d0202e') + r(-7, 3, 14, 6, '#d0202e') + '<g class="kedip">' + r(-9, -9, 8, 4.500, '#e0162b', 1.500) + r(1, -9, 8, 4.500, '#2a62d8', 1.500) + c(-6, -7, 11, 'rgba(224,22,43,.32)') + c(6, -7, 11, 'rgba(42,98,216,.32)') + '</g>'; },
    orang: function (o) { var b = o.w || '#d46a3c'; return (o.gandeng ? c(12, 3, 3.600, '#3b2a20') + p('M7 5Q12 1 17 5 16.500 9 12 9 7.500 9 7 5Z', '#e8b23a') : '') + g('M-6.500 2-8-4M6.500 2 7.500 7', b, 3.2, bulat) + p('M-8 2Q0-3.500 8 2 8 7 0 7.500-8 7-8 2Z', b) + c(0, 1, 4.600, o.rambut || '#33241b'); },
    anak: function (o) { return '<g transform="scale(.78)">' + B.orang({ w: o.w || '#e34b6a', rambut: '#2b1d15' }) + '</g>'; },
    bola: function () { return c(1, 2, 6, 'rgba(0,0,0,.2)') + c(0, 0, 6, '#fff') + g('M-6 0H6M0-6V6', '#d0202e', 1.800); },
    sapi: function () { return p('M-8-13Q0-18 8-13L9.500 16Q0 22-9.500 16Z', '#f3ece2') + p('M-8-6Q-2-9-1 0-4 6-8.600 3ZM8.700 4Q2 5 3 12 6 15 9.300 13Z', '#51382a') + p('M-4.500-15Q0-20 4.500-15L3.500-25Q0-28-3.500-25Z', '#e4d6c4') + g('M-4-20-9-23M4-20 9-23', '#51382a', 2, bulat) + g('M0 18V25', '#51382a', 1.600); },
    lubang: function (o) { var s = o.s || 1; return '<g transform="scale(' + s + ')">' + p('M-19-3Q-15-13-3-11 9-15 17-7 23 3 14 9 3 14-9 10-21 8-19-3Z', '#2a2e31') + p('M-13-1Q-9-7 0-6 9-8 12-2 14 4 7 6-3 9-9 5-14 3-13-1Z', '#17191b') + '</g>'; },
    genangan: function (o) { return p('M-27-6Q-22-19-5-15 14-22 25-9 33 5 18 13 2 20-15 14-31 9-27-6Z', o.w || '#7fb2cf', ' opacity=".9"') + g('M-14-4Q-6-9 4-6M2 6Q10 3 16 5', 'rgba(255,255,255,.7)', 2, bulat); },
    pasir: function () { var t = p('M-28-4Q-22-20-4-15 15-21 27-8 32 6 17 12 1 19-16 13-32 8-28-4Z', '#d3b679', ' opacity=".85"'), i; for (i = 0; i < 26; i++) t += c(Math.round(Math.sin(i * 12.9) * 24), Math.round(Math.cos(i * 7.3) * 13), i % 3 ? 1 : 1.600, '#8a6c33'); return t; },
    kerucut: function () { return r(-6, -6, 12, 12, '#d9541e', 2) + c(0, 0, 4.600, '#fff') + c(0, 0, 2.700, '#d9541e'); },
    pekerja: function () { return g('M7 2 17-4', '#7a5a33', 2.400, bulat) + p('M-8 2Q0-3.500 8 2 8 7 0 7.500-8 7-8 2Z', '#e8761c') + g('M-3.500 0V6.500M3.500 0V6.500', '#fff', 1.600) + c(0, 1, 4.800, '#ffd23f'); },
    galian: function () { return p('M-30-12H28L31 11H-27Z', '#6b5138') + p('M-23-7H22L24 6H-20Z', '#4a3725'); },
    gerobak: function (o) { return r(-11, -16, 22, 32, '#8b6236', 2) + r(-8, -13, 16, 26, o.w || '#79a94b', 2) + g('M-11 16V25M11 16V25', '#5c3f20', 2) + '<g transform="translate(0 29)">' + B.orang({ w: '#5a6d8a' }) + '</g>'; },
    kereta: function () { var t = '', i; for (i = 0; i < 4; i++) t += r(-20, i * 92, 40, 88, '#e9ecec', i ? 3 : 14) + r(-20, 24 + i * 92, 40, 9, '#d8572a') + r(-13, 40 + i * 92, 26, 36, 'rgba(0,0,0,.1)', 3); return t; },
    pohon: function (o) { var s = o.s || 1; return '<g transform="scale(' + s + ')">' + c(3, 4, 19, 'rgba(0,0,0,.14)') + c(0, 0, 18, '#5f9a55') + c(-6, -5, 9, '#76b069') + c(6, 5, 7, '#548b4b') + '</g>'; },
    rumah: function (o) { var l = o.l || 62, t = o.t || 46, w = o.w || '#b8654a'; return r(-l / 2 + 4, -t / 2 + 5, l, t, 'rgba(0,0,0,.14)') + r(-l / 2, -t / 2, l, t, w, 2) + p('M' + -l / 2 + ' ' + -t / 2 + 'H' + l / 2 + 'L' + (l / 2 - t / 2) + ' 0H' + (-l / 2 + t / 2) + 'Z', 'rgba(255,255,255,.18)') + g('M' + (-l / 2 + t / 2) + ' 0H' + (l / 2 - t / 2), 'rgba(0,0,0,.25)', 1.600); },
    tebing: function (o) { return p('M-60-140H20Q34-90 22-50T30 30 18 110L24 140H-60Z', '#8b7355') + p('M-60-140H6Q18-90 8-50T14 30 4 110L10 140H-60Z', '#75603f') + g('M-30-110-18-80M-36-30-20-6M-30 50-14 82', '#5d4b30', 3, bulat); },
    halte: function () { return r(-14, -30, 24, 60, '#3d6f9e', 3) + r(-10, -26, 16, 52, 'rgba(255,255,255,.25)', 2); },
    palang: function (o) { var b = o.buka; return r(-5, -5, 10, 10, '#d9dcd8', 2) + '<g class="lengan" transform="rotate(' + (b ? -78 : 0) + ')">' + r(0, -2.500, 62, 5, '#fff', 1.500) + p('M10-2.500H20V2.500H10ZM30-2.500H40V2.500H30ZM50-2.500H60V2.500H50Z', '#d0202e') + '</g>'; },
    lampu: function (o) { var n = o.n || 'm'; return r(-8, -22, 16, 44, '#1b1f22', 5) + [['m', -13, '#ff2b2b'], ['k', 0, '#ffc928'], ['h', 13, '#2bd36f']].map(function (z) { return (n === z[0] ? c(0, z[1], 10, z[2], ' opacity=".35"') : '') + c(0, z[1], 5, n === z[0] ? z[2] : '#3d4449'); }).join(''); },
    rambu: function (o) { return '<svg x="-20" y="-20" width="40" height="40" viewBox="0 0 100 100">' + (o.isi || '') + '</svg>'; },
    panah: function (o) { return g('M0 26V-6', o.w || PUTIH, 6) + p('M0-26 9-6H-9Z', o.w || PUTIH); },
    tulisan: function (o) { return '<text text-anchor="middle" y="4" font-size="' + (o.s || 13) + '" font-weight="700" fill="' + (o.w || PUTIH) + '">' + o.t + '</text>'; },
    mentah: function (o) { return o.isi; }
  };
  function sein(o, x, y1, y2) { if (!o.sein) return ''; var k = o.sein === 'kiri' ? -x : x, s = o.sein === 'dua' ? [-x, x] : [k]; return '<g class="kedip">' + s.map(function (i) { return c(i, y1, 4.200, '#ff9d0a') + c(i, y2, 4.200, '#ff9d0a') + c(i, y2, 8, 'rgba(255,157,10,.4)'); }).join('') + '</g>'; }

  var pp = ' stroke-dasharray="16 12"';
  function zebra(x1, x2, y, t) { var s = '', x; for (x = x1 + 3; x < x2 - 6; x += 15) s += r(x, y, 8, t || 28, PUTIH); return s; }
  function vertikal(x, l, o) {
    var k = x - l / 2, n = x + l / 2, u = o.utuh;
    return r(k - 15, -5, l + 30, T + 10, TEPI) + r(k, -5, l, T + 10, ASPAL) + (o.tepi === false ? '' : g('M' + (k + 5) + '-5V' + (T + 5) + 'M' + (n - 5) + '-5V' + (T + 5), PUTIH, 2.200)) +
      (u === 2 ? g('M' + (x - 2.500) + '-5V' + (T + 5) + 'M' + (x + 2.500) + '-5V' + (T + 5), PUTIH, 2.400) : u === 'kiri' ? g('M' + (x - 3.500) + '-5V' + (T + 5), PUTIH, 2.600, pp) + g('M' + (x + 3.500) + '-5V' + (T + 5), PUTIH, 2.600) : u === false ? '' : g('M' + x + '-5V' + (T + 5), PUTIH, 3, u ? '' : pp));
  }
  var J = {
    lurus: function (s) { return vertikal(180, 120, s); },
    simpang: function (s) {
      var y1 = 44, y2 = 156, h = r(-5, y1 - 15, L + 10, y2 - y1 + 30, TEPI) + r(-5, y1, L + 10, y2 - y1, ASPAL);
      return h + vertikal(180, 120, { utuh: false, tepi: false }) + r(100, y1, 160, y2 - y1, ASPAL) + r(105, y1 - 15, 15, 15, TEPI, 0) + g('M180 ' + (y2 + 6) + 'V' + (T + 5) + 'M180-5V' + (y1 - 6) + 'M-5 100H112M248 100H365', PUTIH, 3, pp) + r(123, y2 + 7, 54, 5, PUTIH) + r(183, y1 - 12, 54, 5, PUTIH) + r(106, 103, 5, 50, PUTIH) + r(249, 47, 5, 50, PUTIH);
    },
    tigakiri: function (s) { return r(-5, 73, 130, 90, TEPI) + vertikal(180, 120, s) + r(-5, 84, 131, 68, ASPAL) + g('M-5 118H100', PUTIH, 2.600, pp) + r(104, 121, 4, 28, PUTIH); },
    tigakanan: function (s) { return r(235, 73, 130, 90, TEPI) + vertikal(180, 120, s) + r(234, 84, 131, 68, ASPAL) + g('M260 118H365', PUTIH, 2.600, pp) + r(252, 87, 4, 28, PUTIH); },
    tikungkanan: function (s) { var d = 'M170 290V190Q170 95 265 95H380'; return g(d, TEPI, 146) + g(d, ASPAL, 116) + g(d, PUTIH, 3, s.utuh ? '' : pp); },
    tikungkiri: function (s) { var d = 'M190 290V190Q190 95 95 95H-20'; return g(d, TEPI, 146) + g(d, ASPAL, 116) + g(d, PUTIH, 3, s.utuh ? '' : pp); },
    rel: function (s) {
      var t = r(-5, 76, L + 10, 52, '#a89c8a'), x; for (x = -2; x < L; x += 16) t += r(x, 80, 8, 44, '#6e5a45'); t += r(-5, 88, L + 10, 4, '#8d959b') + r(-5, 112, L + 10, 4, '#8d959b');
      return vertikal(180, 120, { utuh: 1 }) + t + r(120, 74, 120, 56, ASPAL) + r(120, 88, 120, 4, '#aab2b8') + r(120, 112, 120, 4, '#aab2b8') + r(123, 152, 54, 5, PUTIH);
    },
    tol: function () { return r(60, -5, 246, T + 10, ASPAL) + r(306, -5, 12, T + 10, '#dfe2dd') + r(46, -5, 14, T + 10, '#8f9691') + g('M94-5V' + (T + 5), PUTIH, 3) + g('M300-5V' + (T + 5), KUNING, 3) + g('M163-5V' + (T + 5) + 'M232-5V' + (T + 5), PUTIH, 3, ' stroke-dasharray="26 22"'); },
    gabungtol: function () { return r(60, -5, 246, T + 10, ASPAL) + p('M-20 290 60 150V275Z', ASPAL) + g('M-30 268Q50 205 78 90', ASPAL, 60) + r(306, -5, 12, T + 10, '#dfe2dd') + g('M94-5V80M94 236V290', PUTIH, 3) + g('M94 80V236', PUTIH, 4, ' stroke-dasharray="12 9"') + g('M300-5V' + (T + 5), KUNING, 3) + g('M163-5V' + (T + 5) + 'M232-5V' + (T + 5), PUTIH, 3, ' stroke-dasharray="26 22"'); },
    jembatan: function () { return r(-5, -5, L + 10, T + 10, '#86b7cc') + g('M10 40q14-9 28 0t28 0M290 90q14-9 28 0t28 0M18 170q14-9 28 0t28 0M276 220q14-9 28 0t28 0', 'rgba(255,255,255,.7)', 2.400) + r(112, -5, 136, T + 10, '#d5d8d4') + r(120, -5, 120, T + 10, ASPAL) + g('M112-5V275M248-5V275', '#7b8388', 4, ' stroke-dasharray="4 10"') + g('M180-5V275', PUTIH, 3, ' stroke-dasharray="16 12"'); }
  };

  var SK = { orang: 1.5, anak: 1.55, motor: 1.28, sepeda: 1.4, bola: 1.3, sapi: 1.2, pekerja: 1.45, kerucut: 1.15 }; // orang dan kendaraan kecil dibesarkan supaya terlihat di HP
  function akhir(o) { var k = o.k && o.k[o.k.length - 1]; return k ? [k[1], k[2], k[3] == null ? o.a || 0 : k[3]] : [o.x, o.y, o.a || 0]; }
  function awal(o) { var k = o.k && o.k[0]; return k ? [k[1], k[2], k[3] == null ? o.a || 0 : k[3]] : [o.x, o.y, o.a || 0]; }
  function tf(z) { return 'translate(' + z[0] + ' ' + z[1] + ') rotate(' + z[2] + ')'; }
  function tc(z) { return 'translate(' + z[0] + 'px,' + z[1] + 'px) rotate(' + z[2] + 'deg)'; }

  function gambar(s, op) {
    op = op || {};
    var isi = r(-5, -5, L + 10, T + 10, s.tanah || RUMPUT) + (J[s.j] || J.lurus)(s);
    if (s.zebra) isi += r(120, s.zebra, 120, 30, ASPAL) + zebra(120, 240, s.zebra + 1) + (s.zebra < 200 ? r(123, s.zebra + 38, 54, 4, PUTIH) : '');
    (s.o || []).forEach(function (o, i) { isi += '<g class="bd" data-i="' + i + '" transform="' + tf(op.awal ? awal(o) : akhir(o)) + '">' + (SK[o.j] ? '<g transform="scale(' + SK[o.j] + ')">' + B[o.j](o) + '</g>' : B[o.j](o)) + '</g>'; });
    if (s.malam) isi += r(-5, -5, L + 10, T + 10, 'rgba(8,14,32,.58)') + (s.silau ? c(s.silau[0], s.silau[1], 26, 'rgba(255,248,214,.95)') + c(s.silau[0], s.silau[1], 62, 'rgba(255,244,196,.5)') : '') + (s.sorot ? p(s.sorot, 'rgba(255,244,196,.32)') : '');
    if (s.hujan) { var h = '', i; for (i = 0; i < 90; i++) { var x = (i * 47) % 380 - 5, y = (i * 83) % 290 - 10; h += 'M' + x + ' ' + y + 'l-5 15'; } isi += r(-5, -5, L + 10, T + 10, 'rgba(60,80,100,.3)') + '<g class="hujan">' + g(h, 'rgba(225,238,248,.75)', 1.500) + '</g>'; }
    if (s.kabut) isi += '<defs><linearGradient id="kbt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1f2"/><stop offset=".45" stop-color="#eef1f2" stop-opacity=".93"/><stop offset="1" stop-color="#eef1f2" stop-opacity=".25"/></linearGradient></defs>' + r(-5, -5, L + 10, T + 10, 'url(#kbt)');
    if (s.b) isi += '<g class="titik" transform="translate(' + s.b[0] + ' ' + s.b[1] + ')"' + (op.tanda ? '' : ' style="display:none"') + '><circle r="' + (s.b[2] || 30) + '" fill="none" stroke="#fff" stroke-width="7"/><circle r="' + (s.b[2] || 30) + '" fill="none" stroke="#d0021b" stroke-width="4"/></g>';
    return '<svg class="adegan" viewBox="0 0 ' + L + ' ' + T + '" role="img" aria-label="' + (s.alt || 'Gambar keadaan jalan') + '">' + isi + '</svg>';
  }

  /* Memutar adegan di elemen wadah. Mengembalikan { ulang, selesai }. */
  function putar(wadah, s, diam) {
    wadah.innerHTML = gambar(s, { awal: !diam });
    var gb = wadah.querySelectorAll('.bd'), D = (s.d || 4) * 1000, an = [];
    function jalan() {
      an.forEach(function (a) { a.cancel(); }); an = [];
      if (diam) return;
      (s.o || []).forEach(function (o, i) {
        if (!o.k || !gb[i].animate) return;
        var k = o.k.map(function (z) { return { offset: Math.min(1, z[0] * 1000 / D), transform: tc([z[1], z[2], z[3] == null ? o.a || 0 : z[3]]), easing: 'linear' }; });
        if (k[0].offset > 0) k.unshift({ offset: 0, transform: k[0].transform }); if (k[k.length - 1].offset < 1) k.push({ offset: 1, transform: k[k.length - 1].transform });
        an.push(gb[i].animate(k, { duration: D, fill: 'both' }));
      });
    }
    jalan();
    return { ulang: jalan, tandai: function () { var t = wadah.querySelector('.titik'); if (t) t.style.display = ''; an.forEach(function (a) { a.finish(); }); } };
  }
  return { gambar: gambar, putar: putar, ASPAL: ASPAL, PUTIH: PUTIH, KUNING: KUNING };
});
