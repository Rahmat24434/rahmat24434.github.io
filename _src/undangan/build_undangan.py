"""Undangan digital: halaman pembuat dan contoh di /undangan/, penampil di /u/<jenis>-<tema>/.
Pakai: python3 _src/undangan/build_undangan.py   (setelah mengubah tema: node _src/undangan/gambar.cjs, lalu bangun lagi)"""
import json
import os
import re
import sys

sys.dont_write_bytecode = True
SINI = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [os.path.dirname(SINI), SINI]
import cabang as Cb  # noqa: E402
from cabang import ik, kartu, ld_tanya, remah, sidik, slug, tanya  # noqa: E402
import kata as K  # noqa: E402
import rencana as R  # noqa: E402
import tema as T  # noqa: E402

J = {'nikah': 'Pernikahan', 'lamaran': 'Lamaran', 'ultah': 'Ulang tahun', 'aqiqah': 'Aqiqah', 'khitan': 'Khitanan', 'syukuran': 'Syukuran', 'bukber': 'Buka bersama', 'halal': 'Halalbihalal', 'pengajian': 'Pengajian', 'reuni': 'Reuni', 'acara': 'Acara lain'}
JUDUL_U = {'nikah': 'Undangan Pernikahan', 'lamaran': 'Undangan Lamaran', 'ultah': 'Undangan Ulang Tahun', 'aqiqah': 'Undangan Aqiqah', 'khitan': 'Undangan Khitanan', 'syukuran': 'Undangan Syukuran', 'bukber': 'Undangan Buka Bersama',
           'halal': 'Undangan Halalbihalal', 'pengajian': 'Undangan Pengajian', 'reuni': 'Undangan Reuni', 'acara': 'Undangan'}
SLUG = {h['jenis']: s for s, h in K.HAL.items()}
URUT = ['gunungan', 'melati', 'kebun', 'lengkung', 'amplop', 'kain-songket', 'malam', 'kain-sasirangan', 'poster', 'pesta', 'antariksa', 'domba', 'kain-megamendung', 'kain-ulos', 'kain-kawung', 'toko',
        'kain-poleng', 'kain-sasak', 'domba-pink', 'kain-dayak', 'kain-parang', 'kain-gayo', 'kain-ikat', 'kain-asmat']
assert sorted(URUT) == sorted(T.TEMA), set(URUT) ^ set(T.TEMA)
NT = len(URUT)
DEPAN = {'pesta': 'ultah', 'antariksa': 'ultah', 'domba': 'aqiqah', 'domba-pink': 'aqiqah', 'malam': 'bukber', 'toko': 'acara', 'lengkung': 'nikah'}  # jenis contoh di gambar kecil


def janur():
    """Helai janur berjajar di tepi atas, dengan anyaman di pangkalnya."""
    p, daun = '', [(14, 58, '#b7c437'), (42, 74, '#a3b32a'), (70, 90, '#c2ce42'), (98, 74, '#a3b32a'), (126, 58, '#b7c437'), (154, 44, '#93a322')]
    for x, t, c in daun:
        p += f'<path d="M{x-10} 0h20v{t-12}l-10 12-10-12z" fill="{c}"/><path d="M{x} 6V{t-4}" stroke="#7f8f1b" stroke-width="1.6"/>'
    any_ = ''.join(f'<path d="M{x} 0h14v14h-14z" fill="{"#8c9c20" if (x // 14) % 2 else "#cfd95a"}"/>' for x in range(0, 168, 14))
    return T.uri(T.svg(168, 104, p + any_))


C = Cb.Cabang('undangan', 'Undangan', [('/undangan/', 'Tema'), ('/undangan/buat/', 'Buat undangan'), ('/undangan/pernikahan/', 'Contoh kata'), ('/undangan/ceklis-nikah/', 'Rencana nikah')],
              '#dfe45a', '#c9d248', 'Isi undangan berada di dalam tautannya dan tidak disimpan di server. Siapa pun yang memegang tautannya bisa membacanya, jadi bagikan hanya kepada tamu.',
              huruf=('/alatku/assets/huruf-josefin.woff2', '/alatku/assets/hanken-grotesk-latin-400-normal.woff2'),
              desk='Undangan digital gratis dengan nama tamu, peta, musik, dan konfirmasi lewat WhatsApp.')
