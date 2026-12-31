#!/usr/bin/env python3
"""Etalase aplikasi usaha (https://urusanku.id/etalase/): lima aplikasi Android berbayar yang bisa dicoba langsung di browser.
Pakai: python3 _src/etalase/build_etalase.py
Isi APK (assets/www) dan berkas APK-nya diambil dari BAHAN bila ada; kalau tidak ada, yang sudah terpasang di /etalase/ dipakai lagi.
Gambar layar: node _src/etalase/gambar.cjs (setelah build), lalu build sekali lagi. Data contoh: contoh.py."""
import hashlib
import json
import os
import re
import sys

sys.dont_write_bytecode = True
SINI = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [SINI, os.path.dirname(SINI)]
from cabang import DASAR, HUB, Cabang, e, ik, ld_tanya, remah, sidik, tanya  # noqa: E402
from data import APP, HARI, PENJUAL, TRANSAKSI  # noqa: E402

BAHAN = os.environ.get('BAHAN_ETALASE', '/home/claude/etalase/bahan')
KELUAR = os.path.join(HUB, 'etalase')
DASAR_DATA = '2026-12-31'  # tanggal "hari ini" pada data contoh; di browser semuanya digeser ke hari pengunjung
baca = lambda p: open(p, 'rb').read()
C = Cabang('etalase', 'Etalase', [('/etalase/', 'Semua aplikasi')] + [(f"/etalase/{a['id']}/", a['nama']) for a in APP], '#ffffff', '#101326',
           'Aplikasi di etalase ini berbayar dan dibuat oleh pembuat Urusanku. Demo dan percobaan di browser gratis. Data contoh, nama, dan nomor teleponnya karangan. WhatsApp, Excel, iPOS, dan merek lain milik pemiliknya masing-masing.',
           huruf=['/aset/plus-jakarta-sans-latin-wght-normal.woff2'], tanggal='2026-12-31', desk='Aplikasi Android untuk warung, laundry, kos, bengkel, dan servis HP. Bisa dicoba di browser.')
C.tambah('jembatan.js', baca(os.path.join(SINI, 'jembatan.js')))
C.tambah('nyala.js', baca(os.path.join(SINI, 'nyala.js')))
NAMA_APK = lambda a: f"{a['nama']}-Demo.apk"
BAWAH = {'kasira-4', 'cucira-3', 'kosira-3', 'kosira-4', 'servira-2'}  # bagian penting layarnya ada di bawah
nb = lambda t: t.replace(' ', '\u00a0')


def ambil_app():
    """Menyalin aplikasi aslinya (tanpa diubah) ke /etalase/<id>/app/, ditambah jembatan browser dan data contoh."""
    for a in APP:
        sumber, asli = os.path.join(BAHAN, 'app', a['id']), os.path.join(KELUAR, a['id'], 'app')
        akar = sumber if os.path.isdir(sumber) else asli
        for d, _, fs in os.walk(akar):
            for f in fs:
                p = os.path.relpath(os.path.join(d, f), akar)
                if p in ('index.html', 'konfig.js') and akar == asli:
                    C.jejak.add(f"{a['id']}/app/{p}")
                    continue
                if p != 'index.html':
                    C.tulis(f"{a['id']}/app/{p}", baca(os.path.join(d, f)))
        if akar == sumber:
            h = baca(os.path.join(sumber, 'index.html')).decode()
            a['logo'] = re.search(r'(?s)<div id="boot"[^>]*>(<svg.*?</svg>)', h)[1]
            k = {'kode': a['kode'], 'nama': a['nama'], 'berkas': a['nama'], 'ekor': a['ekor'], 'tanda': a['tanda'], 'app': '1.0.0', 'versi': 1, 'wasm': C.aset('sql-wasm-browser.wasm'), 'contoh': 'contoh.db?v=' + sidik(baca(os.path.join(sumber, 'contoh.db'))), 'dasar': DASAR_DATA}
            lama = '<script src="boot.js"></script>\n<script type="module" src="app.js"></script>'
            assert lama in h, a['id']
            h = h.replace(lama, f'''<script src="konfig.js?v={sidik(json.dumps(k))}"></script><script src="{C.aset('sql-wasm-browser.js')}"></script><script src="{C.aset('jembatan.js')}"></script><script src="{C.aset('nyala.js')}"></script>''').replace('<title>', '<meta name="robots" content="noindex">\n<title>')
            C.tulis(f"{a['id']}/app/index.html", h)
            C.tulis(f"{a['id']}/app/konfig.js", 'window.COBA=' + json.dumps(k) + ';')
        else:
            a['logo'] = re.search(r'(?s)<div id="boot"[^>]*>(<svg.*?</svg>)', baca(os.path.join(asli, 'index.html')).decode())[1]
        p = os.path.join(BAHAN, 'apk', NAMA_APK(a))
        b = baca(p if os.path.exists(p) else os.path.join(KELUAR, 'unduh', NAMA_APK(a)))
        C.tulis('unduh/' + NAMA_APK(a), b)
        a['ukuran'], a['sha'] = f'{len(b) / 1e6:.1f}'.replace('.', ',') + ' MB', hashlib.sha256(b).hexdigest()
        a['logo'] = re.sub(r' width="\d+"', '', a['logo'])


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
beli = lambda a: f'https://t.me/{PENJUAL}?text=' + __import__('urllib.parse', fromlist=['quote']).quote(f"Halo, saya mau tanya harga {a['nama']} versi penuh." if a else 'Halo, saya mau tanya aplikasi di etalase urusanku.id.')


