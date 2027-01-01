#!/usr/bin/env python3
"""Etalase aplikasi usaha (https://urusanku.id/etalase/): aplikasi Android berbayar yang bisa dicoba langsung di browser.
Pakai: python3 _src/etalase/build_etalase.py
Isi APK (assets/www) dan berkas APK-nya diambil dari BAHAN bila ada; kalau tidak ada, yang sudah terpasang di /etalase/ dipakai lagi.
Teks, harga, dan contoh pemakaian tiap aplikasi ada di data_*.py. Gambar layar: node _src/etalase/gambar.cjs (setelah build), lalu build sekali lagi."""
import hashlib
import json
import os
import re
import sys
from urllib.parse import quote

sys.dont_write_bytecode = True
SINI = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [SINI, os.path.dirname(SINI)]
from cabang import DASAR, HUB, Cabang, e, ik, ld_tanya, remah, rp, sidik, tanya  # noqa: E402
from data import APP, HARI, KELOMPOK, PENJUAL, PILIHAN, TRANSAKSI  # noqa: E402

BAHAN = os.environ.get('BAHAN_ETALASE', '/home/claude/etalase/bahan')
KELUAR = os.path.join(HUB, 'etalase')
DASAR_DATA = '2026-12-31'  # tanggal "hari ini" pada data contoh; di browser semuanya digeser ke hari pengunjung
baca = lambda p: open(p, 'rb').read()
JUMLAH, MURAH, MAHAL = len(APP), min(a['harga'] for a in APP), max(a['harga'] for a in APP)
C = Cabang('etalase', 'Etalase', [('/etalase/', 'Semua aplikasi'), ('/etalase/#harga', 'Daftar harga')], '#ffffff', '#101326',
           'Aplikasi di etalase ini berbayar dan dibuat oleh pembuat Urusanku. Demo dan percobaan di browser gratis. Data contoh, nama, dan nomor teleponnya karangan. WhatsApp, Excel, iPOS, PlayStation, dan merek lain milik pemiliknya masing-masing.',
           huruf=['/aset/plus-jakarta-sans-latin-wght-normal.woff2'], tanggal='2027-01-01', desk=f'{JUMLAH} aplikasi Android untuk toko, jasa, kuliner, sewa, dan kas warga. Bisa dicoba di browser.')
C.tambah('jembatan.js', baca(os.path.join(SINI, 'jembatan.js')))
C.tambah('nyala.js', baca(os.path.join(SINI, 'nyala.js')))
NAMA_APK = lambda a: f"{a['nama']}-Demo.apk"
BERSAMA = {'zxing_reader.wasm', 'fonts/noto-sans.woff2'}  # sama persis di semua aplikasi, jadi cukup satu di /etalase/aset/
nb = lambda t: t.replace(' ', '\u00a0')


