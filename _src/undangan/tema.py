"""Tema undangan digital. Setiap tema satu berkas CSS berisi warna, huruf, dan gambar yang digambar sendiri (SVG di dalam CSS).

Penampil menyediakan delapan lapis kosong di sampul (.o1 sampai .o8) dan enam di pembuka halaman (.h1 sampai .h6);
tema mengisinya dengan gambar dan menggerakkannya saat body mendapat kelas .membuka lalu .terbuka."""
import math
import os
import re
import sys
from urllib.parse import quote

sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'baca'))
import kain as K  # noqa: E402


def uri(svg):
    return "url(\"data:image/svg+xml," + quote(svg, safe="/:=,;()!*-._~ '").replace('"', "'").replace('%22', "'") + "\")"


def svg(w, h, isi, a='', vb=None):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{vb or f"0 0 {w} {h}"}" {a}>{isi}</svg>'.replace('" >', '">')


def f(n):
    s = f'{n:.1f}'
    return s[:-2] if s.endswith('.0') else s


def huruf(nama, berkas):
    return f"@font-face{{font-family:'{nama}';font-display:swap;src:url(/alatku/assets/huruf-{berkas}.woff2) format('woff2')}}"


TEMA = {}


def daftar(kunci, nama, css, *, kelas=None, musik='kanon', untuk=(), wt='#fff', ket=''):
    TEMA[kunci] = {'nama': nama, 'css': css, 'kelas': kelas or kunci, 'musik': musik, 'untuk': untuk, 'wt': wt, 'ket': ket}


# ---------------------------------------------------------------- kain: dua lembar kain yang tersibak
KAIN = {  # kunci: (nama, asal, dasar, emas, kertas, tulisan, aksen, huruf nama, berkas, bobot huruf, skala, musik)
    'songket': ('Songket', 'Palembang dan Minangkabau', '#6b1024', '#e0ad3a', '#fdf3f1', '#470c1a', '#8f1733', 'Playfair Und', 'playfair', 700, .86, 'melayu'),
    'ulos': ('Ulos', 'Batak', '#17151b', '#d8b25a', '#f6f2f1', '#1c1519', '#a81c2e', 'DM Serif Und', 'dmserif', 400, .98, 'kanon'),
    'kawung': ('Batik kawung', 'Jawa', '#4a2a17', '#ecd6a8', '#f8f0df', '#3b2110', '#8a5320', 'Cormorant Und', 'cormorant', 600, 1.1, 'gamelan'),
    'parang': ('Batik parang', 'Jawa', '#3c2413', '#e6c890', '#f3ecdf', '#2f1b0d', '#7d4a20', 'Cormorant Und', 'cormorant', 600, 1.1, 'gamelan'),
    'megamendung': ('Megamendung', 'Cirebon', '#173a84', '#b4d0f6', '#eff5fe', '#122c66', '#1f4fae', 'Josefin Und', 'josefin', 600, .96, 'gamelan'),
    'poleng': ('Poleng', 'Bali', '#1a1b20', '#f0f0ec', '#f5f5f2', '#17181d', '#b3202c', 'Cinzel Und', 'cinzel', 700, .78, 'gamelan'),
    'sasak': ('Tenun Sasak', 'Lombok', '#0d5753', '#f0c04c', '#eef7f4', '#0a413e', '#b0491a', 'Josefin Und', 'josefin', 600, .96, 'gamelan'),
    'sasirangan': ('Sasirangan', 'Banjar', '#552580', '#f3c443', '#f7f1fc', '#3b1660', '#7a2fb0', 'Great Vibes', None, 400, 1.12, 'panting'),
    'dayak': ('Dayak', 'Kalimantan', '#1b1712', '#f0b33a', '#f8f1e8', '#1f1a14', '#b3361a', 'Cinzel Und', 'cinzel', 700, .78, 'panting'),
    'asmat': ('Asmat', 'Papua', '#5b2a18', '#f3e3c8', '#f7ede5', '#43200f', '#b8431d', 'DM Serif Und', 'dmserif', 400, .98, 'kanon'),
    'ikat': ('Tenun ikat', 'Nusa Tenggara', '#1b2a4c', '#f1dcae', '#eff1f7', '#17243f', '#b0421f', 'DM Serif Und', 'dmserif', 400, .98, 'kanon'),
    'gayo': ('Kerawang Gayo', 'Aceh', '#161518', '#ffd43b', '#f2f4ef', '#17161a', '#1f7a3d', 'Playfair Und', 'playfair', 700, .86, 'melayu'),
}


def tumpal(dasar, emas, w=44, h=38, naik=False):
    """Deret segitiga di tepi kain."""
    isi = f'<path d="M0 0H{w}L{w/2} {h}z" fill="{dasar}"/><path d="M{w*.2} 0H{w*.8}L{w/2} {h*.62}z" fill="{emas}"/><path d="M{w*.33} 0H{w*.67}L{w/2} {h*.34}z" fill="{dasar}"/>'
    if naik:
        isi = f'<g transform="translate(0 {h}) scale(1 -1)">{isi}</g>'
    return svg(w, h, isi)


def buat_kain():
    lipat = 'linear-gradient(90deg,rgba(0,0,0,.55) 0,rgba(0,0,0,.2) 12%,rgba(255,255,255,.2) 36%,rgba(255,255,255,.02) 58%,rgba(0,0,0,.2) 78%,rgba(0,0,0,.55) 100%)'
    for k, (nama, asal, dasar, emas, kertas, tulis, aksen, hf, berkas, bobot, skala, musik) in KAIN.items():
        v = K.KAIN[k]
        s = 1.12 if v['w'] < 50 else 1
        css = (huruf(hf, berkas) if berkas else '') + f""":root{{--bg:{kertas}}}
body{{--tx:{tulis};--ak:{aksen};--tb:{aksen};--fj:'{hf}',serif;--fn:'{hf}',serif;--fnw:{bobot};--fjw:{bobot};--fnk:{skala};--fjk:{min(1.1, skala * 1.02):.2f};--fnl:1.08;--dan:{aksen};--fa:{'Hanken' if not berkas else chr(39) + hf + chr(39)};--faw:{400 if not berkas else bobot};--stx:{tulis};--dasar:{dasar};--emas:{emas};--kain:{uri(v['svg'])};--uku:{v['w'] * s:.0f}px {v['h'] * s:.0f}px;--tr:{uri(tumpal(dasar, emas))};--tn:{uri(tumpal(emas, dasar, naik=True))};--lipat:{lipat}}}
.o1,.o2{{top:0;bottom:0;width:50.5%;background:var(--lipat),linear-gradient(90deg,rgba(0,0,0,0) 80%,rgba(0,0,0,.32)),var(--kain);background-size:76px 100%,auto,var(--uku);background-repeat:repeat;transition:transform 2.1s cubic-bezier(.62,.02,.2,1)}}
.o1{{left:0;transform-origin:0 0}}
.o2{{right:0;transform-origin:100% 0;transform:scaleX(-1);transform-origin:50% 0}}
.membuka .o1{{transform:scaleX(.15)}}
.membuka .o2{{transform:translateX(42.5%) scaleX(-.15)}}
.sampul-isi{{padding:3.1rem 1.4rem 3rem;width:min(80vw,20.500rem);background:var(--bg);box-shadow:0 26px 60px -16px rgba(0,0,0,.75)}}
.sampul-isi:before,.sampul-isi:after{{content:"";position:absolute;left:0;right:0;height:30px;background:var(--tr) 50% 0/34px 30px repeat-x}}
.sampul-isi:before{{top:0}}
.sampul-isi:after{{bottom:0;transform:scaleY(-1)}}
.h1,.h2{{top:0;bottom:0;width:50.5%;background:var(--lipat),linear-gradient(90deg,rgba(0,0,0,0) 80%,rgba(0,0,0,.32)),var(--kain);background-size:76px 100%,auto,var(--uku);background-repeat:repeat}}
.h1{{left:0;transform-origin:0 0;transform:scaleX(.15)}}
.h2{{right:0;transform:translateX(42.500%) scaleX(-.15);transform-origin:50% 0}}
.h3{{left:0;right:0;top:0;height:58px;background:var(--kain) 50% 0/var(--uku);z-index:2}}
.h4{{left:0;right:0;top:58px;height:38px;background:var(--tr) 50% 0/44px 38px repeat-x;z-index:2}}
.hero-isi{{width:min(70vw,21rem)}}
.b-salam:before,.b-tutup:before{{content:"";display:block;height:38px;margin:-4.2rem -1.500rem 3.400rem;max-width:none;background:var(--tr) 50% 0/44px 38px repeat-x}}
.b-salam:before{{margin-bottom:3.4rem}}
.b-acara{{--garis:rgba(255,255,255,.34);--ak:{emas};background:linear-gradient(rgba(0,0,0,.16),rgba(0,0,0,.16)),{dasar};color:#fff;padding-block:6.4rem}}
.b-acara:before,.b-acara:after{{content:"";position:absolute;left:0;right:0;max-width:none;height:54px;background:var(--kain) 50% 0/var(--uku)}}
.b-acara:before{{top:0;box-shadow:0 3px 0 {emas}}}
.b-acara:after{{bottom:0;box-shadow:0 -3px 0 {emas}}}
.b-acara h2,.b-acara h3,.b-acara .tanggal b{{color:{emas}}}
.kaki{{--kbg:{dasar};--ktx:#fff}}
""".replace('500rem', '5rem').replace('.400rem', '.4rem').replace('.500%', '.5%')
        daftar('kain-' + k, nama, css, kelas='kain', musik=musik, untuk=('nikah', 'lamaran', 'khitan', 'syukuran', 'aqiqah', 'acara', 'halal', 'reuni'), wt=dasar, ket=asal)


# ---------------------------------------------------------------- melati: roncean melati di malam hijau
def bunga_melati(s=1, x=0, y=0, r=0):
    p = ''.join(f'<ellipse cy="-9.500" rx="5.200" ry="9.500" transform="rotate({a})"/>' for a in range(0, 360, 60))
    return f'<g transform="translate({f(x)} {f(y)}) rotate({r}) scale({s})"><g fill="#fff" stroke="#cfe0c6" stroke-width=".7">{p}</g><circle r="3.200" fill="#f1e7a0"/></g>'.replace('9.500', '9.5').replace('5.200', '5.2').replace('3.200', '3.2')


KUNCUP = '<path d="M0-10C4.6-6 5.400 1.500 3.200 7.500 2 10.300-2 10.300-3.200 7.500-5.400 1.500-4.600-6 0-10z"/>'.replace('5.400', '5.4').replace('1.500', '1.5').replace('3.200', '3.2').replace('7.500', '7.5').replace('10.300', '10.3').replace('4.600', '4.6')


def ronce(cid='r'):
    """Untai melati kuncup, disusun menyilang seperti roncean pengantin."""
    b = ''
    for y in (-11, 0, 11, 22):
        for sx, a in ((-4.6, 38), (4.6, -38)):
            b += f'<g transform="translate({9 + sx} {y}) rotate({a})">{KUNCUP}</g>'
    return f'<pattern id="{cid}" width="18" height="11" patternUnits="userSpaceOnUse"><g fill="#fff" stroke="#b9cfae" stroke-width=".7">{b}</g></pattern>'


