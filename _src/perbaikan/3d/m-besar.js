// Model alat rumah tangga besar: mesin cuci, kulkas, AC, pompa air.
import * as B from './bentuk.js';
const { bagian, titik, grup, satu, ulang, kotak, tab, bubut, bola, donat, pipa, batang, pelat, bundar, lingkar, lubang, Lb, jalur, gigi, segi, teks, gambar, label, labelTeks, sekrup, mur, sisip, mulai, noda, Vector3 } = B;

/** Kapasitor bulat motor pompa atau mesin cuci, berdiri. */
export const kapasitorBulat = (nilai = '8 µF\n450 VAC') => mulai(() => { bagian('kapasitor', () => { tab(1.8, 7, 'putih', { b: .2 }); labelTeks(1.8, 4, 150, nilai, { latar: '#4180c8', c: '#fff' }).di(0, -.4, 0); for (const x of [-.7, .7]) kotak(.7, 1, .1, 0, 'krom').di(x, 4, 0); tab(.4, 1, 'besi').di(0, -4, 0); }); });

export const mesincuci = () => mulai(() => {
  const L = 74, T = 88, P = 42;
  bagian('badan', () => { satu(() => { kotak(1.4, T - 8, P, .6, 'putih').di(-L / 2, T / 2 - 2, 0); kotak(1.4, T - 8, P, .6, 'putih').di(L / 2, T / 2 - 2, 0); kotak(L, T - 8, 1.4, .6, 'putih').di(0, T / 2 - 2, P / 2); kotak(L, 5, P, 1.5, 'putih').di(0, T - 5, 0); kotak(L, 3, P, 1, 'terang').di(0, 3.5, 0); }); for (const x of [-30, 30]) for (const z of [-15, 15]) tab(2.4, 2.4, 'karet').di(x, 1.2, z); });
  bagian('panel', () => { pelat('M-9 0H5V6L-5 15Q-9 15 -9 12Z', L + 1, 'biru', { b: .8 }).ptr(0, -90).di(0, T - 3, -12.4); [[-24, 'CUCI'], [0, 'BUANG'], [24, 'KERING']].forEach(([x, s]) => { grup(() => { tab(3, 2.2, 'putih', { b: .4 }); kotak(.7, 1, 5, .2, 'abu').di(0, 1.3, 0); }).ptr(45).di(x, T + 5.8, -10.8); teks(s, 1.9, '#fff').ptr(-45).di(x, T + 2.3, -6.7); }); });
  bagian('tutupcuci', () => { kotak(40, 1.2, 28, .5, 'birum/.75').di(-15.4, T - 2, 5.4); });
  bagian('tutuppengering', () => { kotak(26, 1.2, 28, .5, 'birum/.75').di(21, T - 2, 5.4); });
  bagian('tutupbelakang', () => { pelat(bundar(66, 60, 1), .6, 'abu').di(0, 38, -P / 2 - .3); ulang(7, i => kotak(20, .7, .2, 0, 'gelap').di(-14, 20 + i * 2, -P / 2 - .7)); }, [0, 0, -34]);
  bagian('sekrupbelakang', () => { for (const x of [-31, 31]) for (const y of [11, 38, 65]) sekrup(.8, 2.6).ptr(-90).di(x, y, -P / 2 - .7); }, [0, 0, -46]);
  bagian('tabungcuci', () => { kotak(38, 38, 33, 4, 'birum').di(-15.6, 60, 1.6); });
  bagian('tabungkering', () => { tab(12.5, 40, 'birum', { b: 1.5 }).di(21.4, 60, 1.6); });
  bagian('girboks', () => { bubut([[0, 0], [6.4, 0], [7, .6], [7, 5], [4, 7], [0, 7]], 'besi').di(-17, 31.5, 0); batang([-17, 24, 0], [-17, 32, 0], 1, 'krom'); });
  bagian('pulibesar', () => { bubut([[0, 0], [9.6, 0], [9, .8], [9.6, 1.6], [0, 1.6]], 'abut').di(-17, 23.6, 0); }, [0, -5, 0]);
  bagian('motorcuci', () => { tab(6, 11, 'besi', { b: .8 }).di(5, 26, 0); tab(6.2, 3, 'tembaga').di(5, 26, 0); batang([5, 18, 0], [5, 21, 0], .8, 'krom'); kotak(18, 1, 4, .2, 'abut').di(5, 33, 0); });
  bagian('pulikecil', () => { bubut([[0, 0], [2.4, 0], [1.8, .8], [2.4, 1.6], [0, 1.6]], 'krom').di(5, 23.6 - 4.8, 0).di(5, 18.4, 0); bubut([[0, 0], [2.6, 0], [2, .8], [2.6, 1.6], [0, 1.6]], 'krom').di(5, 23.6, 0); });
  bagian('sabuk', () => { const P2 = []; for (let a = 100; a <= 260; a += 16) P2.push([-17 + 9.5 * Math.cos(a * Math.PI / 180), 24.4, 9.5 * Math.sin(a * Math.PI / 180)]); for (let a = 280; a <= 440; a += 32) P2.push([5 + 2.6 * Math.cos(a * Math.PI / 180), 24.4, 2.6 * Math.sin(a * Math.PI / 180)]); pipa(P2, .62, 'hitam', { tutup: 1, n: 140, s: 6 }); }, [0, -12, 0]);
  bagian('motorkering', () => { tab(5.4, 12, 'besi', { b: .8 }).di(22, 20, 0); tab(5.6, 3, 'tembaga').di(22, 20, 0); tab(6.4, 1.2, 'abut').di(22, 28.4, 0); batang([22, 26, 0], [22, 40, 0], .9, 'krom'); });
  bagian('kapasitor', () => { sisip(kapasitorBulat('10 µF\n450 VAC')).ptr(0, 180, 0).skl(1.5).di(-28, 15, -13.5); }, [0, 0, -14]);
  bagian('klep', () => { satu(() => { tab(3.4, 7, 'putih', { b: .4 }).di(-3, 40, -13); batang([-3, 38.5, -13], [-3, 38.5, -4], 1.7, 'putih'); batang([-3, 36, -13], [-10, 33, -13], 1.7, 'putih'); }); });
  bagian('tutupklep', () => { bubut([[0, 0], [3.7, 0], [3.7, 1.4], [2, 2], [0, 2]], 'biru').di(-3, 43.3, -13); batang([-3, 45.2, -13], [-3, 47.5, -13], .4, 'krom'); }, [0, 12, 0]);
  bagian('karetklep', () => { bubut([[0, 0], [2, 0], [2.6, .9], [1.6, 2.4], [.8, 5], [0, 5]], 'merah').di(-3, 37.6, -13); ulang(5, i => donat(1.2, .15, 'krom').ptr(84).di(-3, 40 + i * .7, -13)); }, [0, 6.5, 0]);
  bagian('tali', () => { pipa([[-3, 47.4, -13], [-3, 60, -13.4], [-1, 76, -14], [0, 86, -13]], .22, 'kuning'); });
  bagian('selangbuang', () => { pipa([[-10, 33, -13], [-18, 25, -14], [-26, 12, -17], [-34, 8, -20], [-42, 5, -22], [-52, 3, -22]], 1.9, 'abu', { n: 80 }); });
});

