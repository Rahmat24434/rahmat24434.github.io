// Klakson: suaranya mengikuti kendaraan, dan yang mendengar menanggapi. Kendaraan di depan menepi, orang dan hewan di jalur menyingkir, anak-anak menyahut.
import { S, acak, pilih } from './simpan.js'; import { KENDARAAN } from './data.js'; import * as U from './ui.js'; import { klaksonMulai, klaksonLepas, klaksonLain } from './suara.js';
export const jenisKlakson = n => /^sepeda/.test(n) ? 'lonceng' : /^(bus|truk|dumptruk)/.test(n) ? 'truk' : /^(motor|trail)/.test(n) ? 'motor' : 'mobil';
/** klakson kendaraan lain, makin jauh makin pelan; tidak bersahutan terus-menerus */
export function klaksonDari(K, c, jeda = 0) { if (K.w < (K.klBerikut || 0)) return; K.klBerikut = K.w + 1.6; const d = Math.hypot(c.x - K.p.x, c.y - K.p.y), x = Math.max(0, 1 - d / 60) * .55; if (x > .04) setTimeout(() => klaksonLain(jenisKlakson(c.n), x), jeda * 1000); }
export function tekanKlakson(K) {
  const p = K.p; if (!p.naik) return void U.toast('Naik kendaraan dulu untuk membunyikan klakson.', 'kunci'); const jn = jenisKlakson(KENDARAAN[S.kend].s), tenang = K.tenang(p.x, p.y); klaksonMulai(jn, tenang ? .4 : 1); K.klakson = 1.2; S.ajar.klakson = 1;
  if (tenang && K.w > (K.klTenang || 0)) { K.klTenang = K.w + 45; U.toast('Dekat tempat ibadah atau rumah sakit. Klakson seperlunya saja, lah.', 'hati'); }
  const c = Math.cos(p.h), s = Math.sin(p.h), lihat = o => { const dx = o.x - p.x, dy = o.y - p.y; return [dx * c + dy * s, dy * c - dx * s]; };
  for (const o of K.lalu) { const [m, l] = lihat(o); if (m > 0 && m < 32 && Math.abs(l) < 3.6 && Math.cos(o.h - p.h) > .4) o.beri = K.w + 5; else if (Math.hypot(m, l) < 26 && Math.random() < .2 && !(o.jawab > K.w)) { o.jawab = K.w + 14; klaksonDari(K, o, .5 + Math.random() * .7); } }
  let dekat = null, dd = 18; for (const o of K.orang) { if (o.bicara || o.sembunyi) continue; const [m, l] = lihat(o), d = Math.hypot(m, l); if (d < dd) { dd = d; dekat = o; } if (m > -1 && m < 15 && Math.abs(l) < 2.2 && !o.mc && !o.teguh && !o.kg && !o.mis && !o.acr) { o.sgk = K.w + 1.3; o.sgh = p.h + (l >= 0 ? 1 : -1) * Math.PI / 2; } if (d < 20 && K.w > (K.klAnak || 0) && /^(anak|sisw|pramuka)/.test(o.n)) { K.klAnak = K.w + 16; o.lambai = K.w + 2.4; K.gelembung(o, pilih(jn === 'truk' ? ['Telolet, Om! Telolet!', 'Lagi, Om! Yang panjang!'] : ['Daaah, Kakak!', 'Tin tin! Lagi, Kak!']), 2.6); } }
  for (const o of [...K.satwa.L, ...K.ternak]) if (!o.tb && Math.hypot(o.x - p.x, o.y - p.y) < 17) o.kaget = K.w + 2.4;
  const J = K.klJam = (K.klJam || []).filter(t => K.w - t < 9); J.push(K.w); if (J.length > 6 && dekat && K.w > (K.klBising || 0)) { K.klBising = K.w + 25; K.gelembung(dekat, pilih(['Sabar, lah! Telingaku sakit.', 'Iya, iya. Sebentar!', 'Klaksonnya jangan ditekan terus.']), 2.8); }
}
export const lepasKlakson = () => klaksonLepas();
