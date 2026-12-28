// Model gawai: HP, laptop, printer, mouse, kabel LAN, papan solder.
import * as B from './bentuk.js';
import { CatmullRomCurve3 } from 'three';
const { bagian, titik, grup, satu, ulang, kotak, tab, bubut, bola, donat, pipa, batang, pelat, bundar, lingkar, lubang, Lb, jalur, gigi, segi, teks, gambar, label, labelTeks, sekrup, mur, sisip, mulai, noda, Vector3 } = B;

export const hp = () => mulai(() => {
  const W = 7.4, T = 15.8;
  bagian('layar', () => { pelat(bundar(W - .2, T - .2, .9), .16, 'hitam').di(0, 0, .42); pelat(bundar(W - .5, T - .5, .75), .06, 'biruT').di(0, 0, .52); tab(.16, .06, 'gelap').ptr(90).di(0, 7.2, .56); ulang(4, r => ulang(4, k => pelat(bundar(1, 1, .28), .04, ['kuning', 'hijau', 'merah', 'birum'][(r + k) % 4]).di(-2.4 + k * 1.6, -1.4 - r * 1.5, .56))); }, [0, 0, 8]);
  bagian('bingkaihp', () => { pelat(lubang(bundar(W, T, 1), Lb.bundar(W - .35, T - .35, .85)), .7, 'abu', { b: .06 }); pelat(bundar(W - .3, T - .3, .85), .08, 'besi').di(0, 0, .28); kotak(.12, 1.6, .3, .05, 'besi').di(W / 2 + .04, 2.4, 0); kotak(.12, 2.6, .3, .05, 'besi').di(W / 2 + .04, 5, 0); });
  bagian('port', () => { grup(() => { pelat(lubang(bundar(1.05, .42, .2), Lb.bundar(.86, .26, .12)), .8, 'krom').ptr(90); kotak(.6, .6, .07, 0, 'hitam').di(0, 0, 0); }).di(0, -T / 2 + .34, 0); }); titik('mulutport', 0, -T / 2 - .06, 0);
  bagian('kotoranport', () => { for (const [x, y, r] of [[-.24, -.02, .13], [.05, .03, .11], [.28, -.01, .12], [-.06, -.04, .1]]) bola(r, 'kotor').skl(1.3, .8, .8).di(x, -T / 2 - .02, y); });
  bagian('baterai', () => { pelat(bundar(4.2, 7.6, .3), .42, 'hitam', { b: .04 }).di(-1, -.6, -.06); gambar(3.4, 3.4, (x, w, h) => { x.fillStyle = '#f4f6f6'; x.fillRect(0, 0, w, h); x.fillStyle = '#26323a'; x.font = '700 .62px Atkinson, Arial'; x.textAlign = 'center'; x.fillText('Li-ion 3,87 V', w / 2, 1.1); x.fillText('5000 mAh', w / 2, 2); x.strokeStyle = '#e5402b'; x.lineWidth = .08; x.strokeRect(.12, .12, w - .24, h - .24); }).ptr(0, 180).di(-1, -.6, -.29); }, [0, 0, -5]);
  bagian('pitabaterai', () => { for (const x of [-2, 0]) kotak(.7, 1.2, .05, 0, 'putih').di(x, -4.7, -.12); });
  bagian('fleksibelbaterai', () => { pipa([[-1, 3.2, -.1], [-.6, 3.7, -.2], [.2, 3.9, -.2]], .14, 'oranye', { s: 6 }); kotak(.9, .4, .16, .04, 'emas').di(.6, 3.9, -.22); });
  bagian('papanatas', () => { pelat('M-3.4 3.6H3.4V7.4H-3.4Z', .1, 'pcb').di(0, 0, 0); kotak(1.6, 1.6, .16, .05, 'gelap').di(-1.8, 5.4, -.12); kotak(1.2, 1, .14, .05, 'hitam').di(.2, 5.6, -.12); kotak(1.4, 1.4, .3, .2, 'hitam').di(2.4, 6.4, -.16); tab(.42, .1, 'kaca').ptr(90).di(2.4, 6.4, -.34); });
  bagian('papanbawah', () => { pelat('M-3.2 -7.4H3.2V-5.4H-3.2Z', .1, 'pcb').di(0, 0, 0); kotak(2.2, 1.2, .24, .1, 'gelap').di(2, -6.4, -.14); kotak(.8, .4, .16, .04, 'emas').di(-1.6, -5.8, -.12); });
  bagian('pelindunghp', () => { pelat('M-3.3 3.5H1.6V7.3H-3.3Z', .12, 'gelap', { b: .02 }).di(0, 0, -.24); for (const [x, y] of [[-3, 7], [1.3, 7], [-3, 3.8], [1.3, 3.8]]) sekrup(.13, .3).ptr(-90).di(x, y, -.3); }, [0, 0, -5]);
  bagian('tutupbelakanghp', () => { satu(() => pelat(lubang(bundar(W - .1, T - .1, 1), Lb.bundar(1.9, 1.9, .5, -2.3, 6.3)), .16, 'biru', { b: .04 }).di(0, 0, -.44)); }, [0, 0, -11]);
  bagian('bakisim', () => { kotak(.9, 2.4, .12, .05, 'besi').di(-W / 2 - .02, 4.4, 0); }, [-4, 0, 0]);
});