def ruko(jalur_h='h2'):
    """Deretan ruko; dipakai di halaman etalase dan (lewat build.py) di halaman depan."""
    li = ''
    for i, a in enumerate(APP):
        li += f'''<li class="rk" style="{warna(a)}"><div class="rk-toko"><button type="button" class="rk-papan" aria-expanded="false" aria-controls="rk-{a['id']}">{logo(a)}</button><span class="rk-gulung" aria-hidden="true"></span><a class="rk-cepat" href="/etalase/{a['id']}/coba/" aria-label="Coba {a['nama']} di browser">Coba</a><div class="rk-tirai"><div class="rk-dalam" id="rk-{a['id']}"><a class="rk-foto" href="/etalase/{a['id']}/coba/" aria-label="Coba {a['nama']} di browser"><img src="{gambar(a['id'] + '-utama')}" alt="" width="390" height="820" loading="lazy" decoding="async"></a><div class="rk-ket"><h3>{a['jenis']} untuk {a['untuk']}</h3><p>{a['h1']}.</p><div class="rk-tombol"><a class="rk-tb" href="/etalase/{a['id']}/coba/">Coba di browser</a><a class="rk-tb rk-kedua" href="/etalase/{a['id']}/">Lihat isinya</a></div></div></div></div></div></li>'''
    return f'<div class="rk-jalan"><ul class="rk-deret">{li}</ul><div class="rk-lantai" aria-hidden="true"></div></div>'


def adegan_data(a):
    return f'<script type="application/json" id="adegan-data">{json.dumps([x[2] for x in a["adegan"]], ensure_ascii=False, separators=(",", ":"))}</script>'


PRINTER = f'''<div class="printer"><p class="petunjuk">Selesaikan satu pembayaran, lalu ketuk Cetak. Struknya keluar di sini.</p><div class="kertas-rel"></div><div class="badan-pr"><span><b>Printer contoh</b>Kertas 58 mm</span></div><div class="baris"><button type="button" data-kertas="sobek">Sobek</button><button type="button" data-kertas="simpan">Simpan gambar</button></div></div>'''


