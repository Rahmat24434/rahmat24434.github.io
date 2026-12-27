#!/usr/bin/env python3
"""Pembangun Kode Pos (https://urusanku.id/kodepos/). Pakai: python3 _src/kodepos/build_kodepos.py"""
import collections
import json
import os
import re
import sys

sys.dont_write_bytecode = True
SINI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(SINI))
from cabang import HUB, Cabang, e, ik, kartu, ld_tanya, remah, ribu, sidik, slug, tanya  # noqa: E402

D = json.load(open(os.path.join(SINI, 'data.json'), encoding='utf-8'))  # dibuat oleh data.py
HITUNGKU = os.path.join(os.path.dirname(HUB), 'situs', 'hitungku')
SUMBER = '<a href="https://github.com/cahyadsn/wilayah_kodepos" target="_blank" rel="noopener">cahyadsn/wilayah_kodepos</a>'
C = Cabang('kodepos', 'Kode Pos', [('/kodepos/', 'Cari'), ('/kodepos/#provinsi', 'Per provinsi')], '#e8eef3', '#0e1824',
           f'Daftar wilayah mengikuti Kepmendagri 300.2.2-2138 Tahun 2025. Kode posnya dari proyek terbuka {SUMBER} (lisensi MIT). Untuk kiriman penting, pastikan lagi di <a href="https://kodepos.posindonesia.co.id/" target="_blank" rel="noopener">situs Pos Indonesia</a>.',
           huruf=['/aset/plus-jakarta-sans-latin-wght-normal.woff2', '/aset/courier-prime-latin-400-normal.woff2'], desk='Cari kode pos desa, kelurahan, dan kecamatan di seluruh Indonesia.')
WARNA = {'1': '#23745a', '2': '#23745a', '3': '#a4432c', '5': '#6a489e', '6': '#17697a', '7': '#8a5f06', '8': '#2b4a9b', '9': '#2b4a9b'}
BADAN = re.compile(r'^(Kabupaten Administrasi|Kabupaten|Kota Administrasi|Kota) ')
pendek = lambda n: BADAN.sub('', n)


def kode_kec(c):
    """kode -> daftar desa pada satu kecamatan, kode terbanyak lebih dulu."""
    g = collections.OrderedDict()
    for x in c[2]:
        n, k = (x, c[1]) if isinstance(x, str) else x
        g.setdefault(k, []).append(n)
    return sorted(g.items(), key=lambda i: (i[0] != c[1], i[0]))


for p in D:
    p['w'] = WARNA[p['k'][0]]
    for b in p['b']:
        semua = sorted({k for c in b['c'] for k, _ in kode_kec(c)})
        b['r'] = (semua[0], semua[-1])
        b['a'] = os.path.commonprefix(semua)
        b['jd'] = sum(len(c[2]) for c in b['c'])
        b['km'] = [k for c in b['c'] for k, _ in kode_kec(c)]
    p['a'] = os.path.commonprefix([x for b in p['b'] for x in b['r']])


def rentang(b, pisah='–'):
    return b['r'][0] if b['r'][0] == b['r'][1] else f'{b["r"][0]}{pisah}{b["r"][1]}'


def amplop(d, tombol=''):
    k = list(d['kode'].ljust(5))
    gigi = 'M4 4H116V140H4Z'
    ukuran = 9.5 if len(d['nama']) < 17 else 7.6 if len(d['nama']) < 22 else 6.2
    return f'''<div class="amplop" id="amplop"><address><span>Kepada Yth.</span><span class="ti"></span>{''.join(f'<span>{e(x)}</span>' for x in d['baris'])}</address>
<svg class="prangko" viewBox="0 0 120 144" aria-hidden="true"><mask id="gigi"><rect x="4" y="4" width="112" height="136" fill="#fff"/><path d="{gigi}" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 8"/></mask><rect x="4" y="4" width="112" height="136" fill="#fff" mask="url(#gigi)"/><rect class="latar" x="11" y="11" width="98" height="122" fill="{d['warna']}"/><path class="peta" transform="translate(17 17) scale(.86)" d="{d['gambar']}" fill="#fff" fill-rule="evenodd"/><text x="60" y="124" style="font-size:{ukuran}px">{e(d['nama'])}</text></svg>
<svg class="capos" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="55"/><circle cx="60" cy="60" r="41"/><path d="M19 48h82M19 72h82"/><text x="60" y="64" style="font-size:{11 if len(d['ibu']) < 13 else 8.4}px">{e(d['ibu'])}</text></svg>
<div class="lima" role="img" aria-label="Kode pos {d['kode']}">{''.join(f'<i>{x.strip()}</i>' for x in k)}</div></div>
<div class="baris"><button type="button" class="tb" id="salin-kode" data-perlu-kode{' disabled' if len(d['kode']) < 5 else ''}>Salin kode</button><button type="button" class="tb" id="salin-alamat" data-perlu-kode{' disabled' if len(d['kode']) < 5 else ''}>Salin alamat</button>{tombol}</div>'''


