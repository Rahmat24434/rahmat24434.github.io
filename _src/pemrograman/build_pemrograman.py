#!/usr/bin/env python3
"""Pembangun Kodingku (https://urusanku.id/pemrograman/). Pakai: python3 -B _src/pemrograman/build_pemrograman.py
Pelajaran ada di bahasa/*.txt (contoh dan jawabannya diuji kompilator asli, hasilnya di hasil/*.json), topik bersama di topik.txt."""
import json
import os
import re
import subprocess
import sys

sys.dont_write_bytecode = True
SINI = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [SINI, os.path.dirname(SINI)]
import data_kd as D  # noqa: E402
from cabang import DASAR, Cabang, e, ik, ld_tanya, remah, sidik, tanya  # noqa: E402

A = '/pemrograman/'
TOPIK, B = D.muat()
UMUM = list(TOPIK)
_, KRG = D.baca(os.path.join(SINI, 'kerangka.txt'))
TOKO = open(os.path.join(SINI, 'toko.sql'), encoding='utf-8').read()
DALAM = {'javascript', 'typescript', 'python', 'php', 'lua', 'scheme', 'prolog', 'basic', 'assembly', 'sql', 'html', 'css', 'glsl'}
RINGAN = {'javascript', 'lua', 'scheme', 'basic', 'assembly', 'sql'}
SULIT = ['', 'Paling mudah', 'Mudah', 'Sedang', 'Cukup sulit', 'Sulit']
C = Cabang('pemrograman', 'Kodingku', [(A, 'Bahasa'), (A + 'pilih/', 'Pilih bahasa'), (A + 'banding/', 'Bandingkan'), (A + 'editor/', 'Editor'), (A + 'semua/', 'Kamus bahasa')], '#ffffff', '#18222c',
           'Bahasa yang jalan di perangkat memakai Pyodide, wasmoon, php-wasm, SWI-Prolog, BiwaScheme, SQLite, dan TypeScript. Sisanya memakai kompilator umum <a href="https://godbolt.org" rel="noopener">Compiler Explorer</a> dan <a href="https://wandbox.org" rel="noopener">Wandbox</a>. <a href="/pemrograman/aset/lisensi.txt">Lisensi mesin dan huruf</a>.',
           huruf=['/pemrograman/aset/kd-teks.woff2', '/pemrograman/aset/kd-judul.woff2'], tanggal='2026-12-29', desk='Belajar 45 bahasa pemrograman dari nol, langsung praktik di browser.')
# mesin besar ditaruh di folder tersendiri supaya sidiknya terpisah dari aset halaman
VM = {}
for f in sorted(os.listdir(os.path.join(SINI, 'mesin'))):
    b = open(os.path.join(SINI, 'mesin', f), 'rb').read()
    C.tulis('mesin/' + f, b)
    VM[f] = sidik(b)
C.tulis('mesin/toko.sql', TOKO)
VM['toko.sql'] = sidik(TOKO)


def awal(b, p):
    if p['awal']:
        return p['awal']
    k = KRG[b]
    ada = any(m for m, _ in p['kasus'])
    s = (k['k1'] if ada and 'k1' in k else k['k0'])
    if b == 'cobol':
        return s
    if b == 'javascript' and p['periksa']:
        return '// Tulis programmu di sini\n'
    if b in ('html', 'css') and p['periksa'] and b == 'css':
        return '/* Tulis CSS-mu di sini */\n'
    return s + ('\n' if not s.endswith('\n') and s.count('\n') < 3 else '')


def cek_kode():
    """Warnai semua kode sekaligus dengan pewarna yang sama seperti di browser."""
    a, no = [], {}
    def catat(k, b):
        if (b, k) not in no:
            no[(b, k)] = len(a)
            a.append([k, b])
    for b in B.values():
        for p in b['P']:
            catat(p['contoh'], b['id'])
            catat(awal(b['id'], p), b['id'])
            if p['html']:
                catat(p['html'], 'html')
    r = subprocess.run(['node', '-e', "const W=require(process.argv[1]);let s='';process.stdin.on('data',d=>s+=d).on('end',()=>process.stdout.write(JSON.stringify(JSON.parse(s).map(([k,b])=>W.warna(k,b)))))", os.path.join(SINI, 'aset', 'warna.js')], input=json.dumps(a), capture_output=True, text=True, check=True)
    h = json.loads(r.stdout)
    return {k: h[i] for k, i in no.items()}


WR = cek_kode()
warna = lambda k, b: WR[(b, k)]
md = lambda s: re.sub(r'`([^`]+)`', r'<code>\1</code>', e(s, quote=False))
par = lambda s: ''.join(f'<p>{md(x.strip())}</p>' for x in re.split(r'\n\s*\n', s.strip()) if x.strip())
polos = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
js = lambda o: polos(o).replace('</', '\\u003c/').replace('<!--', '\\u003c!--')
data = lambda o: f'<script type="application/json" id="kd-data">{js(o)}</script>'
VER = f"<script>window.KD_JALAN={{versi:{js(VM)}}}</script>"
u_b = lambda b: f'{A}{b}/'
u_p = lambda b, p: f'{A}{b}/{p["slug"]}/'
N = {b: x['hd']['nama'] for b, x in B.items()}
kecil = lambda s: s[0].lower() + s[1:] if s and not s[:2].isupper() and not s.startswith(('CSS', 'HTML', 'SQL')) else s


def tut(b, *, tag='a', kls='', nama=True, attr=''):
    x = B[b]
    h = f' href="{u_b(b)}"' if tag == 'a' else ' type="button"' if tag == 'button' else ''
    n = f'<small>{e(N[b])}</small>' if nama and N[b] != x['hd']['singkat'] else ''
    return f'<{tag}{h} class="tt r-{x["rum"]}{" " + kls if kls else ""}"{attr}><span><b>{e(x["hd"]["singkat"])}</b>{n}</span></{tag}>'


def editor(kode, b, kls=''):
    n = kode.count('\n') + 1
    return f'<div class="ed{" " + kls if kls else ""}"><div class="gl"><pre class="nm" aria-hidden="true">{chr(10).join(str(i + 1) for i in range(n))}</pre><div class="in"><pre><code>{warna(kode, b) if (b, kode) in WR else e(kode, quote=False)}\n</code></pre></div></div></div>'


def tabel(js_):
    r = ''
    for k, rows in json.loads(js_):
        r += '<div class="gulir"><table><thead><tr>' + ''.join(f'<th>{e(x)}</th>' for x in k) + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join('<td class="ko">NULL</td>' if v is None else f'<td class="ak">{int(v) if isinstance(v, float) and v == int(v) else v}</td>' if isinstance(v, (int, float)) else f'<td>{e(str(v))}</td>' for v in q) + '</tr>' for q in rows) + '</tbody></table></div>'
    return r


def jenis(b, p):
    return 'web' if p['periksa'] else 'glsl' if b == 'glsl' else 'gambar' if p['gambar'] else 'sql' if b == 'sql' else 'teks'


SALIN = f'<button type="button" class="tb kecil" data-a="salin">{ik("copy")}Salin</button>'
LARI = f'<button type="button" class="tb lari" data-a="jalan">{ik("play")}Jalankan</button>'