def kantil(x, y, s=1.0):
    return (f'<g transform="translate({f(x)} {f(y)}) scale({s})"><path d="M0-4v8" stroke="#8fb56f" stroke-width="2"/>{bunga_melati(.62)}<path d="M0 6c5 1 7 6 6 13-1 9-3 15-6 21-3-6-5-12-6-21-1-7 1-12 6-13z" fill="#fbeab2" stroke="#dcc67a" stroke-width=".8"/>'
            f'<path d="M-6 13c1-6 3-8 6-8s5 2 6 8c-4 3-8 3-12 0z" fill="#6f9c4f"/></g>')


def tirai_melati(w, h, n, dalam, dangkal, pangkat=1.7):
    o = ''
    for i in range(n):
        x = 9 + i * (w - 12) / n
        p = dangkal + dalam * (1 - i / (n - 1)) ** pangkat
        p = round(p / 11) * 11
        o += f'<g transform="translate({f(x - 9)} 0)"><rect y="-11" width="18" height="{p + 11}" fill="url(#r)"/>{kantil(9, p + 4, .82)}</g>'
    return svg(w, h, f'<defs>{ronce()}</defs>{o}')


def buat_melati():
    kiri = tirai_melati(300, 640, 12, 500, 66)
    rata = svg(26, 130, f'<defs>{ronce()}</defs><rect x="4" y="-11" width="18" height="77" fill="url(#r)"/>{kantil(13, 70, .82)}')
    daun = ''.join(f'<path d="M0 0C12-14 34-20 58-12 40 4 16 8 0 0z" fill="{c}" transform="translate({x} {y}) rotate({r}) scale({s})"/>' for x, y, r, s, c in
                   ((60, 130, -60, 1.3, '#2f7a4a'), (90, 126, -35, 1.5, '#3f9058'), (30, 132, -95, 1.2, '#23633a'), (120, 134, -14, 1.2, '#2f7a4a'), (10, 120, -70, 1, '#3f9058')))
    bawah = svg(230, 150, daun + ''.join(bunga_melati(s, x, y, r) for x, y, s, r in ((26, 122, 1.5, 10), (66, 100, 1.75, 30), (108, 122, 1.4, 5), (50, 140, 1.3, 50), (146, 136, 1.1, 20), (88, 142, 1.35, 0), (8, 98, 1.1, 40), (178, 144, .8, 0))))
    pita = svg(120, 40, f'<path d="M0 6Q60 44 120 6" fill="none" stroke="#8fb56f" stroke-width="2"/>' + ''.join(bunga_melati(.62, x, 6 + 19 * (1 - ((x - 60) / 60) ** 2), x) for x in range(0, 121, 12)))
    css = huruf('Italiana', 'italiana') + f""":root{{--bg:#f3f8f0}}
body{{--tx:#16351f;--ak:#2f7a4a;--tb:#1f6137;--fj:Italiana,serif;--fn:Italiana,serif;--fa:Hanken;--fnk:1.06;--fjk:1.08;--fnl:1.06;--stx:#fff;--htx:#fff;--sampul:radial-gradient(120% 70% at 50% 58%,#2a6b43,#143d26 60%,#0c2a19);--hero:var(--sampul);--sb:#f6eda8;--sbt:#16351f;--rt:99px;--tabur:kelopak #ffffff #f4f9ee #fdf3c4;--kiri:{uri(kiri)}}}
.o1,.o2{{top:0;width:min(62vw,22rem);aspect-ratio:300/640;background:var(--kiri) 0 0/100% auto no-repeat;transition:transform 2.200s cubic-bezier(.5,0,.2,1)}}
.o1{{left:0;transform-origin:20% 0;animation:ayun 7s ease-in-out infinite alternate}}
.o2{{right:0;scale:-1 1;transform-origin:50% 0;animation:ayun 8s ease-in-out -3s infinite alternate}}
@keyframes ayun{{from{{rotate:-.7deg}}to{{rotate:.9deg}}}}
.o3{{left:0;right:0;top:0;height:130px;background:{uri(rata)} 50% 0 repeat-x}}
.o4,.h4{{left:-14px;bottom:-12px;width:230px;height:150px;background:{uri(bawah)}}}
.o5,.h5{{right:-14px;bottom:-12px;width:230px;height:150px;background:{uri(bawah)};transform:scaleX(-1)}}
.membuka .o1,.membuka .o2{{transform:translateY(-46%)}}
.sampul-isi{{padding-top:5.500rem}}
@media (max-height:700px),(max-width:350px){{.o1,.o2{{width:50vw}}.sampul-isi{{padding-top:4.500rem}}}}
.h1,.h2{{top:0;width:min(62vw,22rem);aspect-ratio:300/640;background:var(--kiri) 0 0/100% auto no-repeat;transform:translateY(-46%);transform-origin:20% 0}}
.h1{{left:0;animation:ayun 7s ease-in-out infinite alternate}}
.h2{{right:0;scale:-1 1;transform-origin:50% 0;animation:ayun 8s ease-in-out -3s infinite alternate}}
.h3{{left:0;right:0;top:-34px;height:130px;background:{uri(rata)} 50% 0 repeat-x}}
.b-dua:before,.b-satu:before,.b-tutup:before,.b-cerita:before{{content:"";display:block;width:240px;height:40px;margin:-1.600rem auto 2.400rem;background:{uri(pita)} 0 0/120px 40px}}
.b-acara,.b-kado{{--garis:rgba(255,255,255,.3);--ak:#f6eda8;--tb:#f6eda8;--tbt:#16351f;background:#184a2d;color:#fff}}
.b-acara h2,.b-acara h3,.b-kado h2{{color:#f6eda8}}
.kaki{{--kbg:#0f331f;--ktx:#fff}}
"""
    css = re.sub(r'(\.\d)00(?=(rem|s|vh|vw|deg))', r'\1', css)
    daftar('melati', 'Melati', css, musik='kanon', untuk=('nikah', 'lamaran', 'syukuran', 'pengajian', 'aqiqah', 'acara', 'halal'), wt='#143d26', ket='Roncean melati')


# ---------------------------------------------------------------- gunungan: kelir dan kayon wayang
def gunungan(gelap='#1d0d06', terang='#ffd27a', warna=False):
    """Kayon dengan tatahan. Digambar separuh lalu dicerminkan. Kotak 320 x 640."""
    luar = 'M0 0C7 44 19 84 44 130 80 196 142 262 146 344 148 398 118 432 90 452 80 460 80 476 86 492L104 640H0z'
    dalam = 'M0 42C8 80 20 108 44 150 80 212 128 270 131 342 132 386 108 416 84 434'
    cabang = ''
    for y, p, t in ((404, 96, 1.0), (346, 108, 1.02), (286, 90, .92), (228, 64, .74), (176, 40, .55)):
        cabang += (f'<g transform="translate(0 {y}) scale({t})"><path d="M2 6C22-2 48-4 66-18 84-32 82-58 62-58 46-58 42-38 56-36 66-35 68-46 60-47" stroke-width="4.600"/>'
                   f'<path d="M34-4C40-22 34-34 24-40M54-10C70-8 84-16 92-30" stroke-width="3"/></g>').replace('4.600', '4.6')
        cabang += f'<g transform="translate(0 {y}) scale({t})" fill="{terang}" stroke="none"><path d="M24-40c-10-2-15 4-14 13 9 1 15-4 14-13zM92-30c2-10-4-16-13-15-1 9 4 15 13 15zM46 0c4 10 13 11 20 5-4-9-13-11-20-5zM16 2c0 9 8 14 16 12 0-9-8-14-16-12z"/></g>'
    titik = f'<path d="{dalam}" stroke-dasharray="0 9.500" stroke-width="4.400"/>'.replace('9.500', '9.5').replace('4.400', '4.4')
    rumah = (f'<path d="M0 452 62 488H0z" fill="{terang}" stroke="none"/><path d="M0 466 34 486H0z" fill="{gelap}" stroke="none"/><path d="M4 496H50V596H4" stroke-width="3.600"/><path d="M4 504H42V588H4M4 546H42" stroke-width="2.400"/><circle cx="33" cy="546" r="3.400" fill="{terang}" stroke="none"/>'
             f'<path d="M0 604H62M0 613H70M0 622H78M0 631H86" stroke-width="3.200"/><path d="M58 500C78 502 84 520 72 530 64 536 56 528 62 520M60 545C82 545 90 566 78 577 69 584 61 575 67 567" stroke-width="3"/>').replace('.600', '.6').replace('.400', '.4').replace('.200', '.2')
    separuh = f'<path d="{luar}" fill="{gelap}"/><g fill="none" stroke="{terang}" stroke-linecap="round" stroke-linejoin="round">{titik}{cabang}{rumah}</g>'
    pohon = f'<path d="M-5 452C-4 330-3 200 0 78 3 200 4 330 5 452z" fill="{terang}"/>'
    burung = f'<g fill="{terang}"><path d="M0 74c-5-8-4-16 0-24 4 8 5 16 0 24z"/></g>'
    return svg(320, 640, f'<g transform="translate(160 0)">{separuh}<g transform="scale(-1 1)">{separuh}</g>{pohon}{burung}</g>')


