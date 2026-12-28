"""Data kecil per buku untuk pembaca: buku/data/<slug>.json (jumlah kata per bab, keterangan, dan daftar gambar)."""
import datetime, json, os
SINI = os.path.dirname(os.path.abspath(__file__))
HARI = os.environ.get('HARI_INI') or datetime.date.today().isoformat()
def lama(m): return f'{m} menit' if m < 60 else f'{round(m / 60)} jam'
def data(x, idn=False):
    o = {'r': x['ring'], 'w': x['w'][0], 'k': 'Lama baca sekitar ' + lama(max(1, round(x['kata'] / 200))) + '.'}
    if not idn: o['j'] = x['j']
    for nama, k in (('kata.json', 'kt'), ('gambar.json', 'gb')):
        p = os.path.join(SINI, nama)
        if os.path.exists(p):
            s = CACHE.setdefault(nama, json.load(open(p, encoding='utf-8')))
            if x['k'] in s and str(s[x['k']].get('mulai', '')) <= HARI: o[k] = s[x['k']]
    return json.dumps(o, ensure_ascii=False, separators=(',', ':'))
CACHE = {}