def ambil_app():
    """Menyalin aplikasi aslinya (tanpa diubah) ke /etalase/<id>/app/, ditambah jembatan browser dan data contoh."""
    for a in APP:
        sumber, asli = os.path.join(BAHAN, 'app', a['id']), os.path.join(KELUAR, a['id'], 'app')
        akar, contoh = sumber if os.path.isdir(sumber) else asli, {}
        for d, _, fs in os.walk(akar):
            for f in sorted(fs):
                p = os.path.relpath(os.path.join(d, f), akar)
                if p in BERSAMA or p in ('index.html', 'konfig.js'):
                    continue
                b = baca(os.path.join(d, f))
                if p == 'app.css':
                    b = re.sub(rb'url\((["\']?)(?:fonts/noto-sans\.woff2|/etalase/aset/noto-sans\.woff2\?v=\w+)\1\)', b'url(' + C.aset('noto-sans.woff2').encode() + b')', b)
                    assert b'/etalase/aset/noto-sans' in b, a['id']
                if f.startswith('contoh'):
                    contoh[f] = f'{f}?v={sidik(b)}'
                C.tulis(f"{a['id']}/app/{p}", b)
        k = {'kode': a['kode'], 'nama': a['nama'], 'berkas': a['nama'], 'ekor': a['ekor'], 'tanda': a['tanda'], 'app': '1.0.0', 'versi': 1, 'wasm': C.aset('sql-wasm-browser.wasm'), 'zxing': C.aset('zxing_reader.wasm'), 'dasar': DASAR_DATA}
        for x in ('hitung', 'kunci', 'geser', 'namaHari', 'langsung', 'sisa'):
            if x in a:
                k[x] = a[x]
        if 'varian' in a:  # data contoh menurut tanggal hari ini: awal, tengah, dan akhir bulan
            k['varian'] = {str(int(v)): contoh[f'contoh-{v}.db.gz'] for v in a['varian']}
        k['contoh'] = k['varian']['1'] if 'varian' in a else contoh.get('contoh.db.gz') or contoh['contoh.db']
        h = baca(os.path.join(akar, 'index.html')).decode()
        a['logo'] = re.sub(r' width="\d+"', '', re.search(r'(?s)<div id="boot"[^>]*>(<svg.*?</svg>)', h)[1])
        pasang = f'''<script src="konfig.js?v={sidik(json.dumps(k))}"></script><script src="{C.aset('sql-wasm-browser.js')}"></script><script src="{C.aset('jembatan.js')}"></script><script src="{C.aset('nyala.js')}"></script>'''
        lama = '<script src="boot.js"></script>\n<script type="module" src="app.js"></script>'
        if lama in h:
            h = h.replace(lama, pasang).replace('<title>', '<meta name="robots" content="noindex">\n<title>')
        else:
            h, n = re.subn(r'<script src="konfig\.js\?v=.*?nyala\.js\?v=\w+"></script>', lambda m: pasang, h)
            assert n == 1, a['id']
        C.tulis(f"{a['id']}/app/index.html", h)
        C.tulis(f"{a['id']}/app/konfig.js", 'window.COBA=' + json.dumps(k) + ';')
        p = os.path.join(BAHAN, 'apk', NAMA_APK(a))
        b = baca(p if os.path.exists(p) else os.path.join(KELUAR, 'unduh', NAMA_APK(a)))
        C.tulis('unduh/' + NAMA_APK(a), b)
        a['ukuran'], a['sha'] = f'{len(b) / 1e6:.1f}'.replace('.', ',') + ' MB', hashlib.sha256(b).hexdigest()


ambil_app()
_bersih = {}


def gambar(n):
    p = os.path.join(SINI, 'gambar', n + '.webp')
    if n not in _bersih:
        b = baca(p) if os.path.exists(p) else b''
        if b:
            C.tulis('gambar/' + n + '.webp', b)
        _bersih[n] = f'/etalase/gambar/{n}.webp?v={sidik(b)}'
    return _bersih[n]


warna = lambda a: f"--m1:{a['warna'][0]};--m2:{a['warna'][1]};--m3:{a['warna'][2]};--m4:{a['warna'][3]}"
logo = lambda a, kls='': a['logo'].replace('<svg ', f'<svg role="img" aria-label="{a["nama"]}"{f" class={chr(34)}{kls}{chr(34)}" if kls else ""} ', 1).replace(' aria-hidden="true"', '')
POSISI = json.loads(baca(os.path.join(SINI, 'gambar', 'posisi.json'))) if os.path.exists(os.path.join(SINI, 'gambar', 'posisi.json')) else {}  # bagian penting layarnya ada di bawah


def tele(teks):
    return f'https://t.me/{PENJUAL}?text=' + quote(teks)


beli = lambda a: tele(f"Halo, saya mau membeli {a['nama']} versi penuh ({rp(a['harga'])}). Kode perangkat saya: ")