export const laptop = () => mulai(() => { // dilihat dari bawah: alas menghadap +y
  const W = 34, P = 23;
  bagian('badanlaptop', () => { satu(() => { pelat(lubang(bundar(W, P, 1.4), Lb.bundar(W - .8, P - .8, 1.1)), 1.5, 'abu').ptr(-90).di(0, .75, 0); pelat(bundar(W - .4, P - .4, 1.2), .2, 'terang').ptr(-90).di(0, .1, 0); }); });
  bagian('papaninduk', () => { pelat('M-15.6 10.4H15.6V1.6H4V-1.4H-6V1H-15.6Z', .16, 'pcb').ptr(-90).di(0, .4, 0); for (const [x, z, w, d] of [[-12, -4, 1.4, 1], [12.6, -8, 1.6, 1.6], [13, -4, 1.4, 1.4], [-1, -9.4, 2, .8], [9, -9.4, 1.4, .8]]) kotak(w, .2, d, .04, 'gelap').di(x, .58, z); });
  bagian('cpu', () => { kotak(4.4, .16, 3.4, .05, 'pcb').di(2, .56, -5.6); kotak(1.9, .16, 1.5, .02, 'krom').di(2, .72, -5.6); }); titik('mukacpu', 2, .82, -5.6);
  bagian('pastalama', () => { grup(() => noda(2.3, 1.9, { n: 60, r: .3, c: '#8f9499', a: .9 })).ptr(-90).di(2, .83, -5.6); }); bagian('pastabaru', () => { bola(.34, 'putih').skl(1, .6, 1).di(2, .88, -5.6); });
  bagian('pendingin', () => { kotak(4.4, .22, 3.4, .1, 'tembaga').di(2, .95, -5.6); pipa([[2, 1.12, -5.6], [-3, 1.12, -6.6], [-8, 1.12, -9], [-12.6, 1.12, -9.8]], .3, 'tembaga', { n: 60 }).skl(1, 1, 1); kotak(6, .9, 1.4, .05, 'tembaga').di(-12, .95, -10.3); ulang(22, i => kotak(.08, .92, 1.42, 0, 'cokelat').di(-14.8 + i * .27, .95, -10.3)); for (const [x, z] of [[.4, -4.4], [3.6, -4.4], [.4, -6.8], [3.6, -6.8]]) sekrup(.22, .5).di(x, 1.1, z); }, [0, 6, 0]);
  bagian('kipaslaptop', () => { satu(() => pelat(lubang(bundar(6.6, 6.6, 1.6), Lb.lingkar(2.5)), .9, 'gelap', { b: .06 }).ptr(-90).di(-12, .95, -6.4)); tab(1, .8, 'hitam').di(-12, .95, -6.4); ulang(19, (i, a) => grup(() => kotak(.1, .7, 1.4, 0, 'hitam').ptr(0, 24).di(0, 0, 1.7)).ptr(0, a).di(-12, .92, -6.4)); pipa([[-9, .8, -4], [-7.4, .7, -3], [-6, .7, -2.6]], .1, 'merah'); });
  bagian('debukipas', () => { grup(() => noda(6, 1.6, { n: 60, r: .5, c: '#8a6a42', a: .7 })).ptr(-90).di(-12, 1.44, -10.2); grup(() => noda(5, 5, { n: 40, r: .7, c: '#8a6a42', a: .6 })).ptr(-90).di(-12, 1.42, -6.4); });
  bagian('ram', () => { pelat(bundar(6.8, 3, .1), .14, 'pcb').ptr(-90).di(9.6, .84, -4.2); ulang(4, i => kotak(1.2, .14, 1.4, .03, 'hitam').di(7.2 + i * 1.6, .96, -4.4)); ulang(22, i => kotak(.16, .16, .36, 0, 'emas').di(6.5 + i * .29, .85, -5.55)); }, [0, 0, 0]);
  bagian('slotram', () => { kotak(7.2, .5, .8, .05, 'hitam').di(9.6, .7, -6); for (const s of [-1, 1]) kotak(.3, .4, 3.4, .05, 'krom').di(9.6 + s * 3.7, .74, -4.2); });
  bagian('ssd', () => { pelat(bundar(8, 2.2, .1), .1, 'pcb').ptr(-90).di(10, .72, -.4); for (const [x, w] of [[7.6, 1.2], [10, 1.7], [12.2, 1.7]]) kotak(w, .14, 1.6, .03, 'hitam').di(x, .84, -.4); ulang(7, i => kotak(.3, .12, .14, 0, 'emas').di(6.05, .73, -1.3 + i * .3)); }, [0, 0, 0]);
  bagian('slotssd', () => { kotak(.7, .5, 2.4, .05, 'hitam').di(5.7, .7, -.4); tab(.3, .5, 'emas').di(14.2, .6, -.4); }); bagian('sekrupssd', () => { sekrup(.28, .4).di(14.1, .82, -.4); }, [0, 4, 0]);
  bagian('hddlaptop', () => { kotak(10, .9, 7, .15, 'krom').di(9.6, .8, 6.6); teks('HDD 2,5 inci', .9, '#26323a', { latar: '#f4f6f6', w: 7, h: 3 }).ptr(-90).di(9.6, 1.27, 6.6); }, [0, 6, 0]);
  bagian('baterailaptop', () => { kotak(18, .9, 8, .3, 'hitam').di(-6.4, .8, 6.6); ulang(2, i => kotak(.06, .92, 7.6, 0, 'gelap').di(-9.4 + i * 6, .82, 6.6)); teks('Li-ion 11,4 V  41 Wh', 1, '#fff').ptr(-90).di(-6.4, 1.28, 6.6); });
  bagian('konektorbaterai', () => { pipa([[-3, .9, 2.8], [-3, .9, 1.4], [-3, .74, .4]], .22, 'merah'); pipa([[-2.4, .9, 2.8], [-2.4, .9, 1.4], [-2.4, .74, .4]], .22, 'hitam'); kotak(1.8, .4, .8, .06, 'putih').di(-2.7, .74, 0); }, [0, 0, 0]);
  bagian('tutupalas', () => { satu(() => pelat(bundar(W - .1, P - .1, 1.4), .3, 'gelap', { b: .08 }).ptr(-90).di(0, 1.66, 0)); ulang(12, i => kotak(5.6, .06, .3, .1, 'hitam').di(-12, 1.82, -9.6 + i * .55)); for (const [x, z] of [[-14, 10], [14, 10], [-14, -10.6], [14, -10.6]]) kotak(3.4, .3, .9, .3, 'karet').di(x, 1.92, z); }, [0, 9, 0]);
  bagian('sekrupalas', () => { for (const x of [-15.6, 0, 15.6]) for (const z of [-10.2, 10.2]) sekrup(.32, .9).di(x, 1.8, z * .96); for (const x of [-15.6, 15.6]) sekrup(.32, .9).di(x, 1.8, 0); }, [0, 14, 0]);
});
export const laptopbuka = () => mulai(() => {
  bagian('alaslaptop', () => { pelat(bundar(34, 23, 1.4), 1.6, 'abu', { b: .2 }).ptr(-90).di(0, .8, 0); pelat(bundar(10, 6, .5), .06, 'terang').ptr(-90).di(0, 1.63, 7.4); });
  bagian('tombollaptop', () => { ulang(5, r => { const n = [14, 14, 13, 12, 8][r]; ulang(n, k => { const w = r === 4 && k === 3 ? 9 : 1.75, x0 = r === 4 ? (k < 3 ? -13.6 + k * 2 : k === 3 ? -2.4 : 3.2 + (k - 4) * 2.6 + .4) : -13.6 + k * (27.2 / (n - 1)); kotak(w, .3, 1.7, .12, 'hitam').di(x0, 1.76, -8 + r * 2.1); }); }); });
  bagian('layarlaptop', () => { grup(() => { pelat(bundar(34, 22, 1.2), .7, 'abu', { b: .15 }).di(0, 11, 0); pelat(bundar(32, 19.6, .3), .06, 'biruT').di(0, 11.4, .4); }).ptr(-18).di(0, 1.6, -11.4); });
  bagian('airtumpah', () => { grup(() => pelat('M-5 -2Q-6 1 -3 2Q0 4 3 2.4Q6.4 2 5.6 -1Q3 -3 0 -2.4Q-3 -3.6 -5 -2Z', .1, 'air')).ptr(-90).di(2, 1.98, -4); });
});
export const printer = () => mulai(() => {
  bagian('badanprinter', () => { satu(() => { kotak(1.6, 15, 34, .6, 'gelap').di(-21.2, 7.5, 0); kotak(1.6, 15, 34, .6, 'gelap').di(21.2, 7.5, 0); kotak(44, 1.6, 34, .5, 'gelap').di(0, .8, 0); kotak(44, 4, 5, .8, 'gelap').di(0, 13, 14.6); kotak(44, 11, 1.6, .5, 'gelap').di(0, 6, -16.2); kotak(12, 13, 1.6, .5, 'gelap').di(-16, 6.5, 16.4); kotak(12, 13, 1.6, .5, 'gelap').di(16, 6.5, 16.4); }); tab(.9, .4, 'hijau').ptr(0).di(17, 15.1, 14.6); tab(.9, .4, 'birum').di(14, 15.1, 14.6); });
  bagian('tangkitinta', () => { ['hitam', 'biru', 'pink', 'kuning'].forEach((c, i) => { kotak(2.2, 6, .5, .2, 'putih').di(-19.6 + i * 2.5, 6, 17.3); kotak(1.7, 2.4 + i * .5, .3, .1, c).di(-19.6 + i * 2.5, 4.4 + i * .25, 17.6); }); });
  bagian('bakikeluar', () => { kotak(23, .7, 12, .3, 'hitam').di(0, 2.2, 21); });
  bagian('bakikertas', () => { grup(() => { kotak(26, 20, .8, .3, 'hitam').di(0, 10, 0); }).ptr(-20).di(0, 12, -13.6); });
  bagian('kertas', () => { grup(() => { kotak(21, 25, .3, 0, 'kertas').di(0, 11, .6); }).ptr(-20).di(0, 12, -13.6); });
  bagian('relhead', () => { batang([-20, 9, -3], [20, 9, -3], .5, 'krom'); kotak(40, 1, .4, 0, 'hitam').di(0, 11, -4.6); });
  bagian('head', () => { kotak(8, 5, 7, .5, 'hitam').di(8, 8.6, -1); ['gelap', 'biru', 'pink', 'kuning'].forEach((c, i) => kotak(1.5, .8, 4, .2, c).di(5.2 + i * 1.85, 11.2, -1)); pipa([[8, 11.6, -3], [2, 13.4, -6], [-8, 12, -8], [-16, 9, -4]], .5, 'putih'); }); titik('bawahhead', 8, 5.9, -1);
  bagian('bantalan', () => { kotak(8, 1.6, 6, .3, 'abu').di(16, 5, -1); kotak(6.4, .5, 4.4, .2, 'karet').di(16, 5.9, -1); });
  bagian('rol', () => { batang([-15, 3.8, -8], [15, 3.8, -8], .9, 'krom'); for (const x of [-7, 0, 7]) batang([x - 1.6, 3.8, -8], [x + 1.6, 3.8, -8], 1.5, 'karet', { b: .1 }); });
  bagian('kertasmacet', () => { satu(() => { const P = []; for (let i = 0; i < 9; i++) { const g = kotak(17, .12, 2.1, 0, 'kertas'); g.ptr(i % 2 ? 42 : -38, 0, (i % 3 - 1) * 3).di((i % 2) * .6, 6 + (i % 2) * .5 + Math.sin(i) * .3, -8 + i * 1.5); } }); });
  bagian('tutupscan', () => { grup(() => { satu(() => { kotak(44, 4, 33, 1, 'gelap').di(0, 2, 16.5); }); kotak(30, .3, 22, .2, 'kaca').di(0, 4.05, 16.5); }).di(0, 15, -16.5).ptr(0); });
  bagian('tutupbelakangprinter', () => { kotak(26, 8, .8, .3, 'hitam').di(0, 7, -17.4); }, [0, 0, -16]);
});
export const mouse = () => mulai(() => {
  bagian('alasmouse', () => { satu(() => { pelat(bundar(6.2, 11.4, 2.8), 1, 'gelap', { b: .2 }).ptr(-90).di(0, .5, 0); }); }); bagian('pcbmouse', () => { pelat(bundar(4.6, 8.4, .8), .16, 'pcb').ptr(-90).di(0, 1.3, -.6); kotak(1.2, .5, 1.6, .05, 'hitam').di(0, 1.6, 1.4); kotak(1, .6, .8, .05, 'hitam').di(1.4, 1.6, 2.4); tab(.35, .9, 'besi').di(-1.4, 1.7, 2.4); }, [0, 0, 0]);
  for (const [s, n] of [[-1, 'saklarkiri'], [1, 'saklarkanan']]) bagian(n, () => { kotak(.62, .7, 1.3, .05, 'hitam').di(s * 1.7, 1.72, -3.4); kotak(.62, .1, 1.32, 0, 'putih').di(s * 1.7, 2.06, -3.4); kotak(.26, .16, .3, .04, 'merah').di(s * 1.7, 2.16, -3.7); });
  bagian('rodamouse', () => { grup(() => { tab(1.15, .7, 'karet', { b: .1 }); ulang(24, (i, a) => grup(() => kotak(.72, .72, .1, 0, 'hitam').ptr(0, 0, 90).di(0, 0, 1.14)).ptr(0, a)); tab(.3, 2.4, 'abu'); }).ptr(0, 0, 90).di(0, 2.1, -3.2); }, [0, 4, 0]);
  bagian('debumouse', () => { for (const s of [-1, 1]) pipa([[s * .5, 2.4, -3.8], [s * .8, 1.8, -3.2], [s * .6, 2.2, -2.4], [s * .9, 1.7, -2.6]], .06, 'kotor', { s: 5 }); grup(() => noda(3, 2.4, { n: 40, r: .3, a: .7 })).ptr(-90).di(0, 1.42, -3.2); });
  bagian('tutupmouse', () => { satu(() => { const g = bola(1, 'gelap', { sapu: 90 }); g.skl(3.1, 3, 5.7).di(0, 1, 0); }); kotak(.12, .3, 4.4, 0, 'hitam').di(0, 3.7, -2.6).ptr(-20); }, [0, 7, 0]);
  bagian('kakimouse', () => { for (const z of [-4.4, 4.2]) pelat(bundar(3, .8, .4), .1, 'putih').ptr(-90).di(0, -.04, z); }, [0, -3, 0]); bagian('sekrupmouse', () => { sekrup(.3, 1).ptr(180).di(0, -.02, 4.2); }, [0, -6, 0]);
  bagian('kabelmouse', () => { pipa([[0, 1.2, -5.4], [0, .8, -8], [1.4, .3, -12], [5, .25, -15]], .22, 'hitam'); });
});
const URUT = [['oranye', 1], ['oranye', 0], ['hijau', 1], ['biru', 0], ['biru', 1], ['hijau', 0], ['cokelat', 1], ['cokelat', 0]];
export const rj45 = () => mulai(() => {
  const uratLan = (z0, z1, sebar) => URUT.forEach(([c, p], i) => { const x = (i - 3.5) * .102, X = x * sebar; satu(() => { const P = [[x * .6, 0, z0], [X, 0, (z0 + z1) / 2], [X, 0, z1]]; pipa(P, .046, p ? 'putih' : c, { s: 8, n: 20 }); if (p) { const k = new CatmullRomCurve3(P.map(q => new Vector3(...q)), false, 'centripetal'), n = 7; ulang(n, j => { const a = k.getPoint((j + .25) / n), b = k.getPoint((j + .7) / n); batang(a.toArray(), b.toArray(), .0485, c); }); } }); });
  bagian('kulitkabel', () => { batang([0, 0, 0], [0, 0, 7], .29, 'birum'); });
  bagian('uratkipas', () => { uratLan(0, -2.6, 3.4); }); bagian('uratrapat', () => { uratLan(0, -1.25, 1); });
  bagian('uratacak', () => { URUT.forEach(([c, p], i) => { const a = (i >> 1) * 90 + 45, q = i % 2; const P = Array.from({ length: 16 }, (_, k) => { const t = k / 15, b = a + t * 420 + q * 180, R = .12 + t * .7; return [Math.cos(a * Math.PI / 180) * R + Math.cos(b * Math.PI / 180) * .06, Math.sin(a * Math.PI / 180) * R + Math.sin(b * Math.PI / 180) * .06, -t * 3]; }); pipa(P, .05, p ? 'putih' : c, { s: 8, n: 60 }); }); });
  bagian('konektor', () => { satu(() => { kotak(1.17, .66, 2.1, .04, 'kaca').di(0, 0, -.4); }); kotak(.6, .08, 1.7, .03, 'kaca').ptr(-9).di(0, -.5, -.3); ulang(8, i => kotak(.05, .24, .62, 0, 'emas').di((i - 3.5) * .102, .24, -1.1)); }, [0, 0, -3.4]);
});
export const papansolder = () => mulai(() => {
  bagian('papan', () => { pelat(bundar(9, 6, .3), .16, 'pcb').ptr(-90).di(0, 0, 0); for (const [x, z] of [[-3, -1.6], [-3, 1.6], [0, -1.6], [0, 1.6], [2.6, 0], [3.6, 0]]) { grup(() => pelat(lubang(lingkar(.34), Lb.lingkar(.1)), .04, 'emas')).ptr(-90).di(x, .1, z); } pipa([[-3, .1, -1.6], [-1.5, .1, -1.6], [0, .1, -1.6]], .06, 'emas', { s: 4 }).skl(1, .5, 1); pipa([[0, .1, 1.6], [1.4, .1, 1], [2.6, .1, 0]], .06, 'emas', { s: 4 }).skl(1, .5, 1); });
  bagian('komponen', () => { grup(() => { bubut([[0, 0], [.38, .06], [.42, .3], [.32, .6], [.32, 1.4], [.42, 1.7], [.38, 1.94], [0, 2]], 'krem').ptr(90).di(0, -.6, -1); for (const [z, c] of [[-.6, 'merah'], [-.25, 'ungu'], [.1, 'cokelat'], [.6, 'emas']]) donat(.34, .06, c).di(0, -.6, z); pipa([[0, -.6, -1], [0, -.6, -1.4], [0, -.4, -1.6], [0, .7, -1.6]], .05, 'krom'); pipa([[0, -.6, 1], [0, -.6, 1.4], [0, -.4, 1.6], [0, .7, 1.6]], .05, 'krom'); }).di(-3, 0, 0); });
  bagian('timahbagus', () => { for (const z of [-1.6, 1.6]) bubut([[0, .42], [.07, .4], [.14, .2], [.32, .02], [0, 0]], 'krom').di(-3, .1, z); }); bagian('timahjelek', () => { bola(.4, 'abut').skl(1, .85, 1).di(0, .36, -1.6); batang([0, .1, -1.6], [0, .9, -1.6], .05, 'krom'); });
  bagian('kakikosong', () => { batang([0, -.3, 1.6], [0, .8, 1.6], .05, 'krom'); });
});
