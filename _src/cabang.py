"""Kerangka bersama untuk cabang urusanku.id: /loker/, /kodepos/, /undangan/, dan lainnya.
Tiap cabang punya folder sendiri di _src/ dan memakai kelas Cabang untuk kepala halaman, kaki, sitemap, dan aset."""
import hashlib
import html
import json
import os
import re
import shutil

SINI = os.path.dirname(os.path.abspath(__file__))
HUB = os.path.dirname(SINI)
DASAR = 'https://urusanku.id'
SAWERIA = 'https://saweria.co/raditsalju'
LUCIDE = os.environ.get('LUCIDE', '/home/claude/alat-libs/node_modules/lucide-static') + '/icons/'
_IK = os.path.join(SINI, 'cabang-ikon.json')
IKON = json.load(open(_IK, encoding='utf-8')) if os.path.exists(_IK) else {}
STAT = "<script>(function () { try { if (location.hostname === 'urusanku.id' && !window.__rStatMuat) { window.__rStatMuat = 1; var s = document.createElement('script'); s.src = '/alatku/assets/stat.js?v=1'; s.async = true; document.head.appendChild(s); } } catch (e) { /* abaikan */ } })();</script>"
e = html.escape


def lucide(n):
    if n not in IKON:
        t = open(LUCIDE + n + '.svg', encoding='utf-8').read()
        IKON[n] = re.sub(r'\s+', ' ', re.sub(r'(?s)^.*?<svg[^>]*>|</svg>.*$', '', t)).strip().replace(' />', '/>')
    return IKON[n]


def ik(n, kls='ik'):
    return f'<svg class="{kls}" viewBox="0 0 24 24" aria-hidden="true">{lucide(n)}</svg>'


def sidik(b):
    return hashlib.sha1(b if isinstance(b, bytes) else b.encode()).hexdigest()[:10]


def slug(t):
    return re.sub(r'[^a-z0-9]+', '-', t.lower().replace("'", '')).strip('-')


def rp(n):
    return 'Rp' + f'{round(n):,}'.replace(',', '.')


def ribu(n):
    return f'{round(n):,}'.replace(',', '.')


def tanya(daftar):
    return '<dl class="tanya">' + ''.join(f'<dt>{q}</dt><dd>{a}</dd>' for q, a in daftar) + '</dl>'


def ld_tanya(daftar):
    bersih = lambda t: re.sub(r'<[^>]+>', '', t)
    return {'@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': bersih(q), 'acceptedAnswer': {'@type': 'Answer', 'text': bersih(a)}} for q, a in daftar]}


def remah(r):
    return '<nav class="remah" aria-label="Jejak halaman">' + ' / '.join(f'<a href="{u}">{n}</a>' for n, u in r[:-1]) + f' / {r[-1][0]}</nav>'


def kartu(daftar):
    """Daftar tautan dengan ikon: [(alamat, ikon, judul, keterangan)]."""
    return '<ul class="tj">' + ''.join(f'<li><a href="{u}">{ik(i)}<b>{n}</b><span>{k}</span></a></li>' for u, i, n, k in daftar) + '</ul>'


# Skrip halaman yang memakai alat dari skrip lain di cabang yang sama: nama alatnya dan berkas yang membuatnya.
PENYEDIA = {'KD': 'halaman.js', 'KDW': 'warna.js', 'KDJ': 'jalan.js'}


def perlu(nama, isi):
    return [g for g, f in PENYEDIA.items() if f != nama and re.search(rb'(?:var |, )\w+ = w\.' + g.encode() + rb'[,;]', isi)]


def jaga(isi, alamat, nama=''):
    """cabang.js bisa gagal terunduh saat sinyal putus: muat ulang sampai tiga kali, baru jalankan skrip halaman.
    Bila skrip ini butuh alat dari skrip lain, tunggu sampai ada; kalau skrip itu gagal terunduh, muat sekali lagi."""
    dasar, butuh = alamat.split('cabang.js')[0], perlu(nama, isi)
    tunggu = ''
    if butuh:
        daftar = ', '.join(f"['{g}', '{PENYEDIA[g]}']" for g in butuh)
        tunggu = (f"  var K = [{daftar}].filter(function (k) {{ return !window[k[0]]; }})[0]; if (K) {{ m = (m || 0) + 1; if (m > 40) return; if (m === 2 && !(window.cbSiap || {{}})[K[1]]) {{ var t = document.createElement('script'); t.src = '{dasar}' + K[1] + '?u=1'; document.head.appendChild(t); }} setTimeout(function () {{ jalan(n, m); }}, 250); return; }}\n")
    tanda = f"(window.cbSiap = window.cbSiap || {{}})['{nama}'] = 1;\n" if nama in PENYEDIA.values() else ''
    return (f"{tanda}(function jalan(n{', m' if butuh else ''}) {{ if (!window.Cabang) {{ if (n > 2) return; var s = document.createElement('script'); s.src = '{alamat}&u=' + (n + 1); s.onload = function () {{ jalan(n + 1); }}; s.onerror = function () {{ setTimeout(function () {{ jalan(n + 1); }}, 1500 * (n + 1)); }}; document.head.appendChild(s); return; }}\n{tunggu}").encode() + isi.rstrip() + b"\n})(0);\n"