def json_isi(d):
    return f'<script type="application/json" id="awal">{json.dumps(d, ensure_ascii=False, separators=(",", ":"))}</script>'


def aset_cari():
    prov = [[p['n'], p['s'], p['w']] for p in D]
    kab, kec, desa, kode = [], [], collections.defaultdict(list), collections.defaultdict(list)
    for i, p in enumerate(D):
        for b in p['b']:
            C.tambah(f'peta/{b["k"].replace(".", "")}.txt', b['g'])
            kab.append([b['n'], b['s'], i, b['i'], '-'.join(b['r']) if b['r'][0] != b['r'][1] else b['r'][0], None, None, None, b['k'].replace('.', '')])
            for c in b['c']:
                n = len(kec)
                g = kode_kec(c)
                kec.append([c[0], len(kab) - 1, c[1]] + ([len(g)] if len(g) > 1 else []))
                for k, ds in g:
                    kode[k].append([n, '' if len(g) == 1 else ', '.join(ds)])
                for x in c[2]:
                    nm, k = (x, '') if isinstance(x, str) else x
                    h = re.sub(r'[^a-z]', '', nm.lower())[:1] or 'x'
                    desa[h].append(f'{nm}\t{b36(n)}' + (f'\t{k}' if k else ''))
    for h, d in desa.items():
        C.tambah(f'desa/{h}.txt', '\n'.join(sorted(d)))
    C.tambah('kode.json', json.dumps(dict(sorted(kode.items())), ensure_ascii=False, separators=(',', ':')))
    C.tambah('wilayah.json', json.dumps({'p': prov, 'b': kab, 'c': kec, 'h': ''.join(sorted(desa))}, ensure_ascii=False, separators=(',', ':')))
    return sidik(''.join(C.v[f] for f in sorted(C.v)))


def b36(n):
    s = ''
    while True:
        n, r = divmod(n, 36)
        s = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + s
        if not n:
            return s


