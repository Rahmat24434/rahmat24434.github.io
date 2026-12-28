// Model air, kamar mandi, dan dapur gas.
import * as B from './bentuk.js';
const { bagian, titik, grup, satu, ulang, kotak, tab, bubut, bola, donat, pipa, batang, pelat, bundar, lingkar, lubang, Lb, jalur, gigi, segi, teks, gambar, label, labelTeks, sekrup, mur, sisip, mulai, noda, Vector3 } = B;

const ubin = (w, h, z, u = 10, L = []) => { pelat(lubang(bundar(w, h, .1), ...L), 1.6, 'putih').di(0, 0, z - .8); for (let x = -w / 2 + u; x < w / 2 - .1; x += u) kotak(.18, h, .06, 0, 'abu').di(x, 0, z); for (let y = -h / 2 + u; y < h / 2 - .1; y += u) kotak(w, .18, .06, 0, 'abu').di(0, y, z); };
const ulir = (r, a, b, c = 'krom') => { const n = Math.round(Math.abs(b - a) / .22); ulang(n, i => donat(r, .07, c).di(0, 0, a + (b - a) * (i + .5) / n).ptr(4)); };

/** Keran tembok setengah inci dengan isi keramik. */
export const keran = () => mulai(() => {
  bagian('dinding', () => { ubin(30, 26, 0, 10, [Lb.lingkar(1.7)]); });
  bagian('soket', () => { grup(() => { pelat(lubang(lingkar(1.65), Lb.lingkar(1.05)), 5, 'abu'); }).di(0, 0, -2.6); grup(() => pelat(lubang(lingkar(1.5), Lb.lingkar(1.05)), 1.2, 'kuningan')).di(0, 0, -.5); });
  bagian('flens', () => { grup(() => bubut([[1.15, 0], [3, 0], [2.8, .7], [1.5, 1.2], [1.15, 1.2]], 'krom')).ptr(90).di(0, 0, .1); }, [0, 0, 12]);
  bagian('badan', () => {
    grup(() => { satu(() => { batang([0, 0, -1.6], [0, 0, 4], 1.02, 'krom', { b: .1 }); batang([0, 0, 2.4], [0, 0, 9], 1.35, 'krom', { b: .3 }); batang([0, 0, 6.5], [0, 3, 6.5], 1.55, 'krom', { b: .2 }); pipa([[0, 0, 8.6], [0, .2, 11], [0, -.6, 12.8], [0, -2.6, 13.4], [0, -4.2, 13.4]], 1.1, 'krom'); }); ulir(1.04, -1.5, .6); batang([0, -4.1, 13.4], [0, -5, 13.4], 1.3, 'krom', { b: .1 }); });
  }, [0, 0, 16]);
  bagian('sealtapeulir', () => { grup(() => bubut([[1.06, -1.5], [1.22, -1.3], [1.24, .5], [1.08, .7]], 'putih')).ptr(90); ulang(5, i => donat(1.2, .06, 'terang').di(0, 0, -1.2 + i * .4).ptr(8)); }, [0, 0, 16]);
  bagian('kartrid', () => { grup(() => { tab(1.05, 1.1, 'kuningan').di(0, 2.6, 0); ulang(5, i => donat(1.07, .06, 'kuningan').ptr(90).di(0, 2.2 + i * .2, 0)); grup(() => pelat(segi(6, 1.4), .8, 'kuningan', { b: .08 })).ptr(-90).di(0, 3.6, 0); tab(.85, 1.6, 'putih').di(0, 1.3, 0); for (const s of [-1, 1]) kotak(.6, .7, .2, 0, 'gelap').di(0, 1.3, s * .8); donat(.86, .13, 'hitam').ptr(90).di(0, .5, 0); tab(.5, 1.4, 'kuningan').di(0, 4.6, 0); ulang(12, (i, a) => grup(() => kotak(.12, 1.1, .1, 0, 'kuningan').di(0, 4.7, .5)).ptr(0, a)); }).di(0, 0, 6.5); }, [0, 6, 16]);
  bagian('karetkartrid', () => { grup(() => { donat(.86, .17, 'merah').ptr(90).di(0, .5, 0); }).di(0, 0, 6.5); }, [0, 2.6, 16]);
  bagian('gagang', () => { grup(() => { bubut([[1.7, 3.9], [1.75, 5.2], [1.5, 6], [0, 6.2]], 'krom'); satu(() => { batang([0, 5.4, 1], [0, 6.4, 7], .62, 'krom', { b: .3 }); bola(.8, 'krom').di(0, 6.45, 7.1); }); tab(.55, .2, 'biru').di(0, 6.2, 0); }).di(0, 0, 6.5); }, [0, 13, 16]);
  bagian('sekrupgagang', () => { sekrup(.3, 1).di(0, 6.2, 6.5); }, [0, 17, 16]);
  bagian('tetes', () => { for (const [y, r] of [[-6.4, .42], [-9.4, .36]]) grup(() => bubut([[0, 1.3], [.12, .9], [.55, .1], [.6, -.3], [.4, -.75], [0, -.9]].map(p => [p[0] * r * 1.8, p[1] * r * 1.8]), 'air')).di(0, y, 13.4); });
});

