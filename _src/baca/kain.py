"""Motif kain Nusantara untuk sampul dan punggung buku di Ruang Baca.
Semua digambar sendiri dari bentuk dasar motifnya. Kunci dipakai di baris @kain setiap cerita."""
from urllib.parse import quote


def _svg(w, h, isi):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{isi}</svg>'


def _songket():
    e = '#e0ad3a'
    return 48, 48, '#6b1024', (
        '<rect width="48" height="48" fill="#6b1024"/>'
        f'<path d="M24 3 45 24 24 45 3 24z" fill="none" stroke="{e}" stroke-width="2"/>'
        f'<path d="M24 13 35 24 24 35 13 24z" fill="{e}"/><path d="M24 19 29 24 24 29 19 24z" fill="#6b1024"/>'
        f'<path d="M0-7 7 0 0 7-7 0zM48-7 55 0 48 7 41 0zM0 41 7 48 0 55-7 48zM48 41 55 48 48 55 41 48z" fill="{e}"/>'
        f'<g fill="{e}"><circle cx="12" cy="12" r="1.4"/><circle cx="36" cy="12" r="1.4"/><circle cx="12" cy="36" r="1.4"/><circle cx="36" cy="36" r="1.4"/></g>')


def _ulos():
    return 56, 28, '#8f1626', (
        '<rect width="56" height="28" fill="#17151b"/><rect width="20" height="28" fill="#a81c2e"/>'
        '<path d="M22 0v28M54 0v28" stroke="#f3ede2" stroke-width="2"/>'
        '<path d="M10-7 17 7 10 21 3 7zM10 21 17 35 10 49 3 35z" fill="none" stroke="#f3ede2" stroke-width="1.8"/>'
        '<path d="M10 3 12 7 10 11 8 7z" fill="#f3ede2"/>'
        '<path d="M30 0 38 7 30 14 38 21 30 28M46 0 38 7 46 14 38 21 46 28" fill="none" stroke="#f3ede2" stroke-width="2.2"/>'
        '<path d="M50 4v6M50 18v6M26 4v6M26 18v6" stroke="#d6a43b" stroke-width="2"/>')


def _kawung():
    d, m = '#4a2a17', '#ecd6a8'
    pet = ''.join(f'<g transform="translate({x} {y}) rotate({r})"><ellipse rx="13" ry="7.6" fill="{m}"/><path d="M-7.5 0H7.5" stroke="{d}" stroke-width="1.8" stroke-linecap="round"/></g>'
                  for x, y, r in ((12, 12, 45), (36, 12, -45), (12, 36, -45), (36, 36, 45)))
    return 48, 48, d, (f'<rect width="48" height="48" fill="{d}"/>{pet}<g fill="#c98a3b"><circle cx="24" cy="24" r="2.2"/>'
                       '<circle cx="0" cy="0" r="2.2"/><circle cx="48" cy="0" r="2.2"/><circle cx="0" cy="48" r="2.2"/><circle cx="48" cy="48" r="2.2"/></g>')


def _parang():
    d, m = '#3c2413', '#e6c890'
    s = lambda x, y, w, c: f'<path transform="translate({x} {y})" d="M0 40C5 22 16 37 20 20S35 18 40 0" fill="none" stroke="{c}" stroke-width="{w}"/>'
    isi = f'<rect width="40" height="40" fill="{d}"/>'
    for x, y in ((0, 0), (-40, 0), (40, 0), (0, -40), (0, 40), (-40, 40), (40, -40)):
        isi += s(x, y, 11, m)
    for x, y in ((0, 0), (-40, 0), (40, 0), (0, -40), (0, 40), (-40, 40), (40, -40)):
        isi += s(x, y, 5, '#8f5a2a')
    isi += f'<g fill="{m}"><path d="M4 12 8 8 12 12 8 16zM28 32 32 28 36 32 32 36z"/></g>'
    return 40, 40, d, isi


def _megamendung():
    d = '#173a84'
    awan = 'M6 50C-6 50-6 34 7 35 2 20 22 14 28 26 30 8 54 6 56 24 66 14 82 24 75 36 90 33 92 50 78 50z'
    lap = ''.join(f'<path d="{awan}" fill="{c}" stroke="{c}" stroke-width="{w}" stroke-linejoin="round"/>' for w, c in ((25, '#224c9c'), (18, '#3a6cbd'), (12, '#6d9bde'), (6, '#b4d0f6'), (0, '#f6faff')))
    lap += '<path d="M10 46c-4-7 6-10 9-3M31 46c-6-14 14-20 18-5M58 46c-3-10 10-13 12-3" fill="none" stroke="#6d9bde" stroke-width="2.6" stroke-linecap="round"/>'
    g = ''.join(f'<g transform="translate({x} {y}) scale(.72)">{lap}</g>' for x, y in ((8, -34), (8, 38), (-40, 2), (56, 2)))
    return 96, 72, d, f'<rect width="96" height="72" fill="{d}"/>{g}'