def buat_gunungan():
    kayon = gunungan()
    debog = svg(120, 60, '<path d="M0 0H120V60H0z" fill="#241108"/><path d="M0 0H120" stroke="#e9a33d" stroke-width="5"/><path d="M0 12H120" stroke="#7a4517" stroke-width="2"/><g fill="#e9a33d"><path d="M10 26 20 16 30 26 20 36zM50 26 60 16 70 26 60 36zM90 26 100 16 110 26 100 36z"/><circle cx="0" cy="26" r="3"/><circle cx="40" cy="26" r="3"/><circle cx="80" cy="26" r="3"/><circle cx="120" cy="26" r="3"/></g>')
    css = huruf('Cormorant Und', 'cormorant') + f""":root{{--bg:#fbeed3}}
body{{--tx:#2e1509;--ak:#9a4d12;--tb:#7a3a0d;--fj:'Cormorant Und',serif;--fn:'Cormorant Und',serif;--fnw:600;--fjw:600;--fnk:1.12;--fjk:1.14;--fnl:1;--stx:#ffe3ad;--htx:#2a1006;--kelir:radial-gradient(75% 46% at 50% 34%,#fff0b8 0,#ffd071 34%,#ee9836 66%,#a34e17 100%);--sampul:var(--kelir);--hero:radial-gradient(85% 52% at 50% 44%,#fff0b8 0,#ffd071 38%,#ee9836 70%,#a34e17 100%);--sb:#e9a33d;--sbt:#241108;--lama:2400;--kayon:{uri(kayon)}}}
.sampul{{align-items:end}}
.o1{{inset:auto 0 0;height:46%;background:{uri(debog)} 50% 0/120px 60px repeat-x,linear-gradient(#241108,#160a04);transition:transform 1.600s .5s cubic-bezier(.6,0,.3,1)}}
.o2{{left:50%;bottom:44%;width:min(27vh,60vw);aspect-ratio:1/2;margin-left:calc(min(27vh,60vw)/-2);background:var(--kayon) 50% 100%/contain no-repeat;transform-origin:50% 100%;transition:transform 2.300s cubic-bezier(.5,0,.3,1);animation:napas 4s ease-in-out infinite alternate}}
.o2{{height:54vh;width:27vh;margin-left:-13.500vh}}
@keyframes napas{{from{{rotate:-1deg}}to{{rotate:1.200deg}}}}
.o3{{inset:0 0 44%;background:radial-gradient(50% 50% at 50% 55%,rgba(255,250,215,.75),rgba(255,240,184,0));animation:blencong 2.600s ease-in-out infinite alternate}}
@keyframes blencong{{from{{opacity:.55}}to{{opacity:1}}}}
.membuka .o1{{transform:translateY(105%)}}
.membuka .o2{{transform:translate(95vw,-22vh) rotate(24deg)}}
.sampul-isi{{padding:0 0 max(2rem,4.500vh)}}
.sampul .nama{{--uk:clamp(2.200rem,5.400vh,3.400rem);margin:.15em 0 .2em}}
.sampul .nama.dua span,.sampul .nama.dua i{{display:inline;font-size:1em}}
.sampul .nama.dua i{{font-size:.8em;margin:0 .18em}}
.sampul .nama.sedang{{--pj:.74}}
.s-tamu{{margin-top:.9rem}}
.buka{{margin-top:1rem}}
@media (max-height:700px){{.o1{{height:54%}}.o2{{bottom:52%;height:44vh;width:22vh;margin-left:-11vh}}.o3{{inset:0 0 52%}}.sampul-isi{{padding-bottom:1.500rem}}.s-tamu{{margin-top:.6rem}}}}
.h1{{inset:auto 0 0;height:74px;background:{uri(debog)} 50% 0/120px 60px repeat-x,linear-gradient(#241108,#160a04);z-index:2}}
.h2,.h3{{bottom:62px;height:44vh;width:22vh;background:var(--kayon) 50% 100%/contain no-repeat;transform-origin:50% 100%}}
.h2{{left:-11vh;transform:rotate(-5deg)}}
.h3{{right:-11vh;transform:rotate(5deg)}}
.h4{{inset:0;background:radial-gradient(40% 34% at 50% 44%,rgba(255,250,215,.8),rgba(255,240,184,0));animation:blencong 2.600s ease-in-out infinite alternate}}
.hero-isi{{padding-bottom:20vh}}
.b-dua:before,.b-satu:before,.b-tutup:before{{content:"";display:block;width:58px;height:116px;margin:-.5rem auto 1.800rem;background:{uri(gunungan('#7a3a0d', '#fbeed3'))} 50%/contain no-repeat}}
.b-acara,.b-kado{{--garis:rgba(255,210,122,.4);--ak:#e9a33d;--tb:#e9a33d;--tbt:#241108;background:#2a1409;color:#ffe9c2}}
.b-acara h2,.b-acara h3,.b-kado h2,.b-acara .tanggal b{{color:#f7bd5c}}
.kaki{{--kbg:#1d0d06;--ktx:#ffe3ad}}
@media (min-width:900px){{.h2{{left:2vw}}.h3{{right:2vw}}}}
"""
    css = re.sub(r'(\.\d)00(?=(rem|s|vh|deg))', r'\1', css)
    daftar('gunungan', 'Gunungan', css, musik='gamelan', untuk=('nikah', 'lamaran', 'khitan', 'syukuran', 'acara', 'reuni'), wt='#241108', ket='Kayon di depan kelir')



# ---------------------------------------------------------------- amplop: tutupnya terangkat, segelnya lepas
def ranting(w=200, h=300, c='#6f8a73'):
    """Ranting eukaliptus berdaun bundar, bergaris tipis."""
    o, pts = '', []
    for i in range(61):
        u = i / 60
        pts.append((16 + 118 * u ** 1.5, h - 6 - u * (h - 34)))
    o += '<path d="M' + ' '.join(f'{f(x)} {f(y)}' for x, y in pts) + f'" fill="none" stroke="{c}" stroke-width="1.5"/>'
    for i in range(9):
        x, y = pts[8 + i * 6]
        s = 1.28 - i * .095
        a = 14 + i * 3.4
        for sx in ((1, -1) if i < 8 else (0,)):
            o += f'<g transform="translate({f(x)} {f(y)}) rotate({f(a + sx * (66 - i * 2))}) scale({s:.2f})"><path d="M0 0V-9C-17-12-22-34 0-44 22-34 17-12 0-9" fill="{c}" fill-opacity="{".2" if sx > 0 else ".09"}" stroke="{c}" stroke-width="1.4"/><path d="M0-9V-32" stroke="{c}" stroke-width=".8"/></g>'
    return svg(w, h, o)


def buat_amplop():
    badan = svg(400, 400, '<path d="M0 0 200 176 400 0V400H0z" fill="#8ea58f"/><path d="M0 400 172 152Q200 128 228 152L400 400z" fill="#9db39d"/><path d="M0 400 172 152Q200 128 228 152L400 400" fill="none" stroke="#7d957f" stroke-width="1.5"/>', 'preserveAspectRatio="none"')
    tutup = svg(400, 200, '<path d="M0 0H400L216 182Q200 196 184 182z" fill="#a9bda9"/><path d="M0 0 184 182Q200 196 216 182L400 0" fill="none" stroke="#7d957f" stroke-width="1.5"/>', 'preserveAspectRatio="none"')
    segel = svg(104, 104, '<path d="M52 4c10-2 14 6 23 7s13 8 15 16 9 13 8 23-7 14-9 23-9 13-18 15-14 11-24 10-14-7-23-10-14-8-16-17-9-13-7-23 7-14 9-22 8-14 17-15 15-6 25-7z" fill="#a8323a"/><circle cx="52" cy="52" r="33" fill="#94262f"/><circle cx="52" cy="52" r="33" fill="none" stroke="#c4525a" stroke-width="2.5"/>'
                '<path d="M52 68C38 58 33 50 37 42c4-7 12-6 15 1 3-7 11-8 15-1 4 8-1 16-15 26z" fill="none" stroke="#e58d93" stroke-width="3.200" stroke-linejoin="round"/>'.replace('.200', '.2'))
    css = f""":root{{--bg:#fff}}
body{{--tx:#2b352d;--ak:#5d7a62;--tb:#4d6852;--fj:'Great Vibes',cursive;--fn:'Great Vibes',cursive;--fnk:1.16;--fjk:1.2;--fjs:0;--fns:0;--fnl:1.1;--fa:Hanken;--faw:400;--sampul:#eef2ec;--stx:#22301f;--sb:#22301f;--sbt:#fff;--rt:99px;--rf:99px;--tabur:kelopak #cfdccd #e6ece4 #b7c9b8;--lama:2500;--ranting:{uri(ranting())}}}
.o1{{inset:0;background:{uri(badan)} 0 0/100% 100%;transition:transform 1.3s 1.05s cubic-bezier(.6,0,.3,1);z-index:2}}
.o2{{left:0;right:0;top:0;height:50%;background:{uri(tutup)} 0 0/100% 100%;transform-origin:50% 0;transition:transform 1.1s .25s cubic-bezier(.5,0,.3,1),opacity .2s 1.2s;z-index:3;filter:drop-shadow(0 5px 7px rgba(30,50,34,.28))}}
.o3{{left:50%;top:50%;width:104px;height:104px;margin:-66px 0 0 -52px;background:{uri(segel)};transition:transform .6s,opacity .5s;z-index:4;filter:drop-shadow(0 4px 5px rgba(40,10,14,.35))}}
.sampul{{align-items:end}}
.sampul-isi{{padding-bottom:7.500vh}}
.sampul .s-jenis,.sampul .s-tgl{{display:none}}
.sampul .nama{{--uk:2.500rem;margin:0}}
.sampul .nama.dua span,.sampul .nama.dua i{{display:inline;font-size:1em}}
.sampul .nama.dua i{{margin:0 .1em}}
.s-tamu{{margin-top:.5rem}}
.sampul .nama.sedang{{--pj:.8}}
@media (max-height:700px){{.sampul-isi{{padding-bottom:1.500rem}}.sampul .nama{{--uk:2.100rem}}.o3{{scale:.8;margin-top:-86px}}.s-tamu{{margin-top:.2rem}}.buka{{margin-top:.8rem}}}}
.membuka .o3{{transform:translateY(40px) rotate(24deg) scale(.7);opacity:0}}
.membuka .o2{{transform:rotateX(-178deg);opacity:0}}
.membuka .o1{{transform:translateY(104%)}}
.h1,.h2,.h3,.h4{{width:200px;height:300px;background:var(--ranting)}}
.h1,.h2{{bottom:-70px}}
.h1{{left:-44px}}
.h2{{right:-44px;transform:scaleX(-1)}}
.h3,.h4{{top:-84px}}
.h3{{left:-44px;transform:scaleY(-1)}}
.h4{{right:-44px;transform:scale(-1)}}
@media (max-height:760px){{.h1,.h2,.h3,.h4{{zoom:.76}}}}
.b-salam,.b-acara,.b-kado{{background:#f0f4ef}}
.b-dua:before,.b-satu:before{{content:"";display:block;height:0}}
.b-dua,.b-satu,.b-kutip{{padding-block:4.200rem}}
.b-tutup:before{{content:"";display:block;width:100px;height:150px;margin:-1rem auto 1rem;background:var(--ranting) 50%/contain no-repeat;transform:rotate(-22deg)}}
.kaki{{--kbg:#4d6852;--ktx:#fff}}
"""
    css = re.sub(r'(\.\d)00(?=(rem|s|vh|deg))', r'\1', css)
    daftar('amplop', 'Amplop', css, musik='kanon', untuk=('nikah', 'lamaran', 'ultah', 'aqiqah', 'syukuran', 'reuni', 'acara'), wt='#8ea58f', ket='Eukaliptus dan segel lilin')


# ---------------------------------------------------------------- kebun: kembang sepatu, kamboja, dan daun lebar
def helai(p, l, a, x=0, y=0, c='#1d7a50'):
    return f'<path transform="translate({f(x)} {f(y)}) rotate({f(a)})" d="M0 0C{f(l*.55)}{f(-p*.18)} {f(l*.62)}{f(-p*.7)} 0{f(-p)} {f(-l*.62)}{f(-p*.7)} {f(-l*.55)}{f(-p*.18)} 0 0z" fill="{c}"/>'


def monstera(s, x, y, r, c, t):
    o = helai(118, 66, 0, c=c)
    for i, (p, l, a, yy) in enumerate(((60, 24, 128, -12), (74, 26, 100, -22), (78, 26, 76, -38), (72, 25, 56, -56), (58, 22, 38, -74))):
        o += helai(p, l, a, 0, yy, c) + helai(p, l, -a, 0, yy, c)
    o += f'<path d="M0 34C2 0 0-60 0-112M0-22 46-34M0-22-46-34M0-40 48-62M0-40-48-62M0-60 38-92M0-60-38-92M0-10 40-2M0-10-40-2" fill="none" stroke="{t}" stroke-width="2.600" stroke-linecap="round"/>'.replace('.600', '.6')
    return f'<g transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'