def halaman_app(a):
    nm, lain = a['nama'], [x for x in APP if x is not a]
    unduh = f'/etalase/unduh/{NAMA_APK(a)}'
    adegan = ''.join(f'''<li><h3>{j}</h3><p>{k}</p><button type="button" class="tonton">{ik('play')}<span>Tonton</span></button><img src="{gambar(f"{a['id']}-{i + 1}")}" alt="{e(j)} di {nm}" width="390" height="820" loading="lazy" decoding="async"{' style="--op:50% 100%"' if f"{a['id']}-{i + 1}" in BAWAH else ''}></li>''' for i, (j, k, _) in enumerate(a['adegan']))
    muka = f'''<div class="muka"><div class="lebar"><div class="cerita">{remah([('Etalase', '/etalase/'), (nm, '')])}{logo(a, 'logo')}
<h1>{a['h1']}</h1><p>{a['p']}</p>
<div class="aksi"><a class="tb isi" href="/etalase/{a['id']}/coba/">Coba di browser</a><a class="tb" href="{unduh}" download data-stat="unduh-{a['id']}">{ik('download')}<span>Unduh demo <small>{a['ukuran']}</small></span></a></div>
<ul class="fakta"><li>{ik('wifi-off')}Jalan tanpa internet</li><li>{ik('smartphone')}Android 7 ke atas</li><li>{ik('printer')}Printer 58 dan 80 mm</li></ul>
<ol class="adegan">{adegan}</ol></div>
<div class="panggung" data-app="{a['id']}" data-nama="{nm}" data-src="/etalase/{a['id']}/app/"><div class="hp"><div class="layar"><img src="{gambar(a['id'] + '-utama')}" alt="Layar utama {nm}" width="390" height="820" decoding="async"><button type="button" class="nyalakan"><i>{ik('play')}</i>Nyalakan {nm}</button></div></div>{PRINTER}</div></div></div>'''
    juga = f'''<section class="bagian"><header><h2>Yang juga ada di dalamnya</h2></header><ul class="ceklis">{''.join(f"<li>{ik('check')}<span>{x}</span></li>" for x in a['juga'])}</ul><div class="batas"><b>Yang belum bisa</b>{a['batas']}{f' Butuh yang lebih sederhana? <a href="{a["gratis"][0]}">{a["gratis"][1]}</a>. {a["gratis"][2]}' if a['gratis'] else ''}</div></section>'''
    pasang = f'''<section class="bagian" id="pasang"><header><h2>Pasang demonya di HP</h2><p>Demo berisi semua fitur selama {HARI} hari atau {TRANSAKSI} transaksi. Datamu tetap ada setelah versi penuhnya diaktifkan.</p></header><ol class="langkah"><li><h3>Unduh berkasnya</h3><p>Buka halaman ini di HP Android, lalu unduh {nm} ({a['ukuran']}).</p><a class="tb isi" href="{unduh}" download data-stat="unduh-{a['id']}">Unduh {nm}</a></li><li><h3>Izinkan pemasangan</h3><p>Ketuk berkasnya. Android akan bertanya karena aplikasinya tidak dari Play Store. Izinkan browsermu memasang aplikasi, lalu ketuk Pasang.</p></li><li><h3>Isi nama usahamu</h3><p>Aplikasi menyiapkan data contoh supaya bisa langsung dicoba. Datanya bisa dihapus sekali ketuk saat kamu mulai memakainya.</p></li></ol><p class="periksa">{nm} hanya meminta izin kamera (memindai barcode dan memotret) serta Bluetooth (printer). Aplikasinya tidak meminta izin internet, jadi datamu tidak bisa terkirim ke mana pun tanpa kamu. Sidik berkas SHA-256: <code>{a['sha']}</code></p></section>'''
    harga = f'''<section class="bagian"><div class="harga"><div><h2>Beli kalau sudah cocok</h2><p>Versi penuh dibuka dengan kode aktivasi dari pembuatnya. Tanyakan harganya lewat Telegram, lalu kirim kode perangkat yang tertulis di menu Lisensi.</p><div class="aksi"><a class="tb isi" href="{beli(a)}" target="_blank" rel="noopener" data-stat="beli-{a['id']}">Tanya harga di Telegram</a></div></div><dl><div class="jd"><dt></dt><dd>Demo</dd><dd>Penuh</dd></div><div><dt>Semua fitur</dt><dd>Ya</dd><dd>Ya</dd></div><div><dt>Jumlah transaksi</dt><dd>{TRANSAKSI}</dd><dd>Tidak dibatasi</dd></div><div><dt>Masa pakai</dt><dd>{HARI} hari</dd><dd>Sesuai lisensi</dd></div><div><dt>Tulisan “Versi demo” di struk</dt><dd>Ada</dd><dd>Tidak ada</dd></div></dl></div></section>'''
    fq = [(f'Apakah {nm} butuh internet?', 'Tidak. Mencatat, mencetak, dan melihat laporan tetap jalan tanpa sinyal. Internet hanya dipakai saat kamu sendiri mengirim nota atau backup lewat WhatsApp, email, atau Google Drive.'),
          ('Bagaimana kalau HP-nya rusak atau hilang?', 'Buat backup secara rutin dan simpan di luar HP, misalnya di Google Drive. Di HP baru, pasang aplikasinya lalu pulihkan dari berkas backup itu. Lisensi melekat ke perangkat, jadi minta kode baru ke pembuatnya setelah ganti HP.'),
          ('Printer apa yang bisa dipakai?', 'Printer termal Bluetooth atau USB dengan kertas 58 mm atau 80 mm yang memakai perintah ESC/POS, yaitu jenis yang umum dijual untuk kasir. Coba cetak dulu dengan versi demo sebelum membeli lisensi.'),
          ('Apa bedanya dengan yang di browser?', f'Aplikasinya sama. Di browser, printer dan WhatsApp-nya hanya contoh, datanya berisi {a["toko"]} karangan, dan semuanya tersimpan di browsermu. Untuk dipakai sehari-hari, pasang di HP Android.'),
          ('Apakah nama aplikasinya bisa diganti?', 'Bisa. Nama usaha, alamat, pesan di nota, dan nama yang tampil di layar depan diatur di menu Pengaturan.')]
    toko = f'''<section class="bagian"><header><h2>Yang sering ditanyakan</h2></header>{tanya(fq)}</section><section class="bagian"><header><h2>Aplikasi lain di etalase</h2></header><ul class="lain">{''.join(f'<li><a href="/etalase/{x["id"]}/" style="{warna(x)}">{logo(x)}<span>{x["jenis"]} untuk {x["untuk"]}</span></a></li>' for x in lain)}</ul></section>'''
    isi = f'<main id="isi" style="{warna(a)}">{muka}<div class="lebar">{juga}{pasang}{harga}{toko}</div></main>'
    ld = [{'@type': 'SoftwareApplication', 'name': nm, 'url': f'{DASAR}/etalase/{a["id"]}/', 'operatingSystem': 'Android 7.0', 'applicationCategory': 'BusinessApplication', 'softwareVersion': '1.0.0', 'fileSize': a['ukuran'].replace(',', '.'), 'downloadUrl': DASAR + unduh, 'inLanguage': 'id', 'description': a['desk'], 'screenshot': f'{DASAR}/etalase/gambar/{a["id"]}-utama.webp', 'author': {'@type': 'Person', 'name': 'Rahmat Ridhatullah'}}, ld_tanya(fq)]
    C.halaman(a['id'] + '/', a['judul'], a['desk'], isi, aktif=f"/etalase/{a['id']}/", ld=ld, skrip=['coba.js', 'aplikasi.js', 'catat.js'], og=f"/etalase/og/{a['id']}.jpg", jejak=[('Urusanku', '/'), ('Etalase', '/etalase/'), (nm, f"/etalase/{a['id']}/")], data=adegan_data(a), attr=f' style="{warna(a)}"')
    # sepenuh layar
    bar = f'''<header class="bar"><a class="kembali" href="/etalase/{a['id']}/" aria-label="Kembali ke halaman {nm}">{ik('arrow-left')}</a><b>{nm}, coba di browser</b><button type="button" data-aksi="tonton">{ik('play')}Contoh</button><details><summary aria-label="Pilihan">{ik('ellipsis-vertical')}</summary><div><a href="{unduh}" download data-stat="unduh-{a['id']}">{ik('download')}Unduh untuk Android</a><a href="{beli(a)}" target="_blank" rel="noopener" data-stat="beli-{a['id']}">{ik('send')}Tanya harga</a><button type="button" data-aksi="ulang">{ik('rotate-ccw')}Ulang data contoh</button><button type="button" data-aksi="kosong">{ik('store')}Mulai dari toko kosong</button></div></details></header>'''
    isi = f'''<main id="isi" class="panggung" data-app="{a['id']}" data-nama="{nm}" data-src="/etalase/{a['id']}/app/"><div class="layar"><img src="{gambar(a['id'] + '-utama')}" alt="" width="390" height="820"><button type="button" class="nyalakan"><i>{ik('play')}</i>Membuka {nm}</button></div>{PRINTER}</main>'''
    C.halaman(a['id'] + '/coba/', f'Coba {nm} di browser', f'Mencoba aplikasi {nm} langsung di browser dengan data contoh. Struk, pesan WhatsApp, dan laporannya bisa dilihat tanpa memasang apa pun.', bar + isi, kerangka=False, peta=False, skrip=['coba.js', 'penuh.js', 'catat.js'], data=adegan_data(a), attr=f' class="penuh" style="{warna(a)}"')