def beranda(v):
    jk, jc, jd = sum(len(p['b']) for p in D), sum(len(b['c']) for p in D for b in p['b']), sum(b['jd'] for p in D for b in p['b'])
    jp = next(b for p in D for b in p['b'] if b['s'] == 'kota-jakarta-pusat')
    d = {'kode': '10110', 'baris': ['Gambir', 'Kec. Gambir', 'Kota Jakarta Pusat', 'DKI Jakarta'], 'nama': 'Jakarta Pusat', 'ibu': jp['i'], 'warna': WARNA['3'], 'gambar': jp['g']}
    fq = [('Bagaimana kalau alamatku punya dua kode pos?', 'Itu biasa di kota besar. Pakai kode kelurahannya, bukan kode kecamatannya. Kalau masih ragu, tanyakan ke kantor pos terdekat.'),
          ('Apa arti lima angka di kode pos?', 'Angka pertama menunjukkan wilayah pos, dua angka awal menunjukkan daerahnya, angka ketiga dan keempat menunjukkan kabupaten atau kecamatan, dan angka terakhir menunjukkan kelurahan atau kelompok desa.'),
          ('Salah menulis kode pos, apakah paketku sampai?', 'Biasanya tetap sampai bila nama kecamatan dan kabupatennya benar, tetapi bisa lebih lama karena salah sortir. Tulis alamat lengkap beserta nomor teleponnya.'),
          ('Kode pos dan kode wilayah KTP, sama?', 'Beda. Kode wilayah KTP adalah enam angka awal NIK yang diatur Kementerian Dalam Negeri, sedangkan kode pos diatur untuk pengiriman.')]
    prov = ''.join(f'<li><a href="/kodepos/{p["s"]}/"><b>{p["n"]}</b><span>{len(p["b"])} daerah</span></a></li>' for p in sorted(D, key=lambda x: x['n']))
    isi = f'''<main id="isi"><div class="lebar">
<div class="dua-kol"><section><h1>Kode pos seluruh Indonesia</h1><p class="lede">Ketik nama desa, kelurahan, atau kecamatan. Bisa juga dibalik: ketik kodenya untuk tahu daerahnya.</p>
<form class="carik" role="search">{ik('search')}<label class="sr" for="cari-kp">Desa, kelurahan, kecamatan, atau kode pos</label><input type="search" id="cari-kp" autocomplete="off" enterkeyhint="search" placeholder="Contoh: Gambir Jakarta" data-aset="/kodepos/aset/" data-v="{v}"></form>
<p class="ket-cari" id="ket-cari" aria-live="polite" data-awal="{ribu(jd)} desa dan kelurahan, {ribu(jc)} kecamatan, {jk} kabupaten dan kota.">{ribu(jd)} desa dan kelurahan, {ribu(jc)} kecamatan, {jk} kabupaten dan kota.</p>
<ul class="hasil-kp" id="hasil-kp" aria-label="Hasil pencarian"></ul></section>
<aside aria-label="Sampul surat">{amplop(d, '<a class="tb" id="buka-kab" href="/kodepos/dki-jakarta/kota-jakarta-pusat/">Semua kode pos Kota Jakarta Pusat</a>')}</aside></div>
<section class="bagian" id="provinsi"><header><h2>Pilih provinsi</h2></header><ul class="kol-daerah">{prov}</ul></section>
<section class="bagian bacaan"><h2>Pertanyaan umum</h2>{tanya(fq)}</section>
</div></main>'''
    C.halaman('', 'Kode Pos Seluruh Indonesia: Cari Desa, Kelurahan, Kecamatan', f'Cari kode pos {ribu(jd)} desa dan kelurahan di 514 kabupaten dan kota. Ketik nama daerahnya atau lima angka kodenya, lalu salin. Gratis dan cepat.', isi, aktif='/kodepos/',
              skrip=['amplop.js', 'cari.js'], data=json_isi(d), ld=[ld_tanya(fq), {'@type': 'WebSite', 'name': 'Kode Pos Urusanku', 'url': 'https://urusanku.id/kodepos/', 'inLanguage': 'id'}])


