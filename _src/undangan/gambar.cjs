// Potret sampul tiap tema: gambar kecil untuk galeri (webp) dan gambar pratinjau tautan (jpg 1200x630).
// node _src/undangan/gambar.cjs [tema,tema]
const { chromium } = require('/opt/npm-tools/node_modules/playwright'); const http = require('http'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const HUB = path.resolve(__dirname, '../..'), ALAT = process.env.ALATKU || '/home/claude/alatku-repo', KELUAR = HUB + '/undangan/tema';
const DEPAN = { pesta: 'ultah', antariksa: 'ultah', domba: 'aqiqah', 'domba-pink': 'aqiqah', malam: 'bukber', toko: 'acara' }, 
  // susunan mendatar untuk gambar pratinjau: tulisan di kiri, gambar di kanan
  KIRI = '.sampul{place-items:center start!important}.sampul-isi{width:27rem!important;margin-left:3.4rem;padding:0 0 1rem!important;text-align:left}.sampul .nama{--uk:4.6rem!important}.s-tamu{margin-top:1rem!important}', SEBARIS = '.sampul .nama span{display:inline!important}.sampul .nama span+span:before{content:" "}.sampul-isi{width:40rem!important;padding-bottom:3.6rem!important}.s-tamu{margin-top:.7rem!important}',
  ATUR = { amplop: SEBARIS + '.sampul-isi{padding-bottom:2.2rem!important}.sampul .nama{--uk:2.9rem!important}', gunungan: SEBARIS, antariksa: KIRI + '.o2,.o3{left:76%!important}.o2{width:120px!important}.o4{display:none}.o1{bottom:-46px!important}.o2{bottom:78px!important}.sampul-isi{padding-bottom:6.4rem!important}', domba: KIRI + '.o2,.o5,.o6{display:none}.o1,.o4{left:76%!important}.o1{margin-top:26px!important}.o4{width:200px!important;margin-left:-100px!important;bottom:92px!important}.sampul-isi{padding-bottom:5rem!important}', malam: KIRI + '.o3{left:78%!important;top:40px!important}.sampul-isi{padding-bottom:3rem!important}', pesta: KIRI + '.o1,.o2{left:76%!important}.sampul-isi{padding-top:4rem!important}', poster: '.o3{display:none}.sampul .nama{--uk:4.4rem!important}' },
  M = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', woff2: 'font/woff2' };
(async () => {
  fs.mkdirSync(KELUAR, { recursive: true }); const S = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]), f = p.startsWith('/alatku/') ? ALAT + p.slice(7) : HUB + p; if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f += '/index.html'; if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': M[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0, '127.0.0.1'); await new Promise(y => S.on('listening', y));
  const u = 'http://127.0.0.1:' + S.address().port, semua = fs.readdirSync(HUB + '/undangan/aset/tema').map(x => x.replace('.css', '')), t = process.argv[2] ? process.argv[2].split(',') : semua, b = await chromium.launch(), tmp = fs.mkdtempSync('/tmp/und-');
  for (const k of t) {
    const j = DEPAN[k] || 'nikah', p = await b.newPage({ viewport: { width: 360, height: 639 }, deviceScaleFactor: 1, reducedMotion: 'reduce' }); await p.goto(`${u}/u/${j}-${k}/`); await p.evaluate(() => { document.querySelector('.contoh')?.remove(); return document.fonts.ready; }); await p.waitForTimeout(150); await p.screenshot({ path: `${tmp}/${k}.png` }); await p.close();
    for (const [v, jn, teks] of [['nikah', 'nikah', ['Undangan', 'Pernikahan']], ['umum', DEPAN[k] || 'syukuran', ['Kamu', 'diundang']]]) {
      const o = await b.newPage({ viewport: { width: 800, height: 420 }, deviceScaleFactor: 1.5, reducedMotion: 'reduce' }); await o.goto(`${u}/u/${jn}-${k}/`);
      if (ATUR[k.replace('-pink', '')]) await o.addStyleTag({ content: ATUR[k.replace('-pink', '')] });
      await o.evaluate(t => { document.querySelector('.contoh')?.remove(); const n = document.querySelector('.sampul .nama'); n.className = 'nama'; n.innerHTML = t.map(x => '<span>' + x + '</span>').join(''); n.style.setProperty('--uk', '3.4rem'); document.querySelectorAll('.sampul .s-jenis,.sampul .s-tgl,.sampul .buka').forEach(x => x.style.display = 'none'); const s = document.querySelector('.s-tamu'); s.innerHTML = '<p class="s-kpd">Buka undangannya</p>'; return document.fonts.ready; }, teks); await o.waitForTimeout(150); await o.screenshot({ path: `${tmp}/${k}-${v}.png` }); await o.close();
    }
  }
  await b.close(); S.close();
  execFileSync('python3', ['-I', '-c', `
import sys, glob, os
from PIL import Image
a, z = sys.argv[1:3]
for f in sorted(glob.glob(a + '/*.png')):
    n = os.path.basename(f)[:-4]; im = Image.open(f).convert('RGB')
    if n.endswith('-nikah') or n.endswith('-umum'): im.save(z + '/' + n + '.jpg', quality=80, optimize=True, progressive=True)
    else: im.save(z + '/' + n + '.webp', quality=76, method=5)
`, tmp, KELUAR]); fs.rmSync(tmp, { recursive: true }); console.log(t.length + ' tema');
})();
