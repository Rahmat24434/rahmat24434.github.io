/* Ikon PNG dan gambar bagikan halaman utama. Pakai: node _src/logo/gambar.cjs */
const fs = require('fs'), path = require('path'), { chromium } = require(process.env.PLAYWRIGHT || '/opt/npm-tools/node_modules/playwright'), HUB = path.resolve(__dirname, '../..');
(async () => {
  const b = await chromium.launch();
  for (const [asal, ukuran, hasil] of [['_src/logo/penuh.svg', 180, 'ikon-180.png'], ['favicon.svg', 192, 'ikon-192.png'], ['favicon.svg', 512, 'ikon-512.png'], ['_src/logo/tepi.svg', 512, 'ikon-512-tepi.png']]) {
    const p = await b.newPage({ viewport: { width: ukuran, height: ukuran } }); await p.setContent('<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>' + fs.readFileSync(path.join(HUB, asal), 'utf8')); await p.screenshot({ path: path.join(HUB, hasil), omitBackground: true }); await p.close();
  }
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } }); await p.goto('file://' + path.join(HUB, '_src/og.html')); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: path.join(HUB, 'og.png') }); await b.close(); console.log('ikon dan og.png selesai');
})().catch((e) => { console.error(e); process.exit(1); });