def provinsi(p):
    ka, ko = [b for b in p['b'] if b['n'].startswith('Kab')], [b for b in p['b'] if b['n'].startswith('Kota')]
    d = {'kode': p['a'], 'baris': [p['n'], 'Indonesia'], 'nama': p['n'], 'ibu': p['i'], 'warna': p['w'], 'gambar': p['g']}
    daf = lambda bs: '<ul class="kol-daerah">' + ''.join(f'<li><a href="/kodepos/{p["s"]}/{b["s"]}/"><b>{pendek(b["n"])}</b><span>{rentang(b)}</span></a></li>' for b in sorted(bs, key=lambda x: pendek(x['n']))) + '</ul>'
    jc, jd = sum(len(b['c']) for b in p['b']), sum(b['jd'] for b in p['b'])
    jml = ' dan '.join(x for x in (f'{len(ka)} kabupaten' if ka else '', f'{len(ko)} kota' if ko else '') if x)
    isi = f'''<main id="isi"><div class="lebar">{remah([('Kode Pos', '/kodepos/'), (p['n'], '')])}
<div class="dua-kol"><section><h1>Kode pos {p['n']}</h1><p class="lede">{p['n']} punya {jml}, {ribu(jc)} kecamatan, serta {ribu(jd)} desa dan kelurahan. Pilih daerahnya untuk melihat kode tiap kecamatan dan desa.</p>
<form class="carik" action="/kodepos/" method="get" role="search">{ik('search')}<label class="sr" for="q">Cari desa atau kecamatan</label><input type="search" id="q" name="q" placeholder="Nama desa atau kecamatan" autocomplete="off"></form></section>
<aside aria-label="Sampul surat">{amplop(d).split('<div class="baris">')[0]}</aside></div>
{f'<section class="bagian"><header><h2>Kabupaten</h2></header>{daf(ka)}</section>' if ka else ''}{f'<section class="bagian"><header><h2>Kota</h2></header>{daf(ko)}</section>' if ko else ''}
<section class="bagian"><header><h2>Info lain untuk {p['n']}</h2></header>{kartu([(f'/loker/{p["s"]}/', 'briefcase-business', f'Lowongan kerja {p["n"]}', 'Per kabupaten dan kota, dengan UMP 2027.'), ('/hitungku/ump-2027.html', 'banknote', 'UMP 2027', 'Upah minimum semua provinsi.')])}</section>
</div></main>'''
    judul = f'Kode Pos {p["n"]}: {jml} | Urusanku'
    C.halaman(p['s'] + '/', judul if len(judul) <= 70 else f'Kode Pos {p["n"]} Lengkap | Urusanku', f'Daftar kode pos {p["n"]} per kabupaten, kota, kecamatan, dan desa. Ada {ribu(jc)} kecamatan serta {ribu(jd)} desa dan kelurahan. Tinggal ketuk untuk menyalin.', isi,
              aktif='/kodepos/#provinsi', jejak=[('Kode Pos', '/kodepos/'), (p['n'], f'/kodepos/{p["s"]}/')])