export const mesincuci1 = () => mulai(() => {
  bagian('badan', () => { satu(() => { pelat(lubang(bundar(54, 54, 5), Lb.lingkar(20, 0, 2)), 5, 'putih', { b: .8 }).ptr(-90).di(0, 85, 0); pelat(lubang(bundar(54, 54, 5), Lb.bundar(50, 50, 4)), 78, 'putih').ptr(-90).di(0, 44, 0); kotak(52, 2, 52, 1, 'terang').di(0, 5, 0); }); for (const x of [-20, 20]) for (const z of [-20, 20]) tab(2.6, 4, 'karet').di(x, 2, z); });
  bagian('tabung', () => { bubut([[20, 86], [20, 42], [18, 38], [0, 38], [0, 37], [18.6, 37], [20.7, 41], [20.7, 86]], 'krom').di(0, 0, -2); bubut([[0, 40], [15, 39], [15, 38], [0, 38]], 'birum').di(0, 0, -2); });
  bagian('panel', () => { pelat('M-7 0H7V3Q0 9 -7 10Z', 53, 'gelap', { b: .8 }).ptr(0, -90).di(0, 87, -19.4); ulang(5, i => kotak(3, .6, 1.8, .3, 'biru').ptr(40).di(-14 + i * 7, 93.2, -17.4)); });
  bagian('tutup', () => { grup(() => kotak(46, 1.6, 40, .8, 'birum/.8').di(0, 0, 20)).ptr(-100).di(0, 88, -14); });
  bagian('lubangmasuk', () => { grup(() => { pelat(lubang(lingkar(1.7), Lb.lingkar(1.15)), 3.4, 'putih'); ulang(4, i => donat(1.7, .14, 'putih').di(0, 0, -1.2 + i * .75)); }).di(-14, 91, -28.4); });
  bagian('saringan', () => { grup(() => { bubut([[1.25, 0], [1.3, .3], [1, .4], [.7, 2.4], [0, 2.6]], 'hijau'); for (let y = .7; y < 2.4; y += .4) donat(1.05 - y * .16, .05, 'putih').ptr(90).di(0, y, 0); }).ptr(90).di(-14, 91, -29.8); }, [0, 0, -9]);
  bagian('selangmasuk', () => { grup(() => { pelat(lubang(gigi(12, 2.2, .3), Lb.lingkar(1.2)), 2.6, 'biru'); }).di(-14, 91, -31.6); pipa([[-14, 91, -32.6], [-14, 91, -37], [-14, 84, -41], [-20, 76, -42], [-30, 80, -40], [-34, 92, -40], [-34, 101, -40]], 1.15, 'abu', { n: 90 }); }, [0, 0, -20]);
  bagian('kranair', () => { batang([-34, 104, -46], [-34, 104, -39], 1.4, 'krom', { b: .2 }); batang([-34, 104, -40], [-34, 100.6, -40], 1.3, 'krom', { b: .2 }); batang([-34, 105, -41], [-34, 107.4, -41], .7, 'krom'); kotak(1.6, .8, 6, .3, 'merah').di(-34, 107.8, -39); });
  bagian('filterserat', () => { kotak(9, 15, 2, .6, 'birum').di(0, 62, 17); ulang(6, i => kotak(7, .4, .4, 0, 'biru').di(0, 57 + i * 2, 15.9)); kotak(3, 2, 1.6, .4, 'biru').di(0, 70.4, 16.6); }, [0, 34, 0]);
});