def beranda():
    baris = ''.join(f'''<tr><th scope="row"><a href="/etalase/{a['id']}/">{a['nama']}</a></th><td>{a['untuk'][0].upper() + a['untuk'][1:]}</td><td>{isi}</td><td>{a['ukuran']}</td><td><a class="tb kecil" href="/etalase/{a['id']}/coba/">Coba</a></td></tr>''' for a, isi in zip(APP, ('Penjualan, stok, kasbon, supplier, laba', 'Nota kiloan dan satuan, rak, pengingat ambil', 'Kamar, tagihan, meteran listrik, tunggakan', 'Servis per plat nomor, sparepart, komisi mekanik', 'Tanda terima, persetujuan biaya, garansi, komisi teknisi')))
    fq = [('Apakah aplikasinya gratis?', f'Mencoba di browser dan memasang demo itu gratis. Demo berlaku {HARI} hari atau {TRANSAKSI} transaksi. Untuk dipakai terus, belilah lisensi versi penuhnya.'),
          ('Berapa harganya?', f'Tanyakan ke pembuatnya lewat Telegram <a href="{beli(None)}" target="_blank" rel="noopener">@{PENJUAL}</a>. Lisensinya dibeli per aplikasi dan per perangkat.'),
          ('Datanya disimpan di mana?', 'Di HP yang memakainya. Aplikasinya tidak meminta izin internet, jadi tidak ada data yang dikirim ke server. Backup dibuat sebagai berkas yang kamu simpan sendiri.'),
          ('Bisa dipakai di iPhone?', 'Belum. Aplikasinya untuk Android 7 ke atas. Di iPhone kamu tetap bisa mencobanya lewat browser.'),
          ('Kenapa tidak ada di Play Store?', 'Lisensinya dijual langsung oleh pembuatnya, jadi berkasnya diunduh dari situs ini. Sidik SHA-256 tiap berkas ditulis di halamannya supaya bisa kamu cocokkan.')]
    isi = f'''<main id="isi"><div class="lebar"><div class="pengantar"><h1>Etalase aplikasi usaha</h1><p>Lima aplikasi Android untuk usaha kecil. Semuanya jalan tanpa internet, dan semuanya bisa kamu coba di browser sekarang juga.</p></div>{ruko()}
<section class="bagian"><header><h2>Coba dulu, beli kalau cocok</h2></header><ol class="langkah"><li><h3>Coba di browser</h3><p>Aplikasinya terbuka dengan data contoh. Catat penjualan, cetak struknya, lihat laporannya.</p></li><li><h3>Pasang demonya</h3><p>Unduh ke HP Android dan pakai untuk usahamu selama {HARI} hari atau {TRANSAKSI} transaksi.</p></li><li><h3>Aktifkan versi penuh</h3><p>Beli lisensinya lewat Telegram. Data yang sudah kamu catat tetap ada.</p></li></ol></section>
<section class="bagian"><header><h2>Pilih sesuai usahamu</h2></header><div class="gulir"><table class="banding"><thead><tr><th>Aplikasi</th><th>Untuk</th><th>Yang dicatat</th><th>Ukuran</th><td aria-label="Coba di browser"></td></tr></thead><tbody>{baris}</tbody></table></div></section>
<section class="bagian"><header><h2>Yang sering ditanyakan</h2></header>{tanya(fq)}</section></div></main>'''
    ld = [{'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': a['nama'], 'url': f'{DASAR}/etalase/{a["id"]}/'} for i, a in enumerate(APP)]}, ld_tanya(fq)]
    C.halaman('', 'Aplikasi Usaha Android: Kasir, Laundry, Kos, Bengkel, Servis', 'Lima aplikasi Android offline untuk warung, laundry, kos, bengkel motor, dan servis HP. Coba langsung di browser, pasang demo 14 hari, beli kalau cocok.', isi, aktif='/etalase/', ld=ld, skrip=['ruko.js', 'catat.js'], css=['ruko.css'], jejak=[('Urusanku', '/'), ('Etalase', '/etalase/')])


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