def kabupaten(p, b):
    n, u = b['n'], f'/kodepos/{p["s"]}/{b["s"]}/'
    n2 = n.replace(' Administrasi', '')
    d = {'kode': b['a'], 'baris': [n2, p['n']], 'daerah': n2, 'prov': p['n'], 'nama': pendek(n), 'ibu': b['i'], 'warna': p['w'], 'gambar': b['g']}
    o, lompat, pakai = '', '', {}
    for c in sorted(b['c'], key=lambda x: x[0]):
        s = slug(c[0])
        pakai[s] = pakai.get(s, 0) + 1
        if pakai[s] > 1:
            s += f'-{pakai[s]}'
        g = kode_kec(c)
        if len(g) == 1:
            o += f'<section class="kec" id="{s}"><h2>{e(c[0])}</h2><button type="button" class="kd">{c[1]}</button><p>{e(", ".join(c[2]))}</p></section>'
        else:
            o += f'<section class="kec" id="{s}"><h2>{e(c[0])}</h2><ul class="ragam">' + ''.join(f'<li><button type="button" class="kd">{k}</button><span>{e(", ".join(ds))}</span></li>' for k, ds in g) + '</ul></section>'
        lompat += f'<li><a href="#{s}">{e(c[0])}<span>{c[1] if len(g) == 1 else f"{len(g)} kode"}</span></a></li>'
    contoh = [c for c in b['c'] if len(kode_kec(c)) == 1][:3]
    jns = 'kelurahan' if n.startswith('Kota') else 'desa dan kelurahan'
    fq = [(f'Berapa kode pos {n}?', f'Kode pos di {n} ' + (f'semuanya {b["r"][0]}.' if b['r'][0] == b['r'][1] else f'mulai dari {b["r"][0]} sampai {b["r"][1]}, berbeda di tiap {"kelurahan" if n.startswith("Kota") else "kecamatan"}.') + (' Contohnya ' + ', '.join(f'{c[0]} {c[1]}' for c in contoh) + '.' if contoh and b['r'][0] != b['r'][1] else '')),
          (f'Ada berapa kecamatan di {pendek(n)}?', f'{n} punya {len(b["c"])} kecamatan dengan {ribu(b["jd"])} {jns}.' + (f' Pusat pemerintahannya di {b["i"]}.' if b['i'] and b['i'] != pendek(n) else ''))]
    sh = [(f'/hitungku/{j}-{b["s"]}.html', i, t, k) for j, i, t, k in (('jadwal-sholat', 'moon-star', f'Jadwal sholat {pendek(n)}', 'Hari ini dan sebulan penuh.'), ('jadwal-imsakiyah-2027', 'sunrise', f'Imsakiyah 2027 {pendek(n)}', 'Ramadan 1448 H, siap cetak.')) if os.path.exists(os.path.join(HITUNGKU, f'{j}-{b["s"]}.html'))]
    tetangga = [x for x in p['b'] if x is not b]
    isi = f'''<main id="isi"><div class="lebar">{remah([('Kode Pos', '/kodepos/'), (p['n'], f'/kodepos/{p["s"]}/'), (pendek(n), '')])}
<div class="dua-kol"><section><h1>Kode pos {n}</h1><p class="lede">{len(b['c'])} kecamatan dan {ribu(b['jd'])} {jns}, {'dengan kode ' + b['r'][0] if b['r'][0] == b['r'][1] else f'mulai {b["r"][0]} sampai {b["r"][1]}'}. Ketuk kodenya untuk menyalin.</p>
<div class="carik">{ik('search')}<label class="sr" for="saring">Saring desa atau kecamatan di {n}</label><input type="search" id="saring" placeholder="Cari desa di {pendek(n)}" autocomplete="off"></div><p class="ket-cari" id="ket-saring" aria-live="polite" style="min-height:0"></p></section>
<aside aria-label="Sampul surat">{amplop(d)}</aside>
<section class="isi-kp"><ul class="loncat" style="margin-top:0">{lompat}</ul>{o}</section></div>
<section class="bagian"><header><h2>Info lain untuk {pendek(n)}</h2></header>{kartu(sh + [(f'/loker/{p["s"]}/', 'briefcase-business', f'Lowongan kerja {p["n"]}', 'Termasuk lowongan di ' + pendek(n) + '.'), ('/suratku/label-undangan/', 'tags', 'Cetak label alamat', 'Tempel daftar nama, langsung jadi label.')])}</section>
<section class="bagian bacaan"><h2>Pertanyaan umum</h2>{tanya(fq)}</section>
{f'<section class="bagian"><header><h2>Daerah lain di {p["n"]}</h2></header><ul class="kol-daerah">' + ''.join(f'<li><a href="/kodepos/{p["s"]}/{x["s"]}/"><b>{x["n"].replace("Kabupaten ", "Kab. ")}</b><span>{rentang(x)}</span></a></li>' for x in tetangga) + '</ul></section>' if tetangga else ''}
</div></main>'''
    judul = f'Kode Pos {n}, {p["n"]}: {len(b["c"])} Kecamatan'
    if len(judul) > 70:
        judul = f'Kode Pos {n}: {len(b["c"])} Kecamatan'
    if len(judul) > 70:
        judul = f'Kode Pos {n}'
    awal = ', '.join(f'{c[0]} {c[1]}' for c in contoh[:2])
    desk = f'Daftar kode pos {n}, {p["n"]}: {len(b["c"])} kecamatan dan {ribu(b["jd"])} {jns}' + (f'. {awal}, dan lainnya' if awal else '') + '. Ketuk untuk menyalin.'
    if len(desk) > 170:
        desk = f'Daftar kode pos {n}: {len(b["c"])} kecamatan dan {ribu(b["jd"])} {jns}. Ketuk untuk menyalin.'
    C.halaman(f'{p["s"]}/{b["s"]}/', judul, desk, isi, aktif='/kodepos/#provinsi', skrip=['amplop.js', 'kab.js'], data=json_isi(d), jejak=[('Kode Pos', '/kodepos/'), (p['n'], f'/kodepos/{p["s"]}/'), (n, u)], ld=[ld_tanya(fq)])


def main():
    v = aset_cari()
    beranda(v)
    for p in D:
        provinsi(p)
        for b in p['b']:
            kabupaten(p, b)
    C.selesai()


if __name__ == '__main__':
    main()