def _poleng():
    return 32, 32, '#1a1b20', '<rect width="32" height="32" fill="#8d9098"/><path d="M0 0h16v16H0z" fill="#f5f5f2"/><path d="M16 16h16v16H16z" fill="#15161a"/><path d="M0 7.5h32M0 23.5h32M7.5 0v32M23.5 0v32" stroke="#000" stroke-opacity=".1"/>'


def _sasak():
    d = '#0d5753'
    return 56, 48, d, (f'<rect width="56" height="48" fill="{d}"/>'
                       '<path d="M14 0h28l14 24-14 24H14L0 24z" fill="none" stroke="#f0bd4a" stroke-width="2.2"/><path d="M17 5h22l11 19-11 19H17L6 24z" fill="none" stroke="#e9766b" stroke-width="1.4"/>'
                       '<path d="M28 12 32 20 28 24 24 20zM28 36 32 28 28 24 24 28zM16 24 24 20 28 24 24 28zM40 24 32 20 28 24 32 28z" fill="#fbe7b8"/><circle cx="28" cy="24" r="2.4" fill="#e9766b"/>')


def _sasirangan():
    d = '#552580'
    g = 'M{x} -4c9 9 9 19 0 28s-9 19 0 28 9 19 0 28'
    a, b, c = (g.format(x=x) for x in (12, 32, 52))
    return 60, 56, d, (f'<rect width="60" height="56" fill="{d}"/><g fill="none" stroke-linecap="round">'
                       f'<path d="{a}" stroke="#f3c33f" stroke-width="6" stroke-dasharray=".1 9.3"/><path d="{b}" stroke="#ff8f6b" stroke-width="3"/><path d="{b}" stroke="#552580" stroke-width="1" /><path d="{c}" stroke="#8be0c4" stroke-width="6" stroke-dasharray=".1 9.3"/>'
                       '<path d="M22-4c9 9 9 19 0 28s-9 19 0 28 9 19 0 28M42-4c9 9 9 19 0 28s-9 19 0 28 9 19 0 28" stroke="#a27ccb" stroke-width="1.6"/></g>')


def _dayak():
    d = '#1b1712'
    s = '<path d="M28 52C28 38 8 42 8 26a11 11 0 0 1 22 0c0 8-11 9-11 1a4 4 0 0 1 7-2" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>'
    k = s.format(c='#f0c23c', w=5) + s.format(c='#c8321f', w=1.8)
    return 56, 56, d, (f'<rect width="56" height="56" fill="{d}"/>{k}<g transform="translate(56 0) scale(-1 1)">{k}</g>'
                       '<path d="M28 2 33 8 28 14 23 8z" fill="#f4efe4"/><path d="M0 38 5 44 0 50-5 44zM56 38 61 44 56 50 51 44z" fill="#c8321f"/>')


def _asmat():
    d = '#5b2a18'
    return 56, 44, d, (f'<rect width="56" height="44" fill="{d}"/><g fill="none" stroke-width="4.4" stroke-linecap="square">'
                       '<path d="M6 6h18v12H12M50 38H32V26h12" stroke="#f4e6c8"/><path d="M6 38h16V28M50 6H34v10" stroke="#d9542b"/></g>'
                       '<g fill="#f4e6c8"><circle cx="28" cy="22" r="3"/><circle cx="0" cy="22" r="3"/><circle cx="56" cy="22" r="3"/></g>')


def _ikat():
    d = '#1b2a4c'
    baris = lambda ws, c, y0, hh: ''.join(f'<rect x="{28 - w / 2}" y="{y0 + i * hh}" width="{w}" height="{hh}" fill="{c}"/>' for i, w in enumerate(ws))
    isi = f'<rect width="56" height="60" fill="{d}"/>' + baris((4, 14, 24, 34, 44, 34, 24, 14, 4), '#e8d3a7', 3, 5) + baris((4, 14, 24, 34, 24, 14, 4), '#b8492a', 8, 5) + baris((4, 14, 24, 14, 4), d, 13, 5) + baris((4, 12, 4), '#e8d3a7', 18, 5)
    isi += '<rect y="52" width="56" height="3" fill="#b8492a"/><path d="M0 57.5h56" stroke="#e8d3a7" stroke-width="2" stroke-dasharray="4 4"/>'
    isi += '<path d="M0 20h4v5H0zM52 20h4v5h-4zM0 28h4v5H0zM52 28h4v5h-4z" fill="#e8d3a7"/>'
    return 56, 60, d, isi