def meja_contoh(b, p, judul='Contoh'):
    j = jenis(b, p)
    hs = ''
    if j == 'teks':
        hs = f'<p>Hasil</p><pre>{e(p["keluar"], quote=False)}</pre>'
    elif j == 'sql':
        hs = f'<p>Hasil</p>{tabel(p["keluar"])}'
    msk = f'<div class="msk"><label for="ms-c">Masukan program</label><textarea id="ms-c" spellcheck="false">{e(p["masuk"], quote=False)}</textarea></div>' if p['masuk'] else ''
    return f'''<div class="mj" data-mj="contoh"><div class="kpl"><b>{judul}</b>{SALIN}</div>
{editor(p["contoh"], b)}{msk}
<div class="akt">{LARI}<button type="button" class="tb kecil" data-a="ulang" hidden>Kembalikan</button><span class="st" role="status"></span></div>
<div class="hs"{"" if hs else " hidden"}>{hs}</div></div>'''


def data_contoh(b, p):
    j = jenis(b, p)
    o = {'masuk': p['masuk'], 'label': 'Kode contoh'}
    if b in RINGAN or j in ('gambar', 'sql'):
        o['ringan'] = 1
    if j == 'teks':
        o['keluar'] = 1
    if j == 'web':
        o.update(web=1, html=p['html'], mulai=1)
        if '@media' in p['contoh']:
            o['lebarHP'] = 1
    if j == 'glsl':
        o['mulai'] = 1
    if j == 'gambar':
        o.update(gambar=1, mulai=1)
    return {k: v for k, v in o.items() if v != ''}


def html_dipakai(p):
    return f'<details class="pt"><summary>HTML yang dipakai</summary><div><pre><code>{warna(p["html"], "html")}</code></pre></div></details>' if p['html'] else ''


def basis_data():
    import sqlite3
    c = sqlite3.connect(':memory:')
    c.executescript(TOKO)
    r = ''
    for t in ('produk', 'pelanggan', 'pesanan', 'detail'):
        k = c.execute(f'SELECT * FROM {t}')
        r += f'<h4>{t}</h4>' + tabel(json.dumps([[[x[0] for x in k.description], [list(y) for y in k.fetchall()]]]))
    return f'<details class="pt"><summary>Lihat isi keempat tabel</summary><div class="hs" style="background:none;border:0">{r}</div></details>'


BD = basis_data()


def latihan(b, p, seb, lan):
    j = jenis(b, p)
    kiri = f'<h2>Latihan</h2>{par(p["soal"])}'
    if j == 'teks':
        m, k = p['kasus'][0]
        if m:
            kiri += f'<div class="cth"><div class="dg"><div><b>Kalau masukannya</b><pre>{e(m, quote=False)}</pre></div><div><b>Hasilnya</b><pre>{e(k, quote=False)}</pre></div></div></div>'
    if j in ('glsl', 'gambar'):
        kiri += '<div class="sasaran"><p>Sasaran</p><canvas width="480" height="360" role="img" aria-label="Gambar sasaran latihan"></canvas></div>'
    if j == 'web':
        kiri += '<ul class="ks" style="padding-left:1.2em">' + ''.join(f'<li>{e(x[0])}</li>' for x in p['periksa']) + '</ul>'
    if j == 'web' and p['html']:
        kiri += html_dipakai(p)
    if j == 'sql':
        kiri += BD
    kiri += f'<details class="pt"><summary>Petunjuk</summary><div>{par(p["petunjuk"])}</div></details><details class="pt" data-lihatjawab><summary>Lihat jawaban</summary><div><pre><code></code></pre><button type="button" class="tb kecil" data-pakaijawab style="margin-top:10px">Taruh di editor</button></div></details>'
    msk = ''
    if j == 'teks' and p['kasus'][0][0]:
        msk = f'<div class="msk"><label for="ms-l">Masukan program</label><textarea id="ms-l" spellcheck="false">{e(p["kasus"][0][0], quote=False)}</textarea><small>Dipakai tombol Jalankan. Tombol Periksa memakai masukannya sendiri.</small></div>'
    kj = f'''<div class="mj" data-mj="latihan"><div class="kpl"><b>Jawabanmu</b>{SALIN}</div>
{editor(awal(b, p), b)}{msk}
<div class="akt"><button type="button" class="tb lari" data-a="periksa">{ik("check")}Periksa jawaban</button><button type="button" class="tb" data-a="jalan">{"Lihat hasil" if j in ("web", "glsl", "gambar") else "Jalankan"}</button><button type="button" class="tb kecil" data-a="ulang" hidden>Mulai lagi</button><span class="st" role="status"></span></div>
<div class="hs" hidden></div><div class="ck" role="status" hidden></div></div>'''
    o = {'jawab': p['jawab'], 'label': 'Kode jawaban', 'kunci': f'{b}/{p["slug"]}'}
    if j == 'teks':
        o.update(kasus=p['kasus'], masuk=p['kasus'][0][0])
    if j == 'web':
        o.update(web=1, html=p['html'], periksa=p['periksa'])
    if j == 'gambar':
        o['gambar'] = 1
    if j == 'sql':
        o.update(periksaq=p['periksaq'], urut=int(p['urut']))
    return f'<section class="dua lt" id="latihan"><div class="kiri">{kiri}</div>{kj}</section>', {k: v for k, v in o.items() if v not in ('', 0)}


def skrip(b, P):
    s = ['warna.js', 'jalan.js', 'petunjuk.js']
    if b in ('basic', 'glsl'):
        s.append('seni.js')
    if b == 'assembly':
        s.append('asm-halaman.js')
    return s + ['halaman.js']


C.tambah('asm-halaman.js', open(os.path.join(SINI, 'mesin', 'asm.js'), 'rb').read())


def cocok(pilihan, maks=70):
    for x in pilihan:
        if len(x) <= maks:
            return x
    raise AssertionError(pilihan)


def desk(*pilihan):
    for x in pilihan:
        if 70 <= len(x) <= 175:
            return x
    raise AssertionError([(len(x), x) for x in pilihan])


JUDUL_CARI = {'halo': 'Hello world', 'teks': 'Mengolah string', 'masukan': 'Input', 'pilihan': 'Switch case', 'daftar': 'Array dan list', 'pasangan': 'Map dan dictionary', 'objek': 'Class dan objek', 'galat': 'Error handling', 'nilai': 'Lambda, filter, dan map'}
BANDING_CEPAT = [x for x in D.URUT if any(p['umum'] for p in B[x]['P'])]