def ruko():
    """Deretan ruko di halaman depan urusanku.id (lewat build.py): satu aplikasi dari tiap kelompok, lalu pintu ke semuanya."""
    li, peta = '', {a['id']: a for a in APP}
    for n in PILIHAN:
        a = peta[n]
        li += f'''<li class="rk" style="{warna(a)}"><div class="rk-toko"><button type="button" class="rk-papan" aria-expanded="false" aria-controls="rk-{a['id']}">{logo(a)}</button><span class="rk-gulung" aria-hidden="true"></span><a class="rk-cepat" href="/etalase/{a['id']}/coba/" aria-label="Coba {a['nama']} di browser">Coba</a><div class="rk-tirai"><div class="rk-dalam" id="rk-{a['id']}"><a class="rk-foto" href="/etalase/{a['id']}/coba/" aria-label="Coba {a['nama']} di browser"><img src="{gambar(a['id'] + '-utama')}" alt="" width="390" height="820" loading="lazy" decoding="async"></a><div class="rk-ket"><h3>{a['jenis']} untuk {a['untuk']}</h3><p>{a['h1']}.</p><p class="rk-harga"><b>{rp(a['harga'])}</b> sekali bayar</p><div class="rk-tombol"><a class="rk-tb" href="/etalase/{a['id']}/coba/">Coba di browser</a><a class="rk-tb rk-kedua" href="/etalase/{a['id']}/">Lihat isinya</a></div></div></div></div></div></li>'''
    pintu = ''.join(f'''<li><a href="/etalase/#{k}">{ik(i, 'rk-ik')}<span><b>{n}</b><small>{len(u.split())} aplikasi</small></span></a></li>''' for k, n, i, _, u in KELOMPOK)
    return f'<div class="rk-jalan"><ul class="rk-deret">{li}</ul><div class="rk-lantai"><ul class="rk-pintu">{pintu}</ul></div></div>'


def kios(a):
    """Satu toko di jalan pertokoan halaman etalase."""
    nm, utama_k, kata = a['nama'], f"{a['nama']} {a['untuk']}".lower().replace(',', ''), ' '.join([a['jenis'], *a['cari']]).lower().replace(',', '')
    return f'''<li class="ks" style="{warna(a)}" data-k="{a['kelompok']}" data-h="{a['harga']}" data-u="{e(utama_k)}" data-c="{e(kata)}"><h3 class="ks-papan"><a href="/etalase/{a['id']}/">{logo(a)}</a></h3><div class="ks-kaca" aria-hidden="true"><i></i><img src="{gambar(a['id'] + '-kios')}" alt="" width="300" height="330" loading="lazy" decoding="async"></div><p class="ks-tag">{rp(a['harga'])}</p><p class="ks-ket"><b>{a['jenis']}</b> Untuk {a['untuk']}</p><a class="ks-coba" href="/etalase/{a['id']}/coba/" aria-label="Coba {nm} di browser">Coba</a></li>'''


def adegan_data(a):
    return f'<script type="application/json" id="adegan-data">{json.dumps([x[2] for x in a["adegan"]], ensure_ascii=False, separators=(",", ":"))}</script>'


PRINTER = f'''<div class="printer"><p class="petunjuk">Ketuk Cetak di aplikasinya, hasil cetaknya keluar di sini.</p><div class="kertas-rel"></div><div class="badan-pr"><span><b>Printer contoh</b>Kertas 58 mm</span></div><div class="baris"><button type="button" data-kertas="sobek">Sobek</button><button type="button" data-kertas="simpan">Simpan gambar</button></div></div>'''