def _sarung():
    d = '#7d1836'
    return 64, 64, d, (f'<rect width="64" height="64" fill="{d}"/>'
                       '<g fill="#f2c14b" fill-opacity=".85"><path d="M8 0h3v64H8zM53 0h3v64h-3zM0 8h64v3H0zM0 53h64v3H0z"/></g>'
                       '<g fill="#0f6b63" fill-opacity=".72"><path d="M18 0h12v64H18zM0 18h64v12H0z"/></g>'
                       '<g fill="#fff" fill-opacity=".55"><path d="M36 0h2v64h-2zM42 0h2v64h-2zM0 36h64v2H0zM0 42h64v2H0z"/></g>')


def _gayo():
    d = '#161518'
    sp = 'M30 30a4 4 0 0 1 8 0 9 9 0 0 1-18 0 14 14 0 0 1 28 0c0 12-10 18-20 18'
    return 64, 56, d, (f'<rect width="64" height="56" fill="{d}"/><g transform="translate(-2 -6)" fill="none" stroke-linecap="round">'
                       f'<path d="{sp}" stroke="#f3c232" stroke-width="6"/><path d="{sp}" stroke="#d3301f" stroke-width="2.4"/></g>'
                       '<path d="M0 0h64M0 56h64" stroke="#2c9a56" stroke-width="4"/><path d="M4 10 9 16 4 22-1 16zM60 34 65 40 60 46 55 40z" fill="#f4f0e4"/><path d="M4 34 9 40 4 46-1 40zM60 10 65 16 60 22 55 16z" fill="#2c9a56"/>')


def _daun():
    d = '#1c5a40'
    s = lambda x, y, r, f: f'<g transform="translate({x} {y}) rotate({r})"><path d="M0 0C4-14 18-20 30-18 30-6 20 4 0 0z" fill="{f}"/><path d="M1-1 23-14" stroke="{d}" stroke-width="1.5" stroke-linecap="round"/></g>'
    isi = f'<rect width="80" height="72" fill="{d}"/>' + s(5, 32, 0, '#8fd19c') + s(74, 6, 118, '#f1c84c') + s(20, 44, 62, '#c9e8b4') + s(46, 68, -4, '#8fd19c')
    return 80, 72, d, isi + '<g fill="#f1f7e6"><circle cx="42" cy="40" r="2.2"/><circle cx="8" cy="54" r="1.6"/><circle cx="74" cy="42" r="1.6"/><circle cx="40" cy="8" r="1.6"/></g>'


def _bintang():
    d = '#6d2458'
    b = 'M0-11 2.6-2.6 11 0 2.6 2.6 0 11-2.6 2.6-11 0-2.6-2.6z'
    return 60, 60, d, (f'<rect width="60" height="60" fill="{d}"/><path transform="translate(15 16)" d="{b}" fill="#ffd977"/><path transform="translate(45 44)" d="{b}" fill="#ffd977"/>'
                       '<g fill="#f3b7d5"><circle cx="45" cy="14" r="3"/><circle cx="15" cy="46" r="3"/></g><path d="M30 24v12M24 30h12M0-6V6M60-6V6M0 54v12M60 54v12M-6 0H6M54 0h12M-6 60H6M54 60h12" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>')


def _buku():
    d = '#0d5f76'
    buku = '<path d="M0 0q8-5 16 0 8-5 16 0v18q-8-5-16 0-8-5-16 0z" fill="{f}"/><path d="M16 0v18" stroke="#0d5f76" stroke-width="1.6"/><path d="M4 5q4-2 8 0M4 10q4-2 8 0M20 5q4-2 8 0M20 10q4-2 8 0" stroke="#0d5f76" stroke-width="1.2" fill="none"/>'
    return 80, 60, d, (f'<rect width="80" height="60" fill="{d}"/><g transform="translate(4 8)">{buku.format(f="#f3fbff")}</g><g transform="translate(44 38)">{buku.format(f="#ffcf4d")}</g>'
                       '<path d="M52 14l6 6M58 14l-6 6M12 44l6 6M18 44l-6 6" stroke="#ff9d86" stroke-width="2.4" stroke-linecap="round"/>')


