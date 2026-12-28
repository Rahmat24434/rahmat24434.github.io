"""Data Kodingku: membaca pelajaran (bahasa/*.txt), topik bersama, hasil uji kompilator, dan rumpun bahasa."""
import glob
import json
import os
import re

SINI = os.path.dirname(os.path.abspath(__file__))
TOPIK_SLUG = {'halo': 'halo-dunia', 'variabel': 'variabel', 'hitung': 'operasi-hitung', 'teks': 'string', 'masukan': 'input', 'jika': 'percabangan-if', 'pilihan': 'switch-case', 'ulang': 'perulangan-for', 'selama': 'perulangan-while', 'fungsi': 'fungsi', 'daftar': 'array', 'pasangan': 'map', 'objek': 'objek', 'galat': 'menangani-kesalahan', 'nilai': 'lambda', 'proyek': 'proyek-struk'}
RUMPUN = [
    ('web', 'Web', 'Untuk membuat halaman web dan server di belakangnya.', 'html css javascript typescript php'),
    ('app', 'Aplikasi', 'Untuk aplikasi HP, desktop, dan sistem perusahaan.', 'java kotlin swift dart csharp vb vala'),
    ('dat', 'Data dan sains', 'Untuk mengolah data, statistik, dan hitungan ilmiah.', 'python sql r julia fortran'),
    ('skr', 'Skrip', 'Untuk mengotomatiskan pekerjaan dan melengkapi program lain.', 'ruby lua bash perl groovy raku'),
    ('sis', 'Sistem', 'Dekat dengan mesin, untuk program yang harus cepat dan hemat.', 'c cpp rust go zig d nim crystal ada assembly glsl'),
    ('fun', 'Fungsional dan logika', 'Cara berpikir yang berbeda: fungsi, aturan, dan data yang tidak berubah.', 'haskell scala clojure fsharp ocaml lisp scheme prolog'),
    ('kla', 'Klasik', 'Bahasa lama yang masih diajarkan atau masih bekerja sampai sekarang.', 'pascal basic cobol'),
]
RUM = {b: k for k, _, _, l in RUMPUN for b in l.split()}
# urutan di papan ketik: kira-kira dari yang paling banyak dicari
PAPAN = ['python javascript java c cpp csharp php html css sql kotlin go'.split(), 'typescript rust swift dart ruby r pascal lua bash vb basic'.split(), 'assembly haskell scala julia perl fortran cobol prolog glsl fsharp lisp'.split(), 'clojure scheme ocaml ada d nim crystal zig groovy vala raku'.split()]
URUT = [x for r in PAPAN for x in r]
HTML_KHAS = {'html', 'css'}


def baca(p):
    kepala, isi, k, b = {}, {}, None, None
    for ln in open(p, encoding='utf-8').read().split('\n'):
        if ln.startswith('@@ '):
            a = [x.strip() for x in ln[3:].split('|')]
            k, b = a[0], 't'
            isi[k] = {'judul': a[1:], 't': []}
        elif k is None:
            m = re.match(r'([a-z]+): ?(.*)', ln)
            if m:
                kepala[m[1]] = m[2].strip()
        elif ln.startswith('== '):
            b = ln[3:].strip()
            isi[k][b] = []
        else:
            isi[k][b].append(ln)
    for v in isi.values():
        for x in v:
            if x != 'judul':
                v[x] = '\n'.join(v[x]).strip('\n')
    return kepala, isi


def kasus(t):
    r = []
    for blok in re.split(r'(?m)^>>$', t)[1:]:
        m, _, k = blok.partition('\n<<')
        r.append([m.strip('\n'), k.strip('\n')])
    return r


def slug(t):
    return re.sub(r'[^a-z0-9]+', '-', t.lower().replace("'", '')).strip('-')


def muat():
    topik = baca(os.path.join(SINI, 'topik.txt'))[1]
    B = {}
    for f in glob.glob(os.path.join(SINI, 'bahasa', '*.txt')):
        b = os.path.basename(f)[:-4]
        hd, isi = baca(f)
        H = json.load(open(os.path.join(SINI, 'hasil', b + '.json'), encoding='utf-8')) if os.path.exists(os.path.join(SINI, 'hasil', b + '.json')) else {}
        N = hd['nama']
        P, ada = [], set()
        for k, v in isi.items():
            if 'contoh' not in v:
                continue
            x = {'k': k, 'umum': k in topik, 't': v['t'], 'contoh': v['contoh'], 'jawab': v.get('jawab', ''), 'awal': v.get('awal'), 'html': v.get('html', ''), 'gambar': 'gambar' in v, 'urut': 'urut' in v, 'periksaq': v.get('periksaq', '')}
            if x['umum']:
                T = topik[k]
                x['judul'], x['sub'], x['konsep'], x['slug'] = T['judul'][0], T['judul'][1], T['konsep'], TOPIK_SLUG[k]
            else:
                x['judul'], x['sub'], x['konsep'], x['slug'] = v['judul'][0], v['judul'][1], '', slug(v['judul'][0])
            assert x['slug'] not in ada, (b, k)
            ada.add(x['slug'])
            for q in ('soal', 'petunjuk'):
                x[q] = v.get(q) or (topik[k][q] if x['umum'] else '')
                x[q] = x[q].replace('{N}', N)
            x['kasus'] = kasus((v.get('uji') or (topik[k]['uji'] if x['umum'] else '')).replace('{N}', N))
            x['periksa'] = [[y.strip() for y in ln.split(' :: ', 1)] for ln in v.get('periksa', '').split('\n') if ' :: ' in ln]
            x['masuk'] = v.get('masukan', 'Rina\n2010' if k == 'masukan' else '')
            h = H.get(k, {})
            x['keluar'] = v.get('keluaran') or h.get('keluar') or ''
            x['uji'] = bool(h.get('ok'))
            assert x['soal'] and x['jawab'], (b, k)
            P.append(x)
        B[b] = {'id': b, 'hd': hd, 'P': P, 'tentang': isi['tentang']['t'], 'pasang': [y for y in isi['pasang']['t'].split('\n') if y.strip()], 'salah': [[y.strip() for y in ln.split(':', 1)] for ln in isi['salah']['t'].split('\n') if ':' in ln], 'rum': RUM[b]}
    assert sorted(URUT) == sorted(B) == sorted(RUM), set(URUT) ^ set(B)
    return topik, B
