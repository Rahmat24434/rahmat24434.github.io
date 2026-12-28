// Model alat listrik rumah: kipas angin dan kerabatnya.
import * as B from './bentuk.js';
const { bagian, titik, grup, satu, ulang, kotak, tab, bubut, bola, donat, pipa, batang, pelat, bundar, lingkar, lubang, Lb, jalur, gigi, segi, teks, gambar, label, labelTeks, sekrup, mur, sisip, mulai, Vector3 } = B;

/** Kapasitor kotak kipas: badan hitam, dua kabel, satu telinga baut. */
export const kapasitorKotak = (nilai = '1,5 µF\n400 VAC') => mulai(() => { bagian('kapasitor', () => { kotak(3.7, 2.2, 1.5, .14, 'hitam'); pelat(lubang(bundar(1.1, 1.3, .5, 2.2, 0), Lb.lingkar(.24, 2.35, 0)), .3, 'hitam').di(0, 0, -.5); teks(nilai, .5, '#fff', { w: 3.1, h: 1.7 }).di(-.1, 0, .765); pipa([[-.6, -1, 0], [-.7, -1.9, .1], [-1.6, -3, .5]], .1, 'merah'); pipa([[.4, -1, 0], [.5, -2, .1], [-.3, -3.3, .7]], .1, 'merah'); }); });

const jaring = (R, z0, z1, c) => { donat(R, .28, c).di(0, 0, z0); donat(R * .68, .16, c).di(0, 0, (z0 + z1 * 2) / 3 + (z1 - z0) * .12); donat(R * .3, .2, c).di(0, 0, z1); ulang(56, (i, a) => { grup(() => pipa([[R * .24, 0, z1], [R * .6, 0, z1 - (z1 - z0) * .1], [R * .9, 0, z0 + (z1 - z0) * .5], [R, 0, z0]], .085, c, { s: 5, n: 10, tanpaUjung: 1 })).ptr(0, 0, a); }); };