def _malam():
    d = '#182150'
    return 76, 68, d, (f'<rect width="76" height="68" fill="{d}"/><path d="M27 10a13 13 0 1 0 8 21A15 15 0 0 1 27 10z" fill="#ffdf86"/>'
                       '<path d="M42 56h22c5 0 6-7 0-8 0-7-9-8-11-3-6-3-9 3-7 6-5 0-6 5-4 5z" fill="#7f90d6"/><g fill="#fff"><circle cx="54" cy="14" r="1.8"/><circle cx="66" cy="28" r="1.3"/><circle cx="10" cy="50" r="1.8"/><circle cx="24" cy="60" r="1.3"/><circle cx="44" cy="30" r="1.2"/></g>'
                       '<path d="M66 6 67.4 9.6 71 11 67.4 12.4 66 16 64.6 12.4 61 11 64.6 9.6z" fill="#ffdf86"/>')


def _arabes():
    d = '#0e5344'
    return 56, 56, d, (f'<rect width="56" height="56" fill="{d}"/><g fill="none" stroke="#eed79b" stroke-width="1.8"><path d="M14 14h28v28H14z" fill="#1d7a63"/><path d="M28 8.200 47.800 28 28 47.800 8.200 28z" fill="#1d7a63"/><path d="M14 14h28v28H14z"/><path d="M28 0v8.200M28 47.800V56M0 28h8.200M47.800 28H56M0 0l14 14M56 0 42 14M0 56l14-14M56 56 42 42"/></g>'
                       '<circle cx="28" cy="28" r="4.500" fill="#eed79b"/><g fill="#5fb89a"><circle cx="0" cy="0" r="4"/><circle cx="56" cy="0" r="4"/><circle cx="0" cy="56" r="4"/><circle cx="56" cy="56" r="4"/></g>')


def _zaitun():
    d = '#4a5a1c'
    daun = ''.join(f'<ellipse transform="translate({x} {y}) rotate({r})" rx="9" ry="3.6" fill="{f}"/>' for x, y, r, f in
                   ((20, 14, -38, '#dbe8a6'), (40, 22, 38, '#b6cb72'), (22, 32, -38, '#b6cb72'), (42, 40, 38, '#dbe8a6'), (24, 50, -38, '#dbe8a6')))
    return 64, 60, d, (f'<rect width="64" height="60" fill="{d}"/><path d="M30-4C34 14 28 26 32 40s-2 18-2 24" fill="none" stroke="#efe6c2" stroke-width="2"/>{daun}<g fill="#2b3410"><circle cx="46" cy="10" r="3.400"/><circle cx="16" cy="44" r="3.400"/></g>'
                       '<g fill="#efe6c2"><circle cx="58" cy="50" r="1.600"/><circle cx="6" cy="22" r="1.600"/></g>')


NAMA = {'songket': 'songket Minangkabau dan Melayu', 'ulos': 'ulos Batak', 'kawung': 'batik kawung Jawa', 'parang': 'batik parang Jawa', 'megamendung': 'batik megamendung Cirebon',
        'poleng': 'kain poleng Bali', 'sasak': 'songket Sasak Lombok', 'sasirangan': 'sasirangan Banjar', 'dayak': 'ukiran Dayak', 'asmat': 'ukiran Papua', 'ikat': 'tenun ikat Nusa Tenggara Timur',
        'sarung': 'sarung kotak Bugis', 'gayo': 'kerawang Gayo', 'daun': '', 'bintang': '', 'buku': '', 'malam': '', 'arabes': '', 'zaitun': ''}
KAIN = {}
for _n in NAMA:
    _w, _h, _d, _isi = globals()['_' + _n]()
    KAIN[_n] = {'w': _w, 'h': _h, 'dasar': _d, 'svg': _svg(_w, _h, _isi), 'nama': NAMA[_n]}


def css():
    """Satu kelas per motif: --kain (gambar), --ku (ukuran ubin), --kd (warna dasar)."""
    o = []
    for n, v in KAIN.items():
        u = 'data:image/svg+xml,' + quote(v['svg'], safe="/:=,;'()!*-._~ ").replace("'", '%27').replace('"', "'")
        o.append(f".k-{n}{{--kain:url(\"{u}\");--ku:{v['w']}px {v['h']}px;--kd:{v['dasar']}}}")
    return '\n'.join(o)


if __name__ == '__main__':
    import sys
    kot = ''.join(f'<figure class="k-{n}" style="margin:0;width:210px"><div style="height:200px;background:var(--kain) 0 0/var(--ku)"></div><figcaption style="font:14px sans-serif;background:var(--kd);color:#fff;padding:6px">{n}</figcaption></figure>' for n in KAIN)
    open(sys.argv[1], 'w', encoding='utf-8').write(f'<!doctype html><meta charset=utf-8><style>{css()}</style><body style="display:flex;flex-wrap:wrap;gap:12px">{kot}')