def halaman_pelajaran(b):
    x, P = B[b], B[b]['P']
    for i, p in enumerate(P):
        n, jd = N[b], p['judul']
        seb, lan = P[i - 1] if i else None, P[i + 1] if i + 1 < len(P) else None
        judul = f'{jd} {"dengan" if jd.startswith("Proyek") or b == "sql" or not (p["umum"] or b in ("html", "css", "glsl", "assembly", "prolog", "basic")) else "di"} {n}'
        jejak = [('Kodingku', A), (n, u_b(b)), (jd, u_p(b, p))]
        kiri = (f'<h2>Idenya</h2>{par(p["konsep"])}<h2>Di {e(n)}</h2>{par(p["t"])}' if p['umum'] else par(p['t']))
        if p['html']:
            kiri += html_dipakai(p)
        if b == 'sql':
            kiri += BD
        lt, dl = latihan(b, p, seb, lan)
        bd = ''
        if p['umum']:
            lain = [y for y in BANDING_CEPAT if y != b and any(q['k'] == p['k'] for q in B[y]['P'])]
            bw = 'javascript' if b == 'python' else 'python'
            bd = f'''<section class="bnd" data-data="{A}data/" data-slug="{p['slug']}" data-k="{p['k']}"><h2>Program yang sama di bahasa lain</h2>
<div class="pilih" role="group" aria-label="Pilih bahasa pembanding">{''.join(f'<button type="button" class="tb kecil" data-id="{y}" aria-pressed="{'true' if y == bw else 'false'}">{e(N[y])}</button>' for y in lain)}</div>
<div class="sj"><div><p><b>{e(n)}</b></p><pre class="kdd"><code>{warna(p["contoh"], b)}</code></pre></div><div data-kanan><p data-namakanan><b>{e(N[bw])}</b><a href="{A}{bw}/{p['slug']}/">Buka pelajarannya</a></p><pre class="kdd"><code>{warna(next(q for q in B[bw]['P'] if q['k'] == p['k'])['contoh'], bw)}</code></pre></div></div>
<p class="ks"><a href="{A}banding/{p['slug']}/">Lihat {e(kecil(jd))} dalam {len(lain) + 1} bahasa sekaligus</a></p></section>'''
        nav = '<nav class="lj" aria-label="Pelajaran lain">' + (f'<a href="{u_p(b, seb)}"><span>Sebelumnya</span><b>{e(seb["judul"])}</b></a>' if seb else '') + (f'<a href="{u_p(b, lan)}"><span>Berikutnya</span><b>{e(lan["judul"])}</b></a>' if lan else f'<a href="{u_b(b)}"><span>Tamat</span><b>Semua pelajaran {e(n)}</b></a>') + '</nav>'
        dt = {'h': 'pelajaran', 'b': b, 'n': n, 's': p['slug'], 'j': jd, 't': p['k'], 'contoh': data_contoh(b, p), 'latihan': dl}
        if b == 'sql':
            dt['toko'] = f'{A}mesin/toko.sql?v={VM["toko.sql"]}'
        if lan:
            dt['lanjut'] = [u_p(b, lan), lan['judul']]
        jc = f'{JUDUL_CARI.get(p["k"], jd)} di {n}' if p['umum'] and p['k'] in JUDUL_CARI else judul
        ket = '' if b in DALAM else f'<p class="ks">Kode {e(n)} dikompilasi di {"Compiler Explorer atau Wandbox" if True else ""}, layanan umum yang gratis. Jangan menulis kata sandi atau data pribadi di dalam kode.</p>'
        C.halaman(f'{b}/{p["slug"]}/', cocok([f'{jc}: Contoh dan Latihan | Kodingku', f'{jc}: Contoh Program | Kodingku', f'{jc} | Kodingku', jc]),
                  desk(f'{jc}: penjelasan singkat, contoh program yang bisa langsung dijalankan di browser, dan latihan dengan pemeriksaan otomatis. Gratis, bahasa Indonesia.', f'{jc}: contoh program yang bisa langsung dijalankan, penjelasan singkat, dan latihan dengan pemeriksaan otomatis. Gratis.', f'{jc}: contoh yang bisa langsung dijalankan dan latihan dengan pemeriksaan otomatis.'),
                  f'''<main id="isi" class="lebar">
{remah(jejak)}
<header class="kpl1"><h1>{e(judul)}</h1><p>{e(p["sub"])}</p></header>
<section class="dua"><div class="kiri">{kiri}</div><div style="min-width:0">{meja_contoh(b, p)}{ket}</div></section>
{lt}
{bd}
{nav}
</main>''', aktif=A, jejak=jejak, skrip=skrip(b, p), data=data(dt) + VER,
                  ld=[{'@type': 'LearningResource', 'name': judul, 'description': p['sub'], 'inLanguage': 'id', 'learningResourceType': 'Tutorial', 'isAccessibleForFree': True, 'teaches': jd, 'url': DASAR + u_p(b, p), 'isPartOf': {'@type': 'Course', 'name': f'Belajar {n}', 'url': DASAR + u_b(b)}}])


def rumpun_ket(b):
    k = next(r for r in D.RUMPUN if r[0] == B[b]['rum'])
    return k, [y for y in k[3].split() if y != b]


def silabus(b, sekarang=None):
    return '<ol class="urut">' + ''.join(f'<li data-pl="{b}/{p["slug"]}"><a href="{u_p(b, p)}"><b>{e(p["judul"])}</b><small>{e(p["sub"])}</small></a></li>' for p in B[b]['P']) + '</ol>'


def faq_bahasa(b):
    n, s = N[b], int(B[b]['hd']['sulit'])
    r = [(f'Bisakah belajar {e(n)} lewat HP?', 'Bisa. Kode ditulis dan dijalankan langsung di halaman ini, dan ada baris tombol simbol supaya tidak repot mencari kurung di papan ketik HP. Kemajuanmu disimpan di perangkat yang kamu pakai.')]
    if b in DALAM:
        r.append(('Di mana kodenya dijalankan?', 'Di perangkatmu sendiri. Kode yang kamu tulis tidak dikirim ke mana pun.' + (' Mesin Python-nya diunduh sekali dari cdn.jsdelivr.net, sekitar 6 MB.' if b == 'python' else ' Mesinnya diunduh sekali, sekitar 3,4 MB.' if b == 'php' else ' Mesinnya diunduh sekali, sekitar 2,3 MB.' if b == 'prolog' else '')))
    else:
        r.append(('Di mana kodenya dijalankan?', f'Kode {e(n)} harus dikompilasi, jadi kodenya dikirim ke layanan kompilator umum yang gratis, yaitu Compiler Explorer atau Wandbox. Jangan menulis kata sandi atau data pribadi di dalam kode.'))
    r.append((f'Apakah {e(n)} sulit untuk pemula?', {1: f'Tidak. {e(n)} termasuk yang paling mudah untuk memulai, bahkan kalau kamu belum pernah koding.', 2: f'Tidak terlalu. {e(n)} cukup ramah untuk pemula, asal pelajarannya diikuti berurutan.', 3: f'Sedang. {e(n)} punya lebih banyak aturan, tetapi masih bisa dijadikan bahasa pertama kalau kamu telaten.', 4: f'Cukup sulit. {e(n)} lebih enak dipelajari setelah menguasai satu bahasa yang lebih mudah, misalnya Python.', 5: f'Ya, {e(n)} termasuk yang sulit. Sebaiknya pelajari dulu satu bahasa yang lebih mudah, baru ke sini.'}[s]))
    r.append(('Apakah contohnya sudah diperiksa?', f'Sudah. Setiap contoh dan jawaban latihan {e(n)} di sini benar-benar dijalankan lebih dulu, dan hasil yang ditampilkan adalah keluaran aslinya.'))
    return r


