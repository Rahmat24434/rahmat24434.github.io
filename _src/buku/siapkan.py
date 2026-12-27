"""Menggabungkan data mentah buku (metadata Standard Ebooks yang CC0, kalimat pembuka, tahun terbit, warna sampul) menjadi data.json.
Dijalankan sekali setiap daftar pilihan-*.txt berubah. Data mentah ada di folder kerja, bukan di repo ini."""
import glob
import json
import os
import re
import sys
import unicodedata

SINI = os.path.dirname(os.path.abspath(__file__))
K = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/buku-kerja'
muat = lambda f: json.load(open(os.path.join(K, f), encoding='utf-8'))
MENTAH, AWAL, WARNA = {x['s']: x for x in muat('mentah.json')}, muat('awal.json'), muat('warna.json')


def slug(t):
    t = unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', '-', t.lower().replace("'", '')).strip('-')


def tahun(s):
    t = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', open(f'{K}/se/{s}/colophon.xhtml', encoding='utf-8').read()))
    m = re.search(r'(?:was|were) (?:first )?(?:published|completed|written|compiled|originally published|translated|serialized|produced|performed|composed)([^.]{0,60}?)(?:in|between|around|circa|c\.) ?(?:the )?(\d{3,4})(?: and (\d{4}))?', t) or re.search(r'( )between (\d{4}) and (\d{4}) by', t)
    if not m:
        return ''
    kira = 'around' in m.group(0) or 'circa' in m.group(0)
    sm = bool(re.search(re.escape(m.group(2)) + r' BC', t[m.start():m.start() + 200]))
    return ('±' if kira else '') + m.group(2) + ('–' + m.group(3) if m.group(3) else '') + (' SM' if sm else '')


SINGKAT = re.compile(r'\b(?:Mr|Mrs|Dr|St|M|Mme|Mlle|No|Col|Capt|Gen|Rev|Sir|Messrs|Prof|Hon|Lt|Sgt|[A-Z])\.$')


def pembuka(s):
    p = f'{K}/se/{s}/awal.xhtml'
    if not os.path.exists(p):
        return ''
    import html
    t = re.sub(r'(?s)<header.*?</header>|<h[1-6].*?</h[1-6]>|<a [^>]*noteref[^>]*>.*?</a>|<table.*?</table>', '', open(p, encoding='utf-8').read().split('<body', 1)[-1])
    ps = [re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', x))).strip() for x in re.findall(r'(?s)<p[^>]*>(.*?)</p>', t)]
    ps = [x for x in ps if len(x) > 45 and re.search(r'[.!?”’…]$', x)]
    if not ps:
        return ''
    r = ''
    for x in re.split(r'(?<=[.!?”])\s+(?=[A-Z“‘"])', ps[0]):
        if r and not SINGKAT.search(r) and (len(r) > 70 or len(r) + len(x) > 260):
            break
        r = (r + ' ' + x).strip()
    r = r.replace('\u2060', '').replace('\u200a', ' ')
    return r if 45 <= len(r) <= 330 else ''


hasil, pakai = [], {}
for f in sorted(glob.glob(os.path.join(SINI, 'pilihan-*.txt'))):
    for l in open(f, encoding='utf-8'):
        if not l.strip():
            continue
        b = l.rstrip('\n').split('|')
        x = MENTAH[b[0]]
        k = slug(b[1])
        if k in pakai:
            k = slug(b[1] + ' ' + x['pen'][0].split()[-1])
        assert k not in pakai, k
        pakai[k] = 1
        w = WARNA[b[0]]
        o = {'k': k, 'r': b[0], 'id': b[1], 'j': x['j'], 'pen': ['Anonim' if p == 'Anonymous' else p for p in x['pen']], 'ptj': x['ptj'], 'kata': x['kata'], 'mdh': round(x['mdh']), 'kat': b[2].split(','), 'ring': b[3],
             'th': tahun(b[0]), 'bab': [[d, j.replace('\u2060', ''), u] for d, j, u in x['bab']], 'awal': '' if 'dra' in b[2] else pembuka(b[0]), 'w': [w['g'], w['p'], w['c'], w['a']]}
        if len(b) > 4:
            o['mulai'] = b[4]
        hasil.append(o)
json.dump(hasil, open(os.path.join(SINI, 'data.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(hasil), 'buku,', os.path.getsize(os.path.join(SINI, 'data.json')) // 1024, 'KB; tanpa tahun:', [x['k'] for x in hasil if not x['th']], '; dengan pembuka:', sum(1 for x in hasil if x['awal']))