export const kulkas = () => mulai(() => {
  const w = 54, t = 142, d = 54;
  bagian('badan', () => { satu(() => { kotak(2.4, t, d, .5, 'birum').di(-w / 2, t / 2 + 3, 0); kotak(2.4, t, d, .5, 'birum').di(w / 2, t / 2 + 3, 0); kotak(w + 2.4, 2.6, d, .5, 'birum').di(0, t + 2, 0); }); satu(() => { kotak(w, 2.4, d - 14, .3, 'putih').di(0, 20, 7); kotak(w, t - 18, 2, .2, 'putih').di(0, t / 2 + 12, -d / 2 + 2); kotak(w, 3.6, d - 2, .3, 'putih').di(0, 104, 1); kotak(.6, t - 20, d - 4, 0, 'putih').di(-w / 2 + 1.4, t / 2 + 11, 1); kotak(.6, t - 20, d - 4, 0, 'putih').di(w / 2 - 1.4, t / 2 + 11, 1); kotak(w, 1, d - 3, 0, 'putih').di(0, t + .6, 1); }); kotak(w, 1.2, d, .2, 'abut').di(0, 3.6, 0); for (const x of [-22, 22]) tab(2, 3, 'karet').di(x, 1.5, 22); });
  bagian('rak', () => { for (const y of [48, 74]) { kotak(w - 3, .8, d - 16, .2, 'kaca').di(0, y, 1); kotak(w - 3, 1.2, 1, .2, 'birum').di(0, y, 20); } kotak(w - 3, .8, d - 14, .2, 'terang').di(0, 124, 0); });
  bagian('laci', () => { kotak(w - 6, 16, d - 18, 2, 'birum/.6').di(0, 30, 2); });
  bagian('isi', () => { tab(3, 16, 'hijaum', { b: .5 }).di(-16, 57, 6); tab(1.3, 4, 'hijaum').di(-16, 67, 6); kotak(12, 7, 8, 1, 'oranye').di(4, 52, 6); bubut([[0, 0], [6, 0], [8, 6], [0, 6]], 'kuning').di(12, 75, 4); kotak(9, 12, 7, .4, 'merah').di(-12, 80.6, 4); });
  bagian('pintubawah', () => { grup(() => { kotak(w + 2.4, 99, 4.4, 1, 'birum').di(w / 2 + 1.2, 52.5, 2.2); kotak(w - 5, 91, .6, .3, 'putih').di(w / 2 + 1.2, 52.5, -.3); for (const y of [24, 50, 78]) kotak(w - 10, 7, 7, .8, 'birum/.6').di(w / 2 + 1.2, y, -4); kotak(1.6, 26, 2.4, .6, 'abu').di(w - 1, 80, 5.2); }).di(-w / 2 - 1.2, 3, d / 2 + .6).ptr(0, -112, 0); });
  bagian('karetpintu', () => { grup(() => { pelat(lubang(bundar(w, 96, 1.6), Lb.bundar(w - 4, 92, .8)), 1.5, 'abut', { b: .3 }).di(w / 2 + 1.2, 52.5, -.8); }).di(-w / 2 - 1.2, 3, d / 2 + .6).ptr(0, -112, 0); });
  bagian('pintuatas', () => { grup(() => { kotak(w + 2.4, 38, 4.4, 1, 'birum').di(w / 2 + 1.2, 19.4, 2.2); kotak(1.6, 16, 2.4, .6, 'abu').di(w - 1, 14, 5.2); }).di(-w / 2 - 1.2, 106, d / 2 + .6); });
  bagian('lubangair', () => { kotak(18, 1.4, 1.6, .4, 'abu').di(0, 23, -22.4); tab(1, .3, 'hitam').di(0, 23.75, -22.4); });
  bagian('kompresor', () => { satu(() => { bubut([[0, 0], [8, 0], [9.4, 2], [9.8, 8], [9, 13], [5, 16], [0, 16.6]], 'hitam').skl(1.05, .84, .8).di(8, 5, -16); }); for (const x of [-2, 18]) tab(1.4, 2, 'karet').di(x, 4.6, -16); pipa([[14, 18, -16], [18, 24, -18], [22, 22, -24], [22, 30, -28]], .45, 'tembaga'); });
  bagian('kondensor', () => { ulang(15, i => batang([-23, 34 + i * 7, -29.4], [23, 34 + i * 7, -29.4], .45, 'hitam')); ulang(24, i => batang([-22 + i * 1.92, 31, -29.9], [-22 + i * 1.92, 135, -29.9], .16, 'hitam', { n: 6 })); for (const s of [-1, 1]) ulang(7, i => pipa([[s * 23, 34 + i * 14 + (s > 0 ? 0 : 7), -29.4], [s * 25, 37.5 + i * 14 + (s > 0 ? 0 : 7), -29.4], [s * 23, 41 + i * 14 + (s > 0 ? 0 : 7), -29.4]], .45, 'hitam', { n: 12 })); });
  bagian('debu', () => { noda(46, 100, { n: 90, r: 5, a: .55, benih: 3 }).ptr(0, 180).di(0, 84, -30.3); });
  bagian('wadahair', () => { kotak(17, 3, 8, .8, 'birum/.7').di(8, 21.6, -28.4); kotak(15.6, 1, 6.6, .2, 'air').di(8, 21, -28.4); });
});