def halaman_bahasa(b):
    x, P, hd = B[b], B[b]['P'], B[b]['hd']
    n, s = hd['nama'], int(hd['sulit'])
    (_, rn, _, _), tmn = rumpun_ket(b)
    jejak = [('Kodingku', A), (n, u_b(b))]
    skl = '<span class="skl" aria-hidden="true">' + ''.join(f'<i{" class=ya" if i < s else ""}></i>' for i in range(5)) + '</span>'
    fakta = [('Lahir', hd['tahun']), ('Pembuat', e(hd['oleh'])), ('Tingkat', skl + SULIT[s]), ('Tipe data', e(hd['tipe'])), ('Dipakai untuk', e(', '.join([y if i == 0 else kecil(y) for i, y in enumerate(hd['pakai'].split('|'))]))), ('Tahukah kamu', e(hd['terkenal']))]
    fq = faq_bahasa(b)
    p0 = P[0]
    dt = {'h': 'bahasa', 'b': b, 'n': n, 's': '', 'contoh': data_contoh(b, p0), 'pel': [[p['slug'], p['judul']] for p in P]}
    if b == 'sql':
        dt['toko'] = f'{A}mesin/toko.sql?v={VM["toko.sql"]}'
    ed = '' if b == 'css' else f'<a class="tb" href="{A}editor/#b={b}">{ik("square-terminal")}Editor {e(n)}</a>'
    C.halaman(f'{b}/', cocok([f'Belajar {n} dari Nol: {len(P)} Pelajaran + Latihan | Kodingku', f'Belajar {n} dari Nol, Langsung Praktik | Kodingku', f'Belajar {n} dari Nol | Kodingku']),
              desk(f'Belajar {n} dalam bahasa Indonesia: {len(P)} pelajaran dengan contoh yang bisa langsung dijalankan di browser dan latihan yang diperiksa otomatis. Gratis, tanpa memasang apa pun.', f'Belajar {n} dalam bahasa Indonesia: {len(P)} pelajaran, contoh yang bisa langsung dijalankan, dan latihan yang diperiksa otomatis. Gratis.'),
              f'''<main id="isi" class="lebar">
{remah(jejak)}
<header class="kpb">{tut(b, tag='div', kls='bsr', nama=False)}<h1>Belajar {e(n)}</h1><p>{e(hd["ringkas"])}</p></header>
<section class="dua"><div class="kiri"><dl class="fakta">{''.join(f'<dt>{k}</dt><dd>{v}</dd>' for k, v in fakta)}</dl>
<div class="baris"><a class="tb isi" data-lanjutkan href="{u_p(b, p0)}">Mulai pelajaran pertama</a>{ed}<a class="tb" href="{u_b(b)}ringkasan/">{ik("file-text")}Lembar ringkas</a></div><p class="ks" data-kemajuan></p></div>
<div style="min-width:0">{meja_contoh(b, p0, 'Coba langsung')}</div></section>
<section class="bagian"><header><h2>{len(P)} pelajaran {e(n)}</h2><p>Kerjakan berurutan. Setiap pelajaran berisi penjelasan singkat, satu contoh, dan satu latihan.</p></header>{silabus(b)}</section>
<section class="bagian bacaan"><h2>Tentang {e(n)}</h2>{par(x["tentang"])}</section>
<section class="bagian bacaan"><h2>Memasang {e(n)} di komputer</h2><ol class="psg">{''.join(f'<li><span>{md(y)}</span></li>' for y in x["pasang"])}</ol><p class="ks">Sumber resmi: <a href="{hd["situs"]}" rel="noopener">{e(re.sub(r"^https?://(www[.])?|/$", "", hd["situs"]))}</a>. Panduan lanjutan dalam bahasa Inggris: <a href="{hd["dok"]}" rel="noopener">{e(re.sub(r"^https?://(www[.])?", "", hd["dok"]).split("/")[0])}</a>.</p></section>
<section class="bagian bacaan"><h2>Kesalahan yang sering terjadi di {e(n)}</h2><dl class="slh">{''.join(f'<dt>{md(a)}</dt><dd>{md(z)}</dd>' for a, z in x["salah"])}</dl></section>
<section class="bagian bacaan"><h2>Pertanyaan tentang belajar {e(n)}</h2>{tanya(fq)}</section>
<section class="lain"><h2>Bahasa lain di rumpun {e(kecil(rn))}</h2><ul>{''.join(f'<li><a href="{u_b(y)}">{e(N[y])}</a></li>' for y in tmn)}</ul></section>
</main>''', aktif=A, jejak=jejak, skrip=skrip(b, p0), data=data(dt) + VER,
              ld=[{'@type': 'Course', 'name': f'Belajar {n}', 'description': hd['ringkas'], 'inLanguage': 'id', 'isAccessibleForFree': True, 'url': DASAR + u_b(b), 'provider': {'@type': 'Organization', 'name': 'Urusanku', 'url': DASAR + '/'}, 'hasCourseInstance': {'@type': 'CourseInstance', 'courseMode': 'online', 'courseWorkload': f'PT{max(3, len(P) // 3)}H'}, 'offers': {'@type': 'Offer', 'price': 0, 'priceCurrency': 'IDR', 'category': 'Free'}}, ld_tanya(fq)])
    # lembar ringkas
    jejak2 = jejak + [('Lembar ringkas', u_b(b) + 'ringkasan/')]
    isi = ''.join(f'<section><h2><a href="{u_p(b, p)}">{e(p["judul"])}</a></h2><pre class="kdd"><code>{warna(p["contoh"], b)}</code></pre></section>' for p in P)
    C.halaman(f'{b}/ringkasan/', cocok([f'Lembar Ringkas {n}: Semua Contoh Kode Satu Halaman | Kodingku', f'Lembar Ringkas {n}: Contoh Kode Satu Halaman | Kodingku', f'Lembar Ringkas {n} | Kodingku']),
              desk(f'Lembar ringkas (cheat sheet) {n}: {len(P)} contoh kode dari halo dunia sampai proyek kecil dalam satu halaman. Bisa dicetak atau disimpan sebagai PDF.', f'Lembar ringkas (cheat sheet) {n}: {len(P)} contoh kode dalam satu halaman, bisa dicetak.'),
              f'''<main id="isi" class="lebar">
{remah(jejak2)}
<header class="kpl1"><h1>Lembar ringkas {e(n)}</h1><p>{len(P)} contoh dalam satu halaman, untuk dicontek saat menulis kode.</p></header>
<p class="baris jangan-cetak" style="margin-top:16px"><button type="button" class="tb" onclick="print()">{ik("printer")}Cetak atau simpan PDF</button><a class="tb" href="{u_b(b)}">Kembali ke pelajaran {e(n)}</a></p>
<div class="lmp">{isi}</div></main>''', aktif=A, jejak=jejak2)


def halaman_topik():
    for k in UMUM:
        T, sg = TOPIK[k], D.TOPIK_SLUG[k]
        L = [(b, next(p for p in B[b]['P'] if p['k'] == k)) for b in D.URUT if any(p['k'] == k for p in B[b]['P'])]
        jd = T['judul'][0]
        jejak = [('Kodingku', A), ('Bandingkan', A + 'banding/'), (jd, f'{A}banding/{sg}/')]
        baris = sorted(((p['contoh'].count('\n') + 1, b) for b, p in L))
        kel = next((p['keluar'] for b, p in L if b == 'python'), '')
        isi = ''.join(f'<article id="{b}"><header>{tut(b, nama=False, attr=" tabindex=-1 aria-hidden=true")}<h2><a href="{u_p(b, p)}">{e(N[b])}</a></h2><small>{p["contoh"].count(chr(10)) + 1} baris</small></header><pre class="kdd"><code>{warna(p["contoh"], b)}</code></pre></article>' for b, p in L)
        lain = ''.join(f'<li><a href="{A}banding/{D.TOPIK_SLUG[q]}/"{" aria-current=page" if q == k else ""}>{e(TOPIK[q]["judul"][0])}</a></li>' for q in UMUM)
        jq = JUDUL_CARI.get(k, jd)
        C.halaman(f'banding/{sg}/', cocok([f'{jq} dalam {len(L)} Bahasa Pemrograman | Kodingku', f'{jq} dalam {len(L)} Bahasa | Kodingku']),
                  desk(f'{jq} ditulis dalam {len(L)} bahasa pemrograman: Python, JavaScript, Java, C, C++, PHP, Go, dan lainnya. Program yang sama, supaya mudah dibandingkan.', f'{jd} dalam {len(L)} bahasa pemrograman, dari Python sampai COBOL. Program yang sama, supaya mudah dibandingkan.'),
                  f'''<main id="isi" class="lebar">
{remah(jejak)}
<header class="kpl1"><h1>{e(jd)} dalam {len(L)} bahasa</h1><p>Semua program di halaman ini menampilkan hasil yang sama. Yang paling pendek {baris[0][0]} baris ({e(N[baris[0][1]])}), yang paling panjang {baris[-1][0]} baris ({e(N[baris[-1][1]])}).</p></header>
<div class="cth" style="max-width:420px"><b>Hasilnya</b><pre>{e(kel, quote=False)}</pre></div>
<div class="grd">{isi}</div>
<section class="lain"><h2>Topik lain</h2><ul>{lain}</ul></section>
</main>''', aktif=A + 'banding/', jejak=jejak)


