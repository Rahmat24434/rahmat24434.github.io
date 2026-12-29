#!/usr/bin/env python3
"""Pembangun Keliling Tabalong (https://urusanku.id/tabalong/). Pakai: python3 -B _src/tabalong/build_tabalong.py
js/ = kode game (dibundel esbuild), gbr/ = gambar halaman, peta.json = garis peta. Data dunia disalin dari TB_DATA bila ada; bila tidak, yang sudah ada di /tabalong/ dipakai."""
import glob, hashlib, json, os, re, subprocess, sys
sys.dont_write_bytecode = True
SINI = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [os.path.dirname(SINI)]
from cabang import DASAR, HUB, STAT, Cabang, e, kartu, ld_tanya, remah, sidik, slug, tanya  # noqa: E402
A = '/tabalong/'; DATA = os.environ.get('TB_DATA', '/home/claude/tabalong/keluar'); ESB = os.environ.get('ESBUILD', '/home/claude/tiga/node_modules/esbuild')
C = Cabang('tabalong', 'Keliling Tabalong', [(A, 'Beranda'), (A + 'main/', 'Main'), (A + 'wisata/', 'Tempat wisata'), (A + 'cara-main/', 'Cara main'), (A + 'tentang/', 'Sumber data')], '#e8f0dc', '#11190d',
           'Peta dari kontributor <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a>. Semua sumber data, foto, dan lisensi ada di <a href="/tabalong/tentang/">halaman sumber data</a>. Tidak berafiliasi dengan pemerintah daerah atau perusahaan mana pun.',
           huruf=['/tabalong/aset/lilita-one-latin-400-normal.woff2', '/tabalong/aset/nunito-latin-wght-normal.woff2'], tanggal='2026-12-29', desk='Game simulasi warung dan jelajah di peta Kabupaten Tabalong yang sebenarnya.')
FOLDER = ['gambar', 'petak', 'foto', 'dalam', 'potret', 'kend', 'catur', 'warung']; BERKAS = ['jalan.bin', 'jalan-nama.json', 'tempat.json', 'petak.json', 'pita.bin', 'peta.webp', 'ikon.json', 'ikon.webp']
asal = DATA if os.path.exists(DATA + '/tempat.json') else os.path.join(HUB, 'tabalong'); H = {}
for f in BERKAS + [os.path.relpath(p, asal) for d in FOLDER for p in sorted(glob.glob(f'{asal}/{d}/**/*', recursive=True)) if os.path.isfile(p)]:
    b = open(os.path.join(asal, f), 'rb').read(); C.tulis(f, b); H.setdefault(re.split(r'[-./]', f)[0], hashlib.sha1()).update(b)
VR = {k: H[k].hexdigest()[:8] for k in ('gambar', 'petak', 'warung', 'potret', 'kend', 'ikon', 'jalan', 'tempat', 'pita')}
subprocess.run(['node', SINI + '/bahasa/periksa.cjs'], check=True)  # nama yang lupa diimpor pernah membuat layar hitam
G = '/tmp/tb-game'; os.makedirs(G, exist_ok=True); subprocess.run(['node', SINI + '/bahasa/bangun.cjs', G, 'id,en,bjn', 'min'], check=True)
for _b in ('game.js', 'game-en.js', 'game-bjn.js'): C.tambah(_b, open(f'{G}/{_b}', 'rb').read())
C.tambah('game.css', open(SINI + '/aset/game.css', encoding='utf-8').read().replace('../ikon.webp', f"../ikon.webp?v={VR['ikon']}"))
for f in sorted(glob.glob(SINI + '/gbr/*.webp')): C.tulis('gbr/' + os.path.basename(f), open(f, 'rb').read())
gb = lambda n: f"/tabalong/gbr/{n}.webp?v={sidik(open(f'{SINI}/gbr/{n}.webp', 'rb').read())}"
T = json.load(open(asal + '/tempat.json')); P = json.load(open(SINI + '/peta.json')); FT = json.load(open(asal + '/foto/foto.json')); KEC = T['kec']; NW, NT = len(T['wisata']), len(T['titik'])
desa = lambda k: sorted((d for d in T['desa'] if d[1] == k), key=lambda d: d[0]); wis = lambda k: [(i, w) for i, w in enumerate(T['wisata']) if T['desa'][w[1]][1] == k]
X0, Y0 = 111320 * __import__('math').cos(__import__('math').radians(-2.168)), 110574
gm = lambda w: f"https://www.google.com/maps/search/?api=1&query={w[10] / Y0 - 2.168:.5f},{w[9] / X0 + 115.385:.5f}"
MAIN = A + 'main/'

