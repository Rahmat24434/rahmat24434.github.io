// Nilai tiap langkah: brilian, hebat, terbaik, sampai blunder, beserta sebabnya. Tanpa tampilan, jadi bisa diuji di luar browser.
import { Catur, warna, lawan, nama as np } from './aturan.js'; import { peluang } from './mesin.js';
export const HARGA = { P: 1, N: 3, B: 3, R: 5, Q: 9, K: 0 }; const hrg = p => p ? HARGA[p.toUpperCase()] : 0;
export const TANDA = { c: '!!', h: '!', k: '?!', s: '?', l: '?', b: '??' }, JENIS = ['c', 'h', 't', 'e', 'g', 'u', 'k', 's', 'l', 'b'], TURUN = { e: 2, k: 5, s: 10, b: 20 }; // batas turunnya peluang menang, mengikuti penggolongan chess.com
export const putihkan = (g, w) => g && ({ ...g, cp: g.cp == null ? null : w === 'w' ? g.cp : -g.cp, mat: g.mat == null ? null : w === 'w' ? g.mat : -g.mat });
export const bagi = (g, w) => { const p = peluang(g.cp, g.mat); return w === 'w' ? p : 100 - p; }; // peluang menang (persen) untuk w
const unggul = (c, w) => c.b.reduce((n, p) => n + (p ? (warna(p) === w ? 1 : -1) * hrg(p) : 0), 0); // selisih bidak
const mat = (g, w) => g && g.mat != null && (w === 'w' ? g.mat > 0 : g.mat < 0); // w bisa memaksa skakmat
// ---------- pengorbanan ----------
// keuntungan pihak yang jalan kalau makan-makanan di petak k diteruskan, penyerang termurah lebih dulu, hanya langkah sah
function tukar(c, k) { const isi = c.b[k]; if (!isi || warna(isi) === c.g) return { n: 0 }; let m = null, t = 99; for (let s = 0; s < 64; s++) { const p = c.b[s]; if (!p || warna(p) !== c.g) continue; const q = hrg(p) || 50; if (q >= t) continue; const x = c.langkah(s).find(m => m.k === k && m.rok === undefined && (!m.p || m.p === 'q')); if (x) { m = x; t = q; } } if (!m) return { n: 0 }; const z = c._simpan(); c._jalan(m); const b = tukar(c, k).n; c._pulih(z); const n = hrg(isi) + (m.p ? 8 : 0) - b; return n > 0 ? { n, m } : { n: 0 }; }
// bidak (bukan pion) yang paling merugikan kalau dimakan sekarang
function terancam(c) { let b = { n: 0 }; for (let k = 0; k < 64; k++) { const p = c.b[k]; if (!p || warna(p) === c.g || hrg(p) < 3) continue; const t = tukar(c, k); if (t.n > b.n) b = { ...t, k, p }; } return b; }
function bersih(c, m) { const u = (m.rok !== undefined ? 0 : m.e ? 1 : hrg(c.b[m.k])) + (m.p ? HARGA[m.p.toUpperCase()] - 1 : 0), z = c._simpan(); c._jalan(m); const r = terancam(c); c._pulih(z); return { v: u - r.n, r }; }
// null, atau { p, k, oleh, rugi }: langkah ini sengaja menyerahkan bidak p di petak k (rugi paling sedikit 2, atau kuda/gajah untuk dua pion). Tidak dihitung bila semua langkah lain juga rugi sebesar itu.
export function korban(c, m) { const a = bersih(c, m); if (!a.r.m || a.v > -1 || a.v === -1 && hrg(a.r.p) !== 3) return null; const lain = c.langkah().some(q => !(q.d === m.d && q.k === m.k && q.p === m.p) && bersih(c, q).v >= a.v + 2); return lain ? { p: a.r.p, k: a.r.k, oleh: np(a.r.m.d) + np(a.r.m.k) + (a.r.m.p || ''), rugi: -a.v } : null; }
// ---------- telaah satu partai ----------
// pikir(fen, {depth, ms, multipv}) -> { garis }, dari sudut pandang pihak yang jalan. maju(bagian 0..1)
export async function telaah(c, pikir, { buku = 0, maju = () => { }, dalam = 15, ms = 700 } = {}) {
  const n = c.riwayat.length, posisi = [c.mulai, ...c.riwayat.map(m => m.fen)], H = [], C = posisi.map(f => new Catur(f, c.varian)), acak = c.acak;
  const hitung = async (i, o) => { const q = C[i], a = i === n ? c.akhir() : null; if (a && !q.langkah().length) return a.hasil === '½-½' ? { cp: 0, pv: [] } : { mat: a.hasil === '1-0' ? 1 : -1, pv: [], tamat: 1 }; const G = (await pikir(posisi[i], { multipv: 2, acak, ...o })).garis; return { ...putihkan(G[0] || { cp: 0, pv: [] }, q.g), pv: G[0]?.pv || [], dua: G[1] ? putihkan(G[1], q.g) : null }; };
  for (let i = 0; i <= n; i++) { maju(i / (n + 1) * .92, i); H.push(await hitung(i, { depth: dalam, ms })); }
  const gerak = c.riwayat.map((m, i) => C[i].cari(m.uci)), W = i => C[i].g, K = c.riwayat.map((m, i) => i < buku ? null : bagi(H[i], W(i)) - bagi(H[i + 1], W(i)) < 12 && bagi(H[i + 1], W(i)) > 40 ? korban(C[i], gerak[i]) : null);
  // pengorbanan dihitung ulang lebih dalam, supaya tanda brilian tidak diberikan karena mesin kurang teliti
  const L = K.map((k, i) => k ? i : -1).filter(i => i >= 0).slice(0, 12), ulang = new Set(L.flatMap(i => [i, i + 1]).filter(i => !H[i].tamat)); let s = 0; for (const i of ulang) { maju(.92 + .06 * s++ / ulang.size, i); H[i] = await hitung(i, { depth: dalam + 4, ms: ms * 3 }); }
  const nol = () => ({ a: [], ...Object.fromEntries(JENIS.map(j => [j, 0])) }), nilai = [], J = { w: nol(), b: nol() };
  for (let i = 0; i < n; i++) {
    const m = c.riwayat[i], w = W(i), q = C[i], a = bagi(H[i], w), b = bagi(H[i + 1], w), t = a - b, baik = H[i].pv[0], mb = baik && q.cari(baik), sama = !mb || np(mb.d) + np(mb.k) === m.uci.slice(0, 4) && (mb.p || '') === (m.p || ''), satu = q.langkah().length === 1, dua = sama ? H[i].dua : H[i], lain = dua ? bagi(dua, w) : null, balas = m.makan && i && c.riwayat[i - 1].makan && c.riwayat[i - 1].k === m.k;
    J[w].a.push(Math.max(0, Math.min(100, 103.1668 * Math.exp(-.04354 * Math.max(0, t)) - 3.1669))); let j = sama ? 't' : t >= TURUN.b ? 'b' : t >= TURUN.s ? 's' : t >= TURUN.k ? 'k' : t > TURUN.e ? 'g' : 'e'; const v = { a, b, u: baik, sb: sama || !mb ? '' : q.san(mb) };
    if (i < buku && 'teg'.includes(j)) j = 'u'; else if (K[i] && !satu && lain != null && (sama || t <= 2.5) && b >= 45 && (lain < 93 || mat(H[i + 1], w) && unggul(q, w) < 3)) { j = 'c'; v.korban = K[i]; }
    else if (sama && !satu && H[i].dua && a - lain >= 18 && a > 30 && !balas) j = 'h'; else if ('sb'.includes(j) && i && 'sbl'.includes(nilai[i - 1].j) && a >= 60 && b >= 40) j = 'l'; // lawan baru keliru, tetapi tidak dimanfaatkan if (sama) v.u = m.uci;
    J[w][j]++; nilai.push({ j, t: TANDA[j] || '', ...v });
  }
  // lanjutan kalau korbannya dimakan: dipakai untuk menjelaskan kenapa langkahnya brilian
  for (let i = 0; i < n; i++) { const v = nilai[i]; if (v.j !== 'c') continue; maju(.99, i); const pv = H[i + 1].pv, w = W(i); if (pv[0] === v.korban.oleh && pv.length > 1) { v.lanjut = pv; v.akh = H[i + 1]; continue; } const q = C[i + 1].salin(), m = q.cari(v.korban.oleh); if (!m) continue; q._jalan(m); if (!q.langkah().length) continue; const g = (await pikir(q.fen(), { depth: dalam, ms: ms * 2, acak })).garis[0]; if (g) { v.lanjut = [v.korban.oleh, ...g.pv]; v.akh = putihkan(g, w); } }
  return { H, nilai, J };
}
// perubahan bidak sepanjang garis mesin, dihitung sampai titik yang tenang: { rugi: 'N', dapat: 'P', n }
export function neraca(fen, pv, w, varian) { const c = new Catur(fen, varian), R = []; for (const u of pv.slice(0, 9)) { const m = c.main(u); if (!m) break; R.push(m); } let h = { rugi: '', dapat: '', n: 0 }, r = '', d = '', n = 0; R.forEach((m, i) => { const g = i % 2 ? lawan(new Catur(fen, varian).g) : new Catur(fen, varian).g; if (m.makan) { const p = m.makan.toUpperCase(); if (g === w) { d += p; n += HARGA[p]; } else { r += p; n -= HARGA[p]; } } if (m.p) { const x = HARGA[m.p.toUpperCase()] - 1; n += g === w ? x : -x; } const b = R[i + 1]; if (!b || !b.makan && !b.p && !m.skak) h = { rugi: r, dapat: d, n }; }); return h; }