def palem(s, x, y, r, c, n=17, p=150):
    o = f'<path d="M0 0Q14 {-p*.5} 0 {-p}" fill="none" stroke="{c}" stroke-width="4"/>'
    for i in range(n):
        u = (i + 1) / n
        q = 1 - (1 - u) ** 2 * .25
        l = 74 * math.sin(math.pi * (.16 + u * .72)) + 12
        o += helai(l, 11, 74 - u * 46, 14 * math.sin(u * 3.1) * .5, -p * u * q, c) + helai(l, 11, -74 + u * 46, 14 * math.sin(u * 3.1) * .5, -p * u * q, c)
    return f'<g transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'


def sepatu(s, x, y, r, c='#e2304f', c2='#a81635', c3='#ff6b80'):
    p = 'M0 0C-12-12-38-30-34-58-30-76-12-72-4-78 8-82 28-74 33-58 38-34 14-14 0 0z'
    k = ''.join(f'<g transform="rotate({a})"><path d="{p}" fill="{c}" stroke="{c2}" stroke-width="1.6"/><path d="M0-8C-4-26-10-42-14-58M0-8C2-28 4-44 4-64M0-8C6-24 14-38 20-52" fill="none" stroke="{c3}" stroke-width="2.200" stroke-linecap="round"/></g>' for a in range(0, 360, 72)).replace('.200', '.2')
    ts = ''.join(f'<circle cx="{f(9 + i * 4.2 + (3 if j else -3))}" cy="{f(-22 - i * 8.5 + (-2 if j else 3))}" r="3"/>' for i in range(3, 6) for j in (0, 1))
    return f'<g transform="translate({x} {y}) rotate({r}) scale({s})">{k}<circle r="13" fill="{c2}"/><path d="M0 0C4-20 14-44 28-66" fill="none" stroke="#ffd9a0" stroke-width="5" stroke-linecap="round"/><g fill="#ffc53d">{ts}<circle cx="29" cy="-68" r="4"/></g></g>'


def kamboja(s, x, y, r, gid='kb'):
    p = 'M0 0C-19-10-27-42-6-60 14-66 27-34 0 0z'
    return f'<g transform="translate({x} {y}) rotate({r}) scale({s})">' + ''.join(f'<path d="{p}" transform="rotate({a})" fill="url(#{gid})" stroke="#f0d9c8" stroke-width="1"/>' for a in range(0, 360, 72)) + '</g>'


def buat_kebun():
    g = '<defs><radialGradient id="kb" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="60"><stop offset="0" stop-color="#ffb81c"/><stop offset=".34" stop-color="#ffe27a"/><stop offset=".62" stop-color="#fff"/></radialGradient></defs>'
    h1, h2, h3, h4 = '#0f5138', '#1d7a50', '#3d9a5b', '#7fc36c'
    bawah = svg(330, 360, g + palem(1.25, 40, 330, 14, h3) + palem(1.2, 90, 352, 52, h2) + monstera(1.24, 34, 250, -6, h1, h3) + monstera(1.1, 176, 330, 46, h1, h3) + monstera(.86, 108, 290, 20, h2, h4)
                + sepatu(.92, 92, 268, -12) + sepatu(.66, 30, 196, -40, '#ff7a3d', '#c8461a', '#ffab7a') + kamboja(.62, 176, 306, 10) + kamboja(.52, 148, 338, 40) + kamboja(.44, 60, 334, 0) + sepatu(.5, 238, 340, 30, '#ff7a3d', '#c8461a', '#ffab7a'))
    atas = svg(300, 260, g + palem(1.1, 26, 20, 150, h3) + palem(1, 80, 6, 118, h2) + monstera(1, 30, 34, 162, h1, h3) + monstera(.86, 120, 18, 124, h1, h3) + kamboja(.58, 52, 56, 0) + kamboja(.5, 104, 40, 30) + sepatu(.52, 22, 108, 170))
    kecil = svg(210, 92, g + monstera(.5, 66, 60, -62, h1, h3) + monstera(.5, 144, 60, 62, h1, h3) + palem(.42, 80, 56, -88, h3) + palem(.42, 130, 56, 88, h3) + sepatu(.4, 105, 52, 0) + kamboja(.36, 68, 60, 0) + kamboja(.36, 142, 60, 30))
    css = huruf('Yellowtail Und', 'yellowtail') + f""":root{{--bg:#fff6f5}}
body{{--tx:#15382a;--ak:#c81f44;--tb:#c81f44;--fj:'Yellowtail Und',cursive;--fn:'Yellowtail Und',cursive;--fnk:1.08;--fjk:1.1;--fjs:0;--fns:0;--fnl:1.06;--fa:Hanken;--faw:600;--sampul:#fbc4c8;--hero:#fbc4c8;--stx:#123626;--htx:#123626;--sb:#0f5138;--sbt:#fff;--rt:99px;--rf:1.4rem;--tabur:kelopak #ffffff #ffe9a8 #e2304f;--bw:{uri(bawah)};--at:{uri(atas)}}}
.o1,.o2,.h1,.h2{{bottom:-22px;width:330px;height:360px;background:var(--bw);transform-origin:0 100%}}
.o1,.h1{{left:-44px}}
.o2,.h2{{right:-44px;scale:-1 1;transform-origin:50% 100%}}
.o3,.o4,.h3,.h4{{top:-24px;width:300px;height:260px;background:var(--at);transform-origin:0 0}}
.o3,.h3{{left:-34px}}
.o4,.h4{{right:-34px;scale:-1 1;transform-origin:50% 0}}
.o1,.o2,.o3,.o4{{transition:transform 2s cubic-bezier(.5,0,.2,1)}}
.sampul-isi{{padding-bottom:9vh}}
@media (max-height:700px),(max-width:350px){{.o1,.o2,.o3,.o4{{zoom:.78}}}}
.membuka .o1,.membuka .o2,.h1,.h2{{transform:translate(-64px,74px) rotate(-10deg)}}
.membuka .o3,.membuka .o4,.h3,.h4{{transform:translate(-58px,-46px) rotate(8deg)}}
.b-dua:before,.b-satu:before,.b-tutup:before,.b-cerita:before{{content:"";display:block;width:210px;height:92px;margin:-1.5rem auto 1.4rem;background:{uri(kecil)}}}
.b-acara,.b-kado{{--garis:rgba(255,255,255,.34);--ak:#ffd05a;--tb:#ffd05a;--tbt:#15382a;background:#0f5138;color:#fff}}
.b-acara h2,.b-acara h3,.b-kado h2{{color:#ffd05a}}
.kaki{{--kbg:#c81f44;--ktx:#fff}}
@media (min-width:900px){{.h1,.h2,.h3,.h4{{transform:none}}}}
"""
    daftar('kebun', 'Kebun tropis', css, musik='kanon', untuk=('nikah', 'lamaran', 'ultah', 'syukuran', 'reuni', 'acara'), wt='#fbc4c8', ket='Kembang sepatu dan kamboja')


# ---------------------------------------------------------------- malam: bulan sabit, lampion, dan kampung
def lampion(w, h, tali, c='#ffb347'):
    k = w / 2
    b = h * .62
    y = tali
    return (f'<path d="M{k} 0V{y}" stroke="#d9b45a" stroke-width="1.5"/><circle cx="{k}" cy="{f(y + h*.45)}" r="{f(w*.95)}" fill="url(#pj)"/>'
            f'<path d="M{f(k-w*.16)} {y}h{f(w*.32)}l{f(w*.16)} {f(h*.12)}h{f(-w*.64)}z" fill="#d9b45a"/><path d="M{f(k-w*.3)} {f(y+h*.12)}h{f(w*.6)}C{f(k+w*.62)} {f(y+h*.34)} {f(k+w*.5)} {f(y+h*.62)} {f(k+w*.24)} {f(y+h*.8)}H{f(k-w*.24)}C{f(k-w*.5)} {f(y+h*.62)} {f(k-w*.62)} {f(y+h*.34)} {f(k-w*.3)} {f(y+h*.12)}z" fill="{c}"/>'
            f'<g fill="none" stroke="#8a4b16" stroke-width="2"><path d="M{k} {f(y+h*.12)}V{f(y+h*.8)}M{f(k-w*.3)} {f(y+h*.12)}C{f(k-w*.34)} {f(y+h*.4)} {f(k-w*.26)} {f(y+h*.6)} {f(k-w*.1)} {f(y+h*.8)}M{f(k+w*.3)} {f(y+h*.12)}C{f(k+w*.34)} {f(y+h*.4)} {f(k+w*.26)} {f(y+h*.6)} {f(k+w*.1)} {f(y+h*.8)}M{f(k-w*.42)} {f(y+h*.4)}H{f(k+w*.42)}"/></g>'
            f'<path d="M{f(k-w*.28)} {f(y+h*.8)}h{f(w*.56)}v{f(h*.07)}h{f(-w*.56)}z" fill="#d9b45a"/><path d="M{k} {f(y+h*.87)}v{f(h*.2)}" stroke="#d9b45a" stroke-width="3"/><path d="M{f(k-3)} {f(y+h*1.05)}h6l3 {f(h*.2)}h-12z" fill="#e2563a"/>')