# ---------- permainan ----------
MUAT = open(SINI + '/aset/muat.html', encoding='utf-8').read().replace('/*BHS*/{}', json.dumps({k: [C.aset(f), len(C.berkas[f])] for k, f in (('id', 'game.js'), ('en', 'game-en.js'), ('bjn', 'game-bjn.js'))}, separators=(',', ':')))
C.tulis('main/index.html', f'''<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Main Keliling Tabalong</title><meta name="description" content="Game simulasi warung dan jelajah di peta Kabupaten Tabalong yang sebenarnya. Gratis, langsung di browser.">
<meta name="robots" content="noindex"><meta name="theme-color" content="#1c1009"><link rel="icon" href="/tabalong/favicon.svg?v={C.vi}" type="image/svg+xml"><link rel="apple-touch-icon" href="/tabalong/ikon-180.png"><link rel="manifest" href="/tabalong/main/manifest.webmanifest">
<meta property="og:title" content="Keliling Tabalong"><meta property="og:image" content="{DASAR}/tabalong/og.png">
<style>html,body{{margin:0;height:100%;overflow:hidden;background:#1c1009;overscroll-behavior:none}}</style></head><body>
{MUAT}
<link rel="stylesheet" href="{C.aset('game.css')}">
<div id="main"><canvas id="dunia" class="penuh" hidden></canvas><canvas id="warung" class="penuh" hidden></canvas><div id="cincin"></div><div id="hudk" class="hudq" hidden></div><div id="hudw" class="hudq" hidden></div><div id="hudatas" hidden><div class="kepala" id="kepala"></div><div class="duit" id="duit"></div></div><div id="toast"></div><div id="lapis"></div><div id="judul"></div><div id="tirai"></div></div>
<noscript><p style="color:#fff;padding:2em">Permainan ini membutuhkan JavaScript.</p></noscript>
<script>window.TB_AKAR='/tabalong/';window.WBV={json.dumps(VR, separators=(',', ':'))}</script>
{STAT}
</body></html>
''')
C.tulis('main/manifest.webmanifest', json.dumps({'name': 'Keliling Tabalong', 'short_name': 'Tabalong', 'lang': 'id', 'id': MAIN, 'start_url': MAIN, 'scope': A, 'display': 'fullscreen', 'orientation': 'any', 'background_color': '#1c1009', 'theme_color': '#1c1009', 'icons': [{'src': f'/tabalong/ikon-{u}.png', 'sizes': f'{u}x{u}', 'type': 'image/png'} for u in (192, 512)]}, ensure_ascii=False))

# ---------- beranda ----------
sv = f'<svg class="petak" viewBox="-70 -20 {P["w"] + 180} {P["h"] + 40}" role="group" aria-label="Peta 12 kecamatan di Tabalong"><path class="bt" d="{P["batas"]}"/><path class="sg" d="{P["sungai"]}"/><path class="jl" d="{P["jalan"]}"/>'
GS = {'Tanjung': (-14, 6, 'end'), 'Tanta': (-14, 24, 'end'), 'Muara Harus': (-14, 8, 'end'), 'Kelua': (-14, 14, 'end'), 'Banua Lawas': (-14, 10, 'end'), 'Pugaan': (14, 10, 'start'), 'Murung Pudak': (14, 8, 'start')}
for n, x, y in P['kec']:
    a, b, j = GS.get(n, (14, 8, 'start')); x_ = x + a; sv += f'<a href="{A}kecamatan/{slug(n)}/"><circle cx="{x}" cy="{y}" r="9"/><text x="{x_}" y="{y + b}" text-anchor="{j}">{n}</text></a>'