class Cabang:
    def __init__(s, kunci, nama, menu, warna_terang, warna_gelap, tentang, huruf=(), tanggal='2026-12-27', desk=''):
        s.kunci, s.nama, s.menu, s.warna, s.tentang, s.huruf, s.tanggal, s.desk = kunci, nama, menu, (warna_terang, warna_gelap), tentang, huruf, tanggal, desk
        s.src, s.keluar = os.path.join(SINI, kunci), os.path.join(HUB, kunci)
        s.peta, s.jejak, s.berkas, s.atas_ekstra = [], set(), {}, ''
        a = os.path.join(s.src, 'aset')
        baca = lambda p: open(p, encoding='utf-8').read()
        css = baca(os.path.join(a, kunci + '.css'))
        i = css.index('/* --- */')  # pengenal warna di atas, sisanya di bawah gaya dasar
        s.berkas[kunci + '.css'] = (css[:i].rstrip() + '\n' + baca(os.path.join(SINI, 'cabang.css')) + css[i + 9:]).encode()
        s.berkas['cabang.js'] = baca(os.path.join(SINI, 'cabang.js')).encode()
        for f in sorted(os.listdir(a)):
            if f != kunci + '.css':
                s.berkas[f] = open(os.path.join(a, f), 'rb').read()
                if f.endswith('.js') and re.search(rb'\bw(indow)?\.Cabang\b', s.berkas[f]):
                    s.berkas[f] = jaga(s.berkas[f], f"/{kunci}/aset/cabang.js?v={sidik(s.berkas['cabang.js'])}", f)
        s.v = {f: sidik(b) for f, b in s.berkas.items()}
        s.ikon = open(os.path.join(s.src, 'favicon.svg'), 'rb').read()
        s.vi = sidik(s.ikon)

    def tambah(s, f, isi):
        s.berkas[f] = isi if isinstance(isi, bytes) else isi.encode()
        if f.endswith('.js') and re.search(rb'\bw(indow)?\.Cabang\b', s.berkas[f]) and f != 'cabang.js' and b'(function jalan(n' not in s.berkas[f][:200]:
            s.berkas[f] = jaga(s.berkas[f], f"/{s.kunci}/aset/cabang.js?v={s.v['cabang.js']}", f)
        s.v[f] = sidik(s.berkas[f])

    def aset(s, f):
        return f'/{s.kunci}/aset/{f}?v={s.v[f]}'

    def tulis(s, p, isi):
        s.jejak.add(p)
        f = os.path.join(s.keluar, p)
        os.makedirs(os.path.dirname(f), exist_ok=True)
        isi = isi if isinstance(isi, bytes) else isi.encode()
        if os.path.exists(f) and open(f, 'rb').read() == isi:
            return
        open(f, 'wb').write(isi)

    def halaman(s, p, judul, desk, isi, *, aktif='', ld=(), attr='', skrip=(), css=(), og=None, jejak=None, kerangka=True, peta=True, kepala='', data=''):
        url = f'{DASAR}/{s.kunci}/{p}'
        assert len(judul) <= 70, (p, len(judul), judul)
        assert 70 <= len(desk) <= 175, (p, len(desk), desk)
        lds = list(ld)
        if jejak:
            lds.append({'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': DASAR + u} for i, (n, u) in enumerate(jejak)]})
        sld = f'<script type="application/ld+json">{json.dumps({"@context": "https://schema.org", "@graph": lds}, ensure_ascii=False, separators=(",", ":"))}</script>\n' if lds else ''
        menu = ''.join(f'<li><a href="{u}"{" aria-current=page" if u == aktif else ""}>{n}</a></li>' for u, n in s.menu)
        atas = f'''<header class="atas"><div class="lebar">
  <a class="merek" href="/{s.kunci}/"><img src="/{s.kunci}/favicon.svg?v={s.vi}" alt="" width="32" height="32">{s.nama}</a>{s.atas_ekstra}
  <nav aria-label="Menu {s.nama}"><ul>{menu}<li><a href="/">Urusanku</a></li></ul></nav>
</div></header>''' if kerangka else ''
        kaki = f'''<footer class="kaki"><div class="lebar">
  <p class="pembuat">Created by Rahmat Ridhatullah</p>
  <p>{s.nama} adalah bagian dari <a href="/">Urusanku</a>, kumpulan alat online gratis. Kalau halaman ini terpakai, kamu bisa <a href="{SAWERIA}" rel="noopener" data-stat="saweria">mentraktir kopi lewat Saweria</a>.</p>
  <p>{s.tentang}</p>
</div></footer>''' if kerangka else ''
        dok = f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(judul, quote=False)}</title>
