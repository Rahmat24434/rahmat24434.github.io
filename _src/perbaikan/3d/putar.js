// Pemutar 3D di halaman panduan. Dimuat hanya saat pengunjung menekan tombol putar.
import { Panggung } from './mesin.js';
import { MODEL, ALAT } from './semua.js';
const kit = new Map(); let P, K, H, aktif;
const ambil = m => kit.get(m) || (kit.set(m, MODEL[m]()), kit.get(m));
/** wadah: elemen gambar. o: {m model, g adegan, mulai (0-1), nomor(fn), selesai} */
window.Tiga = {
  bisa() { try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; } },
  buka(wadah, o) {
    if (aktif) aktif.tutup(); const w = wadah.clientWidth, h = wadah.clientHeight, dp = window.devicePixelRatio || 1, ss = dp < 1.5 ? 1.7 : Math.min(dp, 2);
    if (!K) { K = document.createElement('canvas'); H = document.createElement('canvas'); K.className = 'k3'; H.className = 'k3 k3h'; P = new Panggung(K, { alat: ALAT, w, h, ss }); K.addEventListener('webglcontextlost', e => { e.preventDefault(); aktif && aktif.tutup(); K = null; }); }
    P.ukur(w, h, ss); H.width = Math.round(w * ss); H.height = Math.round(h * ss); wadah.append(K, H); K.style.touchAction = 'none';
    let maju = o.mulai == null ? 1 : o.mulai, minta = 0, hidup = true; const g = o.g, asal = {};
    P.pasang(ambil(o.m)); P.tata(g, 1); Object.assign(asal, { az: P.az, el: P.el, jarak: P.jarak, pusat: P.pusat.clone() });
    const gambar = () => { minta = 0; if (!hidup) return; P.potret(); const x = H.getContext('2d'); x.clearRect(0, 0, H.width, H.height); x.save(); x.scale(H.width / w, H.height / h); if (maju > .98 || !g.m) P.hias(x); x.restore(); if (o.nomor) o.nomor((o.p3 || []).map(p => { const q = P.px(P.pusat.clone().set(...p)); return [q[0] / w * 100, q[1] / h * 100]; }), maju > .98); };
    const lagi = () => { if (!minta) minta = requestAnimationFrame(gambar); };
    const tata = () => { const { az, el, jarak, pusat } = P, t = pusat.clone(); P.tata(g, maju); Object.assign(P, { az, el, jarak }); P.pusat = t; P.arahkan(); lagi(); };
    const jari = new Map(); let j0 = 0;
    const turun = e => { jari.set(e.pointerId, [e.clientX, e.clientY]); try { K.setPointerCapture(e.pointerId); } catch (q) { /* abaikan */ } };
    const gerak = e => { const a = jari.get(e.pointerId); if (!a) return; const dx = e.clientX - a[0], dy = e.clientY - a[1]; jari.set(e.pointerId, [e.clientX, e.clientY]); if (jari.size === 1) { P.az -= dx * 180 / w; P.el = Math.max(-60, Math.min(88, P.el + dy * 130 / h)); } else { const v = [...jari.values()], d = Math.hypot(v[0][0] - v[1][0], v[0][1] - v[1][1]); if (j0) P.jarak = Math.max(asal.jarak * .3, Math.min(asal.jarak * 2, P.jarak * j0 / d)); j0 = d; } P.arahkan(); lagi(); };
    const naik = e => { jari.delete(e.pointerId); j0 = 0; };
    const roda = e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); P.jarak = Math.max(asal.jarak * .3, Math.min(asal.jarak * 2, P.jarak * Math.exp(e.deltaY * .004))); P.arahkan(); lagi(); };
    const dbl = () => { Object.assign(P, { az: asal.az, el: asal.el, jarak: asal.jarak }); P.pusat = asal.pusat.clone(); P.arahkan(); lagi(); };
    const D = [['pointerdown', turun], ['pointermove', gerak], ['pointerup', naik], ['pointercancel', naik], ['wheel', roda], ['dblclick', dbl]]; D.forEach(([n, f]) => K.addEventListener(n, f, { passive: false }));
    const ini = aktif = {
      maju(v) { maju = Math.max(0, Math.min(1, v)); tata(); },
      main(ms = 900) { const t0 = performance.now(), l = t => { if (!hidup) return; const k = Math.min(1, (t - t0) / ms); maju = 1 - Math.pow(1 - k, 3); tata(); if (k < 1) requestAnimationFrame(l); }; requestAnimationFrame(l); },
      putar(d, e = 0) { P.az += d; P.el = Math.max(-60, Math.min(88, P.el + e)); P.arahkan(); lagi(); }, zum(k) { P.jarak = Math.max(asal.jarak * .3, Math.min(asal.jarak * 2, P.jarak / k)); P.arahkan(); lagi(); }, ulang: dbl,
      tutup() { if (!hidup) return; hidup = false; cancelAnimationFrame(minta); D.forEach(([n, f]) => K && K.removeEventListener(n, f)); K && K.remove(); H.remove(); if (aktif === ini) aktif = null; o.selesai && o.selesai(); },
    };
    tata(); return ini;
  },
};