ALASAN = {
    'python': 'Kodenya pendek dan mudah dibaca, jadi kamu bisa fokus ke cara berpikirnya dulu.', 'html': 'Langkah pertama semua halaman web, dan hasilnya langsung terlihat.', 'css': 'Pasangan HTML untuk mengatur tampilan. Pelajari setelah HTML.', 'javascript': 'Jalan di semua browser tanpa memasang apa pun, dari tombol kecil sampai game.', 'php': 'Bisa dijalankan di hampir semua hosting murah, dan banyak lowongannya di Indonesia.', 'typescript': 'JavaScript yang lebih aman, banyak dipakai di tim besar.',
    'kotlin': 'Bahasa utama untuk aplikasi Android.', 'dart': 'Dengan Flutter, satu kode jadi aplikasi Android dan iPhone sekaligus.', 'swift': 'Bahasa resmi untuk aplikasi iPhone. Kamu perlu komputer Mac untuk membuat aplikasinya.', 'java': 'Dipakai di kampus, bank, dan perusahaan besar. Aturannya ketat sehingga kebiasaanmu jadi rapi.', 'csharp': 'Bahasa mesin game Unity, sekaligus andalan aplikasi Windows.', 'lua': 'Kecil dan mudah, dipakai di dalam banyak game. Versi Luau dipakai Roblox.', 'cpp': 'Cepat dan lengkap, bahasa yang paling banyak dipakai di olimpiade informatika.', 'c': 'Mengajarkan apa yang sebenarnya terjadi di dalam komputer, dan dipakai di mikrokontroler.',
    'sql': 'Dibutuhkan di hampir semua pekerjaan yang menyentuh data, dan bisa dipelajari dalam hitungan hari.', 'r': 'Dibuat khusus untuk statistik, cocok untuk skripsi dan penelitian.', 'julia': 'Untuk hitungan ilmiah yang berat, tetapi tetap enak ditulis.', 'vb': 'Mirip dengan makro Excel, jadi langsung terpakai di kantor.', 'pascal': 'Dirancang untuk mengajar, dan masih dipakai di sebagian sekolah.', 'basic': 'Paling sedikit aturannya, dan langsung bisa menggambar.', 'go': 'Sederhana dan cepat, banyak dipakai untuk server.', 'rust': 'Secepat C++ dengan penjagaan memori yang ketat.', 'bash': 'Bahasa terminal Linux untuk mengotomatiskan pekerjaan server.', 'assembly': 'Melihat langsung isi register prosesor, satu perintah demi satu.', 'glsl': 'Membuat efek cahaya dan pola bergerak langsung di kartu grafis.', 'ruby': 'Kodenya terbaca seperti kalimat, enak untuk membuat situs dengan cepat.',
}
TUJUAN = [
    ('web', 'Halaman web', {'html': 9, 'javascript': 7, 'css': 6, 'php': 6, 'typescript': 4, 'ruby': 2}), ('hp', 'Aplikasi HP', {'kotlin': 8, 'dart': 8, 'swift': 5, 'java': 4, 'javascript': 2}), ('game', 'Game', {'csharp': 8, 'lua': 6, 'cpp': 5, 'javascript': 4, 'python': 3, 'basic': 1, 'glsl': 2}), ('data', 'Mengolah data atau kecerdasan buatan', {'python': 9, 'sql': 7, 'r': 6, 'julia': 3}),
    ('alat', 'Alat elektronik dan robot', {'cpp': 8, 'c': 8, 'python': 4, 'assembly': 2, 'rust': 1}), ('kantor', 'Mengotomatiskan pekerjaan kantor', {'python': 8, 'vb': 6, 'sql': 5, 'javascript': 2}), ('server', 'Server dan jaringan', {'go': 7, 'bash': 6, 'python': 5, 'java': 4, 'php': 3, 'rust': 3}), ('belum', 'Belum tahu', {'python': 7, 'javascript': 5, 'html': 5, 'basic': 3}),
]
PERTANYAAN = [
    ('p', 'Kamu sudah pernah koding?', [('0', 'Belum sama sekali'), ('1', 'Sedikit'), ('2', 'Sudah menguasai satu bahasa')]), ('u', 'Belajarnya untuk apa?', [('sekolah', 'Tugas sekolah atau kuliah'), ('kerja', 'Mencari kerja'), ('hobi', 'Hobi dan proyek sendiri'), ('lomba', 'Olimpiade informatika')]), ('s', 'Mana yang lebih kamu suka?', [('cepat', 'Cepat melihat hasilnya'), ('rapi', 'Rapi dan teratur'), ('dalam', 'Paham sampai ke dalam mesin')]),
]
BOBOT = {'u': {'sekolah': {'python': 2, 'cpp': 1.5, 'c': 1.5, 'java': 1.5, 'pascal': 2, 'php': 1, 'sql': 1, 'vb': 1}, 'kerja': {'javascript': 2, 'java': 2, 'php': 1.5, 'python': 1.5, 'sql': 2, 'kotlin': 1, 'csharp': 1, 'typescript': 1.5, 'go': 1.5}, 'hobi': {'python': 1, 'lua': 1, 'javascript': 1}, 'lomba': {'cpp': 9, 'python': 3, 'pascal': 3, 'c': 2}}, 's': {'cepat': {'html': 2, 'javascript': 2, 'basic': 2, 'python': 1.5, 'lua': 1}, 'rapi': {'java': 1.5, 'csharp': 1.5, 'typescript': 1.5, 'kotlin': 1.5, 'go': 1.5, 'python': .5}, 'dalam': {'c': 3, 'cpp': 2, 'rust': 2, 'assembly': 2.5}}}