export const kloset = () => mulai(() => {
  bagian('mangkuk', () => { satu(() => { grup(() => pelat(lubang('M-17 0Q-20 14 -17 26Q-12 41 0 42Q12 41 17 26Q20 14 17 0Z', 'M-9.6 8.6Q-12.6 16 -9.6 24Q-6.4 32.6 0 32.6Q6.4 32.6 9.6 24Q12.6 16 9.6 8.6Q0 5.6 -9.6 8.6Z'), 5, 'putih', { b: 1.2 })).ptr(90).di(0, 40, -8); bubut([[10, 0], [11, 1], [9, 10], [10, 22], [16, 36], [17, 40]], 'putih', { n: 60 }).skl(1, 1, 1.18).di(0, 0, 10); kotak(24, 38, 22, 5, 'putih').di(0, 19, -8); }); grup(() => pelat(lubang('M-15 2Q-18 14 -15 25Q-10 38 0 39Q10 38 15 25Q18 14 15 2Z', 'M-9 8Q-12 16 -9 24Q-6 32 0 32Q6 32 9 24Q12 16 9 8Q0 5 -9 8Z'), 1.4, 'birum', { b: .4 })).ptr(90).di(0, 43.8, -8); });
  bagian('airmangkuk', () => { tab(12.6, .4, 'air').skl(1, 1, 1.1).di(0, 32, 10.6); });
  bagian('tangki', () => { satu(() => { kotak(38, 1.6, 16, .5, 'putih').di(0, 42.6, -17); kotak(1.6, 34, 16, .6, 'putih').di(-18.2, 59, -17); kotak(1.6, 34, 16, .6, 'putih').di(18.2, 59, -17); kotak(38, 34, 1.6, .6, 'putih').di(0, 59, -24.2); }); });
  bagian('depantangki', () => { satu(() => { kotak(38, 34, 1.6, .6, 'putih').di(0, 59, -9.6); }); });
  bagian('tutuptangki', () => { satu(() => kotak(40, 3, 18, 1.2, 'putih').di(0, 77.4, -17)); bubut([[0, 0], [2.4, 0], [2.4, 1], [2, 1.4], [0, 1.4]], 'krom').di(0, 78.6, -17); }, [0, 16, 0]);
  bagian('air', () => { kotak(34.6, 24, 12.6, .2, 'air').di(0, 55.6, -17); });
  bagian('airrendah', () => { kotak(34.6, 7, 12.6, .2, 'air').di(0, 47, -17); });
  bagian('katupisi', () => { batang([-12, 43, -17], [-12, 72, -17], 1, 'putih'); tab(2.2, 4.4, 'putih', { b: .3 }).di(-12, 71.4, -17); ulang(8, i => kotak(.5, .2, .9, 0, 'abu').di(-12, 48 + i * 1.6, -16.1)); batang([-10.6, 72, -17], [-7.4, 73, -17], .4, 'putih'); pipa([[-12, 73, -15.6], [-8, 74, -14], [-3, 71, -15], [-1.6, 67.6, -17]], .5, 'putih'); });
  bagian('pelampung', () => { satu(() => { tab(3.2, 6, 'biru', { b: .5 }).di(-12, 64, -17); }); kotak(1.6, 1.4, 1.6, .2, 'merah').di(-8.6, 66, -17); batang([-8.4, 64, -17], [-8.4, 72.4, -17], .22, 'krom'); });
  bagian('katupbuang', () => { bubut([[3, 0], [4.6, 0], [4.6, 1.2], [3.6, 2.2], [3.6, 3], [3, 3]], 'putih').di(2, 43.4, -17); ulang(4, (i, a) => grup(() => kotak(.6, 9, .9, .1, 'putih').di(3.4, 50, 0)).ptr(0, a + 45).di(2, 0, -17)); bubut([[2.4, 0], [3.8, 0], [3.8, 1], [2.4, 1]], 'putih').di(2, 54, -17); batang([-1.6, 45, -17], [-1.6, 68, -17], 1.3, 'birum/.8'); });
  bagian('karetkatup', () => { bubut([[0, 0], [3.6, 0], [3.9, .4], [3.9, .9], [2.8, 1.2], [0, 1.2]], 'merah').di(2, 46.4, -17); }, [0, 12, 0]);
  bagian('batangtombol', () => { batang([2, 47.4, -17], [2, 74, -17], .7, 'putih'); tab(1.8, 1.4, 'putih', { b: .2 }).di(2, 57.4, -17); batang([0, 74, -17], [4, 74, -17], .6, 'putih'); });
  bagian('kranbawah', () => { batang([-16, 36, -26], [-16, 36, -20], 1, 'krom'); batang([-16, 35, -20.6], [-16, 38.6, -20.6], .9, 'krom'); grup(() => pelat(gigi(6, 1.4, .5), .9, 'krom')).di(-16, 36, -19); pipa([[-16, 38.6, -20.6], [-15, 40.6, -19], [-12, 42.4, -17]], .55, 'krom'); });
  bagian('leherangsa', () => { pipa([[0, 30, 12], [0, 16, 10], [0, 11, 4], [0, 16, -3], [0, 25, -8], [0, 22, -14], [0, 8, -15], [0, 1, -15]], 4.2, 'birum/.45', { n: 90 }); });
  bagian('sumbatan', () => { bola(3.6, 'kotor').skl(1, .8, 1).di(0, 12.6, 4); bola(2.6, 'kertas').di(1, 15.4, 7.4); bola(2.2, 'kotor').di(-1, 15.6, -1.4); });
});

