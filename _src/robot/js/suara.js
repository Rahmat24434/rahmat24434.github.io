// Semua suara dibuat langsung di perangkat (tanpa berkas): krayon, baut, langkah, bip robot, dan musik untuk menari.
let A = null, M = null, hidup = true, D = null; const R = Math.random;
export function siapkan() { try { if (!A) { A = new (window.AudioContext || window.webkitAudioContext)(); const k = A.createDynamicsCompressor(); k.threshold.value = -16; k.ratio.value = 5; M = A.createGain(); M.gain.value = hidup ? .8 : 0; M.connect(k); k.connect(A.destination); D = A.createBuffer(1, A.sampleRate * 2, A.sampleRate); const d = D.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1; } if (A.state === 'suspended') A.resume(); } catch (e) { } }
export const suaraHidup = () => hidup, aturSuara = v => { hidup = v; if (M) M.gain.setTargetAtTime(v ? .8 : 0, A.currentTime, .03); };
const ada = () => A && A.state === 'running' && hidup, kini = () => A.currentTime;
function nada(f, t = 0, d = .15, o = {}) { if (!ada()) return; const s = A.createOscillator(), g = A.createGain(), w = kini() + t; s.type = o.j || 'sine'; s.frequency.setValueAtTime(f, w); if (o.ke) s.frequency.exponentialRampToValueAtTime(Math.max(20, o.ke), w + (o.tk || d)); g.gain.setValueAtTime(0, w); g.gain.linearRampToValueAtTime(o.v ?? .2, w + (o.a ?? .005)); g.gain.exponentialRampToValueAtTime(.0008, w + d); let q = s; if (o.lp) { const l = A.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = o.lp; s.connect(l); q = l; } q.connect(g); g.connect(M); s.start(w); s.stop(w + d + .03); }
function desis(t, d, o = {}) { if (!ada()) return; const s = A.createBufferSource(), g = A.createGain(), f = A.createBiquadFilter(), w = kini() + t; s.buffer = D; s.loop = true; f.type = o.f || 'bandpass'; f.frequency.setValueAtTime(o.hz || 1800, w); if (o.ke) f.frequency.exponentialRampToValueAtTime(o.ke, w + d); f.Q.value = o.q || 1; g.gain.setValueAtTime(0, w); g.gain.linearRampToValueAtTime(o.v ?? .2, w + (o.a ?? .004)); g.gain.exponentialRampToValueAtTime(.0008, w + d); s.connect(f); f.connect(g); g.connect(M); s.start(w, R()); s.stop(w + d + .03); }
// gesekan krayon: terus menyala selama menggambar, keras-pelannya mengikuti kecepatan tangan
let K = null; export function coret(v, w = .34) { if (!ada()) return; if (!K) { const s = A.createBufferSource(), f = A.createBiquadFilter(), h = A.createBiquadFilter(), g = A.createGain(); s.buffer = D; s.loop = true; f.type = 'bandpass'; f.Q.value = .8; h.type = 'highpass'; h.frequency.value = 700; g.gain.value = 0; s.connect(f); f.connect(h); h.connect(g); g.connect(M); s.start(); K = { f, g }; } const c = Math.min(1, v / 26); K.f.frequency.setTargetAtTime((1500 + c * 2400) * (1.25 - w * .7), kini(), .03); K.g.gain.setTargetAtTime(c * .34, kini(), v ? .02 : .05); }
const C5 = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5];
export const S = {
  tekan() { nada(150, 0, .12, { j: 'square', ke: 60, v: .16, lp: 900 }); desis(0, .05, { hz: 2600, v: .22 }); desis(.09, .05, { hz: 1400, v: .14 }); },
  ketuk() { nada(620, 0, .06, { j: 'triangle', v: .14, ke: 760 }); },
  kembung() { nada(180, 0, .22, { ke: 620, v: .22, tk: .16 }); desis(0, .2, { hz: 500, ke: 2400, v: .1 }); nada(880, .17, .08, { v: .16, ke: 1200 }); },
  baut(t = 0) { for (let i = 0; i < 6; i++) { desis(t + i * .045, .022, { hz: 3400 + i * 160, q: 5, v: .26 }); nada(1900 + i * 70, t + i * .045, .018, { j: 'square', v: .03 }); } nada(320, t + .29, .1, { j: 'triangle', ke: 190, v: .2 }); desis(t + .29, .05, { hz: 1200, v: .22 }); },
  tempel() { nada(340, 0, .07, { ke: 210, v: .22, j: 'triangle' }); desis(0, .035, { hz: 2000, v: .2 }); nada(900, .05, .05, { v: .08 }); },
  cat() { desis(0, .24, { f: 'lowpass', hz: 2200, ke: 300, v: .3 }); nada(240, .02, .16, { ke: 110, v: .14 }); },
  batal() { nada(520, 0, .12, { ke: 300, v: .14, j: 'triangle' }); },
  buang() { for (let i = 0; i < 4; i++) { nada(500 - i * 90, i * .06, .07, { j: 'triangle', v: .14 }); desis(i * .06, .04, { hz: 1800 - i * 300, v: .12 }); } },
  angkat() { nada(300, 0, .09, { ke: 520, v: .14 }); },
  nyala() { [262, 330, 392, 523, 659, 784].forEach((f, i) => nada(f, i * .07, .22, { j: 'square', v: .07, lp: 2600 })); nada(60, 0, .5, { ke: 240, v: .2, j: 'sawtooth', lp: 700 }); },
  lompat(p = 1) { nada(190 * p, 0, .26, { ke: 560 * p, v: .2, j: 'triangle' }); }, pegas(p = 1) { for (let i = 0; i < 3; i++) nada(220 * p + i * 80, i * .05, .2, { ke: 760 * p, v: .11, j: 'triangle' }); },
  darat(b = 1) { nada(120, 0, .13, { ke: 48, v: .3 * b }); desis(0, .07, { f: 'lowpass', hz: 900, v: .22 * b }); },
  langkah(p = 1, i = 0) { nada((i ? 420 : 350) * p, 0, .045, { j: 'triangle', v: .06 }); desis(0, .024, { hz: 2400 * p, q: 2, v: .09 }); },
  roda(p = 1) { desis(0, .1, { hz: 380 * p, v: .05, q: 2 }); },
  bintang() { [0, 2, 4, 7].forEach((n, i) => { nada(C5[n], i * .08, .4, { v: .17 }); nada(C5[n] * 2, i * .08, .3, { v: .06 }); }); desis(.05, .5, { hz: 6500, v: .05 }); },
  hadiah() { [0, 2, 4, 2, 4, 7].forEach((n, i) => nada(C5[n], i * .11, .3, { v: .15, j: 'square', lp: 2400 })); },
  tanya() { nada(420, 0, .12, { v: .13, j: 'triangle' }); nada(560, .13, .2, { v: .13, j: 'triangle', ke: 640 }); },
  domino(p = 1) { nada(900 * p, 0, .04, { v: .12, j: 'triangle' }); desis(0, .025, { hz: 2600 * p, q: 3, v: .2 }); }, benda(b = 1) { nada(230, 0, .06, { v: .14 * b, ke: 130, j: 'triangle' }); desis(0, .03, { hz: 1500, v: .15 * b }); },
  bola() { nada(160, 0, .12, { ke: 80, v: .32 }); desis(0, .05, { hz: 900, v: .22 }); }, gol() { [0, 0, 0, 4, 7].forEach((n, i) => nada(C5[n], [0, .1, .2, .3, .46][i], i > 2 ? .4 : .1, { j: 'square', v: .11, lp: 2600 })); desis(0, 1.1, { hz: 1100, v: .1, a: .2 }); },
  bel() { for (const [m, v] of [[1, .2], [2.76, .09], [5.4, .04]]) nada(1250 * m, 0, 1.3 / m, { v }); }, piano(i) { const f = C5[i] / 2; nada(f, 0, .7, { v: .2, j: 'triangle' }); nada(f * 2, 0, .4, { v: .07 }); nada(f * 3, 0, .2, { v: .03 }); },
  air() { desis(0, .3, { hz: 700, ke: 1900, v: .14 }); nada(500, .05, .1, { ke: 900, v: .1 }); nada(700, .14, .1, { ke: 1200, v: .08 }); }, foto() { desis(0, .03, { hz: 4200, v: .3 }); desis(.08, .05, { hz: 2600, v: .3 }); nada(1400, .14, .09, { v: .06 }); },
  dorong() { desis(0, .16, { f: 'lowpass', hz: 420, v: .2 }); }, sayap() { desis(0, .09, { f: 'lowpass', hz: 800, v: .12 }); }
};
// obrolan bip: robot besar suaranya rendah, yang kecil tinggi
export function bip(besar = 6, n = 4, rasa = 0) { const p = 620 - Math.min(13, besar) * 32; let t = 0; for (let i = 0; i < n; i++) { const f = p * (1 + (R() - .4) * .55) * (rasa > 0 ? 1 + i * .09 : rasa < 0 ? 1 - i * .1 : 1), d = .06 + R() * .07; nada(f, t, d, { j: 'square', v: .07, lp: 2200, ke: f * (R() < .5 ? 1.35 : .8) }); nada(f * 1.5, t, d * .8, { j: 'sine', v: .05 }); t += d + .015 + R() * .03; } return t; }
// ---------- musik menari ----------
const LAGU = [{ t: 124, a: [0, 0, -5, -5, -3, -3, -7, -5], m: [0, 4, 7, 4, 9, 7, 4, 2, 0, 4, 7, 12, 9, 7, 4, 7] }, { t: 108, a: [0, 0, 5, 5, -2, -2, 3, 0], m: [7, -1, 7, 5, 3, -1, 0, 3, 5, -1, 5, 3, 0, -1, -2, 0] }, { t: 138, a: [0, 7, 5, 3, 0, 7, 8, 10], m: [12, 0, 7, 0, 10, 0, 7, 5, 12, 0, 7, 10, 15, 12, 10, 7] }];
let L = null; const hz = n => 220 * 2 ** (n / 12);
export function musik(i) { // i = nomor lagu, atau null untuk berhenti. Hasil: fungsi yang memberi ketukan sekarang
  if (L) { clearInterval(L.h); L = null; } if (i == null) return null; const g = LAGU[i % LAGU.length], q = 60 / g.t / 2, jam0 = performance.now() / 1000, st = () => A && A.state === 'running' ? A.currentTime : null, a0 = st(), o = L = { n: 0, w: (a0 ?? 0) + .08 };
  const isi = () => { if (!ada()) { o.w = Math.max(o.w, (st() ?? 0) + .05); return; } while (o.w < kini() + .22) { const n = o.n, t = Math.max(0, o.w - kini()), b = n % 16, c = g.a[(n >> 3) % g.a.length]; if (b % 4 === 0) nada(140, t, .16, { ke: 46, v: .42 }); if (b % 8 === 4) { desis(t, .12, { hz: 1900, v: .22 }); nada(210, t, .07, { v: .12, j: 'triangle' }); } if (b % 2 === 1) desis(t, .03, { f: 'highpass', hz: 7200, v: .1 }); if (b % 4 !== 1) nada(hz(c) / 2, t, q * .9, { j: 'sawtooth', v: .12, lp: 520 }); const m = g.m[b]; if (m >= 0 && (n & 32 || b % 2 === 0)) nada(hz(m + (n & 64 ? 12 : 0)), t, q * 1.3, { j: 'square', v: .055, lp: 2400 }); if (b === 0) [0, 4, 7].forEach(k => nada(hz(c + k + (i % 3 === 1 ? (k === 4 ? -1 : 0) : 0)), t, q * 6, { j: 'triangle', v: .05 })); o.n++; o.w += q; } }; o.h = setInterval(isi, 70); isi(); const mulai = (a0 ?? 0) + .08; return () => (a0 != null && A.state === 'running' ? kini() - mulai : performance.now() / 1000 - jam0) / (q * 2);
}