export const ac = () => mulai(() => {
  bagian('tembok', () => { pelat(bundar(112, 66, .1), 3, 'tembok').di(0, 0, -11.6); });
  bagian('rangka', () => { satu(() => { kotak(84, 27, 1.4, .4, 'putih').di(0, 0, -9.3); for (const s of [-1, 1]) pelat('M-10 -13.5H5Q9 -12 10 -4V7Q10 13.5 4 13.5H-10Z', 5, 'putih', { b: .5 }).ptr(0, 90).di(s * 39.6, 0, 0); kotak(76, 3, 16, .6, 'putih').di(0, 12.4, -2.4); pelat('M-10 -13.5H3L6 -11.6L6 -10.6L-10 -11Z', 76, 'putih').ptr(0, 90); }); ulang(26, i => kotak(.6, .3, 11, 0, 'abut').di(-35 + i * 2.8, 14, -2.6)); });
  bagian('evaporator', () => { grup(() => { kotak(74, 17, 2.4, .1, 'krom').di(0, 2.4, 4).ptr(-18); ulang(88, i => kotak(.18, 17, .1, 0, 'abut').ptr(-18).di(-36.6 + i * .84, 2.4, 5.24)); ulang(6, i => batang([-37.4, -4 + i * 2.7, 6.5 - i * .9], [37.4, -4 + i * 2.7, 6.5 - i * .9], .3, 'tembaga')); }); });
  bagian('blower', () => { grup(() => { ulang(24, (i, a) => grup(() => kotak(73, 1.5, .16, 0, 'gelap').di(0, 3.9, 0).ptr(28)).ptr(a)); for (const x of [-36.5, 0, 36.5]) grup(() => tab(4.6, .4, 'gelap')).ptr(0, 0, 90).di(x, 0, 0); }).di(0, -5.8, -2.6); });
  bagian('talang', () => { satu(() => { kotak(75, .5, 4, .1, 'abu').di(0, -7, 7.4); kotak(75, 2, .5, .1, 'abu').di(0, -6.2, 9.3); }); batang([35, -7.2, 7.4], [35, -9.4, 7.4], .8, 'abu'); });
  bagian('filter', () => { for (const s of [-1, 1]) grup(() => { pelat(lubang(bundar(36, 21, .8), Lb.bundar(33.6, 18.6, .3)), .5, 'biru'); pelat(bundar(33.6, 18.6, .3), .08, 'birum/.55'); ulang(3, i => kotak(.5, 18.6, .5, 0, 'biru').di(-9 + i * 9, 0, 0)); ulang(3, i => kotak(33.6, .4, .5, 0, 'biru').di(0, -5 + i * 5, 0)); kotak(4, 1.6, 1, .3, 'biru').di(0, -10.8, .3); }).di(s * 18.6, 1.6, 7.6).ptr(-16); }, [0, 0, 24]);
  bagian('kotoranfilter', () => { for (const s of [-1, 1]) noda(33, 18, { n: 70, r: 2.2, a: .55, benih: s + 5 }).di(s * 18.6, 1.7, 8).ptr(-16); }, [0, 0, 24]);
  bagian('tutupdepan', () => { grup(() => { satu(() => { pelat('M0 0Q1.8 -8 1.4 -20.5L.4 -21.4H-.6Q0 -10 -1 0Z', 82, 'putih', { b: .2 }).ptr(0, 90); }); kotak(8, .5, .3, .1, 'biru').di(0, -18.6, 1.7); }).di(0, 12.6, 10.4); });
  bagian('louver', () => { grup(() => { kotak(76, .7, 6, .3, 'putih'); ulang(9, i => kotak(.4, 2.4, 3, .1, 'abut').di(-32 + i * 8, 1.4, -1)); }).di(0, -12, 9).ptr(30); });
  bagian('selangbuang', () => { pipa([[35, -9.4, 7.4], [36, -14, 4], [37, -19, -4], [37, -30, -8]], .9, 'abu'); });
  bagian('kantongcuci', () => { satu(() => { pelat('M-50 -9H50L42 -26Q20 -36 0 -38Q-24 -36 -42 -26Z', .3, 'birum/.5').di(0, 0, 15); pelat('M-50 -9H50L42 -26Q20 -36 0 -38Q-24 -36 -42 -26Z', .3, 'birum/.5').di(0, 0, -8); }); pipa([[0, -38, 3], [0, -46, 5], [6, -54, 8]], 1.4, 'birum'); donat(3, .4, 'biru').ptr(90).di(0, -37, 3); });
});

