// Menjaga gerak mode 3D tetap halus: yang berat dicari dulu (kartu gambar atau prosesor), lalu itu saja yang diringankan.
const T = { p: 0, n: 0, atap: 1, tA: 0, tg: 0, gagal: 9, sia: 0, uji: null, kf: 1, kAtap: 1, tK: 0, k30: 0, kalah: 0, diam: 0 }, D = new Float32Array(240), sela = []; let iD = 0, nD = 0, tR = 0, layar = 16.67;
/** jarak antar segaran layar (ms), diukur dari waktu bingkai mentah */
export function segaran(t) { const d = t - tR; tR = t; if (d > 3 && d < 60) { sela.push(d); if (sela.length > 90) sela.shift(); if (sela.length > 40 && sela.length % 15 === 0) { const A = [...sela].sort((a, b) => a - b); layar = Math.min(16.9, A[Math.floor(A.length * .2)]); } } return layar; }
/** lama minimal satu bingkai: layar 120 Hz digambar 60 kali saja supaya perangkat tidak panas; perangkat lemah dikunci 30 yang rata */
export const jatah = () => { const k = T.k30 ? Math.max(1, Math.round(33.3 / layar)) : Math.floor(16.9 / layar + .05); return k > 1 ? (k - .5) * layar : 0; };
const M = new Float32Array(45); let iM = 0, nM = 0, hM = 0, rata = 0;
/** lama bingkai yang khas: rata-rata 45 bingkai terakhir tanpa seperdelapan yang paling lama. Satu dua sentakan (petak baru dimuat, aplikasi lain membuka jendela) tidak lagi menurunkan mutu gambar */
export function hitung(ms) { M[iM] = ms; iM = (iM + 1) % 45; if (nM < 45) nM++; if (++hM % 6 === 0 && nM > 19) { const A = Float32Array.from(M.subarray(0, nM)).sort(), n = Math.floor(nM * .88); let s = 0; for (let i = 0; i < n; i++) s += A[i]; rata = s / n; } }
/** sesaat sesudah pandangan berganti banyak yang sedang dimuat: jangan menilai dulu */
export const tenang = d => { T.diam = d; ukurUlang(); };
/** 0 selama ukurannya belum cukup */
export const khas = () => nM > 24 ? rata : 0;
/** sesudah mutu diubah: ukur lagi dari awal */
export const ukurUlang = () => { nM = iM = hM = 0; };
export function catat(ms) { D[iD] = ms; iD = (iD + 1) % 240; if (nD < 240) nD++; }
export function ringkas(K) { if (nD < 40 || !K?.G3) return null; const A = Array.from(D.subarray(0, nD)).sort((a, b) => a - b), r = A.reduce((a, b) => a + b, 0) / nD, G = K.G3; return { fps: Math.round(1000 / r), p95: +A[Math.floor(nD * .95)].toFixed(1), berat: A.filter(v => v > 40).length, mutu: G.mutu, tajam: Math.round(G.lyr * 100), jauh: Math.round(T.kf * 100), kartu: +(G.msG || 0).toFixed(1), js: +(K.msJ || 0).toFixed(1), layar: +layar.toFixed(1), k30: T.k30 }; }
/** ringkasan terakhir disimpan di perangkat supaya penyebab tersendat bisa dilihat kembali */
export function simpanLaju(K) { const r = K?.aktif3 && ringkas(K); if (r) try { localStorage.setItem('tb-laju', JSON.stringify({ v: 2, t: Date.now(), ...r })); } catch (e) { } }
/** mulai dari mutu yang terbukti lancar di permainan sebelumnya, supaya tidak perlu tersendat dulu untuk menemukannya */
export function pulihLaju(K, oto) { try { const r = JSON.parse(localStorage.getItem('tb-laju') || 'null'); if (!r || r.v !== 2 || !oto || Date.now() - r.t > 12096e5) return; if (r.mutu >= 0 && r.mutu < 3) K.auto3 = r.mutu; K.tajam0 = Math.max(.56, Math.min(1, r.tajam / 100)); T.kf = Math.max(.5, Math.min(1, r.jauh / 100)); T.k30 = r.k30 ? 1 : 0; } catch (e) { } }
export function ulang() { ukurUlang(); T.p = T.n = T.tA = T.sia = T.tK = T.k30 = T.kalah = 0; T.uji = null; T.atap = T.kAtap = T.kf = 1; T.gagal = 9; }
export function aturLaju(g, dt, K) {
  const G = K.G3, a = g.atur.mutu3, oto = a === undefined || a === 'auto', hemat = g.atur.fps === 30 || g.atur.hemat, pelan = hemat || T.k30, sasaran = pelan ? 35.5 : Math.max(17.4, layar * 1.13), bawah = oto ? .56 : .5, gp = G.msG || 0, tj = pelan ? 23 : sasaran * .66, s = G.lyr, ms = khas(); T.tA -= dt; T.tg -= dt; T.tK -= dt; T.diam -= dt;
  const tajam = v => { G.lyr = Math.max(bawah, Math.min(1, v)); G.msG = 0; T.tg = .9; ukurUlang(); }, jauh = v => { T.kf = Math.max(.5, Math.min(1, v)); G.aturJauh(T.kf); ukurUlang(); };
  if (G.kf !== T.kf) G.aturJauh(T.kf);
  // tanpa pengukur kartu gambar: bila menurunkan ketajaman tidak menolong, berarti prosesornya yang kewalahan
  if (T.uji && (T.uji[2] -= dt) <= 0 && ms) { if (ms > T.uji[0] * .94) { T.sia++; tajam(T.uji[1]); } else T.sia = Math.max(0, T.sia - 1); T.uji = null; }
  if (gp > tj * 1.1 && T.tg <= 0 && s > bawah + .01) { T.n = 0; return tajam(s * Math.max(.78, Math.sqrt(tj / gp))); }
  if (!ms || T.diam > 0) return;
  // bila kerja kartu gambar dan prosesor untuk permainan ini sama-sama ringan, bingkai yang terlambat berasal dari luar (aplikasi lain, peramban): menurunkan mutu tidak akan menolong
  const js = K.msJ || 99, ringan = gp > 0 && gp < sasaran * .42 && js < sasaran * .42, berat = pelan ? sasaran * 1.14 : ringan ? sasaran * 1.5 : Math.max(18.2, layar * 1.1), longgar = pelan ? sasaran : ringan ? sasaran * 1.25 : Math.max(17.4, layar * 1.05);
  if (gp > 0 && ms > 3.5 * (gp + js + 8)) return; // jauh lebih lama dari yang kita kerjakan: peramban atau perangkat sedang menahan
  if (ms > berat) {
    T.n = 0; T.p += dt; if (T.p < (ms > sasaran * 1.8 ? .4 : .9) || T.uji) return; T.p = 0; const kartu = gp > 0 ? gp > ms * .55 : T.sia < 2;
    if (kartu && s > bawah + .01) { if (!gp) T.uji = [ms, s, 1.3]; T.atap = s * (gp ? .97 : .93); T.tA = 45; tajam(s * (ms > sasaran * 1.8 ? .78 : .89)); }
    else if (T.kf > .54) { jauh(T.kf * .85); T.kAtap = T.kf; T.tK = 75; }
    else if (oto && G.mutu > 0) { T.gagal = G.mutu; K.auto3 = G.mutu - 1; K.terapkan3(); G.aturJauh(T.kf); tajam(.9); T.atap = 1; }
    else if (!pelan && ms > 21) { T.k30 = 1; ukurUlang(); }
    else if (ms > 41) { ukurUlang(); if (++T.kalah > 3) { T.kalah = 0; return K.menyerah3?.(); } }
    return;
  }
  T.p = Math.max(0, T.p - dt * 2); T.kalah = 0; if (ms > longgar) { T.n = 0; return; } T.n += dt; const b = T.tA > 0 ? T.atap : 1, bk = T.tK > 0 ? T.kAtap : 1;
  if (T.k30 && T.n > 40 && gp > 0 && gp < 10 && (K.msJ || 99) < 8) { T.k30 = 0; T.n = 0; ukurUlang(); }
  else if (T.n > 6 && T.kf < bk - .01) { T.n = 0; jauh(Math.min(bk, T.kf * 1.1)); }
  else if (T.n > 4 && s < b - .01 && (!gp || gp < tj * .8)) { T.n = 0; tajam(Math.min(b, s * (gp ? Math.min(1.14, Math.sqrt(tj * .92 / gp)) : 1.08))); }
  else if (oto && T.n > 12 && s > .99 && T.kf > .99 && !pelan && G.mutu < Math.min(2, T.gagal - 1) && gp > 0 && gp < sasaran * .34) { T.n = 0; K.auto3 = G.mutu + 1; K.terapkan3(); G.msG = 0; }
}
