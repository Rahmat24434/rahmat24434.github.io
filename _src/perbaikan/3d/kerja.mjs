// Kumpulkan semua adegan dari panduan menjadi daftar pekerjaan potret. node kerja.mjs [saring] > daftar.json
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import crypto from 'node:crypto';
const S = path.dirname(fileURLToPath(import.meta.url)), P = path.join(S, '../panduan');
export async function muat() { const h = { perangkat: [], cadang: [], alat: [] }; for (const f of fs.readdirSync(P).sort()) if (f.endsWith('.mjs')) { const m = await import(path.join(P, f)); for (const k of ['default', 'cadang', 'alat']) if (m[k]) h[k === 'default' ? 'perangkat' : k].push(...m[k]); } return h; }
export function kerja(h) {
  const K = [], t = (nama, model, g, x = {}) => { const { model: m2, wh, ...r } = g; K.push({ nama, model: m2 || model, g: r, ...(x.w ? { w: x.w, h: x.h } : {}), ...x }); };
  for (const d of h.perangkat) { const m = d.m; t(d.s + '/_', m, { ...d.cover, k: d.cover.k }); if (d.bongkar) t(d.s + '/_bongkar', m, { ...d.bongkar.g, n: d.bongkar.n.map(x => x[0]) }, d.bongkar.w ? { w: d.bongkar.w, h: d.bongkar.h } : {}); for (const p of d.panduan) p.l.forEach((l, i) => t(`${d.s}/${p.s}-${i + 1}`, p.m || m, l.g, l.g.wh ? { w: l.g.wh[0], h: l.g.wh[1] } : {})); }
  for (const c of h.cadang) t('_cadang/' + c.s, c.m, c.g, { w: 720, h: 540 });
  for (const a of h.alat) t('_alat/' + a.s, '_alat', { o: [], k: a.k || [-24, 20], a: [[a.m || a.s, [0, 0, 0], a.arah || [.35, 1, .15]]], f: [a.m || a.s], lantai: false }, { w: 400, h: 400 });
  return K;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { const K = kerja(await muat()), s = process.argv[2]; console.log(JSON.stringify(s ? K.filter(k => s.split(',').some(q => k.nama.startsWith(q))) : K)); }