def buat_malam():
    import random
    r = random.Random(7)
    pj = '<defs><radialGradient id="pj"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs>'
    bin_ = svg(260, 260, ''.join(f'<circle cx="{r.randint(2, 258)}" cy="{r.randint(2, 258)}" r="{r.choice((.8, 1, 1.3, 1.8))}" fill="#fff" fill-opacity="{r.choice((.35, .6, .9))}"/>' for _ in range(38)))
    bulan = svg(220, 220, '<defs><radialGradient id="b"><stop offset="0" stop-color="#c9b8ff" stop-opacity=".3"/><stop offset=".55" stop-color="#c9b8ff" stop-opacity=".16"/><stop offset="1" stop-color="#c9b8ff" stop-opacity="0"/></radialGradient></defs><circle cx="110" cy="110" r="110" fill="url(#b)"/><path d="M128 44A68 68 0 1 0 176 132 56 56 0 1 1 128 44z" fill="#ffe9a6"/>')

    def kubah(x, y, w, c):
        return f'<path d="M{x} {y}C{x-w*.62} {y-w*.2} {x-w*.6} {y-w*.72} {x} {y-w*1.16} {x+w*.6} {y-w*.72} {x+w*.62} {y-w*.2} {x} {y}z" fill="{c}"/><path d="M{x} {y-w*1.1}v{-w*.34}" stroke="{c}" stroke-width="2.5"/><circle cx="{x}" cy="{y-w*1.5}" r="{w*.07}" fill="{c}"/>'

    def menara(x, y, t, c):
        return f'<path d="M{x-9} 260V{y+t*.3}h18V260z" fill="{c}"/><path d="M{x-14} {y+t*.3}h28l-4-8h-20z" fill="{c}"/><path d="M{x-7} {y+t*.3-8}V{y+t*.1}h14V{y+t*.3-8}z" fill="{c}"/>' + kubah(x, y + t * .12, 20, c)

    def jendela(x, y, w=10, h=16):
        return f'<path d="M{x} {y+h}V{y+5}Q{x+w/2} {y-5} {x+w} {y+5}V{y+h}z" fill="#ffc766"/>'
    a, b_ = '#141a4c', '#0a0e30'
    kota = svg(860, 260, f'<g>{menara(312, 44, 120, a)}<path d="M352 260V150h156v110z" fill="{a}"/><path d="M366 150h128l-10-12H376z" fill="{a}"/>{kubah(430, 142, 82, a)}{kubah(370, 154, 24, a)}{kubah(490, 154, 24, a)}{menara(548, 44, 120, a)}{menara(70, 84, 110, a)}{menara(792, 84, 110, a)}</g>'
               + ''.join(jendela(x, y, 12, 20) for x, y in ((374, 174), (402, 174), (446, 174), (474, 174)))
               + f'<path d="M0 260V206l34-26 34 26v-8l46-34 46 34v20l38-28 40 28v-8l38-30 38 30v16l32-22 32 22v8h64v-8l32-22 32 22v-16l38-30 38 30v8l40-28 38 28v-20l46-34 46 34v8l34-26 24 18V260z" fill="{b_}"/>'
               + ''.join(f'<path d="M{x} {y}h12v14h-12z" fill="#ffc766"/>' for x, y in ((28, 218), (102, 200), (126, 200), (192, 224), (270, 206), (346, 228), (502, 228), (578, 206), (658, 224), (730, 200), (754, 200), (822, 218)))
               + ''.join(f'<path d="M{x} 260c-4-26 0-52 6-64M{x+6} 196c-16-10-30-4-34 4M{x+6} 196c14-12 30-8 34 2M{x+6} 196c-6-16-20-20-30-14M{x+6} 196c8-16 20-18 28-12" fill="none" stroke="{b_}" stroke-width="5" stroke-linecap="round"/>' for x in (22, 236, 612, 826)))
    l1 = svg(190, 330, pj + lampion(58, 92, 180)[:0] + f'<g transform="translate(20 0)">{lampion(64, 104, 150)}</g><g transform="translate(108 0)">{lampion(46, 76, 60, "#ff8f6b")}</g>')
    l2 = svg(190, 330, pj + f'<g transform="translate(16 0)">{lampion(48, 78, 78, "#8fe0c8")}</g><g transform="translate(92 0)">{lampion(66, 106, 172)}</g>')
    css = huruf('Amiri Und', 'amiri') + f""":root{{--bg:#f4f3fb}}
body{{--tx:#1b1f4e;--ak:#6a4bb0;--tb:#3a2f8f;--fj:'Amiri Und',serif;--fn:'Amiri Und',serif;--fnk:1;--fjk:1.06;--fnl:1.12;--sampul:linear-gradient(#0b1038,#1d2466 46%,#4b3f94 78%,#b0648a);--hero:linear-gradient(#0b1038,#1d2466 52%,#4b3f94 84%,#8a5594);--stx:#fff7de;--htx:#fff7de;--dan:#ffd27a;--sb:#ffd27a;--sbt:#1b1f4e;--rt:.7rem;--lama:2300;--bin:{uri(bin_)};--kota:{uri(kota)};--bulan:{uri(bulan)};--l1:{uri(l1)};--l2:{uri(l2)}}}
.o1,.h1{{inset:0;background:var(--bin);-webkit-mask:linear-gradient(#000 55%,transparent 88%);mask:linear-gradient(#000 55%,transparent 88%)}}
.o2{{left:0;right:0;bottom:-2px;height:min(30vh,260px);background:var(--kota) 50% 100%/auto 100% repeat-x;transition:transform 2.1s cubic-bezier(.5,0,.2,1)}}
.o3{{left:50%;top:3vh;width:200px;height:200px;margin-left:-100px;background:var(--bulan) 0 0/100%;transition:transform 2.1s cubic-bezier(.5,0,.2,1)}}
.o4,.o5,.h4,.h5{{top:0;width:190px;height:330px;transform-origin:50% 0;animation:goyang 5s ease-in-out infinite alternate}}
@keyframes goyang{{from{{rotate:-1.2deg}}to{{rotate:1.4deg}}}}
.o4,.h4{{left:-50px;background:var(--l1)}}
.o5,.h5{{right:-50px;background:var(--l2);animation-delay:-2s}}
.o4,.o5{{transform:translateY(-96%);transition:transform 1.9s .2s cubic-bezier(.2,.9,.3,1.12)}}
.sampul-isi{{padding:19vh 0 10vh}}
.membuka .o2{{transform:translateY(16%)}}
.membuka .o3{{transform:translateY(-1vh) scale(.72)}}
.membuka .o4,.membuka .o5{{transform:none}}
.h2{{left:0;right:0;bottom:-2px;height:min(30vh,260px);background:var(--kota) 50% 100%/auto 100% repeat-x;transform:translateY(16%)}}
.h3{{left:50%;top:3vh;width:200px;height:200px;margin-left:-100px;background:var(--bulan) 0 0/100%;transform:translateY(-1vh) scale(.72)}}
.hero-isi{{padding-top:15vh}}
.b-acara,.b-kado{{--garis:rgba(255,247,222,.3);--ak:#ffd27a;--tb:#ffd27a;--tbt:#1b1f4e;background:var(--bin),#141a4c;color:#fff7de}}
.b-acara h2,.b-acara h3,.b-kado h2,.b-acara .tanggal b{{color:#ffd27a}}
.kaki{{--kbg:#0b1038;--ktx:#fff7de}}
"""
    daftar('malam', 'Malam lampion', css, musik='gambus', untuk=('bukber', 'halal', 'pengajian', 'khitan', 'nikah', 'syukuran', 'aqiqah'), wt='#1d2466', ket='Bulan sabit dan lampion')



# ---------------------------------------------------------------- lengkung: pintu ukir berkisi bintang
def bintang8(cx, cy, R, r=.765):
    return 'M' + ' '.join(f'{f(cx + (R if i % 2 == 0 else R * r) * math.sin(i * math.pi / 8))} {f(cy - (R if i % 2 == 0 else R * r) * math.cos(i * math.pi / 8))}' for i in range(16)) + 'z'


def kisi(u, isi, garis, dalam, tebal=2.0):
    """Ubin bintang dan salib: ujung bintang bertemu di tepi ubin."""
    m = u / 2
    return f'<path d="{bintang8(m, m, m)}" fill="{isi}" stroke="{garis}" stroke-width="{tebal}"/><path d="{bintang8(m, m, m*.56)}" fill="{dalam}" stroke="{garis}" stroke-width="{tebal*.7:.1f}"/><circle cx="{m}" cy="{m}" r="{f(m*.14)}" fill="{garis}"/>'


def buat_lengkung():
    kt, gl, em, kl = '#0f6b66', '#0a4f4c', '#e6bf5e', '#148079'
    ubin = svg(64, 64, f'<rect width="64" height="64" fill="{gl}"/>' + kisi(64, kt, em, kl, 1.6))
    pt = f'<defs><pattern id="k" width="64" height="64" patternUnits="userSpaceOnUse" x="8"><rect width="64" height="64" fill="{gl}"/>{kisi(64, kt, em, kl, 1.6)}</pattern></defs>'
    lk = 'M40 320V206C40 128 146 104 240 30 334 104 440 128 440 206V320'
    atas = svg(480, 320, pt + f'<path d="M0 0H480V320H440V206C440 128 334 104 240 30 146 104 40 128 40 206V320H0z" fill="url(#k)"/><path d="{lk}" fill="none" stroke="#073b39" stroke-width="13"/><path d="{lk}" fill="none" stroke="{em}" stroke-width="7"/><path d="{lk}" fill="none" stroke="#fff3cf" stroke-width="1.6"/>')
    tiang = svg(480, 64, pt + f'<path d="M0 0H40V64H0zM440 0H480V64H440z" fill="url(#k)"/><path d="M40 0V64M440 0V64" stroke="#073b39" stroke-width="13"/><path d="M40 0V64M440 0V64" stroke="{em}" stroke-width="7"/><path d="M40 0V64M440 0V64" stroke="#fff3cf" stroke-width="1.6"/>')
    k1, k2, k3 = '#6d3a1b', '#8a4d26', '#4a2510'
    daun = svg(48, 48, f'<rect width="48" height="48" fill="{k3}"/>' + kisi(48, k1, '#c98f4c', k2, 1.4))
    css = huruf('Playfair Und', 'playfair') + f""":root{{--bg:#f3faf7}}
body{{--tx:#0c3a38;--ak:#a87314;--tb:#0f6b66;--fj:'Playfair Und',serif;--fn:'Playfair Und',serif;--fnw:700;--fjw:700;--fnk:.86;--fjk:.92;--fnl:1.08;--sampul:#0a4f4c;--hero:#0a4f4c;--stx:#0c3a38;--dan:#a87314;--sb:#0f6b66;--rt:.35rem;--rf:50% 50% 0 0/40% 40% 0 0;--lama:2500;--pw:min(100vw,30rem);--ubin:{uri(ubin)};--atas:{uri(atas)};--tiang:{uri(tiang)};--daun:{uri(daun)}}}
.sampul:before{{content:"";position:absolute;inset:0;background:radial-gradient(60% 50% at 50% 60%,#fffbe9,#cfeee4 70%,#8fd0c4)}}
.o1,.o2{{top:0;bottom:0;width:calc(var(--pw)/2);border:14px solid #5a2e14;border-top:0;background:linear-gradient(90deg,rgba(0,0,0,.35),rgba(255,255,255,.07) 30%,rgba(0,0,0,.18)),var(--daun) 0 0/48px 48px;box-shadow:inset 0 0 0 3px #c98f4c,inset 0 0 26px rgba(0,0,0,.55);transition:transform 2.200s .15s cubic-bezier(.55,0,.25,1);backface-visibility:visible}}
.o1{{left:calc(50% - var(--pw)/2);transform-origin:0 50%}}
.o2{{right:calc(50% - var(--pw)/2);transform-origin:100% 50%}}
.o3,.h3{{top:0;bottom:0;left:calc(50% - var(--pw)/2);width:var(--pw);background:var(--atas) 0 0/100% auto no-repeat,var(--tiang) 0 calc(var(--pw)*.6666 - 1px)/100% auto repeat-y;background-repeat:no-repeat,repeat-y;z-index:2;filter:drop-shadow(0 6px 10px rgba(0,30,28,.35))}}
.o3,.h3{{background:var(--atas) 0 0/100% auto no-repeat}}
.o3:after,.h3:after{{content:"";position:absolute;left:0;right:0;top:calc(var(--pw)*.6666 - 1px);bottom:0;background:var(--tiang) 0 0/100% auto repeat-y}}
.o4,.h4{{top:0;bottom:0;left:0;width:calc(50% - var(--pw)/2 + 1px);background:var(--ubin) 100% 0/64px;background-repeat:repeat;z-index:2}}
.o5,.h5{{top:0;bottom:0;right:0;width:calc(50% - var(--pw)/2 + 1px);background:var(--ubin) 0 0/64px;background-repeat:repeat;z-index:2}}
.membuka .o1{{transform:rotateY(-104deg)}}
.membuka .o2{{transform:rotateY(104deg)}}
.sampul-isi{{width:min(68vw,18.500rem);margin-top:9vh;padding:3.400rem 1.100rem 1.600rem;border-radius:50% 50% .4rem .4rem/22% 22% .4rem .4rem;background:#f3faf7;box-shadow:0 0 0 3px #e6bf5e,0 0 0 10px #f3faf7,0 0 0 12px #0a4f4c,0 26px 40px -6px rgba(0,0,0,.6)}}
.sampul .nama{{--uk:clamp(2.400rem,11vw,3.500rem)}}
.s-tamu{{margin-top:1.200rem}}
.buka{{margin-top:1.100rem}}
.hero:before{{content:"";position:absolute;inset:0;background:radial-gradient(60% 50% at 50% 60%,#fffbe9,#cfeee4 70%,#8fd0c4)}}
.hero{{--htx:#0c3a38}}
.hero-isi{{width:min(66vw,18rem);padding-top:16vh}}
.hero .nama{{--uk:clamp(2.600rem,12vw,4.200rem)}}
.b-dua:before,.b-satu:before,.b-tutup:before,.b-cerita:before{{content:"";display:block;width:64px;height:64px;margin:-1.200rem auto 1.500rem;background:{uri(svg(64, 64, kisi(64, kt, em, kl, 1.6)))}}}
.b-acara,.b-kado{{--garis:rgba(255,255,255,.34);--ak:#f0cd74;--tb:#f0cd74;--tbt:#0c3a38;background:#0a4f4c;color:#fff}}
.b-acara:before{{content:"";position:absolute;left:0;right:0;top:0;height:32px;max-width:none;background:var(--ubin) 50% 0/64px}}
.b-acara:after{{content:"";position:absolute;left:0;right:0;bottom:0;height:32px;max-width:none;background:var(--ubin) 50% 100%/64px}}
.b-acara{{padding-block:5.600rem}}
.b-acara h2,.b-acara h3,.b-kado h2,.b-acara .tanggal b{{color:#f0cd74}}
.kaki{{--kbg:#073b39;--ktx:#fff}}
"""
    css = re.sub(r'(\.\d)00(?=(rem|s|vh|vw|deg))', r'\1', css)
    daftar('lengkung', 'Pintu ukir', css, musik='gambus', untuk=('nikah', 'khitan', 'pengajian', 'aqiqah', 'halal', 'bukber', 'syukuran', 'lamaran'), wt='#0f6b66', ket='Lengkung dan kisi bintang')