export const wastafel = () => mulai(() => {
  bagian('bak', () => { satu(() => { grup(() => pelat(lubang(bundar(50, 38, 7), Lb.bundar(39, 26, 10, 0, 2)), 4, 'putih', { b: .8 })).ptr(-90).di(0, 74, 0); bubut([[2.6, 0], [4, .4], [14, 4], [18, 9], [19, 13], [19.6, 13], [18.8, 8], [14.6, 3], [4, -1], [2.6, -1]], 'putih', { n: 60 }).skl(1, 1, .67).di(0, 60, -1); }); });
  bagian('keranbak', () => { batang([0, 76, 15.6], [0, 76, 15.6].map((v, i) => v + [0, 12, 0][i]), 1.5, 'krom', { b: .3 }); pipa([[0, 86, 15.6], [0, 92, 13], [0, 92, 7], [0, 87, 4.6]], 1.1, 'krom'); batang([0, 88.4, 15.6], [0, 91, 19], .8, 'krom'); }).ptr(0, 180);
  bagian('saringan', () => { bubut([[0, 0], [2.4, 0], [3.2, .8], [3.2, 1.1], [0, .7]], 'krom').di(0, 59.8, -1); ulang(6, (i, a) => grup(() => tab(.32, .1, 'hitam').di(1.4, 0, 0)).ptr(0, a).di(0, 60.7, -1)); }, [0, 26, 0]);
  bagian('leherbuang', () => { bubut([[1.5, 0], [1.6, 0], [1.6, 9], [2.9, 10], [2.9, 11], [1.5, 11]], 'putih').di(0, 48.6, -1); });
  bagian('muratas', () => { bubut([[1.7, 0], [2.7, 0], [2.7, 2.2], [1.7, 2.2]], 'abu').di(0, 49, -1); ulang(12, (i, a) => grup(() => kotak(.4, 1.9, .4, .1, 'abu').di(0, 50, 2.7)).ptr(0, a).di(0, 0, -1)); }, [0, 0, 0]);
  bagian('sifon', () => { satu(() => pipa([[0, 50, -1], [0, 42, -1], [0, 36.6, -1.6], [0, 34, -5], [0, 36.6, -8.6], [0, 40, -9]], 1.75, 'putih', { n: 70 })); }, [0, -12, 0]);
  bagian('murbawah', () => { bubut([[1.8, 0], [2.7, 0], [2.7, 2.2], [1.8, 2.2]], 'abu').di(0, 39.6, -9); ulang(12, (i, a) => grup(() => kotak(.4, 1.9, .4, .1, 'abu').di(0, 40.7, 2.7)).ptr(0, a).di(0, 0, -9)); }, [0, 0, 0]);
  bagian('ringkaret', () => { donat(1.75, .3, 'merah').ptr(90).di(0, 48.6, -1); donat(1.75, .3, 'merah').ptr(90).di(0, 39.2, -9); }, [0, -4, 0]);
  bagian('pipadinding', () => { satu(() => { pipa([[0, 40.4, -9], [0, 44.6, -9.4], [0, 46, -12], [0, 46, -18]], 1.6, 'putih', { n: 50 }); }); grup(() => bubut([[1.6, 0], [3.6, 0], [3.2, .8], [1.6, 1.2]], 'krom')).ptr(90).di(0, 46, -18); });
  bagian('dindingbak', () => { pelat(bundar(62, 54, .1), 1.4, 'tembok').di(0, 56, -19.4); });
  bagian('sumbat', () => { bola(1.5, 'kotor').di(0, 34.6, -4.6); bola(1.2, 'gelap').di(0, 35.6, -7); pipa([[0, 38, -1.4], [.4, 36, -2.4], [-.3, 35, -4], [.2, 35.4, -6]], .5, 'cokelat'); });
});

