// Membangun game.js untuk tiap bahasa. Kode tetap ditulis dalam bahasa Indonesia; terjemahannya di kamus.json: { asal: [Inggris, Banjar] }.
// Pakai: node bangun.cjs <folder keluaran> [id,en,bjn] [min]
const fs = require('fs'), path = require('path'), TG = process.env.TIGA || '/home/claude/tiga/node_modules', NT = process.env.NPM_TOOLS || '/opt/npm-tools/node_modules';
const esbuild = require(TG + '/esbuild'), acorn = require(NT + '/acorn'), D = path.join(__dirname, '..', 'js'), KM = JSON.parse(fs.readFileSync(path.join(__dirname, 'kamus.json'), 'utf8')), TB = JSON.parse(fs.readFileSync(path.join(__dirname, 'tambahan.json'), 'utf8'));
const TANPA = new Set(['pekerja.js', 'gambar.js', 'dunia.js', 'jalan.js', 'uji.js', 'soalcatur.js', 'bahasa.js', 'jembatan.js']);
const teks = s => { const b = s.replace(/\{\d*\}/g, '').trim(); if (/<[a-z\/]/.test(s)) return true; if (!/[a-zA-Z]{2}/.test(b)) return false; if (/^[a-z0-9_\-#.:\/\[\]=>,()%*+'" ]+$/.test(b) && !/ [a-z]{2,} [a-z]{2,}/.test(b)) return / /.test(b) && /^[a-z]+( [a-z]+)+$/.test(b); return / /.test(b) || /^[A-Z]/.test(b); };
const sisa = new Map();
function terj(s, n, f) {
  const rapi = t => t.replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(), cari = t => { const k = rapi(t); if (!k) return t; const h = KM[k]?.[n]; if (h === undefined) { if (/[a-zA-Z]{3}/.test(k.replace(/\{\w*\}/g, ''))) sisa.set(k, f); return t; } return t.match(/^\s*/)[0] + h + t.match(/\s*$/)[0]; };
  return s.replace(/((?:aria-label|placeholder|title|alt)=")([^"]*)"/g, (m, a, b) => a + cari(b).replace(/"/g, '&quot;') + '"').split(/(<[^<>]*>)/).map((t, i) => i % 2 || /[<>]|=>|function/.test(t) ? t : cari(t)).join('');
}
function ubah(src, n, f) {
  const G = [], T1 = TB[f] || {}, a = acorn.parse(src, { ecmaVersion: 2022, sourceType: 'module' }), kutip = s => s.replace(/[\\`]/g, '\\$&').replace(/\$\{/g, '\\${');
  const jln = (x, induk, kunci) => {
    if (!x || typeof x !== 'object') return; if (Array.isArray(x)) return x.forEach(y => jln(y, induk, kunci)); if (x.type === 'ImportDeclaration' || x.type === 'ExportNamedDeclaration' && x.source) return;
    if (x.type === 'Literal') { if (typeof x.value !== 'string' || (induk?.type === 'MemberExpression' && kunci === 'property') || (induk?.type === 'ArrayExpression' && ['wisata', 'titik', 'desa', 'khusus', 'rth', 'spbu', 'pasar'].includes(induk.elements[0]?.value))) return; const k = x.value.trim(); if (T1[k] || TB['*'][k]) { const h = (T1[k] || TB['*'][k])[n]; G.push([x.start, x.end, JSON.stringify(x.value.replace(k, h))]); } else if (teks(x.value)) { const t = terj(x.value, n, f); if (t !== x.value) G.push([x.start, x.end, JSON.stringify(t)]); } return; }
    if (x.type === 'TemplateLiteral') { const s = x.quasis.map(q => q.value.cooked).join('{}'), k = s.trim(); let t = s; if (T1[k] || TB['*'][k]) t = s.replace(k, (T1[k] || TB['*'][k])[n]); else if (teks(s)) t = terj(s, n, f); if (t !== s) { const p = t.split('{}'); if (p.length !== x.quasis.length) throw Error('slot berubah: ' + s.slice(0, 90)); x.quasis.forEach((q, i) => { if (p[i] !== q.value.cooked) G.push([q.start, q.end, kutip(p[i])]); }); } x.expressions.forEach(y => jln(y, x, 'isi')); return; }
    for (const q in x) if (q !== 'type' && q !== 'start' && q !== 'end') { if (x.type === 'Property' && q === 'key' && !x.computed) continue; jln(x[q], x, q); }
  }; jln(a.body); G.sort((p, q) => q[0] - p[0]); for (const [p, q, t] of G) src = src.slice(0, p) + t + src.slice(q); return src;
}
const [, , ke, bh = 'id,en,bjn', min] = process.argv; for (const b of bh.split(',')) {
  const n = { en: 0, bjn: 1 }[b]; esbuild.buildSync; sisa.clear();
  const plugin = { name: 'bahasa', setup(B) { B.onLoad({ filter: /\.js$/ }, a => { if (/node_modules/.test(a.path)) return; const f = path.basename(a.path); let s = fs.readFileSync(a.path, 'utf8'); if (b !== 'id') { if (f === 'bahasa.js') s = s.replace("BHS = 'id'", `BHS = '${b}'`).replace('PETA = {}', 'PETA = ' + JSON.stringify(Object.fromEntries(Object.entries(KM).filter(([k]) => PT.has(k)).map(([k, v]) => [k, v[n]])))); else if (!TANPA.has(f)) s = ubah(s, n, f); } return { contents: s, loader: 'js' }; }); } };
  const T = JSON.parse(fs.readFileSync(path.join(__dirname, '../../../tabalong/tempat.json'), 'utf8')), PT = new Set([...T.wisata.map(w => w[6]), ...(T.industri || []).flatMap(d => [d.t])]);
  esbuild.build({ entryPoints: [D + '/utama.js'], bundle: true, minify: !!min, outfile: path.join(ke, b === 'id' ? 'game.js' : `game-${b}.js`), format: 'iife', target: 'es2020', logLevel: 'warning', plugins: [plugin] }).then(() => { const st = fs.statSync(path.join(ke, b === 'id' ? 'game.js' : `game-${b}.js`)).size; console.log(b, st >> 10, 'KB'); if (b !== 'id' && process.env.SISA) fs.writeFileSync('/tmp/sisa-' + b + '.json', JSON.stringify([...sisa])); }).catch(e => { console.error(e.message); process.exit(1); });
  // adegan alam 3D: modul terpisah per bahasa, diambil saat pertama dibutuhkan
  const am = path.join(ke, b === 'id' ? 'alam.js' : `alam-${b}.js`); esbuild.build({ entryPoints: [D + '/alam/utama.js'], bundle: true, minify: !!min, outfile: am, format: 'esm', target: 'es2020', logLevel: 'warning', nodePaths: [TG], legalComments: 'none', plugins: [plugin] }).then(() => { console.log('alam', b, fs.statSync(am).size >> 10, 'KB'); if (b !== 'id' && process.env.SISA) fs.writeFileSync('/tmp/sisa-' + b + '.json', JSON.stringify([...sisa])); }).catch(e => { console.error(e.message); process.exit(1); });
}