C.berkas['undangan.css'] = C.berkas['undangan.css'].replace(b'.janur::before{', f':root{{--helai:{janur()}}}\n.janur::before{{'.encode(), 1)
C.v['undangan.css'] = sidik(C.berkas['undangan.css'])
for k, t in T.TEMA.items():
    C.tambah(f'tema/{k}.css', t['css'])
GB = os.path.join(C.keluar, 'tema')
vg = lambda k: sidik(open(f'{GB}/{k}.webp', 'rb').read())[:6] if os.path.exists(f'{GB}/{k}.webp') else '0'


def pasang(k):
    return DEPAN.get(k, 'nikah')


def tema_li(k, j=None, tombol=True):
    t = T.TEMA[k]
    jn = j or pasang(k)
    return (f'<li data-k="{k}" data-j="{jn}" data-u="{" ".join(t["untuk"])}"><a class="smp" href="/u/{jn}-{k}/" data-stat="tema-{k}"><img src="/undangan/tema/{k}.webp?v={vg(k)}" alt="Tema undangan {t["nama"]}" width="240" height="426" loading="lazy" decoding="async"></a>'
            f'<b>{t["nama"]}</b><small>{t["ket"]}</small>' + (f'<p><a href="/u/{jn}-{k}/">Lihat</a><a href="/undangan/buat/#{jn}-{k}" data-buat>Pakai</a></p>' if tombol else '') + '</li>')


FAQ = [
    ('Apakah benar-benar gratis?', 'Ya. Semua tema, musik, dan jumlah tamunya tidak dibatasi, dan tidak perlu mendaftar. Di bagian paling bawah undangan hanya ada satu baris kecil berisi alamat situs ini.'),
    ('Berapa lama undangannya bisa dibuka?', 'Tidak ada batas waktu. Seluruh isinya ada di dalam tautan, jadi selama tautannya utuh, undangannya bisa dibuka.'),
    ('Kenapa tautannya panjang?', 'Karena isi undangan ikut di dalamnya, bukan di server. Undangan nikah lengkap biasanya sekitar 300 sampai 500 huruf dan tetap bisa diketuk di WhatsApp.'),
    ('Siapa yang bisa melihat isinya?', 'Hanya orang yang memegang tautannya. Halaman undangan tidak masuk ke Google. Karena siapa pun yang menerima terusan tautan itu bisa membacanya, isi nomor rekening dan alamat rumah seperlunya saja.'),
    ('Kalau ada yang salah ketik setelah dikirim?', 'Perbaiki di pembuat undangan, lalu kirim tautan yang baru. Tautan lama tetap menampilkan isi yang lama.'),
    ('Bagaimana memasukkan foto?', 'Unggah fotonya ke layanan gambar gratis seperti imgbb.com atau postimages.org, lalu tempel tautan langsungnya di bagian Foto. Tanpa foto pun temanya sudah bergambar.'),
    ('Tamu bisa mengonfirmasi kehadiran?', 'Bisa. Isi nomor WhatsApp-mu, lalu tamu mengisi formulir pendek dan mengirimkannya sebagai pesan kepadamu.'),
    ('Saya butuh undangan berbentuk gambar atau video.', 'Pakai <a href="/alatku/buat-undangan.html">kartu undangan bergambar</a> atau <a href="/alatku/undangan-video.html">undangan video</a>. Untuk dibagikan di kertas, ada <a href="/alatku/undangan-cetak.html">undangan cetak 4 per lembar</a> dan <a href="/suratku/label-undangan/">label nama tamu</a>.'),
    ('Bagaimana membedakannya dengan undangan palsu?', 'Undangan dari sini selalu berupa halaman di alamat urusanku.id dan tidak pernah meminta memasang aplikasi. Kalau ada berkas undangan berakhiran .apk, jangan dibuka. <a href="/baca/komik/awas-undangan-apk/">Baca komiknya</a>.'),
]