sv += '</svg>'
HARI = [('05.30', 'kabut', 'Kabut di jalan utara', 'Jaro, Muara Uya, dan Bintang Ara masih putih waktu matahari terbit. Pemancing sudah duduk di tepi sungai.'),
        ('09.00', 'warung', 'Buka warung Nini', 'Layani pembeli, isi rak, dan catat utang. Uangnya untuk kebun, rumah, motor, sampai mobil.'),
        ('10.40', 'danau', 'Jalan ke danau dan riam', f'Ada {NW} tempat wisata untuk didatangi, difoto, dan dicap di paspor perjalananmu.'),
        ('16.30', 'catur', 'Catur di taman', 'Bidaknya lengkap dan lawannya warga, dari yang baru belajar sampai jagoan kampung. Papannya bisa ditunda.'),
        ('17.10', 'mancing', 'Memancing di dermaga', 'Enam belas jenis ikan, dari saluang sampai tauman. Tempat, jam, dan umpannya berbeda.'),
        ('19.30', 'hujan', 'Hujan di Tugu Obor', 'Cuaca mengikuti prakiraan untuk Tanjung. Kalau hujan, lampu jalan memantul di genangan.'),
        ('23.59', 'tahun-baru', 'Tahun baru di Mabuun', 'Acara mengikuti kalender. Malam 31 Desember ada panggung musik dan kembang api.')]
TJ = [('Apakah gratis?', 'Ya. Tidak ada iklan, pembelian, atau pendaftaran.'), ('Bisa dimainkan di HP?', 'Bisa, tegak atau mendatar, dengan joystick di layar. Butuh browser yang mendukung WebGL 2, misalnya Chrome atau Safari versi baru.'),
      ('Berapa kuota yang terpakai?', 'Sekitar 15 sampai 25 MB pada kunjungan pertama. Wilayah lain diunduh saat kamu mendatanginya.'), ('Di mana permainan tersimpan?', 'Di perangkatmu sendiri. Ada kode simpanan di Pengaturan kalau ingin pindah ke HP atau laptop lain.'),
      ('Apakah tempatnya persis seperti aslinya?', 'Jalan, sungai, dan letak bangunan memakai data peta. Bentuk bangunannya gambar 3D buatan sendiri, dan beberapa tempat wisata letaknya perkiraan. Tokoh, harga, dan ceritanya rekaan.')]
C.halaman('', 'Keliling Tabalong: Game di Peta Tabalong yang Sebenarnya', 'Game gratis di browser: jaga warung, jelajahi 131 desa dan 52 tempat wisata di peta Tabalong yang sebenarnya, memancing, main catur, berkebun, dan membangun rumah.', f'''<main id="isi">
<section class="pbk"><picture><source media="(max-width:640px)" srcset="{gb('tugu-k')}"><img src="{gb('tugu')}" alt="Tugu Obor di Mabuun saat senja, di dalam permainan" width="1920" height="1080" fetchpriority="high"></picture><div class="lebar"><h1>Keliling Tabalong</h1><p>Kamu pulang ke Tanjung untuk menjaga warung Nini. Di luar pintunya ada 131 desa, sungai, tambang, dan danau, di letak yang sebenarnya.</p><div class="baris"><a class="tb isi" href="{MAIN}">Main sekarang</a><a class="tb" href="{A}cara-main/">Cara main</a></div></div></section>
<section class="bag"><div class="lebar"><h2>Sehari di Tabalong</h2><p>Jam di permainan sama dengan jam di Tabalong. Datang malam, langitnya malam.</p><ol class="hr">{''.join(f'<li><time datetime="{j.replace(".", ":")}">{j}</time><img src="{gb(g)}" alt="{e(n)}" width="1200" height="675" loading="lazy"><div><h3>{n}</h3><p>{t}</p></div></li>' for j, g, n, t in HARI)}</ol></div></section>
<section class="bag"><div class="lebar pt2">{sv}<div><h2>Dua belas kecamatan</h2><p>Pilih kecamatan untuk melihat peta, desa, dan tempat wisatanya.</p><ul class="dk">{''.join(f'<li><a href="{A}kecamatan/{slug(n)}/"><b>{n}</b><span>{len(desa(k))} desa, {len(wis(k))} wisata</span></a></li>' for k, n in enumerate(KEC))}</ul></div></div></section>
<section class="bag"><div class="sempit"><h2>Yang sering ditanyakan</h2>{tanya(TJ)}<p><a class="tb isi" href="{MAIN}">Main sekarang</a></p></div></section></main>''', aktif=A,
          ld=[{'@type': 'VideoGame', 'name': 'Keliling Tabalong', 'url': DASAR + A, 'inLanguage': 'id', 'gamePlatform': 'Web browser', 'applicationCategory': 'Game', 'operatingSystem': 'Any', 'genre': 'Simulasi', 'author': {'@type': 'Person', 'name': 'Rahmat Ridhatullah'}, 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'IDR'}}, ld_tanya(TJ)])


