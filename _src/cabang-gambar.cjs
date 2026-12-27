/* Ikon PNG dan gambar bagikan (og) untuk tiap cabang. Pakai: node cabang-gambar.cjs loker [kodepos ...]
   Isi og diambil dari _src/<cabang>/og.html dan memakai gaya cabang itu. */
const fs = require('fs'), path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT || '/opt/npm-tools/node_modules/playwright');
const HUB = path.resolve(__dirname, '..');
const berkas = f => f.startsWith('alatku/') ? path.join(process.env.ALATKU || '/home/claude/alatku-repo', f.slice(7)) : path.join(HUB, f);
(async () => {
  const b = await chromium.launch();
  for (const c of process.argv.slice(2)) {
    const src = path.join(__dirname, c), out = path.join(HUB, c), fav = fs.readFileSync(path.join(src, 'favicon.svg'), 'utf8');
    const css = fs.readFileSync(path.join(out, 'aset', c + '.css'), 'utf8').replace(/url\(["']?\/([^)"']+)["']?\)/g, (_, f) => 'url(file://' + berkas(f) + ')').replace(/url\((?!["']?(?:data:|file:|#))["']?([\w./-]+)["']?\)/g, (_, f) => 'url(file://' + path.join(out, 'aset', f) + ')');
    const isi = fs.readFileSync(path.join(src, 'og.html'), 'utf8').replace(/\{IKON\}/g, fav).replace(/src="\/([^"]+)"/g, (_, f) => 'src="file://' + berkas(f) + '"'), daftar = isi.split(/<!-- og:([\w-]+) -->/);
    const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
    const satu = async (html, f) => { fs.writeFileSync('/tmp/og-cabang.html', '<!doctype html><meta charset="utf-8"><style>' + css + '</style>' + html); await p.goto('file:///tmp/og-cabang.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150); fs.mkdirSync(path.dirname(f), { recursive: true }); await p.screenshot({ path: f }); };
    await satu(daftar[0], path.join(out, 'og.png'));
    for (let i = 1; i < daftar.length; i += 2) await satu(daftar[i + 1], path.join(out, 'og', daftar[i] + '.png'));
    for (const u of [180, 192, 512]) { const q = await b.newPage({ viewport: { width: u, height: u } }); await q.setContent('<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>' + (u === 180 ? fav.replace(/rx="\d+"/, 'rx="0"') : fav)); await q.screenshot({ path: path.join(out, 'ikon-' + u + '.png'), omitBackground: true }); await q.close(); }
    await p.close(); console.log(c, fs.statSync(path.join(out, 'og.png')).size);
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