def beranda():
    kipas = ''.join(f'<a href="/u/{pasang(k)}-{k}/" aria-label="Lihat contoh tema {T.TEMA[k]["nama"]}"><img src="/undangan/tema/{k}.webp?v={vg(k)}" alt="" width="240" height="426" decoding="async"></a>' for k in ('kebun', 'lengkung', 'gunungan'))
    jenis = ''.join(f'<li><a href="/undangan/{SLUG[j]}/">{n}</a></li>' for j, n in J.items())
    saring = '<button type="button" aria-pressed="true" data-j="">Semua</button>' + ''.join(f'<button type="button" aria-pressed="false" data-j="{j}">{n}</button>' for j, n in J.items())
    isi = f'''<main id="isi">
<section class="janur"><div class="lebar">
  <div class="janur-teks">
    <h1>Undangan digital, gratis untuk semua tamu</h1>
    <p class="lede">Setiap tamu mendapat tautan dengan namanya sendiri. Isi datanya, pilih tema, lalu kirim lewat WhatsApp.</p>
    <p class="baris"><a class="tb isi" href="/undangan/buat/" data-stat="undangan-buat">Buat undangan</a><a class="tb" href="#tema">Lihat {NT} tema</a></p>
    <ul class="jenis-pil" aria-label="Jenis undangan">{jenis}</ul>
  </div>
  <div class="kipas" aria-label="Contoh undangan">{kipas}</div>
</div></section>
<div class="lebar">
<section class="bagian" id="tema">
  <header><h2>Pilih temanya</h2><p>Ketuk gambarnya untuk membuka contoh. Semua digambar sendiri, termasuk dua belas motif kain Nusantara.</p></header>
  <div class="saring" role="group" aria-label="Saring menurut acara">{saring}</div>
  <ul class="tema">{"".join(tema_li(k) for k in URUT)}</ul>
</section>
<section class="bagian"><header><h2>Dari isian sampai terkirim</h2></header>
  <ol class="cara"><li><b>Isi acaranya</b><p>Nama, tanggal, dan tempat. Hasilnya langsung terlihat di sebelahnya sambil kamu mengetik.</p></li><li><b>Tempel nama tamu</b><p>Satu baris satu nama, boleh dari Excel atau diambil dari kontak HP. Nomor WhatsApp-nya ikut terbaca.</p></li><li><b>Kirim satu per satu</b><p>Tombol Kirim membuka WhatsApp dengan pesan dan nama yang sudah terisi. Yang sudah dikirim ditandai supaya tidak dobel.</p></li></ol>
</section>
<section class="bagian"><header><h2>Untuk yang sedang menyiapkan acara</h2></header>
{kartu([('/undangan/ceklis-nikah/', 'list-checks', 'Ceklis persiapan nikah', 'Tenggatnya dihitung dari tanggal nikahmu, lengkap dengan urusan KUA.'), ('/undangan/biaya-nikah/', 'wallet', 'Anggaran nikah', 'Bagi anggaran, catat uang muka, dan lihat sisa yang harus dibayar.'), ('/alatku/susunan-acara.html', 'mic', 'Susunan acara dan teks MC', 'Jam tiap kegiatan terhitung sendiri, untuk 21 jenis acara.'), ('/alatku/undangan-cetak.html', 'printer', 'Undangan cetak kecil', 'Dua atau empat undangan per lembar, nama tamunya langsung tercetak.'), ('/alatku/denah-lokasi.html', 'map-pinned', 'Denah lokasi', 'Gambar jalan dan penandanya sendiri, unduh PNG atau PDF.'), ('/suratku/label-undangan/', 'tags', 'Label undangan cetak', 'Nama tamu dari Excel jadi label nomor 103 atau 121.')])}
</section>
<section class="bagian bacaan"><header><h2>Yang sering ditanyakan</h2></header>{tanya(FAQ)}</section>
</div></main>'''
    C.halaman('', 'Undangan Digital Gratis Pakai Nama Tamu, Tanpa Daftar', f'Buat undangan digital gratis: {NT} tema, nama tamu di sampul, peta, hitung mundur, musik, dan konfirmasi WhatsApp. Untuk nikah, ulang tahun, aqiqah, dan khitanan.',
              isi, aktif='/undangan/', skrip=('galeri.js',), ld=[{'@type': 'WebApplication', 'name': 'Undangan digital', 'url': 'https://urusanku.id/undangan/', 'applicationCategory': 'LifestyleApplication', 'operatingSystem': 'Web', 'inLanguage': 'id', 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'IDR'}}, ld_tanya(FAQ)])


MUSIK = [('kanon', 'Kanon, Pachelbel'), ('bridal', 'Mars pengantin, Wagner'), ('gymno', 'Piano tenang, Satie'), ('gamelan', 'Gamelan'), ('panting', 'Petikan panting'), ('melayu', 'Zapin Melayu'), ('gambus', 'Gambus'), ('ultah', 'Selamat ulang tahun'), ('nina', 'Lagu tidur, Brahms'), ('riang', 'Ukulele riang'), ('0', 'Tanpa musik')]


