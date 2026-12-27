"""Perkakas gambar rambu: bentuk papan, panah, piktogram terbuka, dan huruf yang diubah jadi garis (tidak perlu font)."""
import json
import os
import re

SINI = os.path.dirname(os.path.abspath(__file__))
SIMBOL = os.environ.get('SIMBOL', '/home/claude/simbol') + '/node_modules/'
TEMPAT = {'m': '@mdi/svg/svg/', 't': '@rapideditor/temaki/icons/', 'k': '@mapbox/maki/icons/', 'b': '@tabler/icons/icons/outline/'}
_F = os.path.join(SINI, 'simbol.json')
SIM = json.load(open(_F, encoding='utf-8')) if os.path.exists(_F) else {}
K, H, M, B, PT, HJ, CK = '#ffc20e', '#111417', '#c8102e', '#0b57a4', '#fff', '#00663f', '#7a4a21'
_font = {}


def n(x):
    return f'{x:.2f}'.rstrip('0').rstrip('.') if isinstance(x, float) else str(x)


def simpan():
    json.dump(SIM, open(_F, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True)


def ikon(k, x, y, s, w=H, putar=0, cermin=False):
    """Piktogram berpusat di (x, y) dengan sisi s. k = 'm:walk' (Material Design Icons), 't:' Temaki, 'k:' Maki, 'b:' Tabler."""
    if k not in SIM:
        t = open(SIMBOL + TEMPAT[k[0]] + k[2:] + '.svg', encoding='utf-8').read()
        v = float(re.search(r'viewBox="0 0 ([\d.]+)', t).group(1))
        if k[0] == 'b':
            SIM[k] = [v, ''.join(d for d in re.findall(r'<path[^>]*?\sd="([^"]+)"', t.replace('\n', ' ')) if d != 'M0 0h24v24H0z'), 1]
        else:
            SIM[k] = [v, ' '.join(re.sub(r'\s+', ' ', d) for d in re.findall(r'\sd="([^"]+)"', t)), 0]
    v, d, g = SIM[k]
    q = s / v
    gaya = f'fill="none" stroke="{w}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"' if g else f'fill="{w}"'
    t = f'translate({n(float(x))} {n(float(y))})' + (f'rotate({putar})' if putar else '') + f'scale({"-" if cermin else ""}{n(round(q, 3))} {n(round(q, 3))})translate({n(-v / 2)} {n(-v / 2)})'
    return f'<path transform="{t}" d="{d}" {gaya}/>'


def huruf(t, x, y, tinggi, w=H, bobot=800, lebar=None):
    """Tulisan berpusat di (x, y), tinggi huruf besar = tinggi."""
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.transformPen import TransformPen
    from fontTools.ttLib import TTFont
    kunci = f'h:{bobot}:{t}'
    if kunci not in SIM:
        if bobot not in _font:
            _font[bobot] = TTFont(SIMBOL + f'@fontsource/overpass/files/overpass-latin-{bobot}-normal.woff2')
        f = _font[bobot]
        gs, cm, x0, p = f.getGlyphSet(), f.getBestCmap(), 0, SVGPathPen(None, ntos=lambda v: str(round(v)))
        for c in t:
            g = gs[cm[ord(c)]]
            g.draw(TransformPen(p, (1, 0, 0, -1, x0, 0)))
            x0 += g.width
        SIM[kunci] = [x0, p.getCommands(), f['OS/2'].sCapHeight or 700]
    L, d, cap = SIM[kunci]
    q = tinggi / cap
    if lebar and L * q > lebar:
        q = lebar / L
    return f'<path transform="translate({n(round(x - L * q / 2, 2))} {n(round(y + cap * q / 2, 2))})scale({n(round(q, 4))})" d="{d}" fill="{w}"/>'.replace(f'scale({n(round(q, 4))})', f'scale({q:.4f})')


def panah(d, x, y, arah, w=H, t=8, lb=18, pj=13):
    """Garis panah: d jalur garis, (x, y) ujung panah, arah derajat (0 atas, 90 kanan)."""
    return f'<path d="{d}" fill="none" stroke="{w}" stroke-width="{n(t)}"/><path transform="translate({n(x)} {n(y)})rotate({arah})" d="M0 0 {n(lb / 2)} {n(pj)}H{n(-lb / 2)}Z" fill="{w}"/>'


def garis(d, w=H, t=6, x=''):
    return f'<path d="{d}" fill="none" stroke="{w}" stroke-width="{n(t)}"{x}/>'


def cermin(isi):
    return f'<g transform="translate(100 0)scale(-1 1)">{isi}</g>'


def ketupat(isi):
    return f'<rect x="17.5" y="17.5" width="65" height="65" rx="6" transform="rotate(45 50 50)" fill="{K}"/><rect x="20.6" y="20.6" width="58.8" height="58.8" rx="3.6" transform="rotate(45 50 50)" fill="none" stroke="{H}" stroke-width="2.2"/>{isi}'


def larang(isi, coret=False, latar=PT):
    return f'<circle cx="50" cy="50" r="46" fill="{M}"/><circle cx="50" cy="50" r="36" fill="{latar}"/>{isi}' + (f'<path d="M24.5 24.5 75.5 75.5" stroke="{M}" stroke-width="8.4"/>' if coret else '')


def bebas(isi):
    return f'<circle cx="50" cy="50" r="46" fill="{H}"/><circle cx="50" cy="50" r="43.4" fill="{PT}"/>{isi}' + garis('M68.5 18.5 18.5 68.5M75 25 25 75M81.5 31.5 31.5 81.5', H, 2.6)


def wajib(isi, akhir=False):
    return f'<circle cx="50" cy="50" r="46" fill="{B}"/><circle cx="50" cy="50" r="42.6" fill="none" stroke="{PT}" stroke-width="1.8"/>{isi}' + (f'<path d="M20.5 79.5 79.5 20.5" stroke="{M}" stroke-width="8"/>' if akhir else '')


def papan(isi, w=B, l=84, t=84, sudut=7):
    x, y = (100 - l) / 2, (100 - t) / 2
    return f'<rect x="{n(x)}" y="{n(y)}" width="{n(l)}" height="{n(t)}" rx="{sudut}" fill="{w}"/><rect x="{n(x + 2.8)}" y="{n(y + 2.8)}" width="{n(l - 5.6)}" height="{n(t - 5.6)}" rx="{sudut - 2.4:.1f}" fill="none" stroke="{PT}" stroke-width="1.7"/>{isi}'


def layanan(isi):
    """Petunjuk fasilitas: papan biru, kotak putih, lambang gelap."""
    return papan(f'<rect x="21" y="21" width="58" height="58" rx="3" fill="{PT}"/>{isi}')