def halaman_depan():
    n_pel = sum(len(x['P']) for x in B.values())
    papan = ''.join('<div class="rw">' + ''.join(tut(b, attr=f' data-id="{b}" data-bh="{b}"') for b in r) + '</div>' for r in D.PAPAN)
    ket = ''.join(f'<li class="r-{k}"><i></i>{e(nm)}</li>' for k, nm, _, _ in D.RUMPUN)
    p0 = next(p for p in B['python']['P'] if p['k'] == 'fungsi')
    kode = ''.join(f'<span class="bk" style="--i:{i}">{x}</span>' for i, x in enumerate(warna(p0['contoh'], 'python').split('\n')))
    rmp = ''.join(f'<section class="rmp r-{k}" id="{k}"><div><h3><i></i>{e(nm)}</h3><p>{e(kt)}</p></div><ul>' + ''.join(f'<li><a href="{u_b(b)}">{tut(b, tag="span", nama=False, attr=f" data-bh={chr(34)}{b}{chr(34)}")}<b>{e(N[b])}</b><small>{e(B[b]["hd"]["ringkas"])}</small></a></li>' for b in l.split()) + '</ul></section>' for k, nm, kt, l in D.RUMPUN)
    topik = ''.join(f'<li><a href="{A}banding/{D.TOPIK_SLUG[k]}/"><b>{e(TOPIK[k]["judul"][0])}</b><small>{e(TOPIK[k]["judul"][1])}</small></a></li>' for k in UMUM)
    fq = [('Apakah benar-benar gratis?', 'Ya. Semua pelajaran, latihan, dan editor bisa dipakai tanpa biaya dan tanpa akun.'),
          ('Harus memasang aplikasi dulu?', 'Tidak. Kode ditulis dan dijalankan langsung di browser, di HP maupun laptop. Kalau nanti ingin memasang bahasanya di komputer, langkahnya ada di halaman tiap bahasa.'),
          ('Kodeku dikirim ke mana?', f'Untuk {len(DALAM)} bahasa, seperti Python, JavaScript, PHP, dan SQL, kodenya jalan di perangkatmu sendiri. Untuk bahasa lain seperti Java dan C, kodenya dikirim ke layanan kompilator umum yang gratis, yaitu Compiler Explorer dan Wandbox. Jangan menulis kata sandi atau data pribadi di dalam kode.'),
          ('Bahasa apa yang sebaiknya dipelajari pertama?', f'Kalau belum punya tujuan, mulai dari <a href="{u_b("python")}">Python</a>. Kalau ingin membuat halaman web, mulai dari <a href="{u_b("html")}">HTML</a>. Masih bingung? <a href="{A}pilih/">Jawab empat pertanyaan</a> dan dapatkan sarannya.'),
          ('Apakah kemajuanku tersimpan?', 'Tersimpan di browser yang kamu pakai. Kalau pindah perangkat atau menghapus data browser, tanda selesainya ikut hilang.')]
    dt = {'h': 'depan', 'dt': f'{A}data/depan.json', 'n': N}
    C.halaman('', 'Belajar 45 Bahasa Pemrograman, Langsung Praktik | Kodingku', 'Belajar 45 bahasa pemrograman dalam bahasa Indonesia: Python, JavaScript, Java, C++, PHP, dan lainnya. Langsung dijalankan di browser, latihannya diperiksa otomatis.',
              f'''<main id="isi">
<section class="dpn lebar"><div class="at"><div><h1>Satu program, 45 bahasa</h1><p>Tekan satu tombol, dan lihat program yang sama ditulis dalam bahasa itu. Lalu pelajari dari nol: contohnya bisa langsung dijalankan, latihannya diperiksa otomatis.</p>
<div class="baris"><a class="tb isi" href="{u_b("python")}">Mulai dari Python</a><a class="tb" href="{A}pilih/">Bantu aku memilih</a></div></div>
<div class="layar" data-layar><div class="jd"><b data-nm>Python</b><span data-fl>main.py</span><div class="pil" role="group" aria-label="Pilih contoh program">{''.join(f'<label><input type="radio" name="tp" value="{k}"{" checked" if k == "fungsi" else ""}><span>{l}</span></label>' for k, l in (('halo', 'Halo'), ('ulang', 'Ulang'), ('fungsi', 'Fungsi')))}</div></div>
<pre aria-live="polite"><code>{kode}</code></pre><div class="bw"><p data-kt>{e(B["python"]["hd"]["ringkas"])}</p><a class="tb" data-ke href="{u_b("python")}">Belajar Python</a></div></div></div>
<div class="papan" data-papan>{papan}</div>
<ul class="rumpun" aria-label="Arti warna tombol">{ket}</ul>
<div class="lanjut" data-lanjut hidden><p><b></b><span></span></p><a class="tb isi" href="">Lanjutkan</a></div></section>
<section class="bagian lebar"><header><h2>Mulai dari mana?</h2></header><div class="mulai">
<div><h3>Belum pernah koding</h3><p>Python paling mudah dibaca. Dalam satu jam kamu sudah bisa membuat program yang menghitung dan bertanya.</p><a href="{u_b("python")}">Mulai Python</a></div>
<div><h3>Ingin membuat halaman web</h3><p>Mulai dari HTML untuk isinya, CSS untuk tampilannya, lalu JavaScript untuk geraknya.</p><a href="{u_b("html")}">Mulai HTML</a></div>
<div><h3>Tugas sekolah atau kuliah</h3><p>Pilih bahasa yang dipakai gurumu: <a href="{u_b("cpp")}">C++</a>, <a href="{u_b("java")}">Java</a>, <a href="{u_b("pascal")}">Pascal</a>, <a href="{u_b("php")}">PHP</a>, atau <a href="{u_b("sql")}">SQL</a>.</p><a href="{A}banding/">Bandingkan dua bahasa</a></div></div></section>
<section class="bagian lebar"><header><h2>Semua bahasa</h2><p>Ada {n_pel} pelajaran. Setiap contoh dan jawabannya sudah dijalankan lebih dulu, jadi hasil yang kamu lihat adalah keluaran aslinya.</p></header>{rmp}</section>
<section class="bagian lebar"><header><h2>Enam belas topik yang sama di setiap bahasa</h2><p>Karena urutannya sama, bahasa kedua jauh lebih cepat dipelajari daripada yang pertama. Tekan satu topik untuk melihatnya dalam semua bahasa sekaligus.</p></header><ol class="urut">{topik}</ol></section>
<section class="bagian lebar"><header><h2>Alat pendukung</h2></header><ul class="tj">
<li><a href="{A}editor/">{ik("square-terminal")}<b>Editor kode online</b><span>Tulis dan jalankan kode dalam 44 bahasa, lalu bagikan lewat tautan.</span></a></li>
<li><a href="{A}banding/">{ik("columns-2")}<b>Bandingkan dua bahasa</b><span>Lihat 16 program yang sama berdampingan.</span></a></li>
<li><a href="{A}semua/">{ik("book-open")}<b>Kamus bahasa pemrograman</b><span>Lebih dari 200 bahasa, lengkap dengan tahun, pembuat, dan kegunaannya.</span></a></li>
<li><a href="/alatku/belajar-koding.html">{ik("blocks")}<b>Koding dengan balok</b><span>Untuk anak yang belum lancar mengetik.</span></a></li></ul></section>
<section class="bagian sempit"><h2>Pertanyaan yang sering muncul</h2>{tanya(fq)}</section>
</main>''', aktif=A, skrip=['warna.js', 'jalan.js', 'halaman.js', 'depan.js'], data=data(dt) + VER,
              ld=[{'@type': 'WebSite', 'name': 'Kodingku', 'url': DASAR + A, 'inLanguage': 'id'}, {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'url': DASAR + u_b(b), 'name': f'Belajar {N[b]}'} for i, b in enumerate(D.URUT)]}, ld_tanya(fq)])