export const kipas = () => mulai(() => {
  bagian('alas', () => { satu(() => bubut([[0, 0], [13.2, 0], [13.8, .5], [13.6, 1.4], [11, 2.8], [6, 4], [0, 4.2]], 'putih')); bubut([[13.3, 0], [13.95, .3], [13.95, .9], [13.7, 1.2]], 'birum'); });
  bagian('tiang', () => { pelat(bundar(7.2, 15, 2.4), 5.4, 'putih', { b: .7 }).di(0, 9.6, 0); kotak(5.4, 5.6, .5, .4, 'terang').di(0, 8, 2.75); });
  bagian('tombol', () => { ['0', '1', '2', '3'].forEach((s, i) => { kotak(1.05, 2.6, 1, .16, i ? 'birum' : 'merah').di(-1.8 + i * 1.2, 7.6, 3.2); teks(s, .7).di(-1.8 + i * 1.2, 9.6, 3.02); }); });
  bagian('leher', () => { tab(1.7, 5, 'abu').di(0, 18.4, 0); pelat(bundar(4.4, 4.6, 1.4), 2.6, 'putih', { b: .4 }).ptr(0, 90).di(0, 21, -1.4); });
  grup(() => {
    bagian('dinamo', () => {
      grup(() => { tab(4.6, 4.4, 'besi', { b: .3 }); ulang(14, (i, a) => grup(() => kotak(.25, 4, .3, 0, 'abut').di(0, 0, 4.62)).ptr(0, a)); }).ptr(90).di(0, 0, 0);
      for (const z of [-2.75, 2.75]) grup(() => { donat(3.3, .95, 'tembaga'); donat(3.3, .5, 'tembaga').di(0, 0, z > 0 ? .7 : -.7); ulang(8, (i, a) => grup(() => kotak(.35, 2.1, 2.1, .1, 'kertas').di(0, 3.3, 0)).ptr(0, 0, a)); }).di(0, 0, z);
      grup(() => { bubut([[0, 0], [4.9, 0], [4.9, .7], [3.4, 1.5], [1.6, 2.4], [1.6, 3.6], [0, 3.6]], 'besi'); }).ptr(90).di(0, 0, 3.6);
      grup(() => { bubut([[0, 0], [4.9, 0], [4.9, .7], [3.2, 1.6], [1.4, 2.2], [0, 2.2]], 'besi'); }).ptr(-90).di(0, 0, -3.6);
      for (const [x, y] of [[3.5, 3.5], [-3.5, 3.5], [3.5, -3.5], [-3.5, -3.5]]) batang([x, y, -4.2], [x, y, 4.4], .22, 'krom');
    });
    bagian('as', () => { batang([0, 0, 6], [0, 0, 15.2], .42, 'krom', { b: .1 }); batang([-.95, 0, 9.2], [.95, 0, 9.2], .14, 'besi'); });
    bagian('kapasitor', () => { sisip(kapasitorKotak()).ptr(0, 180, 0).di(.3, 5.9, -2.2); }, [0, 10, 0]);
    bagian('kabeldinamo', () => { [['merah', -.9], ['kuning', -.45], ['biru', 0], ['putih', .45], ['hitam', .9]].forEach(([c, x]) => pipa([[x * 1.6, -3.2, -3], [x * 1.4, -4.8, -4.2], [x, -6.4, -3.4], [x * .7, -9, -1.4]], .13, c)); });
    bagian('tutupmotor', () => { satu(() => { grup(() => bubut([[5.9, 0], [6.2, .2], [6.15, 4.5], [5.7, 7.4], [4.4, 9.6], [2.2, 10.7], [0, 11]], 'putih')).ptr(-90).di(0, 0, 1); }); ulang(5, i => kotak(5.6 - Math.abs(i - 2) * .9, .28, .2, .1, 'abut').di(0, 1.6 - i * .8, -9.75 + Math.abs(i - 2) * .22)); }, [0, 0, -17]);
    bagian('kenopayun', () => { tab(.95, 2, 'birum', { b: .2 }).di(0, 6.9, -3.4); batang([0, 5.6, -3.4], [0, 6, -3.4], .3, 'krom'); }, [0, 6, 0]);
    bagian('sekruptutup', () => { sekrup(.42, 2, 'plus').ptr(-90).di(0, 0, -10); }, [0, 0, -24]);
    bagian('jaringbelakang', () => { jaring(18.6, 9.4, 5.2, 'krom'); grup(() => pelat(lubang(lingkar(5), Lb.lingkar(1.7)), .3, 'krom')).di(0, 0, 5.4); }, [0, 0, 10]);
    bagian('murjaring', () => { grup(() => { pelat(lubang(gigi(16, 2.9, .35), Lb.lingkar(1.6)), .9, 'birum'); }).di(0, 0, 6.2); }, [0, 0, 15]);
    bagian('baling', () => { ulang(3, (i, a) => grup(() => grup(() => pelat('M-1.2 1.5C-3 5 -8.4 9 -7.4 14.2C-6.6 17 -1.5 17.4 2.6 16.2C6.4 15 6.2 9.5 3.4 5.5C2.4 4 1.6 2.6 1.2 1.5Z', .35, 'birum', { b: .12 })).ptr(0, 26, 0)).ptr(0, 0, a)); grup(() => bubut([[0, 1.6], [1.9, 1.6], [2.6, 1.1], [2.7, -1.5], [0, -1.5]], 'birum')).ptr(90); }, [0, 0, 24]).di(0, 0, 11);
    bagian('kuncibaling', () => { grup(() => bubut([[0, 1.5], [.9, 1.3], [1.5, .5], [1.6, -.9], [0, -.9]], 'putih')).ptr(90).di(0, 0, 13.8); }, [0, 0, 33]);
    bagian('jaringdepan', () => { jaring(18.6, 9.7, 15.4, 'krom'); grup(() => { bubut([[0, .5], [3.6, .4], [4.6, 0], [4.6, -.4], [0, -.4]], 'putih'); }).ptr(90).di(0, 0, 15.6); }, [0, 0, 44]);
    bagian('klip', () => { ulang(4, (i, a) => grup(() => kotak(2.2, .8, 1.7, .2, 'putih').di(0, 18.75, 9.55)).ptr(0, 0, a + 45)); });
  }).di(0, 25, 0);
  bagian('kabel', () => { pipa([[0, 1, -12], [2, .5, -17], [9, .4, -21], [17, .4, -20]], .38, 'terang'); grup(() => { kotak(3.4, 2.4, 2.4, .8, 'terang'); for (const z of [-.95, .95]) batang([1.6, 0, z], [3.6, 0, z], .24, 'krom', { b: .1 }); }).di(18.6, 1.2, -19.8).ptr(0, 12); });
});