# ---------------------------------------------------------------- pesta: kado, balon, dan bendera kertas
def balon(x, y, s, c, t, tali=150):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M0 62C-8 90 10 110 0 {tali}" fill="none" stroke="#3b1145" stroke-width="1.6"/><path d="M0-58C36-58 48-28 44 0 40 30 16 54 0 56-16 54-40 30-44 0-48-28-36-58 0-58z" fill="{c}"/>'
            f'<path d="M-6 56h12l4 9h-20z" fill="{c}"/><path d="M-26-20C-24-34-16-42-6-44" fill="none" stroke="{t}" stroke-width="6" stroke-linecap="round"/></g>')


def bendera(w=420, h=110, c=('#ff3d7f', '#00a99d', '#fff', '#5b3df5', '#ff7a1a')):
    o, n = '', 10
    yy = lambda x: 10 + 50 * (1 - ((x - w / 2) / (w / 2)) ** 2)
    for i in range(n):
        x1, x2 = w * i / n + 3, w * (i + 1) / n - 3
        o += f'<path d="M{f(x1)} {f(yy(x1))}L{f(x2)} {f(yy(x2))} {f((x1+x2)/2)} {f((yy(x1)+yy(x2))/2+44)}z" fill="{c[i % len(c)]}"/>'
    return svg(w, h, o + f'<path d="M0 10Q{w/2} 110 {w} 10" fill="none" stroke="#3b1145" stroke-width="3"/>')


def buat_pesta():
    kotak = svg(260, 190, '<path d="M14 0H246V178Q246 190 234 190H26Q14 190 14 178z" fill="#ff3d7f"/><path d="M14 0H246V22H14z" fill="#c81f5c"/><path d="M106 0h48v190h-48z" fill="#00a99d"/><g fill="#fff" fill-opacity=".9"><circle cx="44" cy="58" r="8"/><circle cx="76" cy="104" r="8"/><circle cx="40" cy="146" r="8"/><circle cx="184" cy="56" r="8"/><circle cx="218" cy="100" r="8"/><circle cx="182" cy="146" r="8"/></g>')
    tutup = svg(290, 150, '<path d="M145 84C112 26 52 8 44 42 38 72 104 86 145 84z" fill="#00c2b3"/><path d="M145 84C178 26 238 8 246 42 252 72 186 86 145 84z" fill="#00c2b3"/><path d="M145 84C116 50 78 34 72 50 70 66 110 80 145 84zM145 84C174 50 212 34 218 50 220 66 180 80 145 84z" fill="#00857c"/><path d="M8 84H282Q290 84 290 92V140Q290 148 282 148H8Q0 148 0 140V92Q0 84 8 84z" fill="#ff5c95"/><path d="M118 84h54v64h-54z" fill="#00c2b3"/><path d="M128 66h34v26h-34z" rx="8" fill="#00a99d"/>')
    b1 = svg(150, 330, balon(52, 74, 1, '#5b3df5', '#a594ff', 250) + balon(104, 128, .84, '#ff3d7f', '#ffb0cb', 230))
    b2 = svg(150, 330, balon(98, 70, 1, '#00a99d', '#9ff0e8', 250) + balon(46, 130, .84, '#ff7a1a', '#ffd0a6', 230))
    bintik = svg(120, 120, '<g fill="#fff" fill-opacity=".55"><circle cx="20" cy="24" r="4"/><circle cx="82" cy="66" r="4"/><circle cx="40" cy="100" r="3"/></g><path d="M60 18l10 6M100 104l-6 10M14 70l10-4" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/>')
    css = huruf('Titan Und', 'titan') + f""":root{{--bg:#fff}}
body{{--tx:#3b1145;--ak:#d61c61;--tb:#d61c61;--fj:'Titan Und',sans-serif;--fn:'Titan Und',sans-serif;--fnk:.9;--fjk:.92;--fjs:0;--fns:0;--sampul:var(--bin) 0 0/120px,#ffcd2e;--hero:var(--bin) 0 0/120px,#ffcd2e;--stx:#3b1145;--htx:#3b1145;--sb:#3b1145;--sbt:#fff;--rt:99px;--rf:1.6rem;--tabur:konfeti #ff3d7f #00a99d #5b3df5 #ffffff #ff7a1a;--lama:2100;--bin:{uri(bintik)};--b1:{uri(b1)};--b2:{uri(b2)};--bend:{uri(bendera())}}}
.o1{{left:50%;bottom:-6px;width:260px;height:190px;margin-left:-130px;background:{uri(kotak)};transition:transform 1s 1s cubic-bezier(.6,0,.7,.4)}}
.o2{{left:50%;bottom:172px;width:290px;height:150px;margin-left:-145px;background:{uri(tutup)};transform-origin:90% 90%;transition:transform 1.4s cubic-bezier(.2,.8,.4,1),opacity .4s 1s}}
.o3,.h3{{left:0;right:0;top:0;height:110px;background:var(--bend) 50% 0 repeat-x}}
.sampul:not(.x) .o1,.sampul:not(.x) .o2{{animation:goyangkado 3.4s ease-in-out infinite}}
@keyframes goyangkado{{0%,86%,100%{{rotate:0deg}}89%,95%{{rotate:-1.6deg}}92%,98%{{rotate:1.6deg}}}}
.o4,.o5{{bottom:-340px;width:150px;height:330px;transition:transform 2s .3s cubic-bezier(.2,.7,.3,1)}}
.o4,.h1{{left:-14px;background:var(--b1)}}
.o5,.h2{{right:-14px;background:var(--b2)}}
.sampul{{align-items:start}}
.sampul-isi{{padding-top:max(7.6rem,15vh)}}
.sampul .nama{{--uk:clamp(2.3rem,11vw,3.4rem)}}
.s-tamu{{margin-top:1rem}}
.buka{{margin-top:1rem}}
@media (max-height:760px){{.h1,.h2{{zoom:.66}}.o1,.o2{{zoom:.72}}.sampul-isi{{padding-top:6.4rem}}}}
@media (max-height:640px){{.o1,.o2{{zoom:.5}}}}
.membuka .o1{{transform:translateY(120%)}}
.membuka .o2{{transform:translate(46vw,-58vh) rotate(64deg);opacity:0}}
.membuka .o4,.membuka .o5{{transform:translateY(-350px)}}
.h1,.h2{{bottom:-10px;width:150px;height:330px;animation:naik 4s ease-in-out infinite alternate}}
.h2{{animation-delay:-2s}}
@keyframes naik{{from{{translate:0 5px}}to{{translate:0 -9px}}}}
.hero-isi{{padding-bottom:13vh}}
.hero .nama{{color:#d61c61;text-shadow:0 4px 0 #fff}}
.b-acara,.b-kado{{--garis:rgba(255,255,255,.42);--ak:#ffcd2e;--tb:#ffcd2e;--tbt:#3b1145;background:#5b3df5;color:#fff}}
.b-acara h2,.b-acara h3,.b-kado h2,.b-acara .tanggal b{{color:#ffcd2e}}
.b-acara{{padding-top:7.6rem}}
.b-acara:before{{content:"";position:absolute;left:0;right:0;top:-4px;height:110px;max-width:none;background:var(--bend) 50% 0 repeat-x}}
.kaki{{--kbg:#3b1145;--ktx:#fff}}
"""
    daftar('pesta', 'Kado kejutan', css, musik='ultah', untuk=('ultah', 'reuni', 'acara', 'syukuran'), wt='#ffcd2e', ket='Balon dan konfeti')