def halaman_app(a):
    nm, harga_a = a['nama'], rp(a['harga'])
    tetangga = [x for x in APP if x is not a and x['kelompok'] == a['kelompok']]
    letak = [x for x in APP if x['kelompok'] == a['kelompok']].index(a)
    lain = (tetangga[letak:] + tetangga[:letak])[:5]
    nama_kel = next(k[1] for k in KELOMPOK if k[0] == a['kelompok'])
    unduh, batas_demo = f'/etalase/unduh/{NAMA_APK(a)}', f"{HARI} hari atau {TRANSAKSI} {a['satuan']}"
    panggung = f'''data-app="{a['id']}" data-nama="{nm}" data-harga="{harga_a}" data-src="/etalase/{a['id']}/app/"'''
    adegan = ''.join(f'''<li><h3>{j}</h3><p>{k}</p><button type="button" class="tonton" aria-label="Tonton contoh: {e(j)}">{ik('play')}<span>Tonton</span></button><img src="{gambar(f"{a['id']}-{i + 1}")}" alt="{e(j)} di {nm}" width="390" height="820" loading="lazy" decoding="async"{' style="--op:50% 100%"' if f"{a['id']}-{i + 1}" in POSISI else ''}></li>''' for i, (j, k, *_) in enumerate(a['adegan']))
    muka = f'''<div class="muka"><div class="lebar"><div class="cerita">{remah([('Etalase', '/etalase/'), (nama_kel, '/etalase/#' + a['kelompok']), (nm, '')])}{logo(a, 'logo')}
<h1>{a['h1']}</h1><p>{a['p']}</p>
<div class="aksi"><a class="tb isi" href="/etalase/{a['id']}/coba/">Coba di browser</a><a class="tb" href="{unduh}" download data-stat="unduh-{a['id']}">{ik('download')}<span>Unduh demo <small>{a['ukuran']}</small></span></a></div>
<ul class="fakta"><li class="fh">{ik('tag')}<span><b>{harga_a}</b> sekali bayar</span></li><li>{ik('wifi-off')}Jalan tanpa internet</li><li>{ik('smartphone')}Android 7 ke atas</li><li>{ik('printer')}Printer 58 dan 80 mm</li></ul>
<ol class="adegan">{adegan}</ol></div>
<div class="panggung" {panggung}><div class="hp"><div class="layar"><img src="{gambar(a['id'] + '-utama')}" alt="Layar utama {nm}" width="390" height="820" decoding="async"><button type="button" class="nyalakan"><i>{ik('play')}</i>Nyalakan {nm}</button></div></div>{PRINTER}</div></div></div>'''
    juga = f'''<section class="bagian"><header><h2>Yang juga ada di dalamnya</h2></header><ul class="ceklis">{''.join(f"<li>{ik('check')}<span>{x}</span></li>" for x in a['juga'])}</ul><div class="batas"><b>Yang belum bisa</b>{a['batas']}{f' Butuh yang lebih sederhana? <a href="{a["gratis"][0]}">{a["gratis"][1]}</a>. {a["gratis"][2]}' if a['gratis'] else ''}</div></section>'''
    pasang = f'''<section class="bagian" id="pasang"><header><h2>Pasang demonya di HP</h2><p>Demo berisi semua fitur selama {batas_demo}. Datamu tetap ada setelah versi penuhnya diaktifkan.</p></header><ol class="langkah"><li><h3>Unduh berkasnya</h3><p>Buka halaman ini di HP Android, lalu unduh {nm} ({a['ukuran']}).</p><a class="tb isi" href="{unduh}" download data-stat="unduh-{a['id']}">Unduh {nm}</a></li><li><h3>Izinkan pemasangan</h3><p>Ketuk berkasnya. Android akan bertanya karena aplikasinya tidak dari Play Store. Izinkan browsermu memasang aplikasi, lalu ketuk Pasang.</p></li><li><h3>Isi nama, lalu mulai</h3><p>Aplikasi menyiapkan data contoh supaya bisa langsung dicoba. Datanya bisa dihapus sekali ketuk saat kamu mulai memakainya.</p></li></ol><p class="periksa">{nm} hanya meminta izin kamera (memindai barcode dan memotret) serta Bluetooth (printer). Aplikasinya tidak meminta izin internet, jadi datamu tidak bisa terkirim ke mana pun tanpa kamu. Sidik berkas SHA-256: <code>{a['sha']}</code></p></section>'''
    harga = f'''<section class="bagian" id="harga"><div class="harga"><div><h2>Beli kalau sudah cocok</h2><p class="nilai"><b>{harga_a}</b><span>sekali bayar, untuk satu HP</span></p><p>Versi penuh dibuka dengan kode aktivasi dari pembuatnya. Kirim pesan lewat Telegram beserta kode perangkat yang tertulis di menu Lisensi, lalu masukkan kode balasannya.</p><div class="aksi"><a class="tb isi" href="{beli(a)}" target="_blank" rel="noopener" data-stat="beli-{a['id']}">Beli lewat Telegram</a><a class="tb" href="/etalase/{a['id']}/coba/">Coba dulu</a></div></div><dl><div class="jd"><dt></dt><dd>Demo</dd><dd>Penuh</dd></div><div><dt>Semua fitur</dt><dd>Ya</dd><dd>Ya</dd></div><div><dt>Jumlah {a['satuan']}</dt><dd>{TRANSAKSI}</dd><dd>Tidak dibatasi</dd></div><div><dt>Masa pakai</dt><dd>{HARI} hari</dd><dd>Selamanya</dd></div><div><dt>Tulisan “Versi demo” di hasil cetak</dt><dd>Ada</dd><dd>Tidak ada</dd></div></dl></div></section>'''
    fq = [(f'Berapa harga {nm}?', f'{harga_a}, sekali bayar untuk satu HP. Tidak ada biaya bulanan. Demonya gratis selama {batas_demo}.'),
          (f'Apakah {nm} butuh internet?', 'Tidak. Mencatat, mencetak, dan melihat laporan tetap jalan tanpa sinyal. Internet hanya dipakai saat kamu sendiri mengirim pesan atau backup lewat WhatsApp, email, atau Google Drive.'),
          ('Bagaimana kalau HP-nya rusak atau hilang?', 'Buat backup secara rutin dan simpan di luar HP, misalnya di Google Drive. Di HP baru, pasang aplikasinya lalu pulihkan dari berkas backup itu. Lisensi melekat ke perangkat, jadi minta kode baru ke pembuatnya setelah ganti HP.'),
          ('Printer apa yang bisa dipakai?', 'Printer termal Bluetooth atau USB dengan kertas 58 mm atau 80 mm yang memakai perintah ESC/POS, yaitu jenis yang umum dijual untuk kasir. Coba cetak dulu dengan versi demo sebelum membeli lisensi.'),
          ('Apa bedanya dengan yang di browser?', f'Aplikasinya sama. Di browser, printer dan WhatsApp-nya hanya contoh, datanya berisi {a["toko"]} karangan, dan semuanya tersimpan di browsermu. Untuk dipakai sehari-hari, pasang di HP Android.'),
          ('Apakah nama aplikasinya bisa diganti?', 'Bisa. Nama, alamat, pesan yang dikirim, dan nama yang tampil di layar depan diatur di menu Pengaturan.')]
    toko = f'''<section class="bagian"><header><h2>Yang sering ditanyakan</h2></header>{tanya(fq)}</section><section class="bagian"><header><h2>Aplikasi lain di {nama_kel.lower()}</h2></header><ul class="lain">{''.join(f'<li><a href="/etalase/{x["id"]}/" style="{warna(x)}">{logo(x)}<span>{x["jenis"]} untuk {x["untuk"]}</span><b>{rp(x["harga"])}</b></a></li>' for x in lain)}</ul><p class="semua"><a class="tb" href="/etalase/">Lihat semua {JUMLAH} aplikasi</a></p></section>'''
    isi = f'<main id="isi" style="{warna(a)}">{muka}<div class="lebar">{juga}{harga}{pasang}{toko}</div></main>'
    ld = [{'@type': 'SoftwareApplication', 'name': nm, 'url': f'{DASAR}/etalase/{a["id"]}/', 'operatingSystem': 'Android 7.0', 'applicationCategory': 'BusinessApplication' if a['id'] != 'catatira' else 'FinanceApplication', 'softwareVersion': '1.0.0', 'fileSize': a['ukuran'].replace(',', '.'), 'downloadUrl': DASAR + unduh, 'inLanguage': 'id', 'description': a['desk'], 'screenshot': f'{DASAR}/etalase/gambar/{a["id"]}-utama.webp', 'author': {'@type': 'Person', 'name': 'Rahmat Ridhatullah'},
           'offers': {'@type': 'Offer', 'price': a['harga'], 'priceCurrency': 'IDR', 'availability': 'https://schema.org/InStock', 'url': f'{DASAR}/etalase/{a["id"]}/#harga'}}, ld_tanya(fq)]
    C.halaman(a['id'] + '/', a['judul'], a['desk'], isi, ld=ld, skrip=['coba.js', 'aplikasi.js', 'catat.js'], og=f"/etalase/og/{a['id']}.jpg", jejak=[('Urusanku', '/'), ('Etalase', '/etalase/'), (nm, f"/etalase/{a['id']}/")], data=adegan_data(a), attr=f' style="{warna(a)}"')
    # sepenuh layar
    bar = f'''<header class="bar"><a class="kembali" href="/etalase/{a['id']}/" aria-label="Kembali ke halaman {nm}">{ik('arrow-left')}</a><b>{nm}, coba di browser</b><button type="button" data-aksi="tonton">{ik('play')}Contoh</button><details><summary aria-label="Pilihan">{ik('ellipsis-vertical')}</summary><div><a href="{unduh}" download data-stat="unduh-{a['id']}">{ik('download')}Unduh untuk Android</a><a href="{beli(a)}" target="_blank" rel="noopener" data-stat="beli-{a['id']}">{ik('tag')}Beli, {harga_a}</a><button type="button" data-aksi="ulang">{ik('rotate-ccw')}Ulang data contoh</button><button type="button" data-aksi="kosong">{ik('file-plus')}Mulai dari kosong</button><a href="/etalase/">{ik('store')}Semua aplikasi</a></div></details></header>'''
    isi = f'''<main id="isi" class="panggung" {panggung}><div class="layar"><img src="{gambar(a['id'] + '-utama')}" alt="" width="390" height="820"><button type="button" class="nyalakan"><i>{ik('play')}</i>Membuka {nm}</button></div>{PRINTER}</main>'''
    C.halaman(a['id'] + '/coba/', f'Coba {nm} di browser', f'Mencoba aplikasi {nm} langsung di browser dengan data contoh. Hasil cetak, pesan WhatsApp, dan laporannya bisa dilihat tanpa memasang apa pun.', bar + isi, kerangka=False, peta=False, skrip=['coba.js', 'penuh.js', 'catat.js'], data=adegan_data(a), attr=f' class="penuh" style="{warna(a)}"')