/** Steker dua pin bulat dengan kabel. arah: ujung kabel pada titik (0,0,0) menuju pts. */
const colok = (c = 'terang') => grup(() => { kotak(4.2, 2.6, 2.6, .9, c); ulang(3, i => kotak(.25, 2.7, 2.7, .3, c).di(-1.2 + i * .5, 0, 0)); for (const z of [-.95, .95]) batang([2, 0, z], [4, 0, z], .24, 'krom', { b: .1 }); });

const TAPAK = 'M-10.6 -5.2Q-11.8 -5.2 -11.8 -4V4Q-11.8 5.2 -10.6 5.2H-3Q5.4 4.9 11.6 0Q5.4 -4.9 -3 -5.2Z';
export const setrika = () => mulai(() => {
  bagian('tapak', () => { grup(() => pelat(TAPAK, .9, 'krom', { b: .1 })).ptr(-90).di(0, .45, 0); grup(() => pelat(TAPAK, .7, 'besi', { b: .1 })).ptr(-90).skl(.93, 1, .9).di(0, 1.15, 0);
    pipa([[-10, 1.75, 2.7], [-4, 1.75, 3.5], [2, 1.75, 2.8], [7, 1.75, .9], [7.4, 1.75, 0], [7, 1.75, -.9], [2, 1.75, -2.8], [-4, 1.75, -3.5], [-10, 1.75, -2.7]], .5, 'besi', { n: 60 }); for (const z of [-2.7, 2.7]) { batang([-10, 1.75, z], [-10.9, 1.75, z], .2, 'kuningan'); kotak(.2, 1.2, .8, 0, 'kuningan').di(-10.9, 2.2, z); } for (const [x, z] of [[-7.6, 0], [4.6, 0]]) { tab(.6, 2, 'besi').di(x, 2.4, z); } });
  bagian('termostat', () => { kotak(4.6, .3, 1.5, .05, 'besi').di(-.6, 1.8, 0); for (const x of [-1.6, 0, 1]) { tab(.5, .7, 'gading').di(x, 2.3, 0); kotak(1.7, .12, .9, 0, 'kuningan').di(x - .3, 2.72, 0); } tab(.32, 3.2, 'krom').di(1, 4.3, 0); kotak(2.4, .14, .7, 0, 'tembaga').di(-2.6, 2.3, 0); }, [0, 6, 0]);
  bagian('thermofuse', () => { batang([-8.6, 2.3, 1.2], [-3.2, 2.3, 1.2], .34, 'gading', { b: .1 }); batang([-7, 2.3, 1.2], [-4.8, 2.3, 1.2], .37, 'kuning', { b: .1 }); pipa([[-3.3, 2.3, 1.2], [-2.6, 2.5, .8], [-2.2, 2.8, .2]], .09, 'krom'); pipa([[-8.5, 2.3, 1.2], [-9.6, 2.4, 1.9], [-10.8, 2.7, 2.6]], .09, 'krom'); kotak(.5, .5, 1.6, .05, 'besi').di(-5.9, 2, 1.2); }, [0, 6, 4]);
  bagian('badan', () => {
    satu(() => { grup(() => pelat(TAPAK, 3, 'biru', { b: .7 })).ptr(-90).skl(.97, 1, .95).di(0, 3.1, 0); });
    satu(() => { pipa([[-9.2, 3.6, 0], [-10.2, 6.6, 0], [-8.8, 9.4, 0], [-4.6, 10.4, 0], [1, 10.2, 0], [4.6, 8.4, 0], [6, 5.2, 0], [6.2, 3.4, 0]], 1.5, 'putih', { n: 70, s: 20 }).skl(1, 1, .92); }); pipa([[-7, 11.7, 0], [-4.4, 11.9, 0], [0, 11.75, 0]], .3, 'birum');
  }, [0, 12, 0]);
  bagian('kenop', () => { tab(2.1, 1, 'putih', { b: .25 }).di(1, 5.1, 0); kotak(.35, .3, 1.5, .1, 'merah').di(1, 5.65, 1); }, [0, 17, 0]);
  bagian('tutupbelakang', () => { satu(() => { kotak(1.6, 5, 5.2, .7, 'terang').di(-11.2, 4.4, 0); }); kotak(.5, 2.4, 2.6, .3, 'abu').di(-12, 5, 0); }, [-9, 0, 0]);
  bagian('sekrupbelakang', () => { sekrup(.38, 1.6).ptr(0, 0, 90).di(-12.05, 2.7, 1.7); sekrup(.38, 1.6).ptr(0, 0, 90).di(-12.05, 2.7, -1.7); }, [-14, 0, 0]);
  bagian('kabel', () => { bubut([[0, 0], [.95, 0], [.6, 4], [0, 4]], 'hitam').ptr(0, 0, 80).di(-11.9, 5.2, 0); pipa([[-15.6, 5.8, 0], [-19, 5.4, 0], [-23, 1.6, 2], [-22, .5, 8], [-14, .45, 11], [-6, .45, 11.5]], .42, 'hitam', { n: 70 }); });
  bagian('steker', () => colok('hitam').di(-3.8, 1.35, 11.6));
  bagian('kabeldalam', () => { pipa([[-10.6, 4.8, .5], [-9.8, 4.3, 1.6], [-10.4, 3, 2.7]], .2, 'biru'); pipa([[-10.6, 4.8, -.5], [-9.6, 4.6, -1.4], [-10.6, 3, -2.7]], .2, 'cokelat'); });
});