# ---------------------------------------------------------------- antariksa: roket meluncur
def buat_antariksa():
    import random
    r = random.Random(3)
    bin_ = svg(360, 360, ''.join(f'<circle cx="{r.randint(2, 358)}" cy="{r.randint(2, 358)}" r="{r.choice((.9, 1.2, 1.7))}" fill="{r.choice(("#fff", "#fff", "#ffd84d", "#8fd3ff"))}" fill-opacity="{r.choice((.5, .8, 1))}"/>' for _ in range(36)) + '<path d="M22 60l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffd84d"/>')
    roket = svg(130, 240, '<path d="M34 128C10 142 4 170 6 196l30-16zM96 128c24 14 30 42 28 68l-30-16z" fill="#ff5a5f"/><path d="M65 4C98 34 106 82 100 128 97 154 92 172 86 186H44C38 172 33 154 30 128 24 82 32 34 65 4z" fill="#fff"/><path d="M65 4C82 20 92 40 97 62H33C38 40 48 20 65 4z" fill="#ff5a5f"/><path d="M44 186h42l-6 16H50z" fill="#5a5f9e"/><circle cx="65" cy="98" r="19" fill="#5a5f9e"/><circle cx="65" cy="98" r="13" fill="#8fd3ff"/><path d="M57 94c2-5 6-7 10-7" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M59 134h12v52H59z" fill="#ff5a5f"/><path d="M86 66C92 88 92 120 84 160" stroke="#d9dcf5" stroke-width="6" stroke-linecap="round" fill="none"/>')
    api = svg(80, 130, '<path d="M8 0H72C78 40 60 90 40 128 20 90 2 40 8 0z" fill="#ff8a1f"/><path d="M20 0H60C64 30 54 62 40 92 26 62 16 30 20 0z" fill="#ffd84d"/><path d="M30 0H50C52 18 48 36 40 54 32 36 28 18 30 0z" fill="#fff"/>')
    planet = svg(190, 150, '<circle cx="95" cy="75" r="50" fill="#ff9d5c"/><path d="M46 66C70 78 120 78 144 64M50 94c26 10 66 10 90-2" fill="none" stroke="#e0753a" stroke-width="7" stroke-linecap="round"/><path d="M48 58C20 74 2 92 8 102 18 116 78 104 128 78 168 58 190 38 184 28 178 20 158 24 140 32" fill="none" stroke="#ffd84d" stroke-width="8" stroke-linecap="round"/>')
    bulan = svg(900, 190, a='preserveAspectRatio="none"', isi='<path d="M0 190V70Q450-50 900 70V190z" fill="#b9b8ee"/><path d="M0 190V96Q450-20 900 96V190z" fill="#a5a4e2"/><g fill="#8d8cd2"><ellipse cx="300" cy="86" rx="34" ry="10"/><ellipse cx="560" cy="66" rx="24" ry="7"/><ellipse cx="640" cy="118" rx="44" ry="13"/><ellipse cx="410" cy="128" rx="28" ry="8"/><ellipse cx="180" cy="138" rx="40" ry="12"/><ellipse cx="760" cy="104" rx="26" ry="8"/></g>')
    alien = svg(120, 110, '<ellipse cx="60" cy="70" rx="56" ry="20" fill="#5fd0a5"/><path d="M30 62C30 30 44 16 60 16S90 30 90 62z" fill="#8fd3ff" fill-opacity=".85"/><circle cx="60" cy="46" r="15" fill="#7be08a"/><circle cx="54" cy="44" r="3.500" fill="#171a52"/><circle cx="66" cy="44" r="3.500" fill="#171a52"/><path d="M54 52q6 5 12 0" stroke="#171a52" stroke-width="2.500" fill="none" stroke-linecap="round"/><g fill="#ffd84d"><circle cx="24" cy="72" r="5"/><circle cx="60" cy="80" r="5"/><circle cx="96" cy="72" r="5"/></g>'.replace('.500', '.5'))
    css = huruf('Fredoka Und', 'fredoka') + f""":root{{--bg:#f3f4ff}}
body{{--tx:#171a52;--ak:#e0424a;--tb:#4a3fd0;--fj:'Fredoka Und',sans-serif;--fn:'Fredoka Und',sans-serif;--fnw:600;--fjw:600;--fnk:1.04;--fjk:1;--sampul:var(--bin),linear-gradient(#171a52,#2f2f94 70%,#5b4bc4);--hero:var(--sampul);--stx:#fff;--htx:#fff;--sb:#ffd84d;--sbt:#171a52;--rt:99px;--rf:50%;--tabur:bintang #ffd84d #ffffff #8fd3ff;--lama:2700;--bin:{uri(bin_)};--planet:{uri(planet)};--bulan:{uri(bulan)}}}
.sampul .nama,.hero .nama{{color:#ffd84d}}
.o1{{left:50%;bottom:-4px;width:max(100%,900px);height:190px;transform:translateX(-50%);background:var(--bulan) 50% 0/100% 100%;transition:transform 1.6s .9s cubic-bezier(.6,0,.6,1);z-index:2}}
.o2{{left:50%;bottom:calc(120px - 1vh);width:min(130px,17vh);aspect-ratio:130/240;margin-left:calc(min(130px,17vh)/-2);background:{uri(roket)} 0 0/100% 100%;transition:transform 2.200s .45s cubic-bezier(.7,0,.9,.6);z-index:3}}
.o3{{left:50%;bottom:calc(120px - 1vh - min(130px,17vh)*.55);width:calc(min(130px,17vh)*.56);aspect-ratio:80/130;margin-left:calc(min(130px,17vh)*-.28);background:{uri(api)} 0 0/100% 100%;transform:scaleY(0);transform-origin:50% 0;opacity:0;z-index:2}}
.o4,.h4{{right:-46px;top:6vh;width:190px;height:150px;background:var(--planet)}}
.o4{{right:-74px;top:43vh}}
.o5{{left:14px;top:38vh}}
.sampul{{align-items:start}}
.sampul-isi{{padding-top:max(3.6rem,10vh)}}
.s-tamu{{margin-top:1.1rem}}
.buka{{margin-top:1.1rem}}
@media (max-height:700px){{.o1{{bottom:-70px}}.o2,.o3{{zoom:.72}}.o2{{bottom:70px}}.o3{{bottom:38px}}.o4{{top:52vh}}.sampul-isi{{padding-top:2.400rem}}}}
.membuka .o2{{transform:translateY(-135vh)}}
.membuka .o3{{opacity:1;animation:semburan .12s linear infinite alternate;transform:translateY(-135vh);transition:transform 2.200s .45s cubic-bezier(.7,0,.9,.6)}}
@keyframes semburan{{from{{scale:1 .82}}to{{scale:1.08 1.12}}}}
.membuka .o1{{transform:translate(-50%,60%)}}
.h1{{left:50%;bottom:-4px;width:max(100%,900px);height:190px;transform:translate(-50%,60%);background:var(--bulan) 50% 0/100% 100%}}
.h2{{left:20px;top:13vh;width:84px;height:155px;background:{uri(roket)} 0 0/100% 100%;rotate:28deg;animation:melayang 5s ease-in-out infinite alternate}}
.h3{{right:26px;bottom:15vh;width:120px;height:110px;background:{uri(alien)};animation:melayang 4s ease-in-out -2s infinite alternate}}
@keyframes melayang{{from{{translate:0 -7px}}to{{translate:0 8px}}}}
.b-acara,.b-kado{{--garis:rgba(255,255,255,.34);--ak:#ffd84d;--tb:#ffd84d;--tbt:#171a52;background:var(--bin),#171a52;color:#fff}}
.b-acara h2,.b-acara h3,.b-kado h2,.b-acara .tanggal b{{color:#ffd84d}}
.kaki{{--kbg:#171a52;--ktx:#fff}}
"""
    css = re.sub(r'(\.\d)00(?=(rem|s|vh|vw|deg))', r'\1', css)
    daftar('antariksa', 'Roket antariksa', css, musik='ultah', untuk=('ultah', 'khitan', 'aqiqah'), wt='#2f2f94', ket='Untuk anak yang suka langit')


# ---------------------------------------------------------------- domba: domba tidur di awan
def awan_path(w, h, n, r, seed):
    import random
    q = random.Random(seed)
    o = ''
    for i in range(n):
        x = w * (i + .5) / n
        rr = r * (.8 + q.random() * .5)
        o += f'<circle cx="{f(x)}" cy="{f(h - r * .55 - q.random() * r * .7)}" r="{f(rr)}"/>'
    return o + f'<rect y="{f(h - r * .8)}" width="{w}" height="{f(r)}"/>'


def buat_domba(kunci, nama, lg, tx, ak, aw):
    aw1, aw2, aw3 = aw
    bulu = ''.join(f'<circle cx="{f(120 + 62*math.cos(a*math.pi/6))}" cy="{f(96 + 38*math.sin(a*math.pi/6))}" r="25"/>' for a in range(12))
    domba = svg(260, 180, f'<g stroke="#5a5570" stroke-width="13" stroke-linecap="round"><path d="M84 132v24M108 138v24M146 138v24M168 132v24"/></g><g fill="#fff">{bulu}<ellipse cx="120" cy="96" rx="70" ry="44"/></g><path d="M78 78q10-9 20 0M112 66q10-9 20 0M142 84q10-9 20 0M96 108q10-9 20 0M128 112q10-9 20 0" fill="none" stroke="#dfe3f0" stroke-width="4" stroke-linecap="round"/>'
                f'<path d="M186 62c22-8 42 6 42 30 0 22-14 38-30 38s-30-16-30-36c0-16 6-28 18-32z" fill="#5a5570"/><path d="M172 74c-14-6-26 0-30 10 10 8 24 6 32-2zM224 78c12-8 26-4 30 6-8 10-22 10-31 2z" fill="#6e6987"/><g fill="#fff"><circle cx="184" cy="62" r="13"/><circle cx="200" cy="56" r="14"/><circle cx="214" cy="64" r="12"/></g>'
                f'<path d="M182 92q6 6 12 0M206 92q6 6 12 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M194 110q6 5 12 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><g fill="{ak}" fill-opacity=".55"><circle cx="180" cy="104" r="6"/><circle cx="220" cy="104" r="6"/></g>')
    gantung = svg(390, 210, '<g stroke="#fff" stroke-width="2"><path d="M46 0V96M104 0V52M288 0V60M346 0V108"/></g>' + ''.join(f'<path d="{bintang}" fill="{c}" transform="translate({x} {y}) scale({s})"/>' for bintang, c, x, y, s in
                  (('M0-16 4.700-6.500 15.200-5 7.600 2.500 9.400 13 0 8-9.400 13-7.600 2.500-15.200-5-4.700-6.500z'.replace('.700', '.7').replace('.500', '.5').replace('.200', '.2').replace('.600', '.6').replace('.400', '.4'), c, x, y, s) for c, x, y, s in (('#ffd76a', 46, 108, 1.1), ('#fff', 104, 62, .9), ('#fff', 288, 70, .9), ('#ffd76a', 346, 120, 1.1)))))
    bln = svg(130, 130, '<path d="M78 14A54 54 0 1 0 116 90 44 44 0 1 1 78 14z" fill="#ffe08a"/><path d="M42 66q7 7 14 0M46 84q9 8 18 1" fill="none" stroke="#c99a2e" stroke-width="3.5" stroke-linecap="round"/>')
    b1 = svg(560, 420, f'<g fill="{aw3}">{awan_path(560, 372, 7, 60, 5)}<rect y="330" width="560" height="90"/></g><g fill="{aw2}">{awan_path(560, 430, 8, 56, 12)}</g>')
    lapis = svg(560, 190, f'<g fill="{aw3}">{awan_path(560, 150, 9, 46, 2)}</g><g fill="{aw1}" transform="translate(0 44)">{awan_path(560, 150, 8, 52, 9)}</g>')
    css = huruf('Quicksand Und', 'quicksand') + f""":root{{--bg:#fff}}
body{{--tx:{tx};--ak:{ak};--tb:{ak};--fj:'Quicksand Und',sans-serif;--fn:'Quicksand Und',sans-serif;--fnw:700;--fjw:700;--fnk:.96;--fjk:.96;--fnl:1.06;--sampul:linear-gradient({lg[0]},{lg[1]} 70%);--hero:var(--sampul);--stx:{tx};--htx:{tx};--rt:99px;--rf:50%;--lama:2300;--awan:{uri(lapis)};--domba:{uri(domba)};--gt:{uri(gantung)};--bln:{uri(bln)}}}
.o1{{left:50%;top:0;width:130px;height:130px;margin:5vh 0 0 -65px;background:var(--bln);transition:transform 1.8s cubic-bezier(.5,0,.2,1)}}
.o2,.h2{{left:0;right:0;top:-6px;height:210px;background:var(--gt) 50% 0 repeat-x}}
.h2,.o2{{background-repeat:no-repeat}}
.o3,.h3{{left:0;right:0;bottom:-6px;height:190px;background:var(--awan) 50% 0/560px 190px repeat-x;z-index:3}}
.o4,.h4{{left:50%;bottom:104px;width:min(200px,26vh);aspect-ratio:260/180;margin-left:calc(min(200px,26vh)/-2);background:var(--domba) 0 0/100% 100%;z-index:2;transform-origin:50% 100%;animation:lelap 3.2s ease-in-out infinite alternate}}
@keyframes lelap{{from{{scale:1 1}}to{{scale:1.015 1.045}}}}
.o5,.o6{{bottom:0;width:78%;height:56vh;background:{uri(b1)} 100% 100%/auto 100%;transition:transform 2s cubic-bezier(.55,0,.2,1);z-index:4}}
.o5{{left:-20%}}
.o6{{right:-20%;scale:-1 1}}
.sampul-isi{{padding-top:12vh}}
.sampul .nama{{--uk:clamp(2.3rem,11vw,3.4rem)}}
.s-tamu{{margin-top:1.2rem}}
.buka{{margin-top:1.2rem}}
.membuka .o5,.membuka .o6{{transform:translateX(-105%)}}
.membuka .o1{{transform:translateY(-30vh)}}
.hero-isi{{padding-bottom:20vh}}
.b-dua:before,.b-satu:before,.b-tutup:before{{content:"";display:block;width:104px;height:72px;margin:-1rem auto 1.2rem;background:var(--domba) 0 0/100% 100%}}
.b-acara,.b-kado{{background:{aw3};--garis:color-mix(in srgb,{tx} 26%,transparent)}}
.b-acara{{padding-bottom:6.5rem}}
.b-acara:after{{content:"";position:absolute;left:0;right:0;bottom:-74px;height:120px;max-width:none;background:radial-gradient(circle at 50% 100%,#fff 0 58px,transparent 59px) 50% 0/96px 120px repeat-x}}
.b-acara+.b{{padding-top:5rem}}
.kaki{{--kbg:{tx};--ktx:#fff}}
"""
    daftar(kunci, nama, css, musik='nina', kelas='domba', untuk=('aqiqah', 'ultah', 'syukuran'), wt=lg[0], ket='Awan dan bintang gantung')