def beranda():
    per = {k[0]: [a for a in APP if a['kelompok'] == k[0]] for k in KELOMPOK}
    jalan = ''.join(f'''<section class="jalan" id="{k}" data-k="{k}"><header><h2>{n}</h2><p>{d}</p></header><ul class="ks-deret">{''.join(kios(a) for a in per[k])}</ul>{f'<button type="button" class="ks-lagi">Tampilkan {len(per[k]) - 4} lainnya</button>' if len(per[k]) > 4 else ''}<div class="trotoar" aria-hidden="true"></div></section>''' for k, n, _, d, _ in KELOMPOK)
    saring = f'''<button type="button" data-saring="" aria-pressed="true">Semua <small>{JUMLAH}</small></button>''' + ''.join(f'''<button type="button" data-saring="{k}" aria-pressed="false">{ik(i)}{n} <small>{len(per[k])}</small></button>''' for k, n, i, *_ in KELOMPOK)
    daftar = ''.join(f'''<div><h3>{n}</h3><ul>{''.join(f'<li><a href="/etalase/{a["id"]}/">{a["nama"]}</a><span>{a["untuk"]}</span><b>{rp(a["harga"])}</b></li>' for a in per[k])}</ul></div>''' for k, n, *_ in KELOMPOK)
    fq = [('Apakah aplikasinya gratis?', f'Mencoba di browser dan memasang demo itu gratis. Demo berlaku {HARI} hari atau {TRANSAKSI} transaksi. Untuk dipakai terus, belilah lisensi versi penuhnya.'),
          ('Berapa harganya?', f'Mulai {rp(MURAH)} sampai {rp(MAHAL)}, tergantung aplikasinya. Sekali bayar untuk satu HP, tanpa biaya bulanan. Harga tiap aplikasi ada di daftar di atas.'),
          ('Bagaimana cara membelinya?', f'Pasang demonya, buka menu Lisensi, lalu kirim kode perangkatnya ke pembuatnya lewat Telegram <a href="{tele("Halo, saya mau tanya aplikasi di etalase urusanku.id.")}" target="_blank" rel="noopener" data-stat="beli-tanya">@{PENJUAL}</a>. Setelah dibayar, kamu menerima kode aktivasi untuk HP itu.'),
          ('Datanya disimpan di mana?', 'Di HP yang memakainya. Aplikasinya tidak meminta izin internet, jadi tidak ada data yang dikirim ke server. Backup dibuat sebagai berkas yang kamu simpan sendiri.'),
          ('Bisa dipakai di beberapa HP sekaligus?', 'Belum. Satu aplikasi dipakai di satu HP, dan datanya tidak tersambung antar-HP. Di HP yang sama bisa dibuat beberapa akun dengan PIN.'),
          ('Bisa dipakai di iPhone?', 'Belum. Aplikasinya untuk Android 7 ke atas. Di iPhone kamu tetap bisa mencobanya lewat browser.'),
          ('Kenapa tidak ada di Play Store?', 'Lisensinya dijual langsung oleh pembuatnya, jadi berkasnya diunduh dari situs ini. Sidik SHA-256 tiap berkas ditulis di halamannya supaya bisa kamu cocokkan.')]
    isi = f'''<main id="isi"><div class="lebar"><div class="pengantar"><h1>Etalase aplikasi usaha</h1><p>{JUMLAH} aplikasi Android yang jalan tanpa internet, dari kasir warung sampai kas masjid. Sekali bayar mulai {rp(MURAH)}, dan semuanya bisa kamu coba di browser sekarang juga.</p></div></div>
<div class="rak" id="rak"><div class="lebar"><label class="cari">{ik('search')}<span class="sr">Cari aplikasi</span><input type="search" id="cari" placeholder="Usahamu apa? Misalnya laundry, bengkel, arisan" autocomplete="off" enterkeyhint="search"></label><div class="saring" role="group" aria-label="Kelompok aplikasi">{saring}</div><button type="button" class="urut" id="urut" aria-pressed="false">{ik('arrow-down-narrow-wide')}Termurah dulu</button></div></div>
<div class="lebar"><p class="sr" id="hitung" role="status"></p><div id="jalan">{jalan}</div>
<div class="nihil" id="nihil" hidden><h2>Belum ada aplikasi untuk itu</h2><p>Coba kata lain, misalnya jenis usahanya saja. Kalau memang belum ada, ceritakan usahamu ke pembuatnya.</p><a class="tb isi" id="nihil-tele" href="{tele("Halo, saya mencari aplikasi untuk usaha ")}" target="_blank" rel="noopener" data-stat="beli-belum-ada">Ceritakan lewat Telegram</a></div>
<section class="bagian"><header><h2>Coba dulu, beli kalau cocok</h2></header><ol class="langkah"><li><h3>Coba di browser</h3><p>Aplikasinya terbuka dengan data contoh. Catat penjualan, cetak notanya, lihat laporannya.</p></li><li><h3>Pasang demonya</h3><p>Unduh ke HP Android dan pakai untuk usahamu selama {HARI} hari atau {TRANSAKSI} transaksi.</p></li><li><h3>Aktifkan versi penuh</h3><p>Beli lisensinya lewat Telegram, sekali bayar untuk satu HP. Data yang sudah kamu catat tetap ada.</p></li></ol></section>
<section class="bagian" id="harga"><header><h2>Daftar harga</h2><p>Sekali bayar untuk satu HP, tanpa biaya bulanan.</p></header><div class="daftar-harga">{daftar}</div></section>
<section class="bagian"><header><h2>Yang sering ditanyakan</h2></header>{tanya(fq)}</section></div></main>'''
    ld = [{'@type': 'ItemList', 'numberOfItems': JUMLAH, 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': a['nama'], 'url': f'{DASAR}/etalase/{a["id"]}/'} for i, a in enumerate(APP)]}, ld_tanya(fq)]
    C.halaman('', f'{JUMLAH} Aplikasi Usaha Android Offline: Kasir, Bengkel, Laundry, Kos', f'{JUMLAH} aplikasi Android tanpa internet untuk toko, jasa, kuliner, sewa, arisan, dan kas masjid. Coba langsung di browser, demo {HARI} hari, sekali bayar mulai {rp(MURAH)}.', isi, aktif='/etalase/', ld=ld, skrip=['katalog.js', 'catat.js'], css=['katalog.css'], jejak=[('Urusanku', '/'), ('Etalase', '/etalase/')])


def utama():
    for a in APP:
        halaman_app(a)
    beranda()
    # potongan untuk halaman depan: build.py membacanya dari sini
    with open(os.path.join(SINI, 'ruko.html'), 'w', encoding='utf-8') as f:
        f.write(f'<link rel="stylesheet" href="{C.aset("ruko.css")}">\n{ruko()}\n<script src="{C.aset("ruko.js")}" defer></script>')
    C.selesai()


if __name__ == '__main__':
    utama()
