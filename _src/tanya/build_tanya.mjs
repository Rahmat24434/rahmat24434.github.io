// Merakit aset/tanya.json dari daftar alat yang ditulis build.py (berkas sementara, alamatnya di argumen), niat.mjs, dan tabel.mjs. Menghentikan pembangunan bila ada alat yang disebut tetapi tidak ada.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { NIAT } from './niat.mjs';
import { KONV, AKSI, TAMBAH, SEBUT } from './tabel.mjs';
import { SEBUTAN } from './sebutan.mjs';
const dir = new URL('.', import.meta.url).pathname, A = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const jalur = (p) => (p[1] === ':' ? `/${p[0] === 'a' ? 'alatku' : 'hitungku'}/${p.slice(2)}.html` : '/' + p.replace(/\/-$/, '/').replace(/([^/])$/, '$1/'));
for (const [p, k] of Object.entries(TAMBAH)) { const x = A.alat.find((z) => z[0] === jalur(p)); if (!x) throw new Error('TAMBAH: ' + p); x[4] += ' ' + k; }
for (const [p, k] of [...Object.entries(SEBUT), ...SEBUTAN]) { const x = A.alat.find((z) => z[0] === jalur(p)); if (!x) throw new Error('SEBUT: ' + p); x[6] = x[6] || 0; x[7] = [...new Set([...(x[7] || []), ...k.split('|')])]; }
const data = { ...A, niat: NIAT, konv: KONV, aksi: AKSI };
const T = createRequire(import.meta.url)(dir + '../../aset/tanya.js'); T.siap(structuredClone(data));
const hilang = new Set(); const cek = (l, dari) => (l || []).forEach((p) => { if (!T.alat(p)) hilang.add(p + ' (' + dari + ')'); });
NIAT.forEach((n) => cek(n.a, n.id)); Object.entries(KONV).forEach(([k, l]) => cek(l, k)); Object.entries(AKSI).forEach(([k, o]) => Object.entries(o).forEach(([j, l]) => cek(l, k + ' ' + j)));
if (hilang.size) { console.error('disebut asisten tetapi tidak ada:\n  ' + [...hilang].join('\n  ')); process.exitCode = 1; }
fs.writeFileSync(dir + '../../aset/tanya.json', JSON.stringify(data));
console.log(`tanya.json: ${data.alat.length} alat, ${NIAT.length} jawaban khusus, ${data.daerah.length} daerah, ${Math.round(fs.statSync(dir + '../../aset/tanya.json').size / 1024)} KB`);