export const ricecooker = () => mulai(() => {
  bagian('badan', () => { satu(() => bubut([[12.2, .9], [13.2, 1.6], [13.7, 6], [13.7, 19.6], [13.3, 20.2], [11.6, 20.2], [11.6, 19.4], [11.4, 5], [10.4, 3.4], [2.2, 3.4]], 'putih')); donat(13.72, .2, 'birum').ptr(90).di(0, 17.6, 0); for (const s of [-1, 1]) pelat(bundar(5, 2, .9), 2.2, 'birum', { b: .3 }).ptr(0, 90).di(s * 14.2, 15.4, 0); });
  bagian('panel', () => { pelat(bundar(8, 9, 1.6), 1.4, 'terang', { b: .4 }).di(0, 8.6, 13.4); kotak(3.6, 2, .8, .3, 'biru').di(0, 6.6, 14.3); for (const [y, c, s] of [[11.4, 'oranye', 'COOK'], [9.6, 'hijau', 'WARM']]) { tab(.35, .3, c).ptr(90).di(-2, y, 14.15); teks(s, .85).di(1, y, 14.13); } });
  bagian('pelatpemanas', () => { bubut([[2, 4.4], [2.4, 4.9], [8.4, 5.2], [8.9, 4.8], [8.9, 3.9], [2, 3.9], [2, 4.4]], 'krom'); donat(5.6, .12, 'abut').ptr(90).di(0, 5.1, 0); });
  bagian('sensor', () => { tab(1.7, 1.5, 'besi', { b: .25 }).di(0, 5.1, 0); tab(1.1, .1, 'abut').di(0, 5.9, 0); for (const y of [3.7, 4.1]) donat(1.2, .1, 'gelap').ptr(86).di(0, y, 0); }, [0, 6, 0]);
  bagian('panci', () => { satu(() => bubut([[0, 5.5], [8.6, 5.6], [10, 6.6], [10.9, 9], [11.1, 19.6], [12.4, 19.9], [12.4, 20.3], [10.7, 20.3], [10.5, 9.2], [9.6, 7], [8.4, 6], [0, 5.9]], 'besi')); bubut([[10.62, 19.6], [10.45, 9.2], [9.55, 7.1], [8.3, 6.05], [0, 5.95]], 'gelap'); }, [0, 22, 0]);
  bagian('tutup', () => { satu(() => bubut([[0, 25.4], [5, 25], [10, 23.4], [13, 21.4], [13.4, 20.5], [0, 20.5]], 'putih')); kotak(9, 1.5, 2.4, .6, 'birum').di(0, 26, 0); for (const x of [-3.6, 3.6]) kotak(1.6, 1.6, 2, .3, 'birum').di(x, 25, 0); tab(1, .8, 'abu', { b: .2 }).di(0, 24.2, -7); }, [0, 34, 0]);
  bagian('tutupbawah', () => { satu(() => bubut([[0, 0], [10.6, 0], [11.9, .4], [12.3, .9], [0, .9]], 'terang')); for (const a of [30, 150, 270]) grup(() => tab(1.2, .8, 'karet', { b: .2 }).di(9, -.3, 0)).ptr(0, a); ulang(9, i => kotak(.35, .1, 5, 0, 'gelap').di(-3.2 + i * .8, -.02, 0)); }, [0, -14, 0]);
  bagian('sekrupbawah', () => { for (const a of [90, 210, 330]) grup(() => sekrup(.4, 1.6).ptr(180).di(9.4, -.05, 0)).ptr(0, a); }, [0, -21, 0]);
  bagian('ruangbawah', () => { bubut([[2.4, 3.3], [11.2, 3.3], [11.2, 3.1], [2.4, 3.1]], 'besi'); for (const [x, z] of [[-6.6, 2.4], [-6.6, -2.4]]) { kotak(1.5, .9, 1, .1, 'gading').di(x, 2.6, z); tab(.3, .5, 'kuningan').di(x, 2, z); } kotak(3.4, 1.1, 3.4, .1, 'hitam').di(6.8, 2.5, 4.4); });
  bagian('thermofuse', () => { batang([-3.6, 2.2, -4.6], [3.6, 2.2, -4.6], .36, 'gading', { b: .1 }); batang([-1.3, 2.2, -4.6], [1.3, 2.2, -4.6], .42, 'krom', { b: .1 }); pipa([[-3.5, 2.2, -4.6], [-5, 2.2, -4.4], [-6.5, 2, -2.6]], .13, 'krom'); pipa([[3.5, 2.2, -4.6], [5.6, 2.2, -2.6], [6.6, 2.1, 2.6]], .2, 'merah'); }, [0, -5, 0]);
  bagian('klem', () => { kotak(1, .16, 2.4, 0, 'besi').di(0, 1.75, -4.6); sekrup(.3, 1.2).ptr(180).di(0, 1.65, -3.7); }, [0, -9, 0]);
  bagian('kabelbawah', () => { pipa([[-6.6, 2, 2.4], [-3, 1.9, 5.4], [3, 2, 6], [5.4, 2.2, 5]], .22, 'biru'); pipa([[-6.6, 2, -2.4], [-8.8, 2, 0], [-9.6, 2, 3], [-6, 1.8, 8]], .22, 'cokelat'); });
  bagian('kabel', () => { pipa([[0, 3, -13.4], [0, 2.4, -16], [4, .6, -19], [12, .5, -20], [17, .5, -18]], .42, 'terang'); colok('terang').di(19, 1.35, -17).ptr(0, -18); });
});

