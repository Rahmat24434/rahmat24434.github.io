/* Dipanggil build_sim.py: menggambar marka dan contoh adegan sebagai SVG diam, dan mengeluarkan data adegan. Masukan: JSON {idRambu: svg} lewat stdin. */
const A = require('./aset/adegan.js'), B = require('./bahaya.cjs'), M = require('./marka.cjs');
const R = JSON.parse(require('fs').readFileSync(0, 'utf8'));
const isi = (s, v) => ({ ...s, o: (s.o || []).map(o => o.j === 'kamu' ? { ...o, j: v, w: '#ffc20e', helm: '#ffc20e', baju: '#2b2f33' } : o.j === 'rambu' ? { ...o, isi: R[o.r] } : o) });
const pakai = [...new Set(B.flatMap(x => (x[5].o || []).filter(o => o.j === 'rambu').map(o => o.r)))];
process.stdout.write(JSON.stringify({
  bahaya: B.map(([id, u, k, t, p, s]) => [id, u, k, t, s, p]),
  marka: M,
  isyarat: Object.fromEntries(pakai.map(r => [r, R[r]])),
  gmarka: Object.fromEntries(M.map(m => [m[0], A.gambar({ ...isi(m[3], 'motor'), alt: 'Gambar marka: ' + m[1] })])),
  gbahaya: Object.fromEntries(B.map(x => [x[0], A.gambar({ ...isi(x[5], x[1] === 'a' ? 'mobil' : 'motor'), alt: x[3] }, { tanda: true })]))
}));