def daftar_w(L, kec=True):
    o = ''
    for n, (i, w) in enumerate(L):
        d = T['desa'][w[1]]; ft = FT.get(str(w[5])) if w[5] >= 0 else None
        o += f'''<li id="{slug(w[0])}"><i>{n + 1}</i><div><h3>{e(w[0])}</h3><p>{e(w[6])}</p><small>{'Kelurahan' if d[5] else 'Desa'} {e(d[0])}{', ' + KEC[d[1]] if kec else ''}. {'Letak di permainan perkiraan.' if w[4] else f'<a href="{gm(w)}" rel="noopener" target="_blank">Buka di Google Maps</a>'}{f' Foto: <a href="{e(ft[3])}" rel="noopener">{e(ft[1])}</a>, {ft[2]}.' if ft else ''}</small></div>{f'<img src="/tabalong/foto/{w[5]}.webp" alt="{e(w[0])}" loading="lazy" width="200" height="134">' if ft else ''}</li>'''
    return f'<ol class="ws">{o}</ol>'


J = [('Urusanku', '/'), ('Keliling Tabalong', A), ('Tempat wisata', A + 'wisata/')]
C.halaman('wisata/', f'{NW} Tempat Wisata di Tabalong per Kecamatan', f'Daftar {NW} tempat wisata di Kabupaten Tabalong: danau, riam, goa, air terjun, masjid tua, taman, dan makam bersejarah, lengkap dengan desanya.', f'''<main id="isi"><div class="lebar kepala-h">{remah(J)}<h1>Tempat wisata di Tabalong</h1><p>Semua tempat di bawah ini bisa didatangi di permainan. Sebelum pergi sungguhan, tanyakan dulu jam buka dan keadaan jalannya kepada warga setempat.</p></div>
<div class="lebar">{''.join(f'<section class="bag" style="padding:26px 0"><h2><a href="{A}kecamatan/{slug(n)}/">{n}</a></h2>{daftar_w(wis(k), False)}</section>' for k, n in enumerate(KEC))}</div></main>''', aktif=A + 'wisata/', jejak=J)

NJ = {'sekolah': 'sekolah', 'makan': 'tempat makan', 'masjid': 'masjid', 'langgar': 'langgar', 'gereja': 'gereja', 'sehat': 'fasilitas kesehatan', 'klinik': 'klinik', 'dinas': 'kantor dinas', 'olahraga': 'tempat olahraga', 'toko': 'toko', 'hotel': 'penginapan', 'taman': 'taman', 'pasar': 'pasar', 'bank': 'bank', 'spbu': 'SPBU', 'polisi': 'kantor polisi'}
for k, n in enumerate(KEC):
    D, W, s = desa(k), wis(k), slug(n); u = P['ukuran'][s]; c = {}
    for t in T['titik']:
        if t[4] == k: c[t[1]] = c.get(t[1], 0) + 1
    isi = ', '.join(f'{c[j]} {m}' for j, m in NJ.items() if c.get(j)); J = [('Urusanku', '/'), ('Keliling Tabalong', A), (n, f'{A}kecamatan/{s}/')]; kl = [d for d in D if d[5]]
    C.halaman(f'kecamatan/{s}/', f'Peta Kecamatan {n}, Tabalong: Desa dan Wisata', f'Peta Kecamatan {n} di Kabupaten Tabalong, {len(D)} desa dan kelurahan, serta {len(W)} tempat wisata yang bisa didatangi di permainan Keliling Tabalong.', f'''<main id="isi"><div class="lebar kepala-h">{remah(J)}<h1>Kecamatan {n}</h1><p>Di permainan, {n} punya {len(D)} desa{f' (termasuk {len(kl)} kelurahan)' if kl else ''} dan {len(W)} tempat wisata.{f' Tempat yang tercatat di petanya: {isi}.' if isi else ''}</p></div>
<div class="lebar"><img class="gbp" src="{gb('peta-' + s)}" alt="Peta Kecamatan {n} dengan nama desa dan nomor tempat wisata" width="{u[0]}" height="{u[1]}"><p class="ket">Angka merah adalah tempat wisata. Data peta: kontributor OpenStreetMap, ODbL. Batas kecamatan tidak digambar.</p>
<section class="bag" style="padding:26px 0"><h2>Desa di Kecamatan {n}</h2><ul class="ds">{''.join(f"<li>{e(d[0])}{' (kelurahan)' if d[5] else ''}</li>" for d in D)}</ul></section><section class="bag"><h2>Tempat wisata</h2>{daftar_w(W, False)}<p style="margin-top:22px"><a class="tb isi" href="{MAIN}">Keliling {n} di permainan</a></p></section>
<section class="bag"><h2>Kecamatan lain</h2><p>{', '.join(f'<a href="{A}kecamatan/{slug(m)}/">{m}</a>' for m in KEC if m != n)}</p></section></div></main>''', jejak=J)