export const pompaair = () => mulai(() => {
  bagian('alaspompa', () => { kotak(44, 5, 20, .3, 'semen').di(0, 2.5, 0); for (const x of [-10, 6]) for (const z of [-7, 7]) { kotak(4, .8, 3, .2, 'biru').di(x, 5.4, z); sekrup(.6, 1, 'hex').di(x, 5.8, z); } });
  bagian('motor', () => { satu(() => batang([-14, 14, 0], [4, 14, 0], 7.4, 'biru', { b: .6 })); ulang(22, (i, a) => grup(() => kotak(16, 1.2, .4, .1, 'biru').di(-5, 0, 7.7)).ptr(a).di(0, 14, 0)); for (const x of [-10, 6]) for (const z of [-6, 6]) batang([x, 5.6, z], [x, 9, z * .8], .9, 'biru'); });
  bagian('tutupkipas', () => { satu(() => { grup(() => bubut([[0, 0], [6.6, 0], [7.7, 1], [7.8, 5], [0, 5]], 'gelap')).ptr(0, 0, -90).di(-19, 14, 0); }); ulang(3, i => grup(() => donat(2 + i * 1.6, .18, 'hitam')).ptr(0, 90).di(-19.05, 14, 0)); }, [-14, 0, 0]);
  bagian('kotakkapasitor', () => { kotak(9, 1, 6.4, .3, 'biru').di(-5, 21.8, 0); kotak(8.6, 4.4, 6, .5, 'hitam').di(-5, 24.4, 0); sekrup(.45, 1).di(-5, 26.7, 0); }, [0, 10, 0]);
  bagian('kapasitor', () => { grup(() => sisip(kapasitorBulat('8 µF\n450 VAC'))).ptr(0, 0, 90).di(-5, 24.2, 0); pipa([[-9, 24.6, .8], [-10.4, 24, 1], [-9.6, 22.4, 1.2]], .2, 'merah'); pipa([[-9, 24.6, -.8], [-10.4, 24, -1], [-9.6, 22.4, -1.2]], .2, 'biru'); });
  bagian('kepalapompa', () => { satu(() => { batang([4, 14, 0], [13, 14, 0], 8.4, 'merah', { b: .8 }); batang([9, 20, 0], [9, 28, 0], 3.2, 'merah', { b: .3 }); batang([12, 14, 0], [19, 14, 0], 3.4, 'merah', { b: .3 }); }); ulang(6, (i, a) => grup(() => sekrup(.55, .6, 'hex').ptr(0, 0, -90).di(13.1, 0, 6.8)).ptr(a + 30).di(0, 14, 0)); });
  bagian('tutuppancing', () => { grup(() => { pelat(segi(6, 1.7), 1.2, 'kuningan', { b: .1 }).ptr(-90).di(0, .6, 0); tab(1.2, 1.6, 'kuningan').di(0, -.6, 0); }).ptr(0, 0, -38).di(12.4, 23.6, 0); batang([10.4, 21, 0], [12.4, 23.6, 0], 1.9, 'merah'); }, [5, 6.4, 0]);
  bagian('pipahisap', () => { batang([19, 14, 0], [27, 14, 0], 1.7, 'abu'); batang([26.6, 14.6, 0], [26.6, -16, 0], 1.7, 'abu'); batang([25, 14, 0], [28.6, 14, 0], 2.2, 'abu', { b: .3 }); batang([26.6, 11.4, 0], [26.6, 15.8, 0], 2.2, 'abu', { b: .3 }); });
  bagian('otomatis', () => { batang([9, 28, 0], [9, 33, 0], 2, 'abu'); kotak(4, 3.4, 4, .4, 'kuningan').di(9, 34, 0); batang([9, 34, 2], [9, 34, 5], 1, 'kuningan'); kotak(5.4, 7, 4.4, .8, 'hitam').di(9, 36, 7); teks('OTOMATIS', .8, '#fff').di(9, 36, 9.25); }, [0, 0, 0]);
  bagian('pipadorong', () => { batang([9, 35.6, 0], [9, 58, 0], 1.7, 'abu'); batang([9, 35.4, 0], [9, 38.6, 0], 2.2, 'abu', { b: .3 }); });
  bagian('air', () => { batang([9, 14.5, 0], [9, 27.6, 0], 2.6, 'air'); });
  bagian('kabel', () => { pipa([[-9.4, 23, 2], [-14, 22, 5], [-22, 8, 9], [-30, 1, 11]], .5, 'hitam'); });
});