def pembuat():
    dt = [{'k': k, 'n': T.TEMA[k]['nama'], 'a': T.TEMA[k]['ket'], 'u': list(T.TEMA[k]['untuk']), 'm': T.TEMA[k]['musik']} for k in URUT]
    ikon = {n: Cb.lucide(n) for n in ('arrow-up-down', 'plus', 'play', 'square', 'send', 'copy', 'x', 'download')}
    js = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
    jenis = ''.join(f'<label><input type="radio" name="jenis" value="{j}"><span>{n}</span></label>' for j, n in J.items())
    isi = f'''<main id="isi"><div class="lebar" id="isian">
<div class="bengkel-atas"><h1>Buat undangan</h1><div class="kelola" id="kelola"><label class="sr" for="pilih">Undangan yang diubah</label><select id="pilih"></select><button type="button" class="tb kecil" id="baru">Baru</button><button type="button" class="tb kecil" id="hapus-u">Hapus</button></div></div>
<div class="bengkel" id="bengkel">
<div>
  <div class="langkah" role="tablist" aria-label="Langkah"><button type="button" role="tab" data-tab="tema" aria-selected="true">Tema</button><button type="button" role="tab" data-tab="isi" aria-selected="false">Isi</button><button type="button" role="tab" data-tab="tamu" aria-selected="false">Kirim</button></div>
  <div class="panel" data-panel="tema">
    <fieldset class="pil"><legend>Untuk acara apa?</legend>{jenis}</fieldset>
    <h2 class="sub-f">Pilih tema</h2><ul class="pilih-tema" id="tema-cocok"></ul>
    <details class="lipat"><summary><span>Tema lainnya</span></summary><div class="lipat-isi"><ul class="pilih-tema" id="tema-lain"></ul></div></details>
    <details class="lipat"><summary><span>Mengubah undangan yang sudah dibuat di perangkat lain</span></summary><div class="lipat-isi"><label class="isian" for="tautan-lama">Tempel tautannya di sini<input type="url" id="tautan-lama" placeholder="https://urusanku.id/u/..." autocomplete="off"></label><button type="button" class="tb kecil" id="muat-lama">Muat undangan</button></div></details>
    <p class="baris" style="margin-top:22px"><button type="button" class="tb isi" data-tab="isi">Lanjut mengisi</button></p>
  </div>
  <div class="panel" data-panel="isi" hidden><div id="panel-isi"></div><p class="baris" style="margin-top:30px"><button type="button" class="tb isi" data-tab="tamu">Lanjut ke tamu</button></p></div>
  <div class="panel" data-panel="tamu" hidden>
    <p class="awas-t" id="kurang" hidden></p>
    <h2>Tautan umum</h2><p class="bantu">Untuk grup atau status. Di sampulnya tertulis Bapak/Ibu/Saudara/i.</p>
    <div class="umum"><input type="text" id="umum" readonly aria-label="Tautan umum"><button type="button" class="tb" id="salin-umum">{ik('copy')}Salin</button><button type="button" class="tb" id="buka-umum">{ik('external-link')}Buka</button></div>
    <p class="bantu" id="panjang" style="margin-top:8px"></p>
    <h2>Tautan bernama</h2><label class="isian" for="nama-tamu">Nama tamu, satu per baris<textarea id="nama-tamu" rows="5" placeholder="Bapak Budi dan keluarga&#10;Ibu Ratna, 0812 3456 7890&#10;Teman-teman kantor"></textarea><small>Bisa ditempel dari Excel. Kalau ada nomor WhatsApp-nya, tulis di baris yang sama.</small></label>
    <p class="baris" style="margin-top:12px"><button type="button" class="tb isi" id="tambah-tamu">Tambahkan</button><button type="button" class="tb" id="kontak" hidden>{ik('contact')}Ambil dari kontak</button></p>
    <progress id="progres" value="0" max="1" hidden aria-label="Undangan terkirim"></progress><p id="hitung-tamu" class="bantu"></p>
    <div id="alat-tamu" class="baris" hidden><label class="sr" for="cari-tamu">Cari tamu</label><input type="search" id="cari-tamu" placeholder="Cari nama" style="max-width:230px"><label class="centang"><input type="checkbox" id="hanya">Yang belum dikirim saja</label><button type="button" class="tx-tb" id="unduh-csv">Unduh daftar (CSV)</button></div>
    <ul class="daftar" id="daftar"></ul>
    <h2>Isi pesannya</h2><div class="pesan2"><label class="isian" for="pesan">Pesan WhatsApp<textarea id="pesan" rows="14"></textarea><small>Yang di dalam kurung kurawal diganti otomatis: {{nama}}, {{tautan}}, {{judul}}, {{tanggal}}, {{jam}}, {{tempat}}. Tulisan di antara dua bintang jadi tebal di WhatsApp.</small></label><div><p style="font-weight:600;margin:0 0 6px">Yang diterima tamu</p><pre class="gelembung" id="contoh-pesan"></pre><button type="button" class="tx-tb" id="pesan-bawaan" hidden>Kembalikan pesan bawaan</button></div></div>
    <h2>Kode QR untuk undangan cetak</h2><p class="bantu">Tamu yang menerima undangan kertas bisa memindainya untuk membuka peta dan konfirmasi.</p><button type="button" class="tb kecil" id="buat-qr">{ik('qr-code')}Buat kode QR</button><div class="qr" id="qr"></div>
  </div>
</div>
<aside class="hp-luar" aria-label="Pratinjau"><div class="hp"><iframe id="layar" title="Pratinjau undangan"></iframe></div><p class="baris"><button type="button" class="tb kecil" id="lihat-sampul">Lihat dari sampul</button></p><button type="button" class="tb" id="tutup-lihat">{ik('x')}Tutup</button></aside>
</div>
<button type="button" class="tb isi" id="lihat">{ik('eye')}Lihat undangan</button>
</div></main>'''
    data = f'<script type="application/json" id="dt">{js(dt)}</script><script type="application/json" id="di">{js(ikon)}</script><script type="application/json" id="dm" data-src="{C.aset("musik.js")}">{js(MUSIK)}</script>'
    C.halaman('buat/', 'Buat Undangan Digital Sendiri, Langsung Jadi Tautan', 'Isi nama, tanggal, dan tempat, pilih tema, lalu kirim undangan bernama ke tiap tamu lewat WhatsApp. Tersimpan di perangkatmu, tanpa daftar.',
              isi, aktif='/undangan/buat/', skrip=('kemas.js', 'inti.js', 'buat.js'), data=data, jejak=[('Undangan', '/undangan/'), ('Buat undangan', '/undangan/buat/')])


