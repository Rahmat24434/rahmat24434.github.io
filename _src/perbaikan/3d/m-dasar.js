// Adegan alat ukur dan keterampilan dasar.
import * as B from './bentuk.js';
import { ALAT } from './alat.js';
const { bagian, titik, grup, satu, ulang, kotak, tab, bubut, bola, donat, pipa, batang, pelat, bundar, lingkar, lubang, Lb, teks, gambar, labelTeks, sekrup, mulai, Vector3 } = B;

const alat = (n, p, arah, putar = 0, s = 1) => { const k = ALAT[n](); const g = grup(() => {}); g.add(k.akar); const a = new Vector3(...arah).normalize(); g.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), a); k.akar.rotation.y = putar * Math.PI / 180; g.position.set(...p); g.scale.setScalar(s); return k; };
const meter = (angka, saklar) => { bagian('multimeter', () => { grup(() => { kotak(7.6, 15, 3.2, 1, 'kuning'); kotak(6.6, 14, 3.3, .8, 'hitam').di(0, 0, .05); bagian('layar', () => gambar(5.6, 3, (x, w, h) => { x.fillStyle = '#c3d3b4'; x.fillRect(0, 0, w, h); x.fillStyle = '#1d2a20'; x.textAlign = 'right'; x.textBaseline = 'middle'; const [a, b] = angka.split('|'); x.font = `700 ${a.length > 4 ? 1.7 : 2.1}px Atkinson, Arial`; x.fillText(a, w - (b ? 1.3 : .3), h / 2 + .1); if (b) { x.font = '700 .9px Atkinson, Arial'; x.fillText(b, w - .2, h / 2 + .5); } }).di(0, 4.8, 1.74)); bagian('putaran', () => grup(() => { tab(2, .7, 'gelap', { b: .12 }).ptr(90); kotak(.6, 3, .4, .1, 'abu').di(0, 0, .45); kotak(.4, .7, .45, .05, 'merah').di(0, 1.1, .48); }).di(0, -.2, 1.9).ptr(0, 0, saklar)); [['V~', 60], ['V=', 25], ['Ω', -25], ['•))', -60], ['µF', -95], ['OFF', 0]].forEach(([s, a]) => { const t = (a + (s === 'OFF' ? 180 : 0)) * Math.PI / 180; teks(s, .62, '#fff').di(-Math.sin(t) * 2.75, -.2 + Math.cos(t) * 2.75, 1.73); }); for (const [x, c, s] of [[-1.7, 'abu', 'COM'], [1.7, 'merah', 'VΩ']]) { grup(() => donat(.5, .16, c)).di(x, -5.4, 1.75); teks(s, .55, '#fff').di(x, -4.4, 1.73); } }).ptr(-90); }); };
const colokan = (x, y, z) => grup(() => { kotak(4.2, 2.6, 2.6, .9, 'hitam'); ulang(3, i => kotak(.25, 2.7, 2.7, .3, 'hitam').di(-1.2 + i * .5, 0, 0)); for (const q of [-.95, .95]) batang([2, 0, q], [4, 0, q], .24, 'krom', { b: .1 }); }).di(x, y, z);

