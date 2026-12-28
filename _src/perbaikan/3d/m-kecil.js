// Model perlengkapan listrik dan benda kecil: stopkontak, saklar, steker, fitting, remote, jam, dispenser, MCB, kabel.
import * as B from './bentuk.js';
const { bagian, titik, grup, satu, ulang, kotak, tab, bubut, bola, donat, pipa, batang, pelat, bundar, lingkar, lubang, Lb, jalur, gigi, segi, teks, gambar, label, labelTeks, sekrup, mur, sisip, mulai, Vector3 } = B;

/** Ujung kabel terkupas: selubung warna lalu tembaga. */
const urat = (pts, c, r = .2, kupas = 1) => { pipa(pts, r, c); const a = new Vector3(...pts.at(-2)), b = new Vector3(...pts.at(-1)), d = b.clone().sub(a).normalize().multiplyScalar(kupas).add(b); batang(pts.at(-1), d.toArray(), r * .55, 'tembaga', { b: r * .2 }); };
const tembokDos = () => {
  bagian('tembok', () => { pelat(lubang(bundar(24, 20, .01), Lb.bundar(7.2, 7.2, .8)), 2.4, 'tembok').di(0, 0, -1.2); });
  bagian('dos', () => { satu(() => { for (const [x, y, w, h] of [[0, 3.55, 7.1, .2], [0, -3.55, 7.1, .2], [3.55, 0, .2, 7.1], [-3.55, 0, .2, 7.1]]) kotak(w, h, 4.6, 0, 'oranye').di(x, y, -2.3); kotak(7.1, 7.1, .2, 0, 'oranye').di(0, 0, -4.6); }); for (const s of [-1, 1]) tab(.45, 3.4, 'oranye').ptr(90).di(s * 3, 0, -1.8); });
};
export const stopkontak = () => mulai(() => {
  tembokDos();
  bagian('kabelfasa', () => urat([[-1.2, 3, -4.4], [-1.6, 1.6, -3.2], [-2.2, .4, -2.5]], 'hitam', .24, .7), [0, 0, 0]);
  bagian('kabelnetral', () => urat([[1.2, 3, -4.4], [1.6, 1.6, -3.2], [2.2, .4, -2.5]], 'biru', .24, .7));
  bagian('kabeltanah', () => urat([[0, 3.2, -4.4], [0, 2.6, -3.2], [0, 2.2, -2.5]], 'kuning', .24, .7));
  bagian('mesin', () => {
    pelat(lubang(bundar(7.6, 7.6, .4), Lb.lingkar(2.55)), .16, 'krom').di(0, 0, .1);
    grup(() => { bubut([[0, -2.6], [2.6, -2.6], [2.75, -2.4], [2.75, .3], [2.4, .3], [2.3, -1.2], [0, -1.2]], 'putih'); }).ptr(90);
    for (const s of [-1, 1]) { tab(.3, .1, 'hitam').ptr(90).di(s * .95, 0, -1.14); kotak(.35, 1, 1.2, .05, 'krom').di(0, s * 2.35, -.4); kotak(1.3, 1.3, 1.1, .12, 'kuningan').di(s * 2.3, 0, -2.1); sekrup(.3, .7, 'plus').ptr(0, 0, s * -90).di(s * 3.02, 0, -2.1); }
    kotak(1.2, .8, 1.1, .12, 'kuningan').di(0, 2.6, -2.1); sekrup(.28, .6, 'plus').di(0, 3.1, -2.1);
    for (const s of [-1, 1]) sekrup(.32, 1.6, 'plus').ptr(90).di(s * 3.2, -2.9, .2);
  }, [0, 0, 8]);
  bagian('cakar', () => { for (const s of [-1, 1]) grup(() => { kotak(.9, .16, 2.2, 0, 'krom').di(0, 0, -1.2); kotak(.9, .9, .16, 0, 'krom').di(0, s * .4, -2.3); }).di(-2.6, s * 2.6, 0); }, [0, 0, 8]);
  bagian('tutup', () => { pelat(lubang(bundar(8.6, 8.6, .9), Lb.lingkar(2.3)), .9, 'putih', { b: .2 }).di(0, 0, .65); grup(() => { bubut([[2.3, 1], [2.3, -1], [.32, -1.05], [0, -1.05]], 'terang'); }).ptr(90); for (const s of [-1, 1]) tab(.3, .1, 'hitam').ptr(90).di(s * .95, 0, -.98); sekrup(.3, .3, 'plus').ptr(90).di(0, 0, -.98); for (const s of [-1, 1]) kotak(.3, .8, 1, .05, 'krom').di(0, s * 2.15, -.3); }, [0, 0, 18]);
});
export const saklar = () => mulai(() => {
  tembokDos();
  bagian('kabelfasa', () => urat([[-1.2, 3, -4.4], [-1.5, 1.8, -3], [-1.4, .6, -2.4]], 'hitam', .24, .7));
  bagian('kabellampu', () => urat([[1.2, 3, -4.4], [1.5, 1.8, -3], [1.4, .6, -2.4]], 'cokelat', .24, .7));
  bagian('mesin', () => { pelat(lubang(bundar(7.6, 7.6, .4), Lb.bundar(4.2, 4.8, .2)), .16, 'krom').di(0, 0, .1); kotak(4.1, 4.7, 2.4, .15, 'putih').di(0, 0, -1.1); for (const s of [-1, 1]) { kotak(1.1, 1.2, .9, .1, 'kuningan').di(s * 1.4, 0, -2.4); sekrup(.28, .6).di(s * 1.4, .62, -2.4); sekrup(.32, 1.6).ptr(90).di(s * 3.1, 0, .2); } kotak(1.6, 2.4, .7, .1, 'terang').di(0, 0, .3).ptr(10); }, [0, 0, 8]);
  bagian('bingkai', () => { pelat(lubang(bundar(8.6, 8.6, .9), Lb.bundar(5.6, 5.6, .3)), .9, 'putih', { b: .2 }).di(0, 0, .65); }, [0, 0, 14]);
  bagian('tuas', () => { pelat(bundar(5.4, 5.4, .3), .7, 'gading', { b: .12 }).ptr(5).di(0, 0, 1); tab(.16, .1, 'merah').ptr(90).di(0, 2, 1.2); }, [0, 0, 20]);
});
export const mcb = () => mulai(() => {
  bagian('kotakmcb', () => { pelat(lubang(bundar(22, 18, 1), Lb.bundar(14, 7, .2)), 7, 'putih', { b: .3 }); kotak(21, 17, .3, .5, 'terang').di(0, 0, -3.6); });
  ulang(4, i => bagian('mcb' + (i + 1), () => { grup(() => { kotak(3.4, 8.2, 5.6, .15, 'gading'); kotak(3.4, 4.4, 1.6, .15, 'gading').di(0, 0, 3.4); pelat(bundar(1.5, 1.8, .3), .9, 'gelap', { b: .1 }).di(0, .6, 4.5); teks(i ? '10A' : '6A', .8).di(0, -1.4, 4.24); teks('ON', .55, '#46a266').di(0, 1.85, 4.24); for (const y of [3.3, -3.3]) sekrup(.4, .5).ptr(90).di(0, y, 2.8); }).di(-5.2 + i * 3.5, 0, 0); }));
});
export const steker = () => mulai(() => {
  bagian('kabel', () => { pipa([[-3.4, 0, 0], [-7, 0, 0], [-12, .2, 1.6], [-18, 0, 5]], .42, 'putih'); });
  bagian('urat', () => { urat([[-3.4, .1, .16], [-2.2, .2, .7], [-.6, .3, .95]], 'cokelat', .2, .6); urat([[-3.4, .1, -.16], [-2.2, .2, -.7], [-.6, .3, -.95]], 'biru', .2, .6); });
  bagian('depan', () => { satu(() => { grup(() => bubut([[0, 0], [2.05, 0], [2.2, .2], [2.2, 1.4], [0, 1.4]], 'hitam')).ptr(0, 0, -90).di(1.4, 0, 0); }); pelat(jalur('M-4.2 -.6H1.5V-2.1L1.4 -2.1V-2.1Q-1.6 -2 -2.4 -1L-4.2 -.9Z'), 3.4, 'hitam', { b: .2 }).di(0, 0, 0); for (const z of [-.95, .95]) { batang([2.8, 0, z], [5, 0, z], .24, 'krom', { b: .1 }); } });
  bagian('terminal', () => { for (const z of [-.95, .95]) { kotak(1.7, .7, .85, .08, 'kuningan').di(.4, -.1, z); sekrup(.27, .5).di(.7, .3, z); } });
  bagian('klem', () => { kotak(.7, .3, 2.6, .05, 'krom').di(-3, .55, 0); for (const s of [-1, 1]) sekrup(.24, 1).di(-3, .72, s * .95); }, [0, 3, 0]);
  bagian('tutup', () => { satu(() => { pelat('M-4.2 .9L-2.4 1Q-1.6 2 1.4 2.1V-.2H-4.2Z', 3.4, 'hitam', { b: .2 }); }); }, [0, 6, 0]);
  bagian('sekruptutup', () => { sekrup(.36, 2.6).di(-1, 1.7, 0); }, [0, 10, 0]);
});
/** Kabel dengan ujung terkupas untuk latihan menyambung. */
export const kabel = () => mulai(() => {
  bagian('kabelkiri', () => { pipa([[-3, 0, 0], [-8, 0, 0], [-15, .4, 1]], .5, 'putih'); urat([[-3, 0, .22], [-1.8, .1, .5], [-.4, 0, .5]], 'cokelat', .2, 1.8); urat([[-3, 0, -.22], [-1.8, .1, -.5], [-.4, 0, -.5]], 'biru', .2, 1.8); }, [-3, 0, 0]);
  bagian('kabelkanan', () => { pipa([[3, 0, 0], [8, 0, 0], [15, .4, -1]], .5, 'putih'); urat([[3, 0, .22], [1.8, .1, .5], [.4, 0, .5]], 'cokelat', .2, 1.8); urat([[3, 0, -.22], [1.8, .1, -.5], [.4, 0, -.5]], 'biru', .2, 1.8); }, [3, 0, 0]);
  bagian('puntir', () => { for (const z of [-.5, .5]) for (const f of [0, 180]) pipa(Array.from({ length: 26 }, (_, i) => { const t = i / 25, a = (t * 1440 + f) * Math.PI / 180; return [-1.5 + t * 3, Math.cos(a) * .13, z + Math.sin(a) * .13]; }), .1, 'tembaga', { n: 90, s: 8 }); });
  bagian('terminalwago', () => { for (const z of [-1.1, 1.1]) { kotak(2.4, 1, 1.7, .12, 'kaca').di(0, 0, z); for (const x of [-.6, .6]) kotak(.95, .3, 1.5, .1, 'oranye').di(x, .62, z); } }, [0, 4, 0]);
  bagian('selongsong', () => { for (const [z, c] of [[-.5, 'biru'], [.5, 'merah']]) tab(.34, 4.6, c).ptr(0, 0, 90).di(0, 0, z); });
  bagian('bungkus', () => { grup(() => bubut([[.5, -3.6], [.9, -3], [.95, 0], [.9, 3], [.5, 3.6]], 'hitam')).ptr(0, 0, 90).skl(1, .9, 1.25); ulang(7, i => donat(.95, .05, 'gelap').ptr(12, 90, 0).skl(1.2, .92, 1).di(-2.6 + i * .86, 0, 0)); });
});
export const fitting = () => mulai(() => {
  bagian('kabel', () => { pipa([[0, 9.4, 0], [0, 14, 0], [.3, 22, 0]], .4, 'putih'); urat([[-.16, 9.4, 0], [-.6, 8, 0], [-1, 6.6, 0]], 'cokelat', .2, .6); urat([[.16, 9.4, 0], [.6, 8, 0], [1, 6.6, 0]], 'biru', .2, .6); });
  bagian('tutup', () => { satu(() => bubut([[2.15, 4.6], [2.2, 6], [1.9, 7.8], [1, 9], [.75, 9.8], [.5, 9.8], [.5, 8.8], [1.6, 7.6], [1.9, 5.8], [1.9, 4.6]], 'hitam')); }, [0, 8, 0]);
  bagian('inti', () => { bubut([[0, 3.4], [1.75, 3.4], [1.75, 5.2], [0, 5.2]], 'gading'); for (const s of [-1, 1]) { kotak(.9, .8, 1.3, .08, 'kuningan').di(s * 1, 5.6, 0); sekrup(.27, .5).ptr(0, 0, -s * 90).di(s * 1.45, 5.6, 0); } kotak(.7, .12, 1.6, 0, 'kuningan').ptr(0, 0, 14).di(0, 3.2, 0); bubut([[1.55, 3.4], [1.6, .6], [1.5, .6], [1.45, 3.4]], 'kuningan'); });
  bagian('selubung', () => { satu(() => bubut([[2.15, 4.5], [2.2, 4.2], [2.2, 0], [1.75, 0], [1.75, 4.5], [2.15, 4.5]], 'hitam')); ulang(16, (i, a) => grup(() => kotak(.3, 2.8, .25, .08, 'hitam').di(0, 2.4, 2.2)).ptr(0, a)); }, [0, -5, 0]);
  bagian('lampu', () => { grup(() => { tab(.4, .4, 'kuningan').di(0, 2.9, 0); bubut([[0, 2.7], [.9, 2.6], [1.3, 2.2], [1.33, .2], [1.2, 0], [0, 0]], 'krom'); for (let y = .35; y < 2.2; y += .42) donat(1.33, .1, 'krom').ptr(85).di(0, y, 0); bubut([[1.25, 0], [1.6, -.5], [2.6, -3.2], [3, -4.4], [0, -4.4]], 'terang'); satu(() => bubut([[3, -4.4], [3.2, -5.4], [3, -7], [2.2, -8.4], [0, -9.1]], 'kertas')); }); }, [0, -14, 0]);
});
export const lampuled = () => mulai(() => {
  bagian('kap', () => { satu(() => bubut([[2.85, 7.4], [3.2, 8.4], [3.3, 9.6], [3, 11.4], [2, 12.8], [0, 13.4]], 'kertas/.85')); }, [0, 6, 0]);
  bagian('papanled', () => { grup(() => pelat(lingkar(2.55), .16, 'putih')).ptr(-90).di(0, 7.2, 0); ulang(9, (i, a) => grup(() => kotak(.42, .14, .34, .03, i === 3 ? 'kotor' : 'kuning').di(0, 7.34, 1.9)).ptr(0, a)); tab(.13, .1, 'hitam').di(0, 7.4, 0); titik('ledmati', 1.9 * Math.sin(120 * Math.PI / 180), 7.4, 1.9 * Math.cos(120 * Math.PI / 180)); }, [0, 3, 0]);
  bagian('badan', () => { satu(() => bubut([[1.3, 2.8], [1.7, 3.3], [2.6, 6], [2.9, 7.4], [2.7, 7.4], [2.4, 6], [1.4, 3.4]], 'terang')); });
  bagian('ulir', () => { bubut([[0, 0], [.4, 0], [.5, .25], [1.1, .5], [1.33, .9], [1.33, 2.8], [0, 2.8]], 'krom'); for (let y = 1; y < 2.8; y += .42) donat(1.33, .1, 'krom').ptr(85).di(0, y, 0); });
});
export const remote = () => mulai(() => {
  const P = bundar(5, 17, 1.2);
  bagian('tutupbawah', () => { satu(() => { pelat(bundar(5, 17, 1.2), .3, 'hitam').di(0, 0, -1); pelat(lubang(bundar(5, 17, 1.2), Lb.bundar(4.6, 16.6, 1)), .9, 'hitam').di(0, 0, -.5); }); });
  bagian('pcb', () => { pelat(bundar(4.4, 15.8, .8), .16, 'pcb').di(0, 0, -.35); for (const [x, y] of titikTombol()) { tab(.36, .04, 'gelap').ptr(90).di(x, y, -.25); kotak(.05, .7, .05, 0, 'emas').di(x, y, -.22); } kotak(1.4, 1, .3, .05, 'hitam').di(.8, -5.6, -.15); kotak(.8, 1.1, .5, .1, 'birum').di(0, 8, -.1); }, [0, 0, 5]);
  bagian('karet', () => { pelat(bundar(4.3, 15.4, .8), .2, 'abu').di(0, 0, -.02); titikTombol().forEach(([x, y, c, b]) => grup(() => tab(b || .42, .7, c || 'terang', { b: .1 })).ptr(90).di(x, y, .38)); }, [0, 0, 10]);
  bagian('tutupatas', () => { pelat(lubang(bundar(5, 17, 1.2), ...titikTombol().map(([x, y, , b]) => Lb.lingkar((b || .42) + .08, x, y))), .5, 'gelap', { b: .1 }).di(0, 0, .22); }, [0, 0, 16]);
  bagian('tutupbaterai', () => { pelat(bundar(3.8, 6.6, .5), .3, 'gelap', { b: .08 }).di(0, -4.6, -1.3); ulang(3, i => kotak(1.6, .12, .1, 0, 'hitam').di(0, -2.4 - i * .4, -1.5)); }, [0, 0, -8]);
  bagian('baterai', () => { for (const [x, s] of [[-.85, 1], [.85, -1]]) { tab(.72, 4.9, 'kuning', { b: .06 }).di(x, -4.6, -.9); tab(.73, 1.4, 'hitam').di(x, -4.6 + s * 1.75, -.9); tab(.25, .2, 'krom').di(x, -4.6 + s * 2.55, -.9); } }, [0, 0, -4]);
});
const titikTombol = () => { const L = [[-1.4, 7, 'merah'], [1.4, 7]]; for (let r = 0; r < 4; r++) for (let k = -1; k < 2; k++) L.push([k * 1.4, 5.4 - r * 1.25]); L.push([0, -1.3, 'biru', .7], [-1.5, -1.3], [1.5, -1.3], [0, .2 - .05], [0, -2.8]); for (const x of [-1.4, 0, 1.4]) L.push([x, -4.4], [x, -5.8, x ? 'hijaum' : 'kuning']); return L; };
export const jam = () => mulai(() => {
  bagian('kaca', () => { grup(() => pelat(lingkar(12.6), .2, 'kaca', { n: 60 })).di(0, 0, 2.6); }, [0, 0, 26]);
  bagian('bingkai', () => { grup(() => bubut([[12.4, -1.6], [14.4, -1.6], [15, -.6], [14.8, 1.8], [13.6, 3], [12.6, 2.6], [12.4, 1.2]], 'biru', { n: 90 })).ptr(90); });
  bagian('pelat', () => { grup(() => pelat(lubang(lingkar(12.8), Lb.lingkar(.5)), .3, 'kertas', { n: 60 })); ulang(60, (i, a) => grup(() => kotak(i % 5 ? .12 : .4, i % 5 ? .7 : 1.4, .06, 0, 'gelap').di(0, i % 5 ? 11.7 : 11.3, .2)).ptr(0, 0, a)); [12, 3, 6, 9].forEach((s, i) => teks(String(s), 2.6).di([0, 8.6, 0, -8.6][i], [8.6, 0, -8.6, 0][i], .18)); });
  bagian('jarumjam', () => { grup(() => pelat('M-.6 -1.6H.6L.5 5.6L0 6.6L-.5 5.6Z', .14, 'hitam')).ptr(0, 0, -305).di(0, 0, 1.1); grup(() => tab(.7, .24, 'hitam')).ptr(90).di(0, 0, 1.1); }, [0, 0, 8]);
  bagian('jarummenit', () => { grup(() => pelat('M-.45 -2H.45L.35 9L0 10L-.35 9Z', .14, 'hitam')).ptr(0, 0, -60).di(0, 0, 1.45); grup(() => tab(.6, .24, 'hitam')).ptr(90).di(0, 0, 1.45); }, [0, 0, 13]);
  bagian('jarumdetik', () => { grup(() => pelat('M-.14 -3H.14V10.6H-.14Z', .1, 'merah')).ptr(0, 0, -200).di(0, 0, 1.75); grup(() => tab(.4, .3, 'merah')).ptr(90).di(0, 0, 1.75); }, [0, 0, 18]);
  bagian('murjam', () => { grup(() => { pelat(lubang(segi(6, .75), Lb.lingkar(.42)), .3, 'kuningan'); }).di(0, 0, .4); }, [0, 0, 4]);
  bagian('mesinjam', () => { kotak(5.6, 5.6, 1.6, .25, 'hitam').di(0, 0, -1.1); grup(() => tab(.4, 1.2, 'kuningan')).ptr(90).di(0, 0, .3); grup(() => tab(.18, 2, 'krom')).ptr(90).di(0, 0, 1); grup(() => pelat(gigi(20, .7, .12), .4, 'putih')).di(-1.6, 1.4, -2.1); kotak(5, 1.9, .3, .1, 'gelap').di(0, -1.4, -1.95); teks('+   AA   -', .7, '#fff').ptr(0, 180).di(0, .2, -1.93); }, [0, 0, -9]);
  bagian('bateraijam', () => { tab(.72, 4.9, 'kuning', { b: .06 }).ptr(0, 0, 90).di(0, -1.4, -2.2); tab(.73, 1.4, 'hitam').ptr(0, 0, 90).di(1.75, -1.4, -2.2); tab(.25, .2, 'krom').ptr(0, 0, 90).di(2.55, -1.4, -2.2); }, [0, 0, -16]);
});
export const dispenser = () => mulai(() => {
  bagian('badan', () => { satu(() => { kotak(1.2, 40, 28, .4, 'putih').di(-14.4, 20, 0); kotak(1.2, 40, 28, .4, 'putih').di(14.4, 20, 0); kotak(30, 3, 28, .8, 'putih').di(0, 40, 0); kotak(30, 2, 28, .6, 'putih').di(0, 1, 0); pelat(lubang(bundar(28, 38, .3), Lb.bundar(24, 17, 1.4, 0, -6)), 1, 'putih').di(0, 20, 13.4); }); for (const s of [-1, 1]) { tab(.5, .2, s > 0 ? 'merah' : 'hijau').ptr(90).di(s * 3, 34.6, 14); } teks('HOT', 1.1).di(6, 34.6, 13.95); });
  bagian('relung', () => { kotak(24, 17, .6, .2, 'terang').di(0, 14, 7); kotak(24, .6, 7, .2, 'terang').di(0, 5.6, 10); ulang(9, i => kotak(.6, .3, 6, .1, 'abut').di(-10 + i * 2.5, 6.1, 10.4)); });
  bagian('kran', () => { for (const [x, c] of [[-6, 'biru'], [6, 'merah']]) { grup(() => tab(1, 4, 'putih', { b: .2 })).ptr(90).di(x, 24, 14.5); tab(.8, 3, 'putih', { b: .2 }).di(x, 22.6, 16.4); kotak(1.8, .9, 3.6, .3, c).di(x, 25.4, 16.6).ptr(-12); } });
  bagian('galon', () => { satu(() => bubut([[0, 41], [2.6, 41], [2.8, 44], [6, 46.4], [12.6, 50], [13.4, 52], [13.4, 58], [12.8, 59], [12.8, 61], [13.4, 62], [13.4, 74], [12.4, 76], [0, 76]], 'birum/.55')); bubut([[0, 41.4], [2.4, 41.4], [6, 46.8], [12.6, 50.6], [13, 58], [13, 66], [0, 66]], 'air'); }, [0, 14, 0]);
  bagian('tutupbelakang', () => { pelat(bundar(28, 37, .5), .5, 'abu').di(0, 20, -14); ulang(10, i => kotak(14, .35, .1, 0, 'gelap').di(0, 27 + i * .9, -14.3)); }, [0, 0, -22]);
  bagian('sekrupbelakang', () => { for (const x of [-12.6, 12.6]) for (const y of [4, 36]) sekrup(.45, 1.8).ptr(-90).di(x, y, -14.3); }, [0, 0, -30]);
  bagian('tangki', () => { satu(() => bubut([[0, 14], [5.2, 14], [5.8, 14.6], [5.8, 27.4], [5.2, 28], [0, 28]], 'krom')); pipa([[0, 28, 0], [0, 32, 0], [0, 37, 0]], .7, 'putih'); pipa([[4, 27, 2], [6, 28, 6], [6, 24, 12]], .7, 'putih'); donat(5.85, .5, 'besi').ptr(90).di(0, 17, 0); });
  bagian('termostat', () => { for (const [y, c] of [[21.4, 'gading'], [24.6, 'gading']]) { grup(() => { tab(1.25, 1, c, { b: .1 }); tab(1.5, .2, 'krom').di(0, -.5, 0); for (const x of [-.6, .6]) kotak(.5, 1, .12, 0, 'krom').di(x, .9, 0); }).ptr(-90).di(0, y, -6.2); } }, [0, 0, -6]);
  bagian('tombolreset', () => { grup(() => tab(.35, .4, 'merah', { b: .08 })).ptr(-90).di(0, 24.6, -7); });
  bagian('kabeldispenser', () => { pipa([[-.6, 21.4, -7.4], [-4, 20, -9], [-9, 14, -9], [-10, 6, -8]], .25, 'merah'); pipa([[.6, 21.4, -7.4], [2, 23, -8.6], [.6, 24.6, -7.4]], .25, 'merah'); pipa([[-.6, 24.6, -7.4], [-3, 26, -9], [-8, 30, -8], [-6, 34, 8]], .25, 'biru'); });
  bagian('sumbatbuang', () => { grup(() => { tab(1.1, 1.6, 'putih', { b: .15 }); pelat(gigi(10, 1.2, .2), .8, 'putih').ptr(90).di(0, .8, 0); }).ptr(-90).di(0, 5, -15); }, [0, 0, -6]);
});