export const pipapvc = () => mulai(() => {
  bagian('pipakiri', () => { satu(() => { batang([-30, 0, 0], [-4, 0, 0], 1.6, 'terang', { buka: 1 }); batang([-30, 0, 0], [-4, 0, 0], 1.3, 'abu', { buka: 1 }); }); grup(() => pelat(lubang(lingkar(1.6), Lb.lingkar(1.3)), .06, 'terang')).ptr(0, 90).di(-4, 0, 0); }, [-7, 0, 0]);
  bagian('pipakanan', () => { satu(() => { batang([4, 0, 0], [30, 0, 0], 1.6, 'terang', { buka: 1 }); batang([4, 0, 0], [30, 0, 0], 1.3, 'abu', { buka: 1 }); }); grup(() => pelat(lubang(lingkar(1.6), Lb.lingkar(1.3)), .06, 'terang')).ptr(0, 90).di(4, 0, 0); }, [7, 0, 0]);
  bagian('potongan', () => { batang([-4, 0, 0], [4, 0, 0], 1.6, 'terang'); });
  bagian('retak', () => { pipa([[-1.8, 1.2, 1.2], [-.8, 1, 1.35], [-.2, 1.4, .9], [.8, 1.05, 1.3], [1.8, 1.3, 1.05]], .1, 'hitam', { s: 6 }); }); bagian('semburan', () => { for (const [x, y, z] of [[-1.4, 6, 3], [0, 7, 2.6], [1.2, 5.6, 3.4]]) pipa([[x * .3, 1.3, 1], [x * .7, y * .7, z * .8], [x * 1.5, y, z * 1.4], [x * 2, y * .8, z * 1.9]], .16, 'air'); });
  bagian('garispotong', () => { for (const x of [-4, 4]) grup(() => donat(1.64, .07, 'merah')).ptr(0, 90).di(x, 0, 0); });
  bagian('lem', () => { for (const s of [-1, 1]) batang([s * 4.02, 0, 0], [s * 6.4, 0, 0], 1.64, 'biru/.55', { buka: 1 }); });
  bagian('soketkiri', () => { satu(() => { grup(() => bubut([[1.62, -2.6], [2.05, -2.6], [2.05, 2.6], [1.62, 2.6], [1.62, .2], [1.35, .2], [1.35, -.2], [1.62, -.2], [1.62, -2.6]], 'abu')).ptr(0, 0, 90).di(-4, 0, 0); }); }, [3.5, 0, 0]);
  bagian('soketkanan', () => { satu(() => { grup(() => bubut([[1.62, -2.6], [2.05, -2.6], [2.05, 2.6], [1.62, 2.6], [1.62, .2], [1.35, .2], [1.35, -.2], [1.62, -.2], [1.62, -2.6]], 'abu')).ptr(0, 0, 90).di(4, 0, 0); }); }, [-3.5, 0, 0]);
  bagian('sambungan', () => { satu(() => { batang([-3.8, 0, 0], [3.8, 0, 0], 1.6, 'putih', { buka: 1 }); batang([-3.8, 0, 0], [3.8, 0, 0], 1.3, 'abu', { buka: 1 }); }); });
});