export const ukurkabel = () => mulai(() => {
  grup(() => meter('0.2|Ω', 60)).di(-14, 1.7, 2).ptr(0, 14);
  bagian('kabeluji', () => { pipa([[6, 1.3, -6], [2, .6, -7], [-3, .45, -9], [-2, .45, -14], [8, .45, -15], [16, .45, -11], [15, .45, -4], [11, .45, 4], [9, .45, 6]], .42, 'hitam', { n: 100 }); colokan(8.1, 1.35, -6); [['cokelat', -.8], ['biru', .8]].forEach(([c, d]) => { pipa([[9, .45, 6], [8.4, .45, 7.4], [7.4 + d * 1.6, .4, 9.4]], .2, c); batang([7.4 + d * 1.6, .4, 9.4], [7 + d * 2, .4, 10.6], .1, 'tembaga'); }); });
  bagian('probemerah', () => { alat('probemerah', [12, 1.6, -5], [.9, .8, .6], 90); }); bagian('probehitam', () => { alat('probehitam', [5.6, .5, 10.2], [-.5, .9, .5], 60); });
  bagian('kabelprobe', () => { pipa([[-13.4, 1.6, 7.6], [-11, 3, 12], [-3, .3, 14], [3, .3, 16]], .2, 'hitam'); });
});
export const ukurbaterai = () => mulai(() => {
  grup(() => meter('1.52|V', 25)).di(-13, 1.7, 0).ptr(0, 14);
  bagian('bateraiuji', () => { grup(() => { tab(.72, 4.9, 'kuning', { b: .06 }); tab(.73, 1.4, 'hitam').di(0, -1.75, 0); tab(.25, .25, 'krom').di(0, 2.55, 0); teks('AA 1,5V', .6).di(0, .5, .74); }).skl(1.6).ptr(-90, 0, 0).ptr(0, 0, 90).di(5, 1.2, 2); });
  bagian('probemerah', () => { alat('probemerah', [.6, 1.3, 2], [-.4, 1, .5], 120); }); bagian('probehitam', () => { alat('probehitam', [9.2, 1.3, 2], [.6, 1, .5], 0); });
});
export const ukurkapasitor = () => mulai(() => {
  grup(() => meter('1.49|µF', -95 + 0)).di(-13, 1.7, 0).ptr(0, 14);
  bagian('kapasitoruji', () => { grup(() => { kotak(5.4, 3.2, 2.2, .2, 'hitam'); teks('1,5 µF\n400 VAC', .72, '#fff', { w: 4.6, h: 2.4 }).di(0, 0, 1.115); }).ptr(-90).di(5, 1.2, -1); for (const s of [-1, 1]) { pipa([[5 + s * .8, 1.2, .6], [5 + s * 1.4, .7, 3], [5 + s * 2.4, .4, 5.4]], .15, 'merah'); batang([5 + s * 2.4, .4, 5.4], [5 + s * 2.8, .4, 6.6], .09, 'tembaga'); } });
  bagian('probemerah', () => { alat('probemerah', [7.7, .5, 6.3], [.6, 1, .5], 0); }); bagian('probehitam', () => { alat('probehitam', [2.3, .5, 6.3], [-.5, 1, .5], 60); });
});
export const ukursekring = () => mulai(() => {
  grup(() => meter('OL', 60)).di(-13, 1.7, 0).ptr(0, 14);
  bagian('sekringuji', () => { batang([3, .6, 3], [7, .6, 3], .55, 'krom', { b: .12 }); batang([3.4, .6, 3], [6.6, .6, 3], .57, 'gading'); batang([-.4, .5, 3], [3, .6, 3], .11, 'krom'); batang([7, .6, 3], [10.4, .5, 3], .11, 'krom'); teks('185°C 10A', .55).ptr(-60).di(5, 1.05, 3.32); });
  bagian('probemerah', () => { alat('probemerah', [9.4, .7, 3], [.6, 1, .4], 0); }); bagian('probehitam', () => { alat('probehitam', [.6, .7, 3], [-.4, 1, .5], 60); });
});
export const ukurstopkontak = () => mulai(() => {
  bagian('tembok', () => pelat(bundar(34, 26, .1), 2, 'tembok').di(6, 14, -8)); bagian('stopkontakuji', () => { pelat(lubang(bundar(8.6, 8.6, .9), Lb.lingkar(2.3)), .9, 'putih', { b: .2 }).di(8, 15, -6.6); grup(() => bubut([[2.3, 1], [2.3, -.6], [0, -.65]], 'terang')).ptr(90).di(8, 15, -6.4); for (const s of [-1, 1]) tab(.32, .1, 'hitam').ptr(90).di(8 + s * .95, 15, -6.98); });
  grup(() => meter('224|V~', -60 + 120)).di(-10, 1.7, 2).ptr(0, 14);
  bagian('probemerah', () => { alat('probemerah', [8.95, 15, -7.2], [.4, -.1, 1], 0); }); bagian('probehitam', () => { alat('probehitam', [7.05, 15, -7.2], [-.4, -.2, 1], 0); });
});
/** Tespen menyentuh terminal: menyala atau padam. */
export const cektespen = () => mulai(() => {
  bagian('tembok', () => { pelat(bundar(26, 20, .1), 2, 'tembok').di(0, 0, -1); }); bagian('stopkontakuji', () => { pelat(lubang(bundar(8.6, 8.6, .9), Lb.lingkar(2.3)), .9, 'putih', { b: .2 }).di(0, 0, .45); grup(() => bubut([[2.3, 1], [2.3, -.6], [0, -.65]], 'terang')).ptr(90).di(0, 0, .6); for (const s of [-1, 1]) tab(.32, .1, 'hitam').ptr(90).di(s * .95, 0, .02); });
  bagian('tespen', () => { alat('tespen', [.95, 0, -.2], [.18, -.1, 1]); }); titik('lampu', 2.2, -.7, 6.6); titik('ujungtespen', 3.1, -1.2, 11.6);
});
