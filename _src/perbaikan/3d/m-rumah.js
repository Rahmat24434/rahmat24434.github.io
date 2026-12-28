// Model rumah, perabot, dan barang pribadi.
import * as B from './bentuk.js';
const { bagian, titik, grup, satu, ulang, kotak, tab, bubut, bola, donat, pipa, batang, pelat, bundar, lingkar, lubang, Lb, jalur, gigi, segi, teks, gambar, label, labelTeks, sekrup, mur, sisip, mulai, noda, Vector3 } = B;

/** Engsel sendok: pintu di kiri terbuka 90 derajat, dinding samping lemari di kanan. */
export const engsel = () => mulai(() => {
  bagian('dindinglemari', () => { kotak(1.8, 26, 30, .1, 'kayu').di(10, 0, -15); kotak(1.82, 26, .2, 0, 'kayut').di(10, 0, .05); });
  bagian('pintu', () => { pelat(lubang(bundar(34, 26, .15), Lb.lingkar(1.75, 13.2, 0)), 1.3, 'kayu').di(-8, 0, 7).ptr(0, 0, 0); kotak(34, 26, .5, .1, 'kayut').di(-8, 0, 7.9); }).di(-1.5, 0, 0);
  bagian('mangkukengsel', () => { grup(() => { bubut([[0, -1.1], [1.7, -1.1], [1.7, 0], [2, .05], [2, .2], [1.5, .2], [1.5, -.9], [0, -.9]], 'krom'); }).ptr(-90).di(3.7, 0, 6.35); pelat(lubang(bundar(2, 6.6, .9, -.2, 0), Lb.lingkar(.3, -.2, 2.5), Lb.lingkar(.3, -.2, -2.5), Lb.lingkar(1.55, 0, 0)), .16, 'krom').di(3.7, 0, 6.28); for (const s of [-1, 1]) sekrup(.38, 1.2).ptr(-90).di(3.5, s * 2.5, 6.18); });
  bagian('lenganengsel', () => { satu(() => { pelat('M0 0L1.4 1.6L3.4 1.8L4 1L2.6 .4L1.4 -1Z', 1.2, 'krom', { b: .1 }).ptr(90, 0, 0).di(3.8, 0, 4.6); }); pelat(lubang(bundar(6.6, 1.5, .4), Lb.bundar(1.8, .5, .2, 1.2, 0)), .9, 'krom', { b: .1 }).ptr(0, 90).di(8.2, 0, 1); });
  bagian('dudukanengsel', () => { pelat(lubang(bundar(3.6, 5.6, .6), Lb.lingkar(.3, 0, 2.1), Lb.lingkar(.3, 0, -2.1)), .5, 'krom', { b: .06 }).ptr(0, 90).di(8.85, 0, -.4); for (const s of [-1, 1]) sekrup(.4, 1.4).ptr(0, 0, 90).di(8.55, s * 2.1, -.4); });
  bagian('sekrupdepan', () => { sekrup(.42, .8).ptr(0, 0, 90).di(7.6, 0, 2.9); });
  bagian('sekrupbelakang', () => { sekrup(.42, .8).ptr(0, 0, 90).di(7.6, 0, -.9); });
});
export const kuncipintu = () => mulai(() => {
  bagian('daun', () => { pelat(lubang(bundar(26, 44, .1), Lb.lingkar(1.05, 6, -5), Lb.bundar(1.6, 1.6, .7, 6, 5)), 4, 'kayu'); kotak(.2, 44, 4.02, 0, 'kayut').di(13.05, 0, 0); });
  bagian('badankunci', () => { kotak(8.6, 17, 1.7, .2, 'besi').di(8.6, 0, 0); });
  bagian('pelattepi', () => { pelat(lubang(bundar(2.4, 23, .3), Lb.lingkar(.3, 0, 10.4), Lb.lingkar(.3, 0, -10.4), Lb.lingkar(.32, 0, -5)), .3, 'krom').ptr(0, 90).di(13.25, 0, 0); kotak(1.3, 2.4, 1.3, .3, 'kuningan').di(13.9, 5.4, 0); kotak(1.2, 3, 1.2, .1, 'kuningan').di(13.7, -1.6, 0); for (const y of [10.4, -10.4]) sekrup(.42, 1.6).ptr(0, 0, -90).di(13.3, y, 0); });
  bagian('sekrupsilinder', () => { sekrup(.36, 6.2).ptr(0, 0, -90).di(13.35, -5, 0); }, [11, 0, 0]);
  bagian('pelatluar', () => { for (const s of [-1, 1]) pelat(lubang(bundar(4.4, 23, 1), 'M5.15 -4.2C5.15 -5.4 6.85 -5.4 6.85 -4.2L6.5 -5.6V-7.2H5.5V-5.6Z'.replace(/(\d+\.\d+|\d+)( |L|C|V|H|Z)/g, '$1$2')), .4, 'krom', { b: .1 }).di(0, 0, 0); });
  bagian('gagang', () => { for (const s of [-1, 1]) grup(() => { pelat(bundar(4.4, 23, 1), .5, 'krom', { b: .12 }).di(6, 0, 2.25); batang([6, 5, 2.4], [6, 5, 6], .9, 'krom', { b: .1 }); satu(() => { pipa([[6, 5, 6], [5, 5, 6.6], [0, 5, 6.6], [-5.6, 4.8, 6.4]], .85, 'krom', { n: 50 }); }); }).skl(1, 1, s); }); 
  bagian('silinder', () => { satu(() => { pelat('M-.85 0C-.85 1.15 .85 1.15 .85 0L.5 -.6V-2.3Q0 -2.7 -.5 -2.3V-.6Z', 6.6, 'kuningan', { b: .06 }); }); for (const s of [-1, 1]) { grup(() => { tab(.62, .08, 'krom'); kotak(.14, .1, .8, 0, 'hitam'); }).ptr(90).di(0, 0, s * 3.32); } kotak(.9, 1, .9, .1, 'gelap').di(0, -1.4, 0); }, [0, 0, 11]).di(6, -5, 0);
  bagian('kunci', () => { pelat('M-.42 0H.42V-3.4L0 -3.8L-.42 -3.4V-2.8L-.2 -2.5L-.42 -2.1L-.15 -1.8L-.42 -1.4Z', .22, 'krom').ptr(90).di(0, 0, 3.4); pelat(lubang(bundar(2.3, 2.4, .8), Lb.lingkar(.35, 0, .6)), .3, 'krom', { b: .05 }).ptr(90).di(0, 0, 4.6).ptr(90, 0, 0); }, [0, 0, 11]).di(6, -5, 0);
});
export const dindinglubang = () => mulai(() => {
  bagian('tembok', () => { pelat(lubang(bundar(46, 34, .1), 'M-4 -3L-2.6 -4.4L.6 -3.8L3.6 -4L4.4 -1L3.4 1.6L4 3.6L.8 4.2L-2 3.6L-4.2 2.4L-3.6 0Z'), 2, 'biru/1').di(0, 0, -1); pelat(lubang(bundar(46, 34, .1), 'M-4 -3L-2.6 -4.4L.6 -3.8L3.6 -4L4.4 -1L3.4 1.6L4 3.6L.8 4.2L-2 3.6L-4.2 2.4L-3.6 0Z'), .3, 'hijaum').di(0, 0, .1); kotak(46, 34, .5, 0, 'semen').di(0, 0, -2.4); });
  bagian('serpih', () => { for (const [x, y, r] of [[-5, 3, 20], [4.8, -3.2, 50], [5, 2.8, 10], [-4.6, -4, 70]]) kotak(1.6, 1, .3, .05, 'hijaum').ptr(24, 20, r).di(x, y, .4); });
  bagian('kasa', () => { grup(() => { ulang(17, i => { kotak(.09, 13, .05, 0, 'putih').di(-6.4 + i * .8, 0, 0); kotak(13, .09, .05, 0, 'putih').di(0, -6.4 + i * .8, 0); }); }).di(0, 0, .34); }, [0, 0, 7]);
  bagian('dempul1', () => { pelat('M-5 -4L-2.6 -5.2L1 -4.9L4.6 -4.8L5.4 -1L4.6 2L4.9 4.4L1 5.1L-2.6 4.6L-5.2 3L-4.6 0Z', .3, 'kertas').di(0, 0, .2); });
  bagian('dempul2', () => { pelat('M-9 -7Q-4 -9.4 2 -8.6Q8 -9 9.4 -4Q10.4 2 8.6 6.6Q3 9.4 -3 8.8Q-9 8.4 -9.6 3Q-10 -3 -9 -7Z', .22, 'kertas').di(0, 0, .42); });
  bagian('catbaru', () => { pelat('M-14 -11Q-4 -13 6 -12.2Q13.6 -12 14 -4Q14.4 5 12.4 11Q3 13 -6 12.4Q-14 12 -14.4 3Q-14.8 -5 -14 -11Z', .2, 'hijaum').di(0, 0, .5); });
  bagian('kapedempul', () => { bubut([[0, 0], [1.6, .3], [2.8, 1], [0, 1.8]], 'kertas').skl(1.3, 1, .8).ptr(90); });
});
export const kursi = () => mulai(() => {
  bagian('sandaran', () => { satu(() => { grup(() => pelat(bundar(44, 50, 10), 6, 'biru', { b: 2.4 })).ptr(-8).di(0, 88, -22); }); batang([0, 48, -16], [0, 70, -23], 2, 'gelap'); batang([0, 48, -4], [0, 48, -16], 2, 'gelap'); }, [0, 24, 0]);
  bagian('dudukan', () => { satu(() => { grup(() => pelat(bundar(48, 46, 12), 8, 'biru', { b: 3 })).ptr(90).di(0, 53, 0); }); for (const s of [-1, 1]) { pipa([[s * 20, 49, 2], [s * 27, 52, 2], [s * 27.6, 68, 2]], 1.5, 'gelap'); kotak(6, 2.6, 24, 1.2, 'gelap').di(s * 27.6, 69, 2); } }, [0, 24, 0]);
  bagian('mekanisme', () => { kotak(17, 4, 20, .8, 'gelap').di(0, 46.6, 0); for (const x of [-7, 7]) for (const z of [-8, 8]) sekrup(.7, 2, 'hex').ptr(180).di(x, 44.4, z); batang([8, 46, 3], [22, 45, 5], .6, 'krom'); kotak(5, 1.4, 2.4, .5, 'hitam').di(23, 45, 5); tab(3, 2, 'besi').di(0, 43.8, 0); }, [0, 24, 0]);
  bagian('gaslift', () => { tab(1.4, 13, 'krom').di(0, 38, 0); bubut([[0, 0], [1.4, 0], [1.2, 3], [0, 3]], 'krom').di(0, 44, 0); bubut([[0, 0], [2.2, 0], [2.6, 1], [2.6, 20], [2.4, 20.6], [0, 20.6]], 'hitam').di(0, 11, 0); });
  bagian('pengganjal', () => { satu(() => bubut([[2.7, 22], [3.3, 22], [3.3, 40], [2.7, 40]], 'terang')); });
  bagian('kakibintang', () => { bubut([[2.7, 9], [4.4, 9], [4.2, 16], [2.7, 16]], 'gelap'); ulang(5, (i, a) => grup(() => { satu(() => pelat('M3 14.6L30 8.6V6.4L3 9.6Z', 3.4, 'gelap', { b: .5 })); }).ptr(0, a + 18)); });
  bagian('roda', () => { ulang(5, (i, a) => grup(() => { batang([28.6, 6, 0], [28.6, 9, 0], .6, 'krom'); for (const z of [-1.5, 1.5]) grup(() => tab(2.7, 1.9, 'hitam', { b: .4 })).ptr(90).di(29.4, 2.8, z); kotak(3.4, 3, 1.4, .8, 'gelap').di(28.8, 4.8, 0); }).ptr(0, a + 18)); });
});
export const resleting = () => mulai(() => {
  const Y = 9, lebar = y => y > 0 ? .16 + y * y * .028 : .16;
  for (const s of [-1, 1]) {
    bagian(s < 0 ? 'pitakiri' : 'pitakanan', () => { const L = [], R = []; for (let y = -Y; y <= Y; y += .6) { L.push([s * lebar(y), y]); R.push([s * (lebar(y) + 3.4), y]); } const p = [...L, ...R.reverse()]; pelat('M' + p.map(q => q.join(' ')).join('L') + 'Z', .12, 'biru').di(0, 0, 0); pelat('M' + p.map(q => [q[0] + (Math.abs(q[0]) > lebar(q[1]) + 1 ? s * 5 : s * 2.2), q[1]].join(' ')).join('L') + 'Z', .22, 'birum').di(0, 0, -.18); });
    bagian(s < 0 ? 'gigikiri' : 'gigikanan', () => { for (let y = -Y + .5 + (s > 0 ? .25 : 0); y < Y - .3; y += .5) kotak(.62, .3, .34, .08, 'kuningan').di(s * (lebar(y) + (y > .6 ? .12 : -.02)), y, .1); });
  }
  bagian('kepala', () => { satu(() => { pelat('M-1.35 1.5Q0 2 1.35 1.5L.85 -1.4Q0 -1.8 -.85 -1.4Z', .28, 'krom', { b: .06 }).di(0, 0, .52); pelat('M-1.35 1.5Q0 2 1.35 1.5L.85 -1.4Q0 -1.8 -.85 -1.4Z', .28, 'krom', { b: .06 }).di(0, 0, -.36); kotak(.5, .7, .8, .1, 'krom').di(0, 1.2, .1); }); pipa([[0, 1, .6], [0, .9, 1.1], [0, -.5, 1.1], [0, -.7, .6]], .14, 'krom'); });
  bagian('penarik', () => { pelat(lubang(bundar(.95, 3.4, .4), Lb.bundar(.45, .7, .2, 0, 1.1)), .16, 'krom').di(0, -2, .98).ptr(-6); });
  bagian('penahanatas', () => { for (const s of [-1, 1]) kotak(.7, .5, .4, .08, 'krom').di(s * (lebar(Y) + .12), Y - .1, .1); }); bagian('penahanbawah', () => { kotak(.9, .6, .42, .08, 'krom').di(0, -Y + .1, .1); });
});
export const kacamatabaca = () => mulai(() => {
  for (const s of [-1, 1]) { bagian(s < 0 ? 'lensakiri' : 'lensakanan', () => { pelat(bundar(5, 3.6, 1.5), .22, 'kaca').di(s * 3.4, 0, 0); }, [0, 0, 6]); bagian(s < 0 ? 'bantalankiri' : 'bantalankanan', () => { pipa([[s * .95, .2, -.1], [s * .8, -.1, -.7], [s * .75, -.5, -.8]], .06, 'emas', { s: 6 }); bola(.36, 'kaca').skl(.5, 1, .8).di(s * .68, -.6, -.75); }); bagian(s < 0 ? 'gagangkiri' : 'gagangkanan', () => { kotak(.36, .5, .8, .08, 'emas').di(s * 6.45, .8, -.5); pipa([[s * 6.45, .8, -.9], [s * 6.5, .8, -5], [s * 6.4, .5, -10], [s * 6.2, -1.6, -13]], .16, 'emas'); batang([s * 6.4, .1, -11.4], [s * 6.2, -1.7, -13.1], .28, 'cokelat', { b: .1 }); }, [0, 0, 0]); bagian(s < 0 ? 'sekrupkiri' : 'sekrupkanan', () => { sekrup(.17, .75, 'minus').di(s * 6.45, 1.08, -.34); }, [0, 3, 0]); }
  bagian('bingkai', () => { for (const s of [-1, 1]) { pelat(lubang(bundar(5.4, 4, 1.7), Lb.bundar(4.9, 3.5, 1.45)), .34, 'emas').di(s * 3.4, 0, 0); kotak(.5, .5, .3, .06, 'emas').di(s * 6.2, .8, 0); for (const y of [1, .6]) kotak(.36, .12, .5, 0, 'emas').di(s * 6.45, y, -.25); } pipa([[-.8, .7, 0], [0, 1, .1], [.8, .7, 0]], .13, 'emas'); });
});
export const sepatu = () => mulai(() => {
  const sol = 'M-13 -2.6Q-14.4 0 -13 2.8Q-9 4.4 -3 3.4Q4 3 8 4.6Q13.6 4.8 14.4 0Q13.6 -4.4 8 -4.4Q4 -4 -3 -3.2Q-9 -4 -13 -2.6Z';
  bagian('sol', () => { grup(() => pelat(sol, 2.4, 'terang', { b: .3 })).ptr(-90).di(0, 1.2, 0); ulang(12, i => kotak(.5, .3, 6, 0, 'abu').di(-11 + i * 2, .02, 0)); }); 
  bagian('atasan', () => { satu(() => { grup(() => pelat(sol, 3, 'biru', { b: .9 })).ptr(-90).skl(.95, 1, .94).di(0, 3.8, 0); bola(4.4, 'biru').skl(1.5, .8, .95).di(7, 4.2, 0); bubut([[0, 0], [4, 0], [4.2, 3], [3.8, 7], [3, 7], [3, 3]], 'biru').skl(1.7, 1, .9).di(-6.6, 4.4, 0); }); kotak(9, 1.2, 3.4, .5, 'putih').di(2.2, 7.6, 0).ptr(0, 0, -26); ulang(4, i => batang([-.6 + i * 1.9, 9.3 - i * .95, -1.9], [.4 + i * 1.9, 9 - i * .95, 1.9], .22, 'putih')); }, [0, 7, 0]);
  bagian('lemsol', () => { grup(() => pelat(sol, .12, 'kuning/.8')).ptr(-90).skl(.93, 1, .92).di(0, 2.5, 0); });
});