const tungku = (x, z, r) => { bagian('mangkuk' + (x < 0 ? 'kiri' : 'kanan'), () => { bubut([[0, 0], [r * .5, 0], [r * .75, .6], [r * .8, 1.8], [r * .62, 2.2], [0, 2.2]], 'abut').di(x, 9.4, z); }); bagian('kepala' + (x < 0 ? 'kiri' : 'kanan'), () => { satu(() => bubut([[r * .3, 0], [r * .72, .2], [r * .8, .9], [r * .66, 1.6], [r * .3, 1.8], [r * .3, 0]], 'kuningan').di(x, 11.7, z)); ulang(28, (i, a) => grup(() => batang([0, .75, r * .7], [0, .85, r * .81], .14, 'hitam')).ptr(0, a).di(x, 11.7, z)); }, [0, 6, 0]); };
export const kompor = () => mulai(() => {
  bagian('badankompor', () => { satu(() => kotak(70, 8, 38, 1.4, 'krom').di(0, 5, 0)); kotak(68, .5, 30, .4, 'abu').di(0, 9.1, -2); for (const x of [-30, 30]) for (const z of [-15, 15]) tab(1.6, 1.4, 'karet').di(x, .6, z); });
  bagian('knop', () => { for (const x of [-18, 18]) grup(() => { tab(2.8, 2, 'hitam', { b: .4 }); kotak(1.1, 1.4, 5.2, .4, 'gelap').di(0, 1.2, 0); }).ptr(90).di(x, 5, 20); });
  bagian('tatakan', () => { for (const x of [-18, 18]) { donat(9.6, .42, 'hitam').ptr(90).di(x, 9.9, -2); ulang(5, (i, a) => grup(() => { batang([4.6, 14.8, 0], [10, 14.8, 0], .42, 'hitam'); batang([10, 15, 0], [9.6, 9.8, 0], .42, 'hitam'); }).ptr(0, a + 18).di(x, 0, -2)); } }, [0, 15, 0]);
  tungku(-18, -2, 5.6); tungku(18, -2, 5.6);
  bagian('pemantik', () => { for (const x of [-18, 18]) { batang([x + 4.4, 9.2, 2.2], [x + 4.4, 12, 2.2], .34, 'putih', { b: .1 }); batang([x + 4.4, 12, 2.2], [x + 4.2, 12.7, 1.8], .09, 'krom'); } });
  bagian('spuyer', () => { for (const x of [-18, 18]) { batang([x, 6, 14], [x, 6, 10], .5, 'kuningan'); grup(() => pelat(segi(6, .7), .8, 'kuningan')).di(x, 6, 10); } });
  bagian('apibiru', () => { for (const x of [-18, 18]) ulang(18, (i, a) => grup(() => grup(() => bubut([[0, 2.8], [.26, 1.6], [.42, .7], [.2, 0], [0, 0]], 'api')).ptr(38).di(0, 12.6, 4.4)).ptr(0, a).di(x, 0, -2)); });
  bagian('apimerah', () => { ulang(12, (i, a) => grup(() => grup(() => bubut([[0, 5 + (i % 3)], [.4, 3], [.75, 1.2], [.3, 0], [0, 0]], i % 2 ? 'oranye' : 'kuning')).ptr(24).di(0, 12.6, 4.2)).ptr(0, a).di(-18, 0, -2)); });
  bagian('sumbatlubang', () => { ulang(9, (i, a) => grup(() => bola(.32, 'kotor').di(0, .85, 4.5)).ptr(0, 30 + i * 12.86).di(-18, 11.7, -2)); }, [0, 6, 0]);
  bagian('salurangas', () => { batang([24, 6, -19], [24, 6, -23], .8, 'krom'); ulang(3, i => grup(() => donat(.85, .16, 'krom')).di(24, 6, -21 - i * .7)); });
  bagian('selang', () => { pipa([[24, 6, -21], [24, 6, -28], [34, 2, -34], [50, 1.2, -32], [66, 4, -24], [70, 20, -14], [66, 36, -8], [61.4, 38.9, -5.4], [57, 38.2, -3.1]], 1, 'oranye', { n: 120 }); });
  bagian('klem', () => { for (const [p, r] of [[[24, 6, -22.4], [0, 0, 0]], [[59, 38.7, -4.2], [0, 58, 0]]]) grup(() => { pelat(lubang(lingkar(1.35), Lb.lingkar(1.1)), 1, 'krom'); kotak(1.2, .9, 1.1, .1, 'krom').di(0, 1.7, 0); sekrup(.35, .8).ptr(0, 0, 90).di(-.6, 1.7, 0); }).ptr(...r).di(...p); });
  bagian('tabung', () => { satu(() => bubut([[0, 1], [8, 1], [11, 3.4], [12.6, 7], [12.6, 18], [11, 22.4], [7, 25.4], [0, 26]], 'hijau').di(52, 0, 0)); donat(12.64, .3, 'hijau').ptr(90).di(52, 12.4, 0); bubut([[9.4, 0], [9.8, 0], [9, 3.6], [8.6, 3.6]], 'hijau').di(52, 0, 0); for (const a of [30, 150, 270]) grup(() => pelat('M-3 0H3V7Q3 8.4 1.6 8.4H-1.6Q-3 8.4 -3 7Z', .5, 'hijau').di(0, 24, 7.4)).ptr(0, a).di(52, 0, 0); });
  bagian('katuptabung', () => { bubut([[0, 0], [1.8, 0], [1.8, 1.4], [1.4, 1.8], [1.4, 3.4], [.9, 3.4], [.9, 2.4], [0, 2.4]], 'kuningan').di(52, 26, 0); });
  bagian('karettabung', () => { donat(.95, .26, 'merah').ptr(90).di(52, 29.3, 0); }, [0, 5, 0]);
  bagian('regulator', () => { satu(() => { bubut([[1.5, 0], [2.4, 0], [2.6, 1], [2.6, 4], [4.2, 5.4], [4.4, 7], [3.4, 8.4], [0, 8.8]], 'biru').di(52, 29.4, 0); batang([52, 36.6, 0], [58, 38.4, -3.6], 1, 'krom'); }); pelat(bundar(5, 2, .6), 1.4, 'hitam', { b: .3 }).di(52, 39, 0).ptr(-90); }, [0, 12, 0]);
  bagian('busa', () => { ulang(16, i => { const a = i * 2.4; bola(.42 + (i % 4) * .16, 'putih').di(52 + Math.cos(a) * 2.2, 29.2 + (i % 5) * .3, Math.sin(a) * 2.2); }); });
});