CETAK = {'aqiqah': ('undangan-aqiqah', 'undangan aqiqah'), 'khitanan': ('undangan-khitanan', 'undangan khitanan'), 'syukuran': ('undangan-syukuran', 'undangan syukuran'), 'pengajian': ('undangan-pengajian', 'undangan pengajian'), 'acara': ('undangan-cetak', 'undangan')}


def per_jenis():
    lain = [(f'/undangan/{s}/', J[h['jenis']]) for s, h in K.HAL.items()]
    for s, h in K.HAL.items():
        j = h['jenis']
        cocok = [k for k in URUT if j in T.TEMA[k]['untuk']]
        cocok.sort(key=lambda k: (0 if pasang(k) == j else 1, URUT.index(k)))
        kt = ''.join(f'<article id="{slug(n)}"><h3>{n}</h3><pre>{Cb.e(t, quote=False).replace(chr(10), '&#10;')}</pre><p class="baris"><button type="button" class="tb kecil" data-kata="salin">{ik("copy")}Salin</button><button type="button" class="tb kecil" data-kata="wa">{ik("send")}Kirim ke WhatsApp</button></p></article>' for n, t in h['kata'])
        pilih_zona = ''.join(f'<option>{z}</option>' for z in ('WIB', 'WITA', 'WIT'))
        isi = f'''<main id="isi"><div class="lebar">{remah([('Undangan', '/undangan/'), (J[j], '')])}
<section class="pembuka"><h1>{h['h1']}</h1><p>{h['lede']}</p><p class="baris"><a class="tb isi" href="/undangan/buat/#{j}" data-stat="undangan-{j}">Buat undangannya</a><a class="tb" href="#kata">Contoh kata-kata</a></p></section>
<section class="bagian" style="margin-top:26px"><header><h2>Tema yang cocok</h2></header><ul class="tema">{"".join(tema_li(k, j) for k in cocok[:10])}</ul></section>
<section class="bagian" id="kata"><header><h2>Contoh kata-kata untuk WhatsApp</h2><p>Isi sekali di kotak ini, semua contoh di bawahnya ikut berubah.</p></header>
<form class="isian-kata" id="isi-kata"><div class="bidang"><label class="isian">{h['label']}<input type="text" name="nama" placeholder="{h['contoh']}" maxlength="90" autocomplete="off"></label><label class="isian">Tamu<input type="text" name="tamu" placeholder="Bapak Budi dan keluarga" maxlength="90" autocomplete="off"></label><label class="isian">Tanggal<input type="date" name="tanggal"></label><label class="isian">Jam mulai<input type="time" name="jam"></label><label class="isian">Zona waktu<select name="zona">{pilih_zona}</select></label><label class="isian">Tempat<input type="text" name="tempat" placeholder="Gedung Serbaguna, Jl. Melati No. 20" maxlength="140" autocomplete="off"></label></div></form>
<div class="kata">{kt}</div></section>
{f'<section class="bagian"><header><h2>Untuk dibagikan di kertas</h2><p><a href="/alatku/{CETAK[s][0]}.html">Cetak {CETAK[s][1]}</a> dua atau empat per lembar, lengkap dengan nama tamu. Petunjuk jalannya bisa digambar di <a href="/alatku/denah-lokasi.html">denah lokasi</a>.</p></header></section>' if s in CETAK else ''}
<section class="bagian bacaan"><header><h2>Yang sering ditanyakan</h2></header>{tanya(h['tanya'] + ([FAQ[3]] if j != 'nikah' else [FAQ[2], FAQ[3]]))}</section>
<section class="bagian"><header><h2>Undangan lainnya</h2></header><ul class="jenis-pil" style="margin:0">{"".join(f'<li><a href="{u}" style="color:var(--tautan)">{n}</a></li>' for u, n in lain if u != f'/undangan/{s}/')}</ul></section>
</div></main>'''
        C.halaman(f'{s}/', h['judul'], h['desk'], isi, aktif='/undangan/pernikahan/' if j == 'nikah' else '', skrip=('kemas.js', 'inti.js', 'kata.js'), jejak=[('Undangan', '/undangan/'), (J[j], f'/undangan/{s}/')], ld=[ld_tanya(h['tanya'])])


def nikah():
    rm = lambda n: remah([('Undangan', '/undangan/'), (n, '')])
    js = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    tetangga = lambda p: '<section class="bagian"><header><h2>Rencana lainnya</h2></header>' + kartu([x for x in (('/undangan/ceklis-nikah/', 'list-checks', 'Ceklis persiapan nikah', 'Apa yang harus beres dan kapan.'), ('/undangan/biaya-nikah/', 'wallet', 'Anggaran nikah', 'Pembagian biaya dan catatan pembayaran.'), ('/alatku/susunan-acara.html', 'mic', 'Susunan acara dan teks MC', 'Akad, resepsi, dan lamaran, jamnya terhitung sendiri.'), ('/undangan/buat/#nikah', 'mail-open', 'Undangan digital', 'Tautan bernama untuk tiap tamu.')) if p not in x[0]]) + '</section>'
    # ceklis
    dc = [{'n': n, 'h': h, 'l': [{'id': slug(x)[:28] + (a or ''), 'n': x, 'k': k, 'a': a} for x, k, a in l]} for n, h, l in R.CEKLIS]
    ids = [x['id'] for m in dc for x in m['l']]
    assert len(ids) == len(set(ids))
    tq = [('Apa saja syarat daftar nikah di KUA?', 'Surat pengantar nikah dari desa atau kelurahan, salinan akta kelahiran, KTP, dan KK, surat keterangan sehat, serta persetujuan kedua calon pengantin. Ada tambahan menurut keadaan, misalnya surat rekomendasi kalau akadnya di luar kecamatan tempat tinggal dan izin orang tua kalau belum berumur 21 tahun. Dasarnya Peraturan Menteri Agama Nomor 30 Tahun 2024.'),
          ('Berapa biaya nikah di KUA?', 'Gratis kalau akadnya di kantor KUA pada hari dan jam kerja. Di luar kantor atau di luar jam kerja biayanya Rp600.000, dibayar lewat bank ke kas negara.'),
          ('Kapan paling lambat mendaftar?', 'Sepuluh hari kerja sebelum akad. Kalau waktunya kurang dari itu, minta dispensasi dulu di kantor kecamatan.')]
    isi = f'''<main id="isi"><div class="lebar">{rm('Ceklis nikah')}
<section class="pembuka"><h1>Ceklis persiapan nikah</h1><p>Isi tanggal nikahnya, lalu tenggat setiap urusan terhitung mundur. Centangnya tersimpan di perangkat ini.</p></section>
<div class="isian-kata jangan-cetak" style="position:static"><div class="bidang"><label class="isian" for="tgl-nikah">Tanggal nikah<input type="date" id="tgl-nikah"></label><fieldset class="pil"><legend>Pencatatan</legend><label><input type="radio" name="adat" value="is" checked><span>KUA</span></label><label><input type="radio" name="adat" value="kr"><span>Gereja</span></label><label><input type="radio" name="adat" value="um"><span>Lainnya</span></label></fieldset></div></div>
<progress id="maju" value="0" max="1" aria-label="Kemajuan persiapan"></progress><p class="baris"><b id="ket-maju" style="margin-right:auto"></b><button type="button" class="tb kecil jangan-cetak" id="ics">{ik('calendar-plus')}Tenggat ke kalender</button><button type="button" class="tb kecil jangan-cetak" id="cetak">{ik('printer')}Cetak</button></p>
<div id="masa"></div>
<form id="tambah-c" class="kotak jangan-cetak" style="margin-top:34px"><h2 style="margin-bottom:12px">Tambah urusan sendiri</h2><div class="bidang"><label class="isian" for="baru-c">Urusan<input type="text" id="baru-c" maxlength="120" autocomplete="off"></label><label class="isian" for="masa-c">Dikerjakan<select id="masa-c">{"".join(f'<option value="{i}">{m[0]}</option>' for i, m in enumerate(R.CEKLIS))}</select></label></div><button class="tb isi" style="margin-top:14px">Tambahkan</button></form>
<section class="bagian bacaan"><header><h2>Urusan KUA</h2></header>{tanya(tq)}</section>
{tetangga('ceklis')}</div></main>'''
    C.halaman('ceklis-nikah/', 'Ceklis Persiapan Nikah 2027 dan Syarat Nikah KUA', 'Daftar persiapan nikah dari setahun sebelumnya sampai setelah acara. Tenggat dihitung dari tanggal nikahmu, lengkap dengan syarat dan biaya KUA.',
              isi, aktif='/undangan/ceklis-nikah/', skrip=('kemas.js', 'inti.js', 'ceklis.js'), data=f'<script type="application/json" id="dc">{js(dc)}</script>', jejak=[('Undangan', '/undangan/'), ('Ceklis nikah', '/undangan/ceklis-nikah/')], ld=[ld_tanya(tq)])
    # anggaran
    tb = [('Bagaimana cara membagi anggaran nikah?', 'Mulai dari jumlah tamu, karena katering dan tempat mengikuti jumlah itu. Setelah keduanya terkunci, sisanya dibagi ke dekorasi, busana, dokumentasi, dan lainnya. Sisihkan sebagian untuk hal yang tidak terduga.'),
          ('Apakah pembagian awalnya berdasarkan harga pasar?', 'Bukan. Itu hanya titik mulai supaya tidak berangkat dari kosong. Ganti dengan harga dari penyedia jasa di kotamu.'),
          ('Berapa orang yang datang dari satu undangan?', 'Umumnya dihitung dua orang per undangan. Untuk undangan sekeluarga, sebagian orang memakai 2,5 sampai 3.')]
    isi = f'''<main id="isi"><div class="lebar">{rm('Anggaran nikah')}
<section class="pembuka"><h1>Anggaran nikah</h1><p>Bagi uangnya ke tiap kebutuhan, catat yang sudah dibayar, dan lihat apa yang jatuh tempo berikutnya.</p></section>
<div class="isian-kata jangan-cetak" style="position:static"><div class="bidang"><label class="isian" for="total">Anggaran keseluruhan (Rp)<input type="text" id="total" inputmode="numeric" placeholder="75.000.000"></label><label class="isian" for="undangan">Jumlah undangan<input type="text" id="undangan" inputmode="numeric"></label><label class="isian" for="orang">Orang per undangan<input type="number" id="orang" min="1" max="10" step="0.5"></label><label class="isian" for="porsi">Katering per porsi (Rp)<input type="text" id="porsi" inputmode="numeric" placeholder="Boleh kosong"></label></div><button type="button" class="tb isi" id="bagi" style="margin-top:14px;background:#14301a;border-color:#14301a;color:#fff">Bagi otomatis</button></div>
<ul class="ring" id="ring"></ul><div class="batang" id="batang" aria-hidden="true"></div><div id="tempo"></div>
<table class="agr"><thead><tr><th>Kebutuhan</th><th class="jangan-cetak">Bagian</th><th class="kn">Perkiraan</th><th class="kn">Sudah dibayar</th><th>Jatuh tempo</th><th class="jangan-cetak"><span class="sr">Hapus</span></th></tr></thead><tbody id="agr"></tbody><tfoot><tr><td>Jumlah</td><td class="jangan-cetak"></td><td class="kn" id="kaki-a" data-j="Perkiraan"></td><td class="kn" id="kaki-d" data-j="Sudah dibayar"></td><td></td><td class="jangan-cetak"></td></tr></tfoot></table>
<p class="baris jangan-cetak" style="margin-top:18px"><button type="button" class="tb kecil" id="tambah">{ik('plus')}Tambah kebutuhan</button><button type="button" class="tb kecil" id="csv">{ik('download')}Unduh untuk Excel</button><button type="button" class="tb kecil" id="cetak">{ik('printer')}Cetak</button></p>
<section class="bagian bacaan"><header><h2>Yang sering ditanyakan</h2></header>{tanya(tb)}</section>
{tetangga('biaya')}</div></main>'''
    C.halaman('biaya-nikah/', 'Hitung Biaya Nikah: Rincian Anggaran dan Catatan Bayar', 'Kalkulator anggaran nikah: bagi biaya katering, gedung, dekorasi, busana, dan dokumentasi, lalu catat uang muka, sisa bayar, dan jatuh temponya.',
              isi, aktif='/undangan/ceklis-nikah/', skrip=('anggaran.js',), jejak=[('Undangan', '/undangan/'), ('Anggaran nikah', '/undangan/biaya-nikah/')], ld=[ld_tanya(tb)])


def penampil():
    """Halaman kecil tanpa isi: tema dan jenis dari alamat, isinya dari tautan. Tidak diindeks."""
    A = C.aset
    akar = os.path.join(Cb.HUB, 'u')
    ada = set()
    for k in URUT:
        t = T.TEMA[k]
        for j in J:
            p = f'{j}-{k}'
            ada.add(p)
            og = f'https://urusanku.id/undangan/tema/{k}-{"nikah" if j == "nikah" else "umum"}.jpg'
            desk = 'Buka tautan ini untuk melihat waktu, tempat, dan petanya.'
            isi = f'''<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{JUDUL_U[j]}</title><meta name="description" content="{desk}"><meta name="robots" content="noindex"><meta name="referrer" content="strict-origin"><meta name="theme-color" content="{t['wt']}">
<meta property="og:type" content="website"><meta property="og:site_name" content="urusanku.id"><meta property="og:title" content="{JUDUL_U[j] if j != 'acara' else 'Kamu diundang'}"><meta property="og:description" content="{desk}"><meta property="og:image" content="{og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/undangan/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="{A('lihat.css')}"><link rel="stylesheet" href="{A(f'tema/{k}.css')}"></head>
<body class="t-{t['kelas']}" data-jenis="{j}" data-tema="{k}" data-musik="{t['musik']}" data-v="{C.v['musik.js']}"><div id="u"></div><noscript><p style="padding:2rem">Undangan ini membutuhkan JavaScript. Aktifkan di pengaturan browser, lalu muat ulang.</p></noscript>
<script src="{A('urai.js')}"></script><script src="{A('inti.js')}"></script><script src="{A('lihat.js')}"></script></body></html>
'''
            f = os.path.join(akar, p, 'index.html')
            os.makedirs(os.path.dirname(f), exist_ok=True)
            if not os.path.exists(f) or open(f, encoding='utf-8').read() != isi:
                open(f, 'w', encoding='utf-8').write(isi)
    open(os.path.join(akar, 'index.html'), 'w', encoding='utf-8').write('<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Undangan</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=/undangan/"><link rel="canonical" href="https://urusanku.id/undangan/"></head><body><a href="/undangan/">Buka urusanku.id/undangan</a></body></html>\n')
    for x in os.listdir(akar):
        if x != 'index.html' and x not in ada:
            print('sisa lama di /u/:', x)
    print(len(ada), 'halaman penampil')


beranda()
pembuat()
per_jenis()
nikah()
penampil()
C.selesai(tetap=('og.png', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png', 'og/', 'tema/'))
