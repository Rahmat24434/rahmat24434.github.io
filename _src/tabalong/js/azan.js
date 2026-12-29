// Azan: rekaman muazin asli yang disimpan per kalimat, jadi tidak pernah terputus di tengah. Datang dari masjid dan langgar terdekat, saling menyusul, dan makin dekat makin jelas.
import { S, acak, batas } from './simpan.js'; import { konteks, bus, redam } from './suara.js'; import * as U from './ui.js';
/** rekaman Subuh memuat kalimat tambahan yang hanya dibaca di waktu Subuh; dinyalakan setelah tiap kalimatnya diperiksa */
export const SUBUH = false;
export class Azan {
  constructor(g) { this.g = g; this.M = []; this.R = {}; this.buf = new Map(); this.t = 0; }
  get sedang() { return this.M.length > 0; }
  async rekaman(n) { if (this.R[n]) return this.R[n]; const u = U.AK + 'suara/' + n, [r, k] = await Promise.all([fetch(U.vs(u + '.mp3')), fetch(U.vs(u + '.json'))]); if (!r.ok || !k.ok) throw new Error('rekaman azan ' + r.status); return this.R[n] = { n, a: await r.arrayBuffer(), k: await k.json() }; }
  /** pendengar: pemain di jalan, atau warung saat sedang di dalam */
  dengar(K) { return K.aktif && K.p ? K.p : K.T ? { x: K.T.warung[0], y: K.T.warung[1] } : null; }
  sumber(K, jm) { const p = this.dengar(K); if (!p || !K.titik) return []; return K.titik.filter(t => t.j === 'masjid' || (t.j === 'langgar' && !jm)).map(t => ({ t, d: Math.hypot(t.x - p.x, t.y - p.y) })).filter(q => q.d < 1700).sort((a, b) => a.d - b.d).slice(0, 3); }
  /** i = 0..4 (Subuh sampai Isya); tunda = detik sebelum kalimat pertama */
  async mulai(i, tunda = 5, jm = false) {
    const g = this.g, K = g.keliling; if (this.M.length || (g.atur.beduk ?? 1) !== 1 || (i === 0 && !SUBUH)) return; const L = this.sumber(K, jm); if (!L.length) return; let R; try { R = await this.rekaman(i === 0 ? 'azan-subuh' : 'azan'); } catch (e) { return; } const ac = konteks(); if (!ac || this.M.length) return; this.w0 = Date.now(); let t = ac.currentTime + tunda;
    L.forEach(({ t: s }, q) => { const f = ac.createBiquadFilter(), v = ac.createGain(), e = ac.createGain(), dl = ac.createDelay(1), fb = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain(); f.type = 'lowpass'; f.frequency.value = 2400; f.Q.value = .5; v.gain.value = 0; e.gain.value = .15; dl.delayTime.value = .26 + q * .07; fb.gain.value = .3; f.connect(v); v.connect(p); v.connect(dl); dl.connect(fb).connect(dl); dl.connect(e).connect(p); p.connect(bus()); const m = { x: s.x, y: s.y, n: s.n, lg: s.j === 'langgar', laju: [1, .957, 1.043][q] * acak(.992, 1.008), t, k: 0, R, f, v, e, p, dl }; this.M.push(m); this.kalimat(m); t += acak(8, 24); }); this.t = 0; this.tiap(1);
  }
  async kalimat(m) {
    const ac = konteks(true), K = m.R.k; if (m.usai) return; if (!ac || m.k >= K.length) { m.usai = 1; setTimeout(() => m.p.disconnect(), 2500); return; } const id = m.R.n + m.k; let b = this.buf.get(id); if (!b) { b = ac.decodeAudioData(m.R.a.slice(K[m.k][0], K[m.k][0] + K[m.k][1])); this.buf.set(id, b); } try { b = await b; } catch (e) { m.k++; return this.kalimat(m); } if (m.usai) return;
    const s = ac.createBufferSource(), t = Math.max(m.t, ac.currentTime + .03); s.buffer = b; s.playbackRate.value = m.laju; s.connect(m.f); s.start(t); m.s = s; m.t = t + b.duration / m.laju + batas((K[m.k + 1]?.[3] || 4) * .5, 2, 4) * acak(.85, 1.15); s.onended = () => { m.k++; if (!this.M.some(q => !q.usai && q.k < m.k)) this.buf.delete(id); this.kalimat(m); };
  }
  /** jarak menentukan keras, jernih, dan arah suaranya */
  tiap(dt) {
    if (!this.M.length || (this.t -= dt) > 0) return; this.t = .12; const ac = konteks(), K = this.g.keliling, p = this.dengar(K); if (!ac || !p) return; if (Date.now() - this.w0 > 6e5) return this.berhenti(); const t = ac.currentTime, dalam = !K.aktif, a = K.G?.a || 0; let kuat = 0;
    this.M.forEach((m, q) => { let dx = m.x - p.x, dy = m.y - p.y, d = Math.hypot(dx, dy); if (d > 2600) { const s = this.sumber(K)[q]; if (s) { m.x = s.t.x; m.y = s.t.y; dx = m.x - p.x; dy = m.y - p.y; d = s.d; } } const v = .95 / (1 + (d / 170) ** 1.25) * (m.lg ? .82 : 1) * (dalam ? .5 : 1); m.v.gain.setTargetAtTime(d > 2600 ? 0 : v, t, .3); m.f.frequency.setTargetAtTime((dalam ? 1500 : 6000) / (1 + d / 380), t, .3); m.e.gain.setTargetAtTime(batas(.08 + d / 2400, .08, .36), t, .3); m.p.pan?.setTargetAtTime(batas((dx * Math.cos(a) + dy * Math.sin(a)) / Math.max(d, 45) * .75, -.75, .75), t, .3); kuat = Math.max(kuat, v); });
    this.M = this.M.filter(m => !m.usai); if (!this.M.length) this.buf.clear(); redam(this.M.length ? 1 - .85 * batas(kuat * 2.4, 0, 1) : 1);
  }
  berhenti() { const ac = konteks(true); for (const m of this.M) { m.usai = 1; if (ac) { m.v.gain.cancelScheduledValues(ac.currentTime); m.v.gain.setTargetAtTime(0, ac.currentTime, .5); try { m.s?.stop(ac.currentTime + 2.5); } catch (e) { } } setTimeout(() => m.p.disconnect(), 3000); } this.M = []; this.buf.clear(); redam(1); }
}