<meta name="description" content="{e(desk)}">
{f'<link rel="canonical" href="{url}">' if peta else '<meta name="robots" content="noindex">'}
<meta name="author" content="Rahmat Ridhatullah">
<meta name="theme-color" content="{s.warna[0]}" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="{s.warna[1]}" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/{s.kunci}/favicon.svg?v={s.vi}" type="image/svg+xml">
<link rel="apple-touch-icon" href="/{s.kunci}/ikon-180.png?v={s.vi}">
<link rel="manifest" href="/{s.kunci}/manifest.webmanifest">
{''.join(f'<link rel="preload" href="{h}" as="font" type="font/woff2" crossorigin>' for h in s.huruf)}
<link rel="stylesheet" href="{s.aset(s.kunci + '.css')}">
{''.join(f'<link rel="stylesheet" href="{s.aset(x)}">' for x in css)}{kepala}
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Urusanku">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{e(judul)}">
<meta property="og:description" content="{e(desk)}">
<meta property="og:image" content="{DASAR}{og or f'/{s.kunci}/og.png'}">
<meta name="twitter:card" content="summary_large_image">
{sld}</head>
<body{attr}>
<a class="lompat" href="#isi">Langsung ke isi</a>
{atas}
{isi}
{kaki}
{data}
{f'<script src="{s.aset("cabang.js")}" defer></script>' if skrip else ''}{''.join(f'<script src="{s.aset(x)}" defer></script>' for x in skrip)}
{STAT}
</body>
</html>
'''
        s.tulis(p + 'index.html', re.sub(r'(?s)(<pre\b.*?</pre>|<textarea\b.*?</textarea>)|\n{2,}', lambda m: m.group(1) or '\n', dok))
        if peta:
            s.peta.append((url, s.tanggal))

    def selesai(s, tetap=('og.png', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png', 'og/')):
        for f, b in s.berkas.items():
            s.tulis('aset/' + f, b)
        s.tulis('favicon.svg', s.ikon)
        s.peta.sort(key=lambda x: (x[0].count('/'), x[0]))
        s.tulis('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{u}</loc><lastmod>{t}</lastmod></url>\n' for u, t in s.peta) + '</urlset>\n')
        s.tulis('manifest.webmanifest', json.dumps({'name': f'{s.nama} Urusanku' if 'Urusanku' not in s.nama else s.nama, 'short_name': s.nama, 'description': s.desk, 'lang': 'id', 'id': f'/{s.kunci}/', 'start_url': f'/{s.kunci}/', 'scope': f'/{s.kunci}/', 'display': 'standalone', 'background_color': s.warna[0], 'theme_color': s.warna[0],
                                                    'icons': [{'src': f'/{s.kunci}/ikon-{u}.png', 'sizes': f'{u}x{u}', 'type': 'image/png'} for u in (192, 512)]}, ensure_ascii=False, indent=1))
        for a, _, fs in os.walk(s.keluar, topdown=False):  # buang berkas lama yang tidak dibuat lagi
            for f in fs:
                p = os.path.relpath(os.path.join(a, f), s.keluar)
                if p not in s.jejak and not any(p == t or t.endswith('/') and p.startswith(t) for t in tetap):
                    os.remove(os.path.join(a, f))
            if a != s.keluar and not os.listdir(a):
                shutil.rmtree(a)
        json.dump(IKON, open(_IK, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True)
        print(f'{s.nama}: {len(s.peta)} halaman')