def halaman_banding():
    jejak = [('Kodingku', A), ('Bandingkan', A + 'banding/')]
    ps = lambda pl: ''.join(f'<option value="{b}"{" selected" if b == pl else ""}>{e(N[b])}</option>' for b in sorted(BANDING_CEPAT, key=lambda y: N[y].lower()))
    a, z = 'python', 'javascript'
    def isi(k):
        pa, pz = (next(p for p in B[y]['P'] if p['k'] == k) for y in (a, z))
        return f'<section class="bagian" data-k="{k}"><h2>{e(TOPIK[k]["judul"][0])}</h2><div class="bnd" style="margin-top:10px"><div class="sj"><div><p><b>{e(N[a])}</b></p><pre class="kdd"><code>{warna(pa["contoh"], a)}</code></pre></div><div><p><b>{e(N[z])}</b></p><pre class="kdd"><code>{warna(pz["contoh"], z)}</code></pre></div></div></div></section>'
    topik = ''.join(f'<li><a href="{A}banding/{D.TOPIK_SLUG[k]}/">{e(TOPIK[k]["judul"][0])}</a></li>' for k in UMUM)
    dt = {'h': 'banding', 'dt': A + 'data/', 'v': 1, 'f': {b: [N[b], B[b]['hd']['tahun'], SULIT[int(B[b]['hd']['sulit'])], B[b]['hd']['tipe'], B[b]['hd']['pakai'].replace('|', ', ')] for b in BANDING_CEPAT}}
    C.halaman('banding/', 'Bandingkan Dua Bahasa Pemrograman Berdampingan | Kodingku', f'Bandingkan dua bahasa pemrograman berdampingan: 16 program yang sama, dari halo dunia sampai struk warung. Pilih dari {len(BANDING_CEPAT)} bahasa, gratis.',
              f'''<main id="isi" class="lebar">
{remah(jejak)}
<header class="kpl1"><h1>Bandingkan dua bahasa</h1><p>Enam belas program yang hasilnya sama, ditulis berdampingan. Pilih dua bahasa.</p></header>
<div class="cari"><label class="isian" style="flex:1 1 220px">Bahasa pertama<select data-a>{ps(a)}</select></label><label class="isian" style="flex:1 1 220px">Bahasa kedua<select data-z>{ps(z)}</select></label></div>
<div class="gulir"><table class="tb1" data-fakta><tbody></tbody></table></div>
<div data-isi>{''.join(isi(k) for k in UMUM)}</div>
<section class="lain"><h2>Satu topik dalam semua bahasa</h2><ul>{topik}</ul></section>
</main>''', aktif=A + 'banding/', jejak=jejak, skrip=['warna.js', 'jalan.js', 'halaman.js', 'banding.js'], data=data(dt) + VER)


def halaman_editor():
    jejak = [('Kodingku', A), ('Editor', A + 'editor/')]
    bs = [b for b in D.URUT if b != 'css']
    opt = ''.join(f'<optgroup label="{e(nm)}">' + ''.join(f'<option value="{b}">{e(N[b])}</option>' for b in l.split() if b != 'css') + '</optgroup>' for _, nm, _, l in D.RUMPUN)
    dt = {'h': 'editor', 'dt': A + 'data/', 'toko': f'{A}mesin/toko.sql?v={VM["toko.sql"]}', 'f': {b: [N[b], B[b]['hd']['berkas'], KRG[b]['k0'], int(b in RINGAN), int(any(p['umum'] for p in B[b]['P']))] for b in bs}, 't': {p['k']: p['judul'] for b in B.values() for p in b['P']}}
    fq = [('Bahasa apa saja yang bisa dijalankan?', ', '.join(f'<a href="{u_b(b)}">{e(N[b])}</a>' for b in bs) + '.'),
          ('Bagaimana cara memberi masukan ke program?', 'Tulis masukannya di kotak "Masukan program" sebelum menekan Jalankan, satu baris untuk satu masukan. Program akan membacanya berurutan.'),
          ('Berapa lama program boleh berjalan?', 'Sekitar 15 detik di perangkat, dan sekitar 10 detik di layanan kompilator. Program yang lebih lama dihentikan otomatis.'),
          ('Apakah kodeku tersimpan?', 'Kode terakhir untuk tiap bahasa disimpan di browser ini. Untuk menyimpannya sendiri, tekan Unduh. Tombol Bagikan membuat tautan yang berisi kodenya, tanpa menyimpan apa pun di server.')]
    C.halaman('editor/', 'Editor Kode Online: Jalankan 44 Bahasa Pemrograman | Kodingku', 'Editor dan kompilator online gratis untuk 44 bahasa: C, C++, Java, Python, PHP, Pascal, Go, Kotlin, dan lainnya. Tulis, jalankan, lalu bagikan lewat tautan.',
              f'''<main id="isi" class="lebar">
{remah(jejak)}
<header class="kpl1"><h1>Editor kode online</h1><p>Pilih bahasanya, tulis kodenya, lalu tekan Jalankan. Bisa juga dengan Ctrl + Enter.</p></header>
<div class="cari"><label class="isian" style="flex:1 1 220px">Bahasa<select data-bahasa>{opt}</select></label><label class="isian" style="flex:1 1 220px">Buka contoh<select data-contoh><option value="">Pilih contoh</option></select></label></div>
<div data-tempat></div>
<p class="ks" data-ket></p>
<section class="bagian bacaan"><h2>Pertanyaan tentang editor ini</h2>{tanya(fq)}</section>
</main>''', aktif=A + 'editor/', jejak=jejak, skrip=['warna.js', 'jalan.js', 'petunjuk.js', 'seni.js', 'asm-halaman.js', 'halaman.js', 'editor.js'], data=data(dt) + VER,
              ld=[{'@type': 'WebApplication', 'name': 'Editor Kodingku', 'url': f'{DASAR}{A}editor/', 'applicationCategory': 'DeveloperApplication', 'operatingSystem': 'Web', 'inLanguage': 'id', 'offers': {'@type': 'Offer', 'price': 0, 'priceCurrency': 'IDR'}}, ld_tanya(fq)])


RN = {k: nm for k, nm, _, _ in D.RUMPUN}


def halaman_semua():
    L = [(hd['nama'], hd['tahun'], hd['oleh'], RN[B[b]['rum']], hd['ringkas'], b) for b in D.URUT for hd in [B[b]['hd']]]
    for ln in open(os.path.join(SINI, 'ensiklopedia.txt'), encoding='utf-8').read().strip().split('\n'):
        L.append(tuple(x.strip() for x in ln.split(' | ')) + ('',))
    assert len({x[0] for x in L}) == len(L)
    L.sort(key=lambda x: x[0].lower())
    jejak = [('Kodingku', A), ('Kamus bahasa', A + 'semua/')]
    jn = sorted({x[3] for x in L}, key=str.lower)
    br = ''.join(f'<tr data-j="{e(j)}"><th scope="row">{f"<a href={chr(34)}{u_b(b)}{chr(34)}>{e(n)}</a>" if b else e(n)}</th><td>{t}</td><td>{e(o)}</td><td>{e(k)}</td></tr>' for n, t, o, j, k, b in L)
    tertua = ', '.join(f'{n} ({t})' for n, t, *_ in sorted(L, key=lambda x: int(x[1]))[:6])
    C.halaman('semua/', f'Daftar {len(L)} Bahasa Pemrograman, Tahun dan Pembuatnya | Kodingku', f'Kamus {len(L)} bahasa pemrograman dari tahun 1945 sampai sekarang: tahun lahir, pembuat, dan kegunaannya, dijelaskan singkat dalam bahasa Indonesia.',
              f'''<main id="isi" class="lebar">
{remah(jejak)}
<header class="kpl1"><h1>Kamus bahasa pemrograman</h1><p>Ada {len(L)} bahasa di sini, dari yang dipakai jutaan orang sampai yang dibuat untuk iseng. Nama yang bergaris bawah punya pelajaran di Kodingku.</p></header>
<p class="bacaan" style="margin-top:14px">Di seluruh dunia sudah tercatat ribuan bahasa pemrograman, dan daftar ini memuat yang paling berpengaruh. Enam yang tertua di sini: {e(tertua)}.</p>
<div class="cari"><input type="search" data-cari placeholder="Cari nama, pembuat, atau kegunaan" aria-label="Cari bahasa"><select data-jenis aria-label="Saring menurut jenis"><option value="">Semua jenis</option>{''.join(f'<option>{e(x)}</option>' for x in jn)}</select><label class="centang" style="padding:0;align-items:center"><input type="checkbox" data-ada style="margin:0"> Hanya yang ada pelajarannya</label></div>
<p class="ks" data-jumlah role="status">{len(L)} bahasa</p>
<table class="ens"><thead><tr><th scope="col"><button type="button" data-urut="0">Nama</button></th><th scope="col"><button type="button" data-urut="1">Tahun</button></th><th scope="col">Pembuat</th><th scope="col">Untuk apa</th></tr></thead><tbody>{br}</tbody></table>
</main>''', aktif=A + 'semua/', jejak=jejak, skrip=['jalan.js', 'halaman.js', 'semua.js'], data=data({'h': 'semua'}))
    return len(L)


