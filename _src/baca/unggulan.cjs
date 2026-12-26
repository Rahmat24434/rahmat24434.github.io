/* Gambar Ruang Baca untuk halaman depan Urusanku: komik Oyen 2x2 dan contoh panel dari pembuat komik.
   Pakai: node unggulan.cjs   (perlu Playwright dan Pillow; jalankan setelah build_baca.py) */
const fs = require('fs'), path = require('path'), http = require('http'), { execFileSync } = require('child_process');
const { chromium } = require(process.env.PLAYWRIGHT || '/opt/npm-tools/node_modules/playwright');
const HUB = path.resolve(__dirname, '..', '..'), KE = path.join(HUB, 'aset', 'unggulan');
const T = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', woff2: 'font/woff2', json: 'application/json' };
(async () => {
  const s = http.createServer((q, r) => { let f = path.join(HUB, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(HUB)) return r.writeHead(403).end(); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) return r.writeHead(404).end(); r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(y => s.listen(0, '127.0.0.1', y)); const U = 'http://127.0.0.1:' + s.address().port, b = await chromium.launch();
  const t = await b.newPage({ viewport: { width: 500, height: 500 }, deviceScaleFactor: 2 });
  const jadi = (png, webp, m) => execFileSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).save(sys.argv[2],quality=int(sys.argv[3]),method=6)', png, webp, String(m)]);
  await t.goto(U + '/baca/komik/oyen-kucing-oren/'); await t.evaluate(() => document.fonts.ready);
  const svg = await t.evaluate(() => [...document.querySelectorAll('#ikan-goreng figure svg')].map(x => x.outerHTML));
  await t.goto(U + '/baca/buat-komik/'); await t.evaluate(() => document.fonts.ready);
  await t.evaluate(l => { document.body.innerHTML = '<div id="k" style="position:fixed;inset:0;background:#fff;display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px;box-sizing:border-box">' + l.map(x => '<div style="border:4px solid #1b1b2f;line-height:0;overflow:hidden">' + x + '</div>').join('') + '</div>'; document.querySelectorAll('#k svg').forEach(x => { x.style.cssText = 'display:block;width:100%;height:auto'; }); }, svg);
  await t.waitForTimeout(200); await t.screenshot({ path: '/tmp/unggul.png' }); jadi('/tmp/unggul.png', path.join(KE, 'baca-oyen.webp'), 82);
  // satu panel buatan studio, dengan bingkai pilihan dan gagang
  await t.evaluate(() => { const p = { latar: 'halaman', t: [{ n: 'bimo', x: .3, y: .97, s: .78, eks: 'semangat', pose: 'angkat' }, { n: 'naya', x: .76, y: .97, s: .76, eks: 'tawa', pose: 'berdiri', hadap: 'kiri' }], b: [{ o: 0, t: 'Kita masuk komik!', j: 'teriak' }, { o: 1, t: 'Siapa yang menggambar?', j: 'bicara' }], d: [], f: [] }; document.body.innerHTML = '<div id="k" style="position:fixed;inset:0">' + window.KomikMesin.svg(p, 400, 400) + '</div>'; const x = document.querySelector('#k svg'); x.style.cssText = 'display:block;width:100%;height:100%'; });
  await t.waitForTimeout(200); await t.screenshot({ path: '/tmp/unggul2.png' }); jadi('/tmp/unggul2.png', path.join(KE, 'baca-studio.webp'), 82);
  await b.close(); s.close(); for (const f of ['baca-oyen.webp', 'baca-studio.webp']) console.log(f, Math.round(fs.statSync(path.join(KE, f)).size / 1024) + ' KB');
})().catch(e => { console.error(e); process.exit(1); });
