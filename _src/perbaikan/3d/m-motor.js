// Model motor, mobil, dan sepeda.
import * as B from './bentuk.js';
const { bagian, titik, grup, satu, ulang, kotak, tab, bubut, bola, donat, pipa, batang, pelat, bundar, lingkar, lubang, Lb, jalur, gigi, segi, teks, gambar, label, labelTeks, sekrup, mur, sisip, mulai, noda, Vector3 } = B;
const D = Math.PI / 180;

const banLuar = (R, r, c = 'karet') => { grup(() => { satu(() => bubut(Array.from({ length: 25 }, (_, i) => { const t = (-130 + i * 260 / 24) * D; return [R + Math.cos(t) * r, Math.sin(t) * r * .95]; }), c, { n: 90 })); }).ptr(90); ulang(44, (i, a) => grup(() => { for (const s of [-1, 1]) kotak(1.1, .4, r * .72, .1, 'gelap').ptr(0, s * 28, 0).di(0, R + r * .985, s * r * .42); }).ptr(0, 0, a)); };
export const rodamotor = () => mulai(() => {
  bagian('ban', () => banLuar(19.6, 5));
  bagian('velg', () => { grup(() => { bubut([[17.2, -4.2], [18.2, -4.2], [18, -3], [15.6, -2.4], [15.6, 2.4], [18, 3], [18.2, 4.2], [17.2, 4.2]], 'krom', { n: 90 }); bubut([[1, -4], [4.4, -4], [4.8, -2], [4.8, 2], [4.4, 4], [1, 4]], 'gelap'); }).ptr(90); ulang(5, (i, a) => grup(() => pelat('M-2.4 4.2L-1.3 15.8H1.3L2.4 4.2Z', 2.6, 'abut', { b: .4 })).ptr(0, 0, a)); });
  bagian('cakram', () => { grup(() => pelat(lubang(lingkar(11), Lb.lingkar(6.4)), .45, 'besi', { n: 60 })).di(0, 0, 5); ulang(12, (i, a) => grup(() => tab(.55, .5, 'gelap').ptr(90).di(0, 8.9, 5)).ptr(0, 0, a)); ulang(5, (i, a) => grup(() => { kotak(2.2, 3.4, .5, .2, 'besi').di(0, 5.4, 4.9); sekrup(.55, 1, 'L').ptr(90).di(0, 4, 5.1); }).ptr(0, 0, a)); });
  bagian('asroda', () => { batang([0, 0, -7], [0, 0, 7.4], .75, 'krom'); grup(() => mur(1.4, 1)).di(0, 0, 6.6).ptr(90); });
  bagian('pentil', () => { grup(() => { bubut([[0, 0], [.55, 0], [.5, 1.6], [.38, 1.8], [.38, 3.2], [0, 3.2]], 'hitam'); tab(.45, 1, 'kuningan').di(0, 3.2, 0); }).ptr(0, 0, 180).di(0, -12.2, 0).ptr(0, 0, 0); });
  titik('tusuk', 17.4, 17.4, 0);
  bagian('paku', () => { grup(() => { tab(.18, 3, 'besi').di(0, .6, 0); tab(.55, .16, 'besi').di(0, 2.1, 0); }).ptr(0, 0, -45).di(17.2, 17.2, 0); });
  bagian('cacing', () => { grup(() => { for (const s of [-1, 1]) pipa([[s * .22, -1, 0], [s * .22, 1, 0], [s * .5, 2.4, .1]], .26, 'cokelat'); }).ptr(0, 0, -45).di(17.2, 17.2, 0); });
  bagian('penusukT', () => { grup(() => { tab(.18, 9, 'krom').di(0, 4, 0); ulang(9, i => donat(.2, .06, 'gelap').ptr(70).di(0, .4 + i * .5, 0)); batang([-4.4, 9, 0], [4.4, 9, 0], .85, 'merah', { b: .3 }); }).ptr(0, 0, -45).di(17.2, 17.2, 0); });
  bagian('jarumT', () => { grup(() => { for (const s of [-1, 1]) batang([s * .16, 0, 0], [s * .16, 8.4, 0], .1, 'krom'); batang([-4.4, 9, 0], [4.4, 9, 0], .85, 'kuning', { b: .3 }); for (const s of [-1, 1]) pipa([[0, .6, 0], [s * 1.4, .9, 0], [s * 3.6, .5, .3]], .26, 'cokelat'); }).ptr(0, 0, -45).di(18.6, 18.6, 0); });
});
export const remcakram = () => mulai(() => {
  bagian('cakram', () => { grup(() => pelat(lubang(lingkar(13), Lb.lingkar(7.4)), .45, 'besi', { n: 70 })); ulang(14, (i, a) => grup(() => tab(.6, .5, 'gelap').ptr(90).di(0, 10.6, 0)).ptr(0, 0, a)); ulang(5, (i, a) => grup(() => { kotak(2.4, 4, .5, .2, 'besi').di(0, 6.2, 0); }).ptr(0, 0, a)); grup(() => tab(4.8, 3, 'gelap', { b: .3 })).ptr(90).di(0, 0, -1.8); });
  bagian('garpu', () => { batang([8, -14, 4.6], [8, 22, 4.6], 2.4, 'krom', { b: .3 }); batang([8, 8, 4.6], [8, 26, 4.6], 1.9, 'besi', { b: .3 }); kotak(4, 9, 1.6, .4, 'krom').di(10.6, 5, 4); batang([0, 0, -3.6], [0, 0, 6.6], 1, 'krom'); kotak(9, 3.6, 2.2, 1, 'krom').di(4.4, -.6, 4.6); });
  bagian('kaliper', () => { satu(() => { kotak(6.6, 10.4, 3.2, 1, 'kuning').di(13, 5, 3.1); kotak(6.6, 10.4, 1.9, .8, 'kuning').di(13, 5, -2.6); kotak(2.6, 10.4, 6.4, .8, 'kuning').di(15.4, 5, .2); grup(() => tab(2.7, 2, 'kuning', { b: .4 })).ptr(90).di(12.2, 5, 5.2); }); pipa([[15, 9.4, 4.2], [16, 13, 5], [14, 19, 6], [11, 25, 6]], .5, 'hitam'); }, [12, 0, 0]);
  bagian('bautkaliper', () => { for (const y of [1.8, 8.2]) sekrup(.75, 3, 'hex').ptr(90).di(10.4, y, 5.2); }, [0, 0, 8]);
  bagian('piston', () => { grup(() => { bubut([[0, 0], [2, 0], [2, 1.6], [1.5, 1.6], [1.5, .5], [0, .5]], 'krom'); }).ptr(90).di(12.2, 5, 1.2).ptr(-90, 0, 180); }, [12, 0, 0]);
  bagian('kampasluar', () => { pelat('M-2.6 -4.4H2Q3 -4.4 3 -3.4V3.4Q3 4.4 2 4.4H-2.6Z', .35, 'gelap').di(12, 5, 1.35); pelat('M-2.2 -3.8H1.8V3.8H-2.2Z', .85, 'cokelat').di(12, 5, .75); }, [0, 0, 0]);
  bagian('kampasdalam', () => { pelat('M-2.6 -4.4H2Q3 -4.4 3 -3.4V3.4Q3 4.4 2 4.4H-2.6Z', .35, 'gelap').di(12, 5, -1.35); pelat('M-2.2 -3.8H1.8V3.8H-2.2Z', .85, 'cokelat').di(12, 5, -.75); }, [0, 0, 0]);
  bagian('pinkampas', () => { batang([14, 9, -3.4], [14, 9, 5.6], .3, 'krom'); sekrup(.55, .8, 'L').ptr(90).di(14, 9, 5); }, [0, 0, 14]);
});
/** Kepala silinder dengan busi. */
export const kepalamesin = () => mulai(() => {
  bagian('blok', () => { ulang(9, i => pelat(bundar(17 - (i > 6 ? (i - 6) * 1.6 : 0), 15, 1.6), .5, 'abut', { b: .08 }).ptr(-90).di(0, 1 + i * 1.25, 0)); tab(5.4, 12, 'besi').di(0, 6, 0); pelat(bundar(14, 12, 1.6), 5, 'abut', { b: .5 }).ptr(-90).di(0, 14, 0); for (const [x, z] of [[-5.4, -4.4], [5.4, -4.4], [-5.4, 4.4], [5.4, 4.4]]) sekrup(.7, 1, 'hex').di(x, 16.5, z); });
  bagian('lubangbusi', () => { grup(() => { pelat(lubang(lingkar(1.9), Lb.lingkar(.72)), .8, 'krom'); }).di(0, 13.6, 6.4); });
  bagian('busi', () => { grup(() => { busi(); }).ptr(90).di(0, 13.6, 6.4); }, [0, 0, 11]);
  bagian('cop', () => { satu(() => { grup(() => { bubut([[.5, 4], [1.5, 4], [1.6, 5], [1.4, 8.4], [1.2, 9.2], [0, 9.6]], 'hitam'); }).ptr(90).di(0, 13.6, 6.4); }); pipa([[0, 13.6, 15.4], [0, 14.6, 17.4], [3, 18, 18], [8, 22, 12], [10, 24, 0]], .42, 'hitam'); }, [0, 2, 12]);
});
const busi = () => { batang([0, -3.4, 0], [0, 0, 0], .68, 'krom'); ulang(9, i => donat(.68, .07, 'krom').ptr(84).di(0, -3.1 + i * .33, 0)); batang([0, -3.9, 0], [0, -3.3, 0], .22, 'terang'); batang([0, -4.1, 0], [0, -3.6, 0], .11, 'gelap'); pipa([[.5, -3.4, 0], [.5, -4.2, 0], [.3, -4.36, 0], [-.05, -4.36, 0]], .11, 'krom', { s: 6 }); donat(.8, .16, 'besi').ptr(90).di(0, .1, 0); grup(() => pelat(segi(6, 1.18), 1.2, 'krom', { b: .06 })).ptr(-90).di(0, .9, 0); bubut([[0, 1.5], [.85, 1.5], [.72, 2.4], [.66, 5], [.4, 5.2], [0, 5.2]], 'putih'); ulang(4, i => donat(.68, .06, 'terang').ptr(90).di(0, 3 + i * .5, 0)); tab(.3, 1, 'krom').di(0, 5.6, 0); };
export const businya = () => mulai(() => { bagian('busi', busi); titik('celah', .1, -4.22, 0); titik('keramik', 0, -3.6, 0); });
export const akimotor = () => mulai(() => {
  bagian('dudukanaki', () => { satu(() => { kotak(17, 1, 11, .3, 'hitam').di(0, 0, 0); kotak(1, 7, 11, .3, 'hitam').di(-8, 3.2, 0); kotak(1, 7, 11, .3, 'hitam').di(8, 3.2, 0); kotak(17, 7, 1, .3, 'hitam').di(0, 3.2, -5); }); });
  bagian('aki', () => { kotak(14.6, 9, 8.4, .3, 'gelap').di(0, 5.2, 0); kotak(14.8, 1.2, 8.6, .3, 'hitam').di(0, 9.6, 0); gambar(11, 4.6, (x, w, h) => { x.fillStyle = '#f4c63a'; x.fillRect(0, 0, w, h); x.fillStyle = '#26323a'; x.font = '800 1.9px Atkinson, Arial'; x.textAlign = 'center'; x.fillText('12V 5Ah', w / 2, 2.4); x.font = '600 1px Atkinson, Arial'; x.fillText('AKI KERING (MF)', w / 2, 3.9); }).di(0, 5.2, 4.23); for (const [x, s] of [[-5.6, '+'], [5.6, '−']]) teks(s, 2, s === '+' ? '#ff7a66' : '#cfe3ff').ptr(-90).di(x + (x < 0 ? 2.4 : -2.4), 10.24, 1.6); });
  bagian('terminalplus', () => { kotak(1.7, 1.6, 1.7, .1, 'krom').di(-5.6, 10.7, 2.4); }); bagian('terminalmin', () => { kotak(1.7, 1.6, 1.7, .1, 'krom').di(5.6, 10.7, 2.4); });
  bagian('kabelplus', () => { pelat(lubang(bundar(1.6, 2.6, .7), Lb.lingkar(.35, 0, .4)), .2, 'krom').ptr(-90).di(-5.6, 11.6, 2.9); pipa([[-5.6, 11.6, 4.2], [-6, 11.8, 6], [-10, 14, 7], [-15, 18, 2]], .5, 'merah'); }, [-3, 6, 3]);
  bagian('kabelmin', () => { pelat(lubang(bundar(1.6, 2.6, .7), Lb.lingkar(.35, 0, .4)), .2, 'krom').ptr(-90).di(5.6, 11.6, 2.9); pipa([[5.6, 11.6, 4.2], [6, 11.8, 6], [10, 14, 7], [15, 18, 2]], .5, 'hitam'); }, [3, 6, 3]);
  bagian('bautplus', () => { sekrup(.55, 1).di(-5.6, 11.75, 2.5); }, [0, 6, 0]); bagian('bautmin', () => { sekrup(.55, 1).di(5.6, 11.75, 2.5); }, [0, 6, 0]);
  bagian('tutupplus', () => { kotak(2.6, 2.4, 3, .5, 'merah').di(-5.6, 12.2, 2.8); }, [0, 9, 0]);
  bagian('sabukaki', () => { kotak(1.6, .3, 8.8, .1, 'karet').di(0, 10.4, 0); }, [0, 8, 0]);
});
export const bakmesin = () => mulai(() => {
  bagian('mesin', () => { satu(() => { pelat('M-19 -7H14Q21 -7 22 0V8Q20 14 12 14H-8Q-19 13 -20 3Z', 17, 'abut', { b: 1.6 }).di(0, 18, 0); }); grup(() => { tab(9, 3, 'besi', { b: .6 }); ulang(6, (i, a) => grup(() => sekrup(.7, 1, 'hex').di(7.6, 1.6, 0)).ptr(0, a)); }).ptr(90).di(-8, 20, 9.2); grup(() => tab(6, 2.4, 'besi', { b: .6 })).ptr(90).di(10, 20.6, 9); ulang(7, i => kotak(15, .5, 13, .2, 'abut').di(9, 33 + i * 1.5, 0)); kotak(12, 11, 10, .5, 'besi').di(9, 37, 0); });
  bagian('bautbuang', () => { sekrup(1.15, 1.8, 'hex').ptr(180).di(-4, 10.9, 2); }, [0, -7, 0]);
  bagian('ringbuang', () => { donat(1, .22, 'tembaga').ptr(90).di(-4, 10.8, 2); }, [0, -3.4, 0]);
  bagian('lubangbuang', () => { tab(.8, .1, 'hitam').di(-4, 10.95, 2); });
  bagian('aliranoli', () => { pipa([[-4, 11, 2], [-4, 6, 2.2], [-4, 1.6, 2]], .55, 'oli'); });
  bagian('tutupisi', () => { grup(() => { bubut([[0, 0], [1.6, 0], [1.6, .6], [0, .6]], 'hitam'); pelat(bundar(2.6, 1.6, .5, 0, .6), .7, 'hitam', { b: .1 }).di(0, 0, 0); batang([0, 0, 0], [0, -7.4, 0], .22, 'krom'); kotak(.5, 2, .12, 0, 'oli').di(0, -6.4, 0); }).di(17, 31.4, 3); tab(1.5, 3, 'abut').di(17, 30, 3); }, [4, 11, 0]);
  bagian('bakioli', () => { grup(() => { bubut([[0, .4], [11, .4], [12.4, 5.4], [13, 5.6], [13, 5.2], [12.7, 5.2], [11.3, 0], [0, 0]], 'biru'); tab(11.2, .5, 'oli').di(0, 1.4, 0); }).di(-4, 0, 2); });
});
const mata = (x, y, a, luar) => grup(() => { if (luar) { for (const z of [-.95, .95]) pelat('M-.8 0A'.slice(0, 0) + 'M-1.35 0C-1.35 .75 -.45 .55 0 .42C.45 .55 1.35 .75 1.35 0C1.35 -.75 .45 -.55 0 -.42C-.45 -.55 -1.35 -.75 -1.35 0Z', .2, 'besi').di(0, 0, z * .75); } else { for (const z of [-.42, .42]) pelat('M-1.35 0C-1.35 .75 -.45 .55 0 .42C.45 .55 1.35 .75 1.35 0C1.35 -.75 .45 -.55 0 -.42C-.45 -.55 -1.35 -.75 -1.35 0Z', .2, 'abut').di(0, 0, z); } for (const s of [-1, 1]) batang([s * .64, 0, -.86], [s * .64, 0, .86], .24, luar ? 'krom' : 'kuningan'); }).ptr(0, 0, a).di(x, y, 0);
/** Rantai mengelilingi dua gir. */
const lingkarRantai = (x1, r1, x2, r2, P = 1.3, lewati = () => false) => { const d = x2 - x1, al = Math.acos((r1 - r2) / d), t = []; const T = al / D; const L1 = r1 * (2 * Math.PI - 2 * al), L2 = r2 * 2 * al, Lt = Math.sqrt(d * d - (r1 - r2) ** 2), S = L1 + L2 + 2 * Lt, n = Math.round(S / P / 2) * 2; for (let i = 0; i < n; i++) { let s = i / n * S, x, y, a; if (s < Lt) { const u = s / Lt, p = [x1 + r1 * Math.cos(al), r1 * Math.sin(al)], q = [x2 + r2 * Math.cos(al), r2 * Math.sin(al)]; x = p[0] + (q[0] - p[0]) * u; y = p[1] + (q[1] - p[1]) * u; a = Math.atan2(q[1] - p[1], q[0] - p[0]); } else if ((s -= Lt) < L2) { const b = al - s / r2; x = x2 + r2 * Math.cos(b); y = r2 * Math.sin(b); a = b - Math.PI / 2; } else if ((s -= L2) < Lt) { const u = s / Lt, p = [x2 + r2 * Math.cos(al), -r2 * Math.sin(al)], q = [x1 + r1 * Math.cos(al), -r1 * Math.sin(al)]; x = p[0] + (q[0] - p[0]) * u; y = p[1] + (q[1] - p[1]) * u; a = Math.atan2(q[1] - p[1], q[0] - p[0]); } else { s -= Lt; const b = -al - s / r1; x = x1 + r1 * Math.cos(b); y = r1 * Math.sin(b); a = b - Math.PI / 2; } if (!lewati(x, y)) mata(x, y, a / D, i % 2); } };
export const rantai = () => mulai(() => {
  bagian('gir', () => { pelat(lubang(gigi(38, 8.1, .7, .5), Lb.lingkar(4.6)), .6, 'krom').di(-20, 0, 0); ulang(4, (i, a) => grup(() => { kotak(1.8, 5, .6, .2, 'krom').di(0, 3.4, 0); sekrup(.6, 1, 'hex').ptr(90).di(0, 4.6, .4); }).ptr(0, 0, a + 45).di(-20, 0, 0)); grup(() => tab(3.2, 6, 'gelap', { b: .3 })).ptr(90).di(-20, 0, -3.4); });
  bagian('girdepan', () => { pelat(lubang(gigi(15, 3, .7, .5), Lb.lingkar(1)), .8, 'krom').di(24, 0, 0); });
  bagian('rantai', () => { lingkarRantai(-20, 8.6, 24, 3.5); });
  bagian('lenganayun', () => { satu(() => { kotak(46, 4.4, 2.4, .8, 'gelap').di(2, -.2, 3.4); kotak(12, 5, 2.2, .8, 'gelap').di(-22, 0, 3.4); }); ulang(7, i => kotak(.16, 1.6, .1, 0, 'putih').di(-26.4 + i * .8, 1.2, 4.55)); });
  bagian('asbelakang', () => { batang([-20, 0, -6], [-20, 0, 5.6], .8, 'krom'); grup(() => mur(1.7, 1.2)).ptr(90).di(-20, 0, 5.4); });
  bagian('baustel', () => { batang([-31, 0, 3.4], [-24, 0, 3.4], .45, 'krom'); grup(() => mur(1.1, .8)).ptr(0, 0, 90).di(-29.4, 0, 3.4); grup(() => mur(1.1, .8)).ptr(0, 0, 90).di(-28.2, 0, 3.4); });
  bagian('ban', () => { grup(() => { satu(() => bubut(Array.from({ length: 21 }, (_, i) => { const t = (-120 + i * 12) * D; return [21 + Math.cos(t) * 4.6, Math.sin(t) * 4.4]; }), 'karet', { n: 80 })); }).ptr(90).di(-20, 0, -8); grup(() => bubut([[16.4, -3], [18.6, -3.4], [18.6, 3.4], [16.4, 3]], 'krom', { n: 80 })).ptr(90).di(-20, 0, -8); });
});
export const rodamobil = () => mulai(() => {
  bagian('ban', () => { banLuar(23.4, 6.8); });
  bagian('velg', () => { grup(() => bubut([[18, -6], [19.8, -6.4], [19.6, -4], [17.6, -3], [17.6, 3], [19.6, 4], [19.8, 6.4], [18, 6]], 'krom', { n: 90 })).ptr(90); ulang(5, (i, a) => grup(() => satu(() => pelat('M-4.4 4L-2.8 18H2.8L4.4 4Z', 2, 'terang', { b: .6 }).di(0, 0, 3.6))).ptr(0, 0, a + 36)); grup(() => tab(6.6, 2, 'terang', { b: .5 })).ptr(90).di(0, 0, 3.7); grup(() => tab(2.4, .8, 'gelap', { b: .2 })).ptr(90).di(0, 0, 5); });
  ulang(5, (i, a) => bagian('mur' + (i + 1), () => { const t = a * D; grup(() => { pelat(segi(6, 1.15), 2, 'krom', { b: .2 }); }).di(Math.sin(t) * 5, Math.cos(t) * 5, 5.4); }, [0, 0, 12]));
  bagian('teromol', () => { grup(() => tab(15, 3, 'gelap', { b: .4 })).ptr(90).di(0, 0, -6.4); grup(() => tab(6.4, 5, 'besi', { b: .3 })).ptr(90).di(0, 0, -2.4); ulang(5, (i, a) => { const t = a * D; batang([Math.sin(t) * 5, Math.cos(t) * 5, 0], [Math.sin(t) * 5, Math.cos(t) * 5, 5.6], .6, 'krom'); }); });
  bagian('bodimobil', () => { satu(() => { pelat(lubang('M-62 -14V14Q-60 26 -40 30L44 33Q62 34 64 20V-14H38Q36 34 0 34Q-36 34 -38 -14Z'), 5, 'biru', { b: 1.4 }).di(0, 0, -5); }); kotak(24, 3.6, 5.4, .8, 'gelap').di(-50, -15, -5); kotak(26, 3.6, 5.4, .8, 'gelap').di(51, -15, -5); kotak(9, 6, 1, 1.4, 'kaca').di(57, 21, -2.2); });
});
export const jumperaki = () => mulai(() => {
  const aki = (x, n) => { bagian('aki' + n, () => { kotak(23, 16, 16, .6, 'gelap').di(x, 8, 0); kotak(23.4, 2, 16.4, .5, 'hitam').di(x, 16, 0); teks(n === 'sehat' ? 'AKI SEHAT' : 'AKI TEKOR', 2.4, '#26323a', { latar: n === 'sehat' ? '#a5d6b0' : '#f4c63a', w: 17, h: 5 }).di(x, 8.4, 8.05); for (const [dx, c, s] of [[-7, 'merah', '+'], [7, 'hitam', '−']]) { tab(1.2, 2.2, 'krom', { b: .1 }).di(x + dx, 18, 2); donat(1.9, .3, c).ptr(90).di(x + dx, 17.2, 2); teks(s, 3, '#fff').ptr(-90).di(x + dx, 17.06, -3); } }); };
  aki(-30, 'sehat'); aki(30, 'tekor');
  bagian('bautrangka', () => { kotak(16, 6, 10, .8, 'abut').di(62, 3, 4); sekrup(1.4, 1, 'hex').di(62, 6, 4); });
  const jepit = (x, y, z, c, n) => bagian(n, () => { grup(() => { for (const s of [-1, 1]) grup(() => { pelat('M0 0L.9 2.4L.7 7.4H-.4L-.4 2.4L-.8 .6Z', 1.4, 'krom', { b: .1 }); pelat('M-.6 3H1.2L1.6 9H-.4Z', 1.8, c, { b: .3 }); }).skl(s, 1, 1).di(s * .7, 0, 0); }).ptr(-24).di(x, y, z); });
  jepit(-37, 17.6, 2, 'merah', 'jepit1'); jepit(23, 17.6, 2, 'merah', 'jepit2'); jepit(-23, 17.6, 2, 'hitam', 'jepit3'); jepit(62, 6.6, 4, 'hitam', 'jepit4');
  bagian('kabelmerah', () => pipa([[-37, 25.4, -1.4], [-36, 31, -4], [-24, 39, -9], [-6, 38, -9], [12, 37, -8], [22, 31, -4], [23, 25.4, -1.4]], .75, 'merah', { n: 90 })); bagian('kabelhitam', () => pipa([[-23, 25.4, -1.4], [-22, 30, 0], [-8, 33, 5], [16, 32, 9], [44, 27, 9], [60, 20, 4], [62, 14.4, .6]], .75, 'hitam', { n: 90 }));
});
export const wiper = () => mulai(() => {
  bagian('kacamobil', () => { grup(() => { kotak(72, .6, 44, .2, 'kaca'); }).ptr(32).di(0, 11, -20); kotak(76, 2.6, 7, .8, 'hitam').di(0, -1.6, 3); });
  bagian('lengan', () => { satu(() => { batang([22, 1.6, 2.4], [14, 8.4, -5], .75, 'hitam'); batang([14, 8.4, -5], [-2, 14.6, -14], .55, 'hitam'); }); tab(1.8, 2.4, 'hitam', { b: .4 }).di(22.6, 1, 2.8); pipa([[-2, 14.6, -14], [-4.4, 15.6, -15.4], [-5.4, 14.6, -14.4], [-3.6, 13.4, -13]], .42, 'hitam'); });
  bagian('bilah', () => { grup(() => { kotak(46, .7, .8, .2, 'hitam'); kotak(46, 1.1, .22, 0, 'karet').di(0, -.8, 0); kotak(20, .8, .9, .3, 'gelap').di(0, .6, 0); }).ptr(32, 0, 0).di(-4, 13.6, -14.6).ptr(32, 0, -4); }, [-6, 10, 10]);
  bagian('kunciwiper', () => { kotak(4.4, 1.6, 1.6, .3, 'biru').ptr(32, 0, -4).di(-4, 14.8, -14); }, [-6, 10, 10]);
});
export const rodasepeda = () => mulai(() => {
  bagian('pelek', () => { grup(() => bubut([[27.4, -1.2], [29.4, -1.4], [28.4, -1], [28.4, 1], [29.4, 1.4], [27.4, 1.2]], 'krom', { n: 110 })).ptr(90); });
  bagian('jari', () => { ulang(32, (i, a) => { const t = a * D, u = t + (i % 4 < 2 ? .32 : -.32), z = i % 2 ? 2.4 : -2.4; batang([Math.cos(u) * 1.9, Math.sin(u) * 1.9, z], [Math.cos(t) * 27.6, Math.sin(t) * 27.6, 0], .1, 'besi', { n: 6 }); }); });
  bagian('bos', () => { batang([0, 0, -3.4], [0, 0, 3.4], 1.1, 'krom'); for (const z of [-2.4, 2.4]) grup(() => tab(2.4, .3, 'krom')).ptr(90).di(0, 0, z); batang([0, 0, -6], [0, 0, 6], .45, 'besi'); });
  bagian('banluar', () => { grup(() => { satu(() => bubut(Array.from({ length: 19 }, (_, i) => { const t = (-125 + i * 250 / 18) * D; return [31 + Math.cos(t) * 2.5, Math.sin(t) * 2.4]; }), 'karet', { n: 110 })); }).ptr(90); ulang(80, (i, a) => grup(() => kotak(1.2, .3, 2.6, .1, 'gelap').di(0, 33.4, 0)).ptr(0, 0, a)); }, [0, 0, 16]);
  bagian('bandalam', () => { satu(() => { donat(30.6, 1.7, 'gelap'); }); batang([0, -29, 0], [0, -24.4, 0], .36, 'krom'); batang([0, -26, 0], [0, -24, 0], .46, 'hitam'); }, [0, 0, 8]);
  bagian('pentilsepeda', () => { batang([0, -29, 0], [0, -24.4, 0], .36, 'krom'); batang([0, -25.6, 0], [0, -24, 0], .5, 'hitam'); });
});
export const rantaisepeda = () => mulai(() => {
  for (let i = -6; i <= 6; i++) { const n = i === 0 ? 'matasambung' : i < 0 ? 'rantaikiri' : 'rantaikanan'; if (i === 0 || i === -6 || i === 1) bagian(n, () => { const a = i === 0 ? [0] : i < 0 ? [-6, -5, -4, -3, -2, -1] : [1, 2, 3, 4, 5, 6]; a.forEach(k => mata(k * 1.28, 0, 0, i === 0 ? true : Math.abs(k) % 2 === 0)); }, i === 0 ? [0, 0, 4] : [i < 0 ? -2.4 : 2.4, 0, 0]); }
  bagian('pinkeluar', () => { batang([-.64, 0, .3], [-.64, 0, 2.8], .22, 'merah', { b: .05 }); });
});
export const pemotongrantai = () => mulai(() => { bagian('pemotong', () => { pelat('M-2 -2H2V1.4H.9V-.6H-.9V1.4H-2Z', 1.6, 'biru', { b: .2 }); batang([0, -.1, 0], [6.4, -.1, 0], .35, 'krom'); batang([6.4, -3, 0], [6.4, 2.8, 0], .5, 'hitam', { b: .2 }); }); });