IKN = [('Saluang', 'Seluang', 'Sungai', 'Siang', 'Cacing'), ('Papuyu', 'Betok', 'Rawa', 'Pagi', 'Kalut'), ('Sapat', 'Sepat siam', 'Rawa', 'Sore', 'Kalut'), ('Biawan', 'Tambakan', 'Rawa, danau', 'Pagi', 'Kalut'), ('Haruan', 'Gabus', 'Rawa, danau', 'Pagi', 'Kalut'), ('Tauman', 'Toman', 'Danau, rawa', 'Pagi', 'Usus ayam'), ('Baung', 'Baung', 'Sungai', 'Malam', 'Usus ayam'), ('Lais', 'Lais', 'Sungai', 'Malam', 'Cacing'), ('Patin', 'Patin', 'Kolam, sungai', 'Sore', 'Pelet'), ('Nila', 'Nila', 'Kolam, danau', 'Pagi', 'Pelet'), ('Mas', 'Ikan mas', 'Kolam', 'Pagi', 'Pelet'), ('Lele', 'Lele', 'Kolam, rawa', 'Malam', 'Usus ayam'), ('Kalui', 'Gurami', 'Kolam, danau', 'Sore', 'Pelet'), ('Adungan', 'Hampala', 'Hulu sungai', 'Pagi', 'Cacing'), ('Hundang galah', 'Udang galah', 'Sungai', 'Malam', 'Usus ayam'), ('Arwana', 'Arwana', 'Hulu sungai, jarang', 'Subuh', 'Selalu dilepas lagi')]
J = [('Urusanku', '/'), ('Keliling Tabalong', A), ('Cara main', A + 'cara-main/')]
C.halaman('cara-main/', 'Cara Main Keliling Tabalong: Tombol, Uang, Ikan, Catur', 'Panduan main Keliling Tabalong: tombol di laptop dan HP, cara mengumpulkan uang, berkebun, membangun rumah, memancing, main catur, dan menikah.', f'''<main id="isi"><div class="sempit kepala-h">{remah(J)}<h1>Cara main</h1><p>Mulai dari melayani beberapa pembeli di warung, lalu ketuk <b>Keluar warung</b>. Tidak ada urutan wajib: cerita, kerja, dan jalan-jalan boleh dicampur.</p></div><div class="sempit">
<h2>Tombol</h2><div class="gulir"><table><tr><th>Laptop</th><th>HP</th><th>Gunanya</th></tr><tr><td>WASD atau panah</td><td>Joystick kiri</td><td>Bergerak</td></tr><tr><td>Shift</td><td>Dorong joystick penuh</td><td>Lari</td></tr><tr><td>E dan Q</td><td>Tombol di tengah bawah</td><td>Bicara, masuk, memancing</td></tr><tr><td>F</td><td>Naik atau Turun</td><td>Kendaraan</td></tr><tr><td>G</td><td>Otomatis</td><td>Mengikuti rute ke tujuan</td></tr><tr><td>R</td><td>Radio</td><td>Radio di kendaraan</td></tr><tr><td>M, B, P, H</td><td>Tas dan HP</td><td>Peta, tas, HP, klakson</td></tr></table></div>
<h2 style="margin-top:1.6em">Mengumpulkan uang</h2><ul><li>Jaga warung dan isi stok sebelum habis. Naik level membuka barang baru.</li><li>Antar paket, makanan, surat, atau penumpang ojek ke desa lain.</li><li>Tanam di kebun dekat rumah. Kangkung cepat, semangka lama tetapi mahal. Tanaman tetap tumbuh saat permainan ditutup.</li><li>Jual ikan, telur, dan susu di pasar, atau ikut lomba harian.</li></ul>
<h2>Rumah dan keluarga</h2><p>Bangun rumah kayu dulu, lalu isi perabotnya. Kenalan yang sering diajak bicara dan diberi hadiah kesukaannya akan makin dekat. Untuk melamar, kamu butuh rumah kayu dan cincin.</p>
<h2>Memancing</h2><p>Berdiri di tepi sungai, rawa, atau danau, lalu pilih Memancing. Riak di permukaan menandakan ada ikan. Tunggu pelampung tenggelam sebelum menarik, lalu jaga ikan di dalam kotak hijau.</p><div class="gulir"><table><tr><th>Nama Banjar</th><th>Nama lain</th><th>Tempat</th><th>Waktu ramai</th><th>Umpan</th></tr>{''.join('<tr>' + ''.join(f'<td>{v}</td>' for v in r) + '</tr>' for r in IKN)}</table></div><p class="ket">Tempat, waktu, dan umpan pada tabel ini berlaku di permainan.</p>
<h2>Catur</h2><p>Cari meja catur di taman, kedai kopi, terminal, dan pasar. Aturannya lengkap: rokade, en passant, promosi, dan seri. Ada juga tiga soal skakmat tiap hari.</p>
<h2>Memperbesar dan memperjauh pandangan</h2><p>Putar roda tetikus, cubit layar dengan dua jari, atau pakai tombol + dan − di sisi kanan. Tombol 0 mengembalikan jaraknya. Kalau diperjauh sampai habis, peta satelit terbuka.</p><h2>Bahasa</h2><p>Pilih Indonesia, Banjar, atau English di layar pembuka, atau di Pengaturan. Permainanmu tetap tersimpan saat bahasanya diganti. Terjemahan Banjar mengikuti logat Hulu.</p><h2>Radio dan kegiatan santai</h2><p>Saat di kendaraan, tekan Radio (tombol R). Ada empat siaran buatan permainan dengan kabar cuaca, acara, dan waktu salat Tabalong, ditambah siaran radio Indonesia yang asli.</p><p>Di warung kopi kamu bisa duduk mendengar cerita orang dan main domino. Di SPBU ada cek angin ban dan lap kaca. Di tepi air kamu bisa melempar batu, menggelar tikar, dan memberi makan ikan.</p><h2>Hewan</h2><p>Kucing bisa dielus. Kalau sering, ada yang mau ikut pulang dan tinggal di warung. Pelankan kendaraan kalau ada sapi, kambing, atau itik di jalan. Sebelas hewan yang kamu temui tercatat di Buku satwa di HP.</p><h2>Kalau terasa berat</h2><p>Buka Pengaturan dan pilih Grafik Rendah, lalu muat ulang halaman. Ketajaman gambar juga turun sendiri saat perangkat kewalahan.</p><p style="margin:26px 0 50px"><a class="tb isi" href="{MAIN}">Main sekarang</a></p></div></main>''', aktif=A + 'cara-main/', jejak=J)