export const blender = () => mulai(() => {
  bagian('mesin', () => { satu(() => { grup(() => pelat(lubang(bundar(17, 15, 4), Lb.bundar(15.4, 13.4, 3.4)), 12, 'putih', { b: .3 })).ptr(-90).di(0, 7, 0); grup(() => pelat(bundar(16.8, 14.8, 4), .8, 'putih', { b: .3 })).ptr(-90).di(0, 12.6, 0); bubut([[8.2, 12.4], [7, 15.4], [6.2, 16.4], [4.4, 16.4]], 'putih'); }); bubut([[4.4, 16.4], [4.2, 14.6], [0, 14.6]], 'terang'); pelat(bundar(11, 5.6, 1), .5, 'birum').di(0, 6.6, 7.4); ['OFF', '1', '2', 'P'].forEach((s, i) => { kotak(2.1, 2.8, .9, .25, i ? 'putih' : 'merah').di(-3.75 + i * 2.5, 6.2, 7.9); teks(s, .8).di(-3.75 + i * 2.5, 8.6, 7.67); }); });
  bagian('kopling', () => { grup(() => pelat(gigi(8, 1.9, .55), 1.5, 'karet', { b: .1 })).ptr(-90).di(0, 15.9, 0); tab(.55, .5, 'krom').di(0, 16.8, 0); }, [0, 5, 0]);
  bagian('asmotor', () => { tab(.42, 3, 'krom').di(0, 14.8, 0); }, [0, 0, 0]);
  bagian('dudukan', () => { satu(() => bubut([[3.6, 16.6], [6.4, 16.6], [6.7, 17], [6.9, 20], [6.5, 20.4], [5.8, 20.4], [5.8, 18.4], [3.6, 18.4], [3.6, 16.6]], 'birum')); ulang(20, (i, a) => grup(() => kotak(.3, 2.8, .5, .1, 'birum').di(0, 18.6, 6.85)).ptr(0, a)); }, [0, 3, 0]);
  bagian('pisau', () => { bubut([[0, 18.5], [4.9, 18.5], [5.2, 18.8], [5.2, 19.5], [3.4, 19.7], [1.6, 20.6], [.9, 21.6], [0, 21.6]], 'abu'); tab(.4, 1.6, 'krom').di(0, 22, 0); for (const [a, t] of [[0, 24], [180, 24], [90, -14], [270, -14]]) grup(() => grup(() => pelat('M0 -.6H2.6L3.6 .5L2.4 .6H0Z', .14, 'krom')).ptr(-90 + t * .2, 0, 0).ptr(-90, t > 0 ? -t : 14, 0)).ptr(0, a).di(0, 22.4, 0); mur(.75, .6, 'krom').di(0, 23, 0); grup(() => pelat(gigi(8, 1.7, .5), 1.2, 'karet')).ptr(-90).di(0, 17.6, 0); }, [0, 13, 0]);
  bagian('seal', () => { donat(5.05, .32, 'merah').ptr(90).di(0, 19.9, 0); }, [0, 21, 0]);
  bagian('gelas', () => { satu(() => bubut([[5.3, 20.2], [5.7, 20.6], [6.2, 26], [7.6, 40], [7.9, 40.6], [7.5, 40.6], [5.9, 26], [5.2, 20.8]], 'kaca')); ulang(5, i => { teks(String((i + 1) * 300), .9, '#4180c8').di(-1.4, 24.4 + i * 3, 6.3 + i * .3).ptr(-6); kotak(1.6, .12, .05, 0, 'biru').di(.8, 24.4 + i * 3, 6.36 + i * .3); }); pipa([[7.2, 37.4, 0], [10.4, 38, 0], [12, 35, 0], [11.4, 28, 0], [8.8, 24, 0], [6.3, 24, 0]], .8, 'kaca', { n: 60 }); }, [0, 28, 0]);
  bagian('tutup', () => { satu(() => bubut([[0, 43.4], [2.6, 43.4], [2.8, 42], [7.4, 41.8], [8.1, 41.2], [8.1, 40.4], [0, 40.4]], 'biru')); }, [0, 40, 0]);
  bagian('tutupbawah', () => { grup(() => pelat(bundar(16, 14, 4), .9, 'abu', { b: .2 })).ptr(-90).di(0, .6, 0); for (const [x, z] of [[-6, 5], [6, 5], [-6, -5], [6, -5]]) tab(1, .8, 'karet', { b: .2 }).di(x, -.1, z); ulang(8, i => kotak(.4, .2, 5, 0, 'gelap').di(-2.8 + i * .8, .1, 0)); }, [0, -13, 0]);
  bagian('sekrupbawah', () => { for (const [x, z] of [[-7, 0], [7, 0]]) sekrup(.38, 1.6).ptr(180).di(x, .1, z); }, [0, -19, 0]);
  bagian('motor', () => { grup(() => { kotak(9, 4.6, 9, .3, 'besi').di(0, 6.4, 0); ulang(6, i => kotak(9.04, .06, 9.04, 0, 'gelap').di(0, 4.6 + i * .7, 0)); for (const x of [-3, 3]) kotak(1.8, 7, 5.4, .8, 'tembaga').di(x, 6.4, 0); tab(2.4, 4.8, 'abut').di(0, 6.4, 0); tab(1.2, 1.7, 'tembaga').di(0, 2.9, 0); ulang(14, (i, a) => grup(() => kotak(.08, 1.72, .1, 0, 'gelap').di(0, 2.9, 1.2)).ptr(0, a)); kotak(11, .8, 3, .2, 'besi').di(0, 1.7, 0); kotak(11, .8, 3, .2, 'besi').di(0, 10.6, 0); }); });
  bagian('karbon', () => { for (const s of [-1, 1]) kotak(1.4, .8, .9, .05, 'hitam').di(s * 1.95, 2.9, 0); }, [0, 0, 0]);
  bagian('rumahkarbon', () => { for (const s of [-1, 1]) { kotak(3, 1.3, 1.4, .1, 'kuningan').di(s * 3.6, 2.9, 0); ulang(5, i => donat(.35, .07, 'krom').ptr(0, 90).di(s * (3.2 + i * .35), 2.9, 0)); pipa([[s * 5, 2.9, 0], [s * 6, 3.4, .6], [s * 6.2, 5, 1.6]], .16, s > 0 ? 'biru' : 'merah'); } });
  bagian('kabel', () => { pipa([[0, 2.4, -7.4], [0, 1.6, -10], [5, .5, -13], [13, .5, -13]], .4, 'terang'); colok('terang').di(15, 1.35, -13); });
});
