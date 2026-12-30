"""buat.py: ikon aplikasi Keliling Tabalong dari potongan pengendara (pengendara.png) dan latar SVG. Hasil: ikon web (192, 512, maskable) dan sumber ikon Android."""
import base64, os, subprocess, json, sys
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); os.chdir(D)
b64 = base64.b64encode(open('pengendara.png', 'rb').read()).decode(); W, H = Image.open('pengendara.png').size
LATAR = '''<defs><linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd76a"/><stop offset=".42" stop-color="#ffb23f"/><stop offset=".68" stop-color="#f2793a"/></linearGradient><linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f7a49"/><stop offset="1" stop-color="#12331e"/></linearGradient><radialGradient id="s"><stop offset="0" stop-color="#fff7d2"/><stop offset=".55" stop-color="#fff0b0"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient></defs>
<rect width="1024" height="1024" fill="url(#l)"/><circle cx="650" cy="360" r="330" fill="url(#s)"/>
<path d="M0 640 Q120 520 250 590 T500 560 T760 580 T1024 520 V1024 H0Z" fill="#4f9a5c"/><path d="M0 720 Q180 620 380 690 T720 670 T1024 640 V1024 H0Z" fill="url(#r)"/><path d="M300 1024 L560 690 L640 690 L1024 1000 V1024Z" fill="#2b2f33"/><path d="M610 720 L640 720 L700 800 L660 800Z M690 840 L735 840 L830 960 L760 960Z" fill="#f6efd8" opacity=".9"/>'''
TUGU = '''<g transform="translate(%s) scale(%s)"><path d="M-92 520 L-40 60 H40 L92 520Z" fill="#fbf4e0"/><path d="M-84 450 L52 340 M84 450 L-52 340 M-66 330 L44 236 M66 330 L-44 236 M-54 226 L36 146 M54 226 L-36 146" stroke="#c8b98f" stroke-width="13" fill="none"/><path d="M-84 450 H84 M-68 335 H68 M-55 230 H55 M-43 140 H43" stroke="#d9cba2" stroke-width="13"/><path d="M-78 12 H78 L52 66 H-52Z" fill="#c8361f"/><path d="M0 18 C-72 18 -84 -52 -52 -98 C-36 -120 -34 -134 -36 -152 C-14 -140 -6 -122 -8 -100 C14 -130 18 -168 2 -204 C62 -162 92 -92 72 -38 C62 -4 34 18 0 18Z" fill="#ff8a1f"/><path d="M4 14 C-34 14 -42 -28 -20 -56 C-10 -40 0 -44 4 -62 C36 -42 46 14 4 14Z" fill="#ffe27a"/></g>'''
def naik(x, y, t): l = W * t / H; return f'<g filter="url(#b)"><image href="data:image/png;base64,{b64}" x="{x - l / 2:.1f}" y="{y - t:.1f}" width="{l:.1f}" height="{t:.1f}"/></g><filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#000" flood-opacity=".38"/></filter>'
def svg(isi, k='0 0 1024 1024'): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{k}" width="1024" height="1024">{isi}</svg>'
GB = {'penuh': svg(LATAR + TUGU % ('330 330', '1.05') + naik(600, 985, 800)), 'latar': svg(LATAR), 'depan': svg('<g transform="translate(172 168) scale(.665)">' + TUGU % ('300 300', '1.02') + naik(585, 990, 800) + '</g>'), 'tepi': svg(LATAR + '<g transform="translate(117 112) scale(.77)">' + TUGU % ('310 300', '1.04') + naik(590, 985, 790) + '</g>')}
JS = '''const {chromium}=require('/opt/npm-tools/node_modules/playwright');(async()=>{const G=JSON.parse(require('fs').readFileSync('/tmp/ikon_svg.json'));const b=await chromium.launch(),p=await b.newPage({viewport:{width:1024,height:1024}});for(const k in G){await p.setContent('<body style="margin:0;background:transparent">'+G[k]+'</body>');await p.waitForTimeout(500);await p.screenshot({path:k+'.png',omitBackground:true});}await b.close();})()'''
json.dump(GB, open('/tmp/ikon_svg.json', 'w')); open('/tmp/ikon_r.cjs', 'w').write(JS); subprocess.run(['node', '/tmp/ikon_r.cjs'], check=True, env={**os.environ, 'HTTPS_PROXY': '', 'https_proxy': ''})
P = {k: Image.open(k + '.png').convert('RGBA') for k in GB}
def bulat(im, r=.22):
    from PIL import ImageDraw
    m = Image.new('L', (im.width * 2, im.height * 2), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, m.width - 1, m.height - 1), int(m.width * r), fill=255); o = im.copy(); o.putalpha(m.resize(im.size, 1)); return o
os.makedirs('web', exist_ok=True); q = bulat(P['penuh'])
for u in (180, 192, 512): (P['penuh'].convert('RGB') if u == 180 else q).resize((u, u), 1).save(f'web/ikon-{u}.png', optimize=True)
P['tepi'].convert('RGB').resize((512, 512), 1).save('web/ikon-512-tepi.png', optimize=True)
R = os.path.join(D, '..', 'proyek/app/src/main/res')
for n, d in (('mdpi', 1), ('hdpi', 1.5), ('xhdpi', 2), ('xxhdpi', 3), ('xxxhdpi', 4)):
    k = f'{R}/mipmap-{n}'; os.makedirs(k, exist_ok=True); z = int(108 * d); P['latar'].convert('RGB').resize((z, z), 1).save(f'{k}/ikon_latar.webp', quality=88); P['depan'].resize((z, z), 1).save(f'{k}/ikon_depan.webp', quality=90); q.resize((int(48 * d),) * 2, 1).save(f'{k}/ikon.png', optimize=True)
k = f'{R}/drawable-xxhdpi'; os.makedirs(k, exist_ok=True); s = Image.new('RGBA', (900, 900), (0, 0, 0, 0)); s.paste(q.resize((520, 520), 1), (190, 190)); s.save(f'{k}/pembuka.webp', quality=90)
print('selesai', W, H)