J = [('Urusanku', '/'), ('Keliling Tabalong', A), ('Sumber data', A + 'tentang/')]
fr = ''.join(f'<li><a href="{e(v[3])}" rel="noopener">{e(v[0])}</a>, {e(v[1])}, {v[2]}</li>' for v in FT.values())
C.halaman('tentang/', 'Sumber Data, Foto, dan Lisensi Keliling Tabalong', 'Sumber peta, foto, cuaca, dan bahan 3D yang dipakai game Keliling Tabalong, lengkap dengan lisensi, serta bagian mana yang asli dan mana yang rekaan.', f'''<main id="isi"><div class="sempit kepala-h">{remah(J)}<h1>Sumber data dan lisensi</h1></div><div class="sempit">
<h2>Yang asli dan yang rekaan</h2><p>Jalan, sungai, letak bangunan, ketinggian, dan nama tempat memakai data terbuka. Datanya bisa tertinggal dari keadaan sekarang. Beberapa titik wisata, danau, taman, dan lapangan letaknya perkiraan. Lubang jalan, tiang listrik, dan warga ditaruh oleh permainan.</p><p>Semua tokoh, percakapan, harga, menu, bank, nama WiFi, dan lomba harian rekaan. Nama perusahaan dan tempat hanya penanda lokasi. Permainan ini tidak berafiliasi dengan Pemerintah Kabupaten Tabalong atau perusahaan mana pun, dan bukan sumber pengumuman resmi.</p>
<h2>Peta dan cuaca</h2><ul><li>Jalan, sungai, dan tempat: © kontributor <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a>, ODbL 1.0. Basis data turunannya tersedia di folder permainan ini dengan lisensi yang sama.</li><li>Tempat usaha dan layanan: <a href="https://overturemaps.org" rel="noopener">Overture Maps Foundation</a>, CDLA Permissive 2.0 dan Apache 2.0.</li><li>Letak bangunan: <a href="https://sites.research.google/open-buildings/" rel="noopener">Google Open Buildings</a>, CC BY 4.0 dan ODbL 1.0.</li><li>Tutupan lahan: © ESA WorldCover project, memuat data Copernicus Sentinel yang diolah konsorsium ESA WorldCover, CC BY 4.0.</li><li>Ketinggian: Copernicus DEM, © DLR e.V. dan © Airbus Defence and Space GmbH, disediakan di bawah COPERNICUS oleh Uni Eropa dan ESA.</li><li>Warna tanah: memuat data Copernicus Sentinel-2 yang diolah.</li><li>Cuaca: <a href="https://api.met.no/" rel="noopener">MET Norway</a>, CC BY 4.0.</li><li>Daftar siaran radio asli: <a href="https://www.radio-browser.info/" rel="noopener">Radio Browser</a>, domain publik. Isi siarannya milik masing-masing stasiun.</li><li>Jendela Street View dan peta satelit dibuka langsung dari Google Maps.</li></ul>
<h2>Gambar 3D dan huruf</h2><p>Bangunan, kendaraan, tumbuhan, ikon, dan papan catur dimodelkan sendiri dengan Blender. Tubuh tokoh memakai <a href="https://static.makehumancommunity.org/" rel="noopener">MakeHuman</a> dan aset komunitasnya, CC0, ditambah pakaian CC BY: elvs_male_shirt_untucked_bd1, elvs_male_flip_flop_sandals1, dan elvs_male_trouser_short_1 karya Elvaerwyn, janexx_old_female_sweater karya janexx, dressupdoc_sandals1 karya DressUpDoc, punkduck_wireless_headset dan punkduck_stethoscope karya punkduck, serta mindfront_patrol_cap karya Mindfront. Warnanya diubah. Huruf Lilita One dan Nunito memakai SIL Open Font License 1.1.</p>
<h2>Fakta di dalam cerita</h2><p>Keterangan tempat dirangkum dari Wikipedia bahasa Indonesia, ANTARA Kalsel, situs Kementerian ESDM, dan Global Energy Monitor. Kalau ada yang keliru, tulis lewat kolom komentar halaman ini.</p>
<h2>Foto</h2><p>Foto asli berasal dari Wikimedia Commons, diperkecil dan sebagian dipotong.</p><details><summary>{len(FT)} foto dan pembuatnya</summary><ul>{fr}</ul></details>
<h2 style="margin-top:1.500em">Privasi</h2><p style="margin-bottom:50px">Permainan tersimpan di perangkatmu dan tidak dikirim ke mana pun. Lokasimu tidak diminta.</p></div></main>''', aktif=A + 'tentang/', jejak=J)
C.selesai()
print('data', sum(os.path.getsize(p) for p in glob.glob(C.keluar + '/**/*', recursive=True) if os.path.isfile(p)) // 1048576, 'MB; game.js', len(C.berkas['game.js']) // 1024, 'KB')