def halaman_pilih():
    jejak = [('Kodingku', A), ('Pilih bahasa', A + 'pilih/')]
    f = f'<fieldset><legend>Apa yang ingin kamu buat?</legend><div class="pil">{"".join(f"<label><input type=radio name=t value={k}><span>{e(n)}</span></label>" for k, n, _ in TUJUAN)}</div></fieldset>' + ''.join(f'<fieldset><legend>{e(j)}</legend><div class="pil">{"".join(f"<label><input type=radio name={k} value={v}><span>{e(n)}</span></label>" for v, n in o)}</div></fieldset>' for k, j, o in PERTANYAAN)
    tbl = ''.join(f'<tr><th scope="row">{e(n)}</th><td>{", ".join(f"<a href={chr(34)}{u_b(b)}{chr(34)}>{e(N[b])}</a>" for b in sorted(w, key=lambda y: -w[y])[:4])}</td></tr>' for k, n, w in TUJUAN if k != 'belum')
    fq = [('Bahasa pemrograman apa yang paling mudah untuk pemula?', f'<a href="{u_b("python")}">Python</a> paling sering disarankan karena kodenya pendek dan mudah dibaca. <a href="{u_b("html")}">HTML</a> juga mudah karena hasilnya langsung terlihat, walaupun kegunaannya khusus untuk halaman web.'),
          ('Apakah harus belajar banyak bahasa?', 'Tidak. Kuasai satu dulu sampai bisa membuat program kecil sendiri. Bahasa kedua akan jauh lebih cepat, karena variabel, perulangan, dan fungsi ada di hampir semuanya.'),
          ('Bahasa apa yang paling banyak dipakai sekarang?', 'Menurut <a href="https://www.tiobe.com/tiobe-index/" rel="noopener">indeks TIOBE</a> bulan Desember 2026, lima teratasnya Python, C, Java, C++, dan C#. Urutan ini berubah setiap bulan dan dihitung dari banyaknya pencarian, jadi pakai sebagai gambaran saja.'),
          ('Bahasa apa yang dipakai di olimpiade informatika?', f'Sebagian besar peserta memakai <a href="{u_b("cpp")}">C++</a> karena cepat dan punya banyak struktur data siap pakai.')]
    dt = {'h': 'pilih', 'tj': {k: w for k, _, w in TUJUAN}, 'bb': BOBOT, 'al': ALASAN, 'f': {b: [N[b], B[b]['hd']['singkat'], B[b]['rum'], int(B[b]['hd']['sulit'])] for b in ALASAN}}
    assert {b for _, _, w in TUJUAN for b in w} | {b for x in BOBOT.values() for y in x.values() for b in y} <= set(ALASAN)
    C.halaman('pilih/', 'Bahasa Pemrograman Apa yang Cocok Untukmu? | Kodingku', 'Bingung memilih bahasa pemrograman pertama? Jawab empat pertanyaan singkat, lalu dapatkan tiga saran bahasa yang cocok dengan tujuanmu beserta alasannya.',
              f'''<main id="isi" class="lebar">
{remah(jejak)}
<header class="kpl1"><h1>Bahasa mana yang cocok untukmu?</h1><p>Empat pertanyaan, tiga saran. Boleh diubah-ubah, hasilnya langsung mengikuti.</p></header>
<form class="kuis" data-kuis>{f}</form>
<section aria-live="polite" data-saran hidden><h2>Saran untukmu</h2><ul class="sarn"></ul></section>
<section class="bagian bacaan"><h2>Ringkasnya, menurut tujuan</h2><div class="gulir"><table class="tb1"><tbody>{tbl}</tbody></table></div></section>
<section class="bagian bacaan"><h2>Pertanyaan yang sering muncul</h2>{tanya(fq)}</section>
</main>''', aktif=A + 'pilih/', jejak=jejak, skrip=['jalan.js', 'halaman.js', 'pilih.js'], data=data(dt), ld=[ld_tanya(fq)])


def berkas_data():
    dep = {}
    for b, x in B.items():
        c = {p['k']: [p['contoh'], p['masuk'], p['keluar'] if jenis(b, p) == 'teks' else '', p['judul'], p['html']] for p in x['P']}
        C.tulis(f'data/{b}.json', polos({'n': N[b], 'f': x['hd']['berkas'], 'c': c}))
        ks = list(c)
        dep[b] = [N[b], x['hd']['berkas'], x['hd']['ringkas'], [c[k][0] for k in (('halo', 'ulang', 'fungsi') if 'fungsi' in c else ks[:3])]]
    C.tulis('data/depan.json', json.dumps(dep, ensure_ascii=False, separators=(',', ':')))


assert "    if not _st['cek']: print(v)\n" in open('/home/claude/alatku-repo/assets/py-worker.js', encoding='utf-8').read(), 'py-worker.js berubah: periksa penggantinya di jalan.js'
json.dump({b: [N[b], B[b]['hd']['ringkas'].rstrip('.') + '.', (B[b]['hd']['singkat'] + ' ' + {'cpp': 'cplusplus c plus plus dev cpp codeblocks', 'csharp': 'c sharp unity dotnet', 'fsharp': 'f sharp', 'go': 'golang', 'vb': 'visual basic net vb6 vba', 'javascript': 'js node', 'typescript': 'ts', 'python': 'py jupyter', 'pascal': 'delphi turbo free pascal lazarus', 'dart': 'flutter', 'kotlin': 'android', 'swift': 'ios iphone', 'php': 'laravel codeigniter xampp', 'html': 'website', 'css': 'style tampilan website', 'sql': 'mysql sqlite postgresql database basis data', 'r': 'statistik rstudio', 'bash': 'shell linux terminal', 'lua': 'roblox luau', 'glsl': 'shader webgl', 'java': 'netbeans eclipse', 'assembly': 'asm nasm rakitan', 'basic': 'qbasic gwbasic'}.get(b, '')).lower().strip()] for b in D.URUT}, open(os.path.join(SINI, 'daftar.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
berkas_data()
halaman_depan()
for b_ in D.URUT:
    halaman_bahasa(b_)
    halaman_pelajaran(b_)
halaman_topik()
halaman_banding()
halaman_editor()
print('kamus', halaman_semua(), 'bahasa')
halaman_pilih()
C.selesai()