# ---------------------------------------------------------------- poster: huruf besar, dua warna
def buat_poster():
    css = huruf('Spartan Und', 'spartan') + """:root{--bg:#ffd3e2}
body{--tx:#1a1fb8;--ak:#1a1fb8;--tb:#1a1fb8;--tbt:#ffd3e2;--fj:'Spartan Und',sans-serif;--fn:'Spartan Und',sans-serif;--fnw:800;--fjw:800;--fns:-.065em;--fjs:-.05em;--fnk:1.5;--fjk:1;--fnl:.9;--sampul:transparent;--stx:#ffd3e2;--sb:#ffd3e2;--sbt:#1a1fb8;--lama:1900;text-align:left}
.o1,.o2{left:0;right:0;height:50.2%;background:#1a1fb8;transition:transform 1.5s .15s cubic-bezier(.76,0,.2,1)}
.o1{top:0}
.o2{bottom:0}
.o3{left:0;right:0;top:50%;height:0;border-top:2px solid #ffd3e2;transition:opacity .2s}
.sampul{align-items:stretch;justify-items:stretch}
.sampul-isi{display:grid;grid-template-rows:auto 1fr auto auto auto;width:auto;padding:max(1.6rem,4vh) 1.5rem max(1.6rem,4vh)}
.sampul .nama{align-self:end;margin:0 0 .16em}
.sampul .s-tgl{position:absolute;right:1.5rem;top:max(1.6rem,4vh);text-align:right;max-width:9rem}
.sampul .s-jenis{max-width:9rem}
.sampul .nama{grid-row:2}
.s-tamu{grid-row:3;margin-top:calc(50vh - 14.5rem);min-height:6rem}
.s-tamu{margin-top:1.6rem}
.sampul-isi{height:100%}
.sampul .nama{margin-bottom:calc(.16em + 1px)}
.buka{grid-row:4;justify-self:start;margin-top:0}
.membuka .o1{transform:translateY(-102%)}
.membuka .o2{transform:translateY(102%)}
.membuka .o3{opacity:0}
.nama.dua i{display:inline;font-size:1em;line-height:.8}
.nama.dua span:last-child{display:inline}
.nama.dua i:after{content:" "}
.hero{place-items:end start}
.hero-isi{width:auto;padding:0 1.5rem max(2rem,5vh)}
.hero .s-jenis{position:absolute;left:1.5rem;top:calc(-1*(100svh - 100%) + max(1.6rem,4vh))}
.hitung{text-align:left}
.hitung div+div{padding-left:.7rem}
.hitung b{letter-spacing:-.04em}
.b>*{margin-left:0;margin-right:0}
.b{border-top:2px solid #1a1fb8}
.b-dua,.b-satu{padding-top:4.2rem}
.b-dua .dan{margin:1rem 0}
.wajah{margin-left:0}
.tanggal{grid-template-columns:auto 1fr;gap:.2rem 1rem}
.tanggal b{grid-row:1/3;grid-column:1;font-size:5.4rem;letter-spacing:-.07em}
.tanggal span{padding:0;border:0;grid-column:2}
.tanggal span:first-child{align-self:end}
.tanggal span:last-child{align-self:start}
.tombol2{justify-content:flex-start}
.b-acara,.b-kado{--garis:rgba(255,211,226,.45);--ak:#ffd3e2;--tb:#ffd3e2;--tbt:#1a1fb8;background:#1a1fb8;color:#ffd3e2}
.rek li,.alamat{justify-items:start}
.kaki{--kbg:#1a1fb8;--ktx:#ffd3e2;text-align:left}
.kaki p{margin:0}
.buatku{padding-left:0}
.orang+.dan+.orang{margin-top:0}
.nama.sedang{--fnk:1.36}.nama.kecil,.nama.judul{--fnk:1.2}
@media (min-width:900px){.sampul-isi{padding-inline:4rem}.sampul .nama{--uk:6rem}.hero-isi{width:100%;padding:0 3rem 3rem}.hitung{margin-inline:0}}
"""
    daftar('poster', 'Poster dua warna', css, musik='kanon', untuk=('nikah', 'lamaran', 'ultah', 'reuni', 'acara', 'syukuran', 'halal'), wt='#1a1fb8', ket='Huruf besar, tanpa hiasan')


# ---------------------------------------------------------------- toko: rolling door terangkat
def buat_toko():
    slat = svg(40, 26, '<defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#c4d0da"/><stop offset=".45" stop-color="#9fb0bd"/><stop offset=".86" stop-color="#76889a"/><stop offset="1" stop-color="#4f6070"/></linearGradient></defs><path d="M0 0H40V26H0z" fill="url(#s)"/>')
    bawah = svg(300, 64, '<path d="M0 0H300V64H0z" fill="#5b6c7b"/><path d="M0 0H300V6H0z" fill="#8ea0ae"/><path d="M126 14h48v14h-48z" fill="#2f3b46"/><g transform="translate(150 28)"><path d="M-10 0v-9a10 10 0 0 1 20 0v9" fill="none" stroke="#d6dde3" stroke-width="4"/><rect x="-16" y="0" width="32" height="25" rx="4" fill="#e8b53a"/><circle cy="11" r="4" fill="#5a430c"/></g>')
    tenda = svg(120, 104, ''.join(f'<path d="M{i*30} 0h30v74a15 15 0 0 1-30 0z" fill="{"#e02f2f" if i % 2 == 0 else "#fff"}"/>' for i in range(4)) + '<path d="M0 0H120V14H0z" fill="#000" fill-opacity=".16"/>')
    css = huruf('Anton Und', 'anton') + f""":root{{--bg:#fffaf0}}
body{{--tx:#3a1410;--ak:#d32222;--tb:#d32222;--fj:'Anton Und',sans-serif;--fn:'Anton Und',sans-serif;--fnk:1.02;--fjk:1;--fns:-.005em;--fjs:0;--fnl:1.1;--fnt:uppercase;--sampul:transparent;--stx:#3a1410;--hero:#ffc62e;--htx:#3a1410;--tabur:konfeti #d32222 #ffffff #ffc62e #1f8a4c;--lama:2300;--tenda:{uri(tenda)}}}
.o1{{inset:0 0 58px;background:{uri(slat)} 0 100%/40px 26px;background-repeat:repeat}}
.o2{{left:0;right:0;bottom:0;height:64px;background:{uri(bawah)} 50% 0 no-repeat,linear-gradient(#5b6c7b,#5b6c7b);box-shadow:0 10px 24px rgba(0,0,0,.5)}}
.o1,.o2{{transition:transform 2s .2s steps(22,end)}}
.membuka .o1,.membuka .o2{{transform:translateY(-104vh)}}
.o3,.h3{{left:0;right:0;top:0;height:104px;background:var(--tenda) 50% 0/120px 104px repeat-x;z-index:4;filter:drop-shadow(0 7px 7px rgba(0,0,0,.3))}}
.sampul-isi{{width:min(78vw,20rem);margin-top:3.5rem;padding:1.9rem 1.2rem 1.7rem;background:#fff;rotate:-1.3deg;box-shadow:0 12px 22px -8px rgba(0,0,0,.55)}}
.sampul-isi:before,.sampul-isi:after{{content:"";position:absolute;top:-.8rem;width:4.4rem;height:1.6rem;background:rgba(255,232,150,.86)}}
.sampul-isi:before{{left:-1.2rem;rotate:-32deg}}
.sampul-isi:after{{right:-1.2rem;rotate:30deg}}
.sampul .nama{{color:#d32222}}
.s-tamu{{margin-top:1.1rem}}
.buka{{margin-top:1.1rem}}
.hero-isi{{padding-top:5rem}}
.b-acara,.b-kado{{--garis:rgba(255,255,255,.4);--ak:#ffc62e;--tb:#ffc62e;--tbt:#3a1410;background:#b01c1c;color:#fff}}
.b-acara h2,.b-acara h3,.b-kado h2,.b-acara .tanggal b{{color:#ffd95e}}
.b-acara{{padding-top:9.4rem}}
.b-acara:before{{content:"";position:absolute;left:0;right:0;top:0;height:104px;max-width:none;background:var(--tenda) 50% 0/120px 104px repeat-x}}
.kaki{{--kbg:#3a1410;--ktx:#fff}}
"""
    daftar('toko', 'Rolling door', css, musik='riang', untuk=('acara', 'reuni', 'syukuran', 'halal'), wt='#e02f2f', ket='Untuk pembukaan toko dan bazar')


buat_kain()
buat_amplop()
buat_melati()
buat_gunungan()
buat_kebun()
buat_malam()
buat_lengkung()
buat_poster()
buat_pesta()
buat_antariksa()
buat_domba('domba', 'Domba biru', ('#a9d8ff', '#e4f4ff'), '#23405f', '#2f77b5', ('#ffffff', '#ffffff', '#d3ebfc'))
buat_domba('domba-pink', 'Domba merah muda', ('#ffc6d4', '#ffeef2'), '#5b2742', '#c23d72', ('#ffffff', '#ffffff', '#ffdfe7'))
buat_toko()
