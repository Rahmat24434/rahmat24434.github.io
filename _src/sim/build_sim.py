#!/usr/bin/env python3
"""Pembangun latihan ujian SIM dan rambu (https://urusanku.id/sim/). Pakai: python3 _src/sim/build_sim.py"""
import json
import os
import subprocess
import sys

sys.dont_write_bytecode = True
SINI = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [SINI, os.path.dirname(SINI)]
import gambar_rambu  # noqa: E402
from cabang import Cabang, e, ik, kartu, ld_tanya, remah, rp, tanya  # noqa: E402
from rambu import KELOMPOK, SEMUA, svg  # noqa: E402
from soal import SOAL  # noqa: E402

js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
R = {r[1]: r for r in SEMUA}
G = json.loads(subprocess.run(['node', os.path.join(SINI, 'gambar.cjs')], input=js({k: v[4] for k, v in R.items()}), capture_output=True, text=True, check=True).stdout)
NR, NM, NB, NS = len(SEMUA), len(G['marka']), len(G['bahaya']), len(SOAL)
DETIK = '<a href="https://oto.detik.com/berita/d-8758162/contekan-soal-ujian-sim-lewat-aplikasi-resmi-cek-di-sini" target="_blank" rel="noopener">detikOto, 18 November 2026</a>'
C = Cabang('sim', 'Ujian SIM', [('/sim/', 'Beranda'), ('/sim/ujian-sim-c/', 'SIM C'), ('/sim/ujian-sim-a/', 'SIM A'), ('/sim/rambu/', 'Rambu'), ('/sim/marka-jalan/', 'Marka')], '#eef1ef', '#121615',
           'Soal, gambar, dan pembahasannya dibuat sendiri untuk latihan, bukan bocoran dan bukan milik Polri. Gambar rambu mengikuti Permenhub PM 13 Tahun 2014. Sebagian piktogram memakai Material Design Icons (Apache 2.0), Temaki dan Maki (CC0), serta Tabler (MIT).',
           huruf=['/sim/aset/overpass-latin-wght-normal.woff2'], desk='Latihan ujian teori SIM C dan SIM A, rambu lalu lintas, dan marka jalan.')
C.tambah('rambu-data.js', 'window.SIM_RAMBU=' + js([[r[1], r[0], r[2], r[3], r[4]] for r in SEMUA]))
C.tambah('marka-data.js', 'window.SIM_MARKA=' + js([[m[0], m[1], m[2], m[3]] for m in G['marka']]))
C.tambah('bahaya-data.js', 'window.SIM_ISYARAT=' + js(G['isyarat']) + ';window.SIM_BAHAYA=' + js(G['bahaya']))
C.tambah('soal-data.js', 'window.SIM_SOAL=' + js([list(s) for s in SOAL]))
UJI = ['adegan.js', 'rambu-data.js', 'marka-data.js', 'bahaya-data.js', 'soal-data.js', 'soal-alat.js', 'ujian.js']
gb = lambda i, j='': svg(R[i][4], e(j or R[i][2]))
jejak = lambda *x: [('Ujian SIM', '/sim/'), *x]
wadah = lambda s, kls='lebar': f'<div class="{kls}">{s}</div>'


def blok(judul, isi, ket='', idn=''):
    return f'<section class="bagian"{f" id={idn}" if idn else ""}><header><h2>{judul}</h2>{f"<p>{ket}</p>" if ket else ""}</header>{isi}</section>'


def beranda():
    jalan = '''<svg class="jln-gambar" viewBox="0 0 1200 118" preserveAspectRatio="none" aria-hidden="true"><path d="M0 46Q180 14 380 40T760 34 1200 44V118H0Z" fill="var(--rumput)"/><path d="M470 118 568 38H632L730 118Z" fill="var(--aspal)"/><path d="M597.500 118 599 92H601L602.500 118ZM599.300 82 599.700 66H600.300L600.700 82ZM599.800 58 599.900 48H600.100L600.200 58Z" fill="#f7f8f6"/><path d="M478 118 571 38H573L484 118ZM722 118 629 38H627L716 118Z" fill="#f7f8f6"/></svg>'''
    simpang = '''<nav class="simpang" aria-label="Pilih latihan"><a class="atas-k" href="/sim/ujian-sim-c/">SIM C<small>Sepeda motor</small></a><a class="kiri-k" href="/sim/ujian-sim-a/">SIM A<small>Mobil</small></a><svg viewBox="0 0 84 92" aria-hidden="true"><path d="M42 92V20M42 56H18M42 56H66" fill="none" stroke="#fff" stroke-width="9"/><path d="M42 0 56 22H28ZM0 56 20 43V69ZM84 56 64 43V69Z" fill="#fff"/></svg><a class="kanan-k" href="/sim/rambu/">Rambu<small>dan marka jalan</small></a></nav>'''
    hero = f'''<div class="muka-jalan"><div class="lebar tiang"><div class="papan besar"><div><h1>Latihan ujian teori SIM</h1><p>75 soal seperti di Satpas, lengkap dengan gambar bergerak dan pembahasannya. Gratis.</p></div>{simpang}</div></div>{jalan}</div>'''
    coba = f'''<div class="tebak" id="tebak" data-awal="dilarang-berhenti beri-jalan simpang-empat-prioritas lewat-kiri gabung-kiri semua-kendaraan dahulukan-arah-depan bundaran pengurangan-lajur-kiri prioritas-depan akhir-batas-40 minimal-60"><div class="rambu-tiang">{gb("dilarang-berhenti", "Gambar rambu")}</div><div><h3 class="tanya-rambu">Apa arti rambu ini?</h3><div class="tempat" style="margin-top:14px"><noscript>Rambu ini berarti dilarang berhenti.</noscript></div><div class="tempat-bahas" aria-live="polite"></div><div class="baris" style="margin-top:16px"><button type="button" class="tb isi lanjut" hidden>Rambu berikutnya</button><p class="skor-kecil"></p></div></div></div>'''
    isi_ujian = f'''<div class="gulir"><table class="tb1"><thead><tr><th>Bagian</th><th class="kn">Jumlah soal</th><th>Yang diuji</th></tr></thead><tbody>
<tr><th scope="row"><a href="/sim/persepsi-bahaya/">Persepsi bahaya</a></th><td class="kn">25</td><td>Melihat keadaan jalan lalu memilih mengerem, mengurangi, atau mempertahankan kecepatan</td></tr>
<tr><th scope="row"><a href="/sim/ujian-sim-c/?mode=latihan-wawasan">Wawasan</a></th><td class="kn">25</td><td>Cara berkendara yang aman dan sikap di jalan</td></tr>
<tr><th scope="row"><a href="/sim/ujian-sim-c/?mode=latihan-pengetahuan">Pengetahuan</a></th><td class="kn">25</td><td>Aturan, rambu, marka, dan kendaraan</td></tr></tbody></table></div>
<p class="bacaan">Susunan ini disebut Korlantas Polri pada November 2026 ({DETIK}). Nilai paling rendah untuk lulus adalah 70. Jumlah soal dan waktunya bisa berbeda di tiap Satpas, jadi ikuti penjelasan petugas di tempat ujian.</p>'''
    bentuk = '<ul class="bentuk">' + ''.join(f'<li><a href="/sim/rambu/{k}/">{gb(c)}<b>{n}</b><span>{t}</span></a></li>' for (k, n, t, _), c in zip(KELOMPOK, ('hati-hati', 'dilarang-parkir', 'wajib-lurus', 'parkir'))) + '</ul>'
    lain = kartu([
        ('/sim/tes-rambu/', 'signpost', 'Tebak rambu dan kartu hafalan', f'{NR} rambu, tanpa batas soal'),
        ('/sim/persepsi-bahaya/', 'eye', 'Latihan persepsi bahaya', f'{NB} keadaan jalan dalam gambar bergerak'),
        ('/sim/soal-sim-c/', 'list-checks', 'Soal dan jawaban SIM C', 'Baca atau cetak semuanya'),
        ('/sim/soal-sim-a/', 'list-checks', 'Soal dan jawaban SIM A', 'Baca atau cetak semuanya'),
        ('/sim/ujian-praktik/', 'traffic-cone', 'Ujian praktik SIM C', 'Urutan lintasan, ukuran, dan penyebab gagal'),
        ('/sim/biaya-syarat/', 'wallet', 'Biaya, syarat, dan batas usia', 'Hitung biaya bikin atau perpanjang SIM'),
        ('/sim/denda-tilang/', 'receipt', 'Daftar denda tilang', 'Cari pelanggaran dan pasalnya'),
        ('/sim/cetak-rambu/', 'printer', 'Cetak poster rambu', 'Untuk kelas, kantor, atau latihan anak')])
    fq = [('Berapa soal ujian teori SIM?', 'Korlantas menyebut 75 soal: 25 persepsi bahaya, 25 wawasan, dan 25 pengetahuan. Beberapa tempat masih memakai 30 soal, sehingga di sini tersedia keduanya.'),
          ('Berapa nilai supaya lulus?', 'Paling rendah 70. Untuk 75 soal, artinya sedikitnya 53 jawaban benar.'),
          ('Kalau gagal ujian teori, boleh mengulang?', 'Boleh. Petugas memberi tahu jadwal ujian ulangnya. Pakai tombol “Ulangi yang salah” di sini untuk melatih bagian yang masih lemah.'),
          ('Apakah soalnya sama persis dengan ujian asli?', 'Tidak. Soal di sini dibuat sendiri mengikuti materi yang diujikan. Panduan resminya ada di aplikasi Digital Korlantas Polri.'),
          ('Apakah jawaban saya tersimpan?', 'Riwayat nilai dan soal yang salah hanya tersimpan di browser perangkatmu.')]
    isi = '<main id="isi">' + hero + wadah('<p class="lanjutkan" id="riwayat" hidden></p>' + blok('Coba satu rambu dulu', coba) + blok('Isi ujian teorinya', isi_ujian) + blok('Kenali rambu dari bentuk dan warnanya', bentuk) + blok('Belajar dan persiapan lain', lain) + blok('Yang sering ditanyakan', tanya(fq))) + '</main>'
    C.halaman('', 'Latihan Soal Ujian Teori SIM C dan SIM A 2027 Gratis', f'Simulasi ujian teori SIM C dan SIM A: 75 soal persepsi bahaya, wawasan, dan pengetahuan. Ada {NR} rambu, marka jalan, dan pembahasannya. Gratis tanpa daftar.', isi, aktif='/sim/',
              skrip=['adegan.js', 'rambu-data.js', 'soal-alat.js', 'tebak.js'], ld=[ld_tanya(fq), {'@type': 'WebApplication', 'name': 'Latihan Ujian Teori SIM', 'url': 'https://urusanku.id/sim/', 'applicationCategory': 'EducationalApplication', 'operatingSystem': 'Web', 'inLanguage': 'id', 'isAccessibleForFree': True, 'offers': {'@type': 'Offer', 'price': 0, 'priceCurrency': 'IDR'}}])


def lembar(v, mode):
    baris = ''.join(f'<li><div><b>{n}</b><p>{k}</p></div><button type="button" class="tb{" isi" if i == 0 else ""}" data-mode="{m}">Mulai</button></li>' for i, (m, n, k) in enumerate(mode))
    return f'''<div id="ujian" data-v="{v}"><div id="pilihan"><ul class="cara">{baris}<li id="baris-salah" hidden><div><b>Ulangi yang salah</b><p><span id="jml-salah">0</span> soal yang belum kamu jawab dengan benar.</p></div><button type="button" class="tb" data-mode="salah">Mulai</button></li></ul><noscript><p class="catat">Latihan ini butuh JavaScript. Tanpa itu, kamu tetap bisa membaca <a href="/sim/soal-sim-{v}/">soal dan jawabannya</a>.</p></noscript></div>
<div id="lembar" class="lembar" hidden><div class="jalur" aria-hidden="true"><i id="maju-isi"></i><span id="maju-kend"></span></div><div class="ket-soal"><span class="bg-n" id="no-soal"></span><time id="sisa"></time><button type="button" class="tb kecil" id="bacakan">Bacakan</button><button type="button" class="tb kecil" id="sudahi">Selesai</button></div><div id="soal"></div><div class="maju"><button type="button" class="tb" id="mundur">Sebelumnya</button><button type="button" class="tb isi" id="maju">Berikutnya</button></div><details class="nomor"><summary id="ringkas-nomor">Daftar nomor</summary><ol id="nomor"></ol></details></div>
<div id="hasil" hidden></div><dialog id="yakin" aria-labelledby="yakin-jdl"><h2 id="yakin-jdl">Selesaikan sekarang?</h2><p id="yakin-isi" style="margin-top:10px"></p><div class="baris"><button type="button" class="tb isi" id="yakin-tidak">Isi yang kosong</button><button type="button" class="tb" id="yakin-ya">Selesaikan</button></div></dialog></div>'''


def ujian(v):
    nm, kd = ('SIM C', 'motor') if v == 'c' else ('SIM A', 'mobil')
    lain = 'a' if v == 'c' else 'c'
    nb = sum(v in b[1] for b in G['bahaya'])
    mode = [('penuh', 'Simulasi lengkap', '75 soal dalam 45 menit: 25 persepsi bahaya, 25 wawasan, 25 pengetahuan.'), ('cepat', 'Ujian cepat', '30 soal dalam 15 menit, campuran dari ketiga bagian.'), ('latihan-bahaya', 'Latihan persepsi bahaya', '20 gambar bergerak. Jawabannya langsung dibahas.'), ('latihan-wawasan', 'Latihan wawasan', '20 soal cara berkendara yang aman. Langsung dibahas.'), ('latihan-pengetahuan', 'Latihan pengetahuan', '20 soal aturan, rambu, dan marka. Langsung dibahas.')]
    tips = '''<ul class="bacaan"><li><b>Baca kata kuncinya.</b> “Dilarang”, “wajib”, dan “kecuali” sering membalik jawaban.</li><li><b>Persepsi bahaya dinilai dari keadaan, bukan keberanian.</b> Kalau ada orang atau kendaraan yang sudah masuk ke jalurmu, jawabannya mengerem. Kalau baru mungkin masuk, kurangi kecepatan.</li><li><b>Hafalkan rambu lewat warnanya.</b> Kuning peringatan, merah larangan, biru perintah, hijau dan cokelat petunjuk.</li><li><b>Tidur cukup dan datang pagi.</b> Bawa KTP, hasil tes kesehatan, dan hasil tes psikologi.</li></ul>'''
    fq = [(f'Apa syarat ikut ujian teori {nm}?', f'Usia paling rendah 17 tahun, punya KTP, serta lulus tes kesehatan dan psikologi. Rinciannya ada di halaman <a href="/sim/biaya-syarat/">biaya dan syarat</a>.'),
          ('Berapa lama ujian teorinya?', 'Tergantung jumlah soal di Satpas. Simulasi di sini memakai 45 menit untuk 75 soal dan 15 menit untuk 30 soal.'),
          (f'Setelah lulus teori {nm}, apa langkah berikutnya?', 'Ujian praktik di lintasan. ' + ('Urutannya ada di halaman <a href="/sim/ujian-praktik/">ujian praktik SIM C</a>.' if v == 'c' else 'Untuk mobil, latih parkir, maju mundur di jalur sempit, tanjakan, dan mengerem tepat di garis.'))]
    bc = jejak((f'Ujian {nm}', f'/sim/ujian-sim-{v}/'))
    isi = f'<main id="isi">{wadah(remah(bc) + f"""<div class="pembuka"><h1>Simulasi ujian teori {nm}</h1><p>Soal untuk pengendara {kd}. Kendaraan kuning di gambar adalah kamu. Batas lulusnya 70.</p></div>""" + lembar(v, mode) + blok("Supaya lulus sekali ujian", tips) + blok("Yang sering ditanyakan", tanya(fq)) + f"""<p style="margin-top:30px">Butuh yang lain? Coba <a href="/sim/ujian-sim-{lain}/">ujian SIM {lain.upper()}</a>, <a href="/sim/soal-sim-{v}/">baca semua soal dan jawaban {nm}</a>, atau <a href="/sim/tes-rambu/">hafalkan rambu dengan kartu</a>.</p>""")}</main>'
    C.halaman(f'ujian-sim-{v}/', f'Simulasi Ujian Teori {nm} Online: 75 Soal dan Pembahasan', f'Latihan ujian teori {nm} seperti di Satpas: 75 soal atau 30 soal dengan waktu, {nb} gambar persepsi bahaya bergerak, rambu, dan pembahasan tiap jawaban. Gratis.', isi, aktif=f'/sim/ujian-sim-{v}/', skrip=UJI, jejak=bc, ld=[ld_tanya(fq)])


def persepsi():
    bc = jejak(('Persepsi bahaya', '/sim/persepsi-bahaya/'))
    contoh = lambda k: '<ul class="marka">' + ''.join(f'<li>{G["gbahaya"][b[0]]}<div><h3>{e(b[3])}</h3><p>{e(b[5])}</p></div></li>' for b in G['bahaya'] if b[2] == k and b[0] in PILIH) + '</ul>'
    isi = f'''<main id="isi">{wadah(remah(bc) + f"""<div class="pembuka"><h1>Latihan persepsi bahaya</h1><p>Lihat keadaan jalannya, lalu pilih: rem sampai berhenti, kurangi kecepatan, atau pertahankan. Ada {NB} keadaan.</p></div>""" + '<div class="baris"><a class="tb isi" href="/sim/ujian-sim-c/?mode=latihan-bahaya">Latihan untuk motor</a><a class="tb" href="/sim/ujian-sim-a/?mode=latihan-bahaya">Latihan untuk mobil</a></div>' + blok('Rem sampai berhenti', contoh(0), 'Bahayanya sudah berada di jalurmu, atau kamu memang wajib berhenti.') + blok('Kurangi kecepatan', contoh(1), 'Bahayanya belum masuk ke jalurmu, tetapi bisa terjadi sewaktu-waktu.') + blok('Pertahankan kecepatan', contoh(2), 'Tidak ada yang mendekat ke jalurmu, dan kecepatanmu sudah sesuai batas.'))}</main>'''
    C.halaman('persepsi-bahaya/', 'Latihan Tes Persepsi Bahaya SIM C dan SIM A Bergambar', f'Latihan uji persepsi bahaya untuk ujian SIM: {NB} keadaan jalan dalam gambar bergerak. Pilih rem, kurangi, atau pertahankan kecepatan, lalu baca alasannya.', isi, aktif='/sim/ujian-sim-c/', jejak=bc)


PILIH = {'bola', 'bus-seberang', 'terobos', 'palang-tutup', 'rem-depan', 'dari-kiri', 'anak-tepi', 'motor-gang', 'tikungan-buta', 'truk-lambat', 'ambulans', 'titik-buta', 'disalip', 'lampu-hijau', 'median'}


def daftar_rambu(d, unduh=True):
    o = ''
    for sub, s in d:
        o += f'<section class="kel-rambu bagian"><header><h2>{sub}</h2></header><ul class="rambu">' + ''.join(f'<li id="{i}">{svg(g, "Rambu " + e(n.lower()))}<div><h3>{e(n)}</h3><p>{e(a)}</p>' + ('<button type="button" class="unduh">Unduh gambar</button>' if unduh else '') + '</div></li>' for i, n, a, g in s) + '</ul></section>'
    return o


CARI = '<div class="saring"><label class="isian">Cari rambu<input type="search" id="cari-rambu" placeholder="parkir, tikungan, kereta" autocomplete="off"></label></div><p class="bantu" id="jml-rambu" role="status"></p>'


def rambu():
    bc = jejak(('Rambu lalu lintas', '/sim/rambu/'))
    menu = '<ul class="loncat">' + ''.join(f'<li><a href="/sim/rambu/{k}/">{n} ({sum(len(s) for _, s in d)})</a></li>' for k, n, _, d in KELOMPOK) + '<li><a href="/sim/marka-jalan/">Marka jalan</a></li><li><a href="/sim/tes-rambu/">Tebak rambu</a></li><li><a href="/sim/cetak-rambu/">Cetak poster</a></li></ul>'
    fq = [('Ada berapa jenis rambu lalu lintas?', 'Empat: peringatan, larangan, perintah, dan petunjuk. Pembagian ini ada di Peraturan Menteri Perhubungan Nomor PM 13 Tahun 2014.'),
          ('Apa beda dilarang parkir dan dilarang berhenti?', 'Huruf P dicoret berarti dilarang parkir, tetapi masih boleh berhenti sebentar. Huruf S dicoret berarti berhenti sebentar pun tidak boleh.'),
          ('Mana yang diikuti kalau rambu dan polisi berbeda?', 'Ikuti petugas. Urutannya petugas, lampu lalu lintas, rambu, lalu marka.'),
          ('Apa arti rambu warna cokelat?', 'Petunjuk tempat wisata. Papan hijau untuk jurusan, dan papan biru untuk fasilitas umum.')]
    semua = ''.join(f'<div class="kel-rambu"><h2 class="sr">{n}</h2>' + daftar_rambu([(f'{n}: {s.lower()}', x) for s, x in d], False) + '</div>' for _, n, _, d in KELOMPOK)
    isi = f'<main id="isi">{wadah(remah(bc) + f"""<div class="pembuka"><h1>Rambu lalu lintas dan artinya</h1><p>{NR} rambu dengan gambar, nama, dan apa yang harus dilakukan saat melihatnya.</p></div>""" + menu + CARI + semua + blok("Yang sering ditanyakan", tanya(fq)))}</main>'
    C.halaman('rambu/', f'Rambu Lalu Lintas dan Artinya: {NR} Gambar Lengkap', f'Gambar {NR} rambu lalu lintas beserta nama dan artinya: rambu peringatan, larangan, perintah, dan petunjuk. Bisa dicari, diunduh, dan dicetak untuk belajar.', isi, aktif='/sim/rambu/', skrip=['rambu.js'], jejak=bc, ld=[ld_tanya(fq)])
    DESK = {'peringatan': ('Rambu Peringatan dan Artinya', 'Gambar rambu peringatan berwarna kuning beserta artinya: tikungan, persimpangan, jalan licin, perlintasan kereta, dan lainnya. Bisa diunduh satu per satu.'),
            'larangan': ('Rambu Larangan dan Artinya', 'Gambar rambu larangan beserta artinya: dilarang parkir, dilarang berhenti, dilarang masuk, dilarang putar balik, batas kecepatan, dan lainnya.'),
            'perintah': ('Rambu Perintah dan Artinya', 'Gambar rambu perintah berwarna biru beserta artinya: wajib lurus, wajib belok, bundaran, jalur khusus motor, sepeda, dan pejalan kaki.'),
            'petunjuk': ('Rambu Petunjuk dan Artinya', 'Gambar rambu petunjuk beserta artinya: tempat parkir, SPBU, rumah sakit, masjid, jalur evakuasi, tempat wisata, dan papan jurusan.')}
    for k, n, t, d in KELOMPOK:
        jml = sum(len(s) for _, s in d)
        bc2 = jejak(('Rambu lalu lintas', '/sim/rambu/'), (n, f'/sim/rambu/{k}/'))
        lain = '<ul class="loncat">' + ''.join(f'<li><a href="/sim/rambu/{a}/">{b}</a></li>' for a, b, _, _ in KELOMPOK if a != k) + '<li><a href="/sim/rambu/">Semua rambu</a></li><li><a href="/sim/tes-rambu/">Tebak rambu</a></li></ul>'
        isi = f'<main id="isi">{wadah(remah(bc2) + f"""<div class="pembuka"><h1>{n}</h1><p>{t} Ada {jml} di halaman ini.</p></div>""" + CARI + daftar_rambu(d) + blok("Kelompok rambu lain", lain))}</main>'
        C.halaman(f'rambu/{k}/', f'{DESK[k][0]}: {jml} Gambar Lengkap', DESK[k][1], isi, aktif='/sim/rambu/', skrip=['rambu.js'], jejak=bc2)


def marka():
    bc = jejak(('Marka jalan', '/sim/marka-jalan/'))
    d = '<ul class="marka">' + ''.join(f'<li id="{m[0]}">{G["gmarka"][m[0]]}<div><h3>{e(m[1])}</h3><p>{e(m[2])}</p></div></li>' for m in G['marka']) + '</ul>'
    warna = '''<div class="gulir"><table class="tb1"><thead><tr><th>Warna</th><th>Kegunaannya</th></tr></thead><tbody><tr><th scope="row">Putih</th><td>Perintah atau larangan sesuai bentuknya, misalnya garis tengah dan garis henti</td></tr><tr><th scope="row">Kuning</th><td>Dilarang berhenti di daerah itu. Garis kuning di tengah juga dipakai di jalan nasional</td></tr><tr><th scope="row">Merah</th><td>Keperluan khusus, misalnya lajur bus dan ruang henti motor</td></tr><tr><th scope="row">Hijau</th><td>Lajur sepeda</td></tr></tbody></table></div>'''
    fq = [('Garis utuh berarti apa?', 'Dilarang melintasi garis itu. Jangan menyalip dan jangan putar balik di sana.'), ('Bolehkah berhenti di kotak kuning?', 'Tidak. Tunggu di belakang garis henti sampai ruang di seberang cukup untuk kendaraanmu.'), ('Mengapa garis tengah di jalan tertentu berwarna kuning?', 'Garis kuning menandai jalan nasional. Arti utuh dan putus-putusnya sama dengan garis putih.')]
    isi = f'<main id="isi">{wadah(remah(bc) + f"""<div class="pembuka"><h1>Marka jalan dan artinya</h1><p>{NM} tanda di permukaan jalan yang sering muncul di ujian SIM, digambar dari atas.</p></div>""" + d + blok("Arti warna marka", warna, "Menurut Permenhub PM 34 Tahun 2014 dan perubahannya, PM 67 Tahun 2018.") + blok("Yang sering ditanyakan", tanya(fq)) + """<p><a href="/sim/rambu/">Lihat juga arti rambu lalu lintas</a></p>""")}</main>'
    C.halaman('marka-jalan/', 'Marka Jalan dan Artinya: Garis Utuh, Putus-putus, Kotak Kuning', f'Gambar {NM} marka jalan dan artinya: garis utuh, garis putus-putus, garis henti, zebra cross, kotak kuning, ruang henti motor, dan lainnya.', isi, aktif='/sim/marka-jalan/', jejak=bc, ld=[ld_tanya(fq)])


def tes_rambu():
    bc = jejak(('Tebak rambu', '/sim/tes-rambu/'))
    pil = '<fieldset class="pil"><legend>Kelompok</legend>' + ''.join(f'<label><input type="radio" name="kel" value="{k}"{" checked" if k == "semua" else ""}><span>{n}</span></label>' for k, n in [('semua', 'Semua')] + [(k, n.replace('Rambu ', '').capitalize()) for k, n, _, _ in KELOMPOK]) + '</fieldset>'
    kuis = f'''<div class="tebak" id="tebak" data-balik style="margin-top:26px"><div class="rambu-tiang"></div><div><h2 class="tanya-rambu" style="font-size:1.4rem"></h2><div class="tempat" style="margin-top:14px"></div><div class="tempat-bahas" aria-live="polite"></div><div class="baris" style="margin-top:16px"><button type="button" class="tb isi lanjut" hidden>Rambu berikutnya</button><p class="skor-kecil"></p></div></div></div>'''
    kart = '''<div id="kartu"><p class="skor-kecil" id="sisa-kartu" style="text-align:center"></p><button type="button" class="kartu-hafal"></button><div class="baris" style="justify-content:center;margin-top:16px"><button type="button" class="tb" id="belum">Belum hafal</button><button type="button" class="tb isi" id="sudah">Sudah hafal</button><button type="button" class="tx-tb" id="ulang-kartu">Mulai dari awal</button></div></div>'''
    isi = f'<main id="isi">{wadah(remah(bc) + f"""<div class="pembuka"><h1>Tebak rambu lalu lintas</h1><p>Soalnya diambil dari {NR} rambu dan tidak ada habisnya. Rambu yang jarang muncul didahulukan.</p></div>""" + pil + kuis + blok("Kartu hafalan", kart, "Lihat gambarnya, sebutkan artinya dalam hati, lalu ketuk kartu untuk memeriksa. Kartu yang sudah hafal tidak muncul lagi."))}</main>'
    C.halaman('tes-rambu/', 'Tebak Rambu Lalu Lintas: Kuis dan Kartu Hafalan Gratis', f'Kuis tebak arti rambu lalu lintas dari {NR} gambar dan kartu hafalan. Cocok untuk persiapan ujian SIM dan pelajaran lalu lintas di sekolah.', isi, aktif='/sim/rambu/', skrip=['adegan.js', 'rambu-data.js', 'soal-alat.js', 'tebak.js'], jejak=bc)


def soal_jawaban(v):
    nm = 'SIM ' + v.upper()
    bc = jejak((f'Soal {nm}', f'/sim/soal-sim-{v}/'))
    d = [s for s in SOAL if v in s[0]]
    b = [x for x in G['bahaya'] if v in x[1]]
    RE = ['Rem sampai berhenti', 'Kurangi kecepatan', 'Pertahankan kecepatan']
    jumlah = len(d) + len(b)
    teks = lambda k: '<ol class="tj-soal">' + ''.join(f'<li><h3>{e(s[2])}</h3><p class="jwb">{e(s[3][0])}</p><p class="pbh">{e(s[4])}{f" <small>({e(s[5])})</small>" if s[5] not in ("Panduan umum", "Fisika dasar") else ""}</p></li>' for s in d if s[1] == k) + '</ol>'
    bhy = '<ol class="tj-soal">' + ''.join(f'<li><h3>{e(x[3])}</h3><p class="jwb">{RE[x[2]]}</p><p class="pbh">{e(x[5])}</p></li>' for x in b) + '</ol>'
    alat = '<div class="baris jangan-cetak"><label class="centang"><input type="checkbox" id="sembunyi"><span>Sembunyikan jawaban</span></label><button type="button" class="tb" id="cetak-soal">Cetak</button><a class="tb isi" href="/sim/ujian-sim-%s/">Kerjakan sebagai ujian</a></div>' % v
    isi = f'<main id="isi">{wadah(remah(bc) + f"""<div class="pembuka"><h1>Soal ujian teori {nm} dan jawabannya</h1><p>{jumlah} soal latihan dengan jawaban dan alasannya, dibagi menurut tiga bagian ujian.</p></div>""" + alat + """<div id="soal-jawaban">""" + blok("Pengetahuan", teks("p"), "Aturan lalu lintas, surat kendaraan, rambu, dan marka.") + blok("Wawasan", teks("w"), "Cara berkendara yang aman.") + blok("Persepsi bahaya", bhy, "Pilihannya selalu tiga: rem sampai berhenti, kurangi kecepatan, atau pertahankan kecepatan. Versi bergambarnya ada di <a href=/sim/persepsi-bahaya/>latihan persepsi bahaya</a>.") + "</div>", "sempit")}</main>'
    C.halaman(f'soal-sim-{v}/', f'{jumlah} Contoh Soal Ujian Teori {nm} dan Jawabannya', f'Kumpulan {jumlah} contoh soal ujian teori {nm} beserta jawaban dan pembahasannya: pengetahuan, wawasan, dan persepsi bahaya. Bisa dicetak tanpa kunci.', isi, aktif=f'/sim/ujian-sim-{v}/', skrip=['biaya.js'], jejak=bc)


TARIF = [('SIM A', 120000, 80000, 17, 'Mobil penumpang atau barang perseorangan sampai 3.500 kg'), ('SIM B I', 120000, 80000, 20, 'Mobil perseorangan di atas 3.500 kg'), ('SIM B II', 120000, 80000, 21, 'Alat berat, penarik, dan gandengan di atas 1.000 kg'), ('SIM C', 100000, 75000, 17, 'Motor sampai 250 cc'), ('SIM C I', 100000, 75000, 18, 'Motor di atas 250 sampai 500 cc'), ('SIM C II', 100000, 75000, 19, 'Motor di atas 500 cc'), ('SIM D', 50000, 30000, 17, 'Kendaraan khusus penyandang disabilitas setara SIM C'), ('SIM D I', 50000, 30000, 17, 'Kendaraan khusus penyandang disabilitas setara SIM A')]


def biaya():
    bc = jejak(('Biaya dan syarat', '/sim/biaya-syarat/'))
    pil = ''.join(f'<option value="{i}"{" selected" if t[0] == "SIM C" else ""}>{t[0]}</option>' for i, t in enumerate(TARIF))
    form = f'''<div class="hitung"><form id="biaya"><fieldset class="pil" style="margin-bottom:16px"><legend>Keperluan</legend><label><input type="radio" name="cara" value="baru" checked><span>Buat baru</span></label><label><input type="radio" name="cara" value="panjang"><span>Perpanjang</span></label></fieldset><div class="bidang"><label class="isian">Jenis SIM<select name="jenis">{pil}</select></label><label class="isian">Tes kesehatan (Rp)<input type="text" inputmode="numeric" name="sehat" value="35.000" data-rp></label><label class="isian">Tes psikologi (Rp)<input type="text" inputmode="numeric" name="psiko" value="100.000" data-rp></label><label class="isian">Asuransi (Rp)<input type="text" inputmode="numeric" name="asuransi" value="50.000" data-rp></label></div><label class="centang"><input type="checkbox" name="pakai"><span>Hitung asuransi. Asuransi kecelakaan diri bersifat pilihan.</span></label></form><div class="struk"><div id="struk" aria-live="polite"></div><p class="bantu" id="usia" style="margin:14px 0 0"></p></div></div><script type="application/json" id="tarif">{js([t[:4] for t in TARIF])}</script>'''
    tab = '<div class="gulir"><table class="tb1"><thead><tr><th>Jenis</th><th class="kn">Usia</th><th class="kn">Baru</th><th class="kn">Perpanjang</th></tr></thead><tbody>' + ''.join(f'<tr><th scope="row">{a}<small class="utk">{k}</small></th><td class="kn">{u}</td><td class="kn">{rp(b)}</td><td class="kn">{rp(p)}</td></tr>' for a, b, p, u, k in TARIF) + '<tr><th scope="row">SIM Internasional<small class="utk">Mengemudi di luar negeri</small></th><td class="kn"></td><td class="kn">Rp250.000</td><td class="kn">Rp225.000</td></tr></tbody></table></div><p class="bantu">Tarif penerbitan menurut PP 76 Tahun 2020. Golongan umum memerlukan usia lebih tinggi: SIM A Umum 20 tahun, B I Umum 22 tahun, dan B II Umum 23 tahun.</p>'
    urus = '''<div class="bidang" style="gap:10px 48px"><div><h3>Membuat SIM baru</h3><ol><li>Siapkan KTP, bukti kepesertaan aktif JKN atau BPJS Kesehatan, serta hasil tes kesehatan dan psikologi.</li><li>Daftar di Satpas atau lewat aplikasi Digital Korlantas Polri.</li><li>Bayar biaya penerbitan.</li><li>Rekam sidik jari, tanda tangan, dan foto.</li><li>Ikuti ujian teori, lalu ujian praktik.</li><li>Ambil SIM setelah dinyatakan lulus.</li></ol></div><div><h3>Memperpanjang SIM</h3><ol><li>Datang sebelum masa berlakunya habis. SIM yang sudah mati harus dibuat baru.</li><li>Bawa SIM lama, KTP, bukti kepesertaan JKN, serta hasil tes kesehatan dan psikologi.</li><li>Pilih tempat: Satpas, gerai SIM, SIM keliling, atau aplikasi Digital Korlantas Polri.</li><li>Bayar biaya perpanjangan, rekam foto, lalu terima SIM baru.</li></ol></div></div>'''
    fq = [('Apakah perpanjang SIM perlu ujian lagi?', 'Tidak, asalkan diperpanjang sebelum masa berlakunya habis. Yang dibutuhkan hanya tes kesehatan dan psikologi.'), ('Berapa biaya tes psikologi dan kesehatan?', 'Tes kesehatan umumnya sekitar Rp35.000. Tes psikologi berkisar Rp57.500 sampai Rp100.000 tergantung tempat dan caranya.'), ('Apakah biaya di sini sudah pasti?', 'Biaya penerbitan ditetapkan pemerintah dan sama di semua daerah. Biaya tes bisa berbeda, jadi ubah angkanya sesuai tempatmu.')]
    isi = f'<main id="isi">{wadah(remah(bc) + """<div class="pembuka"><h1>Biaya bikin dan perpanjang SIM</h1><p>Hitung biayanya, lalu lihat syarat dan urutan mengurusnya.</p></div>""" + form + blok("Tarif resmi dan batas usia", tab) + blok("Cara mengurus", urus) + blok("Yang sering ditanyakan", tanya(fq)))}</main>'
    C.halaman('biaya-syarat/', 'Biaya Bikin dan Perpanjang SIM 2027, Syarat, dan Batas Usia', 'Hitung biaya bikin SIM baru dan perpanjang SIM A, SIM C, dan lainnya, termasuk tes kesehatan dan psikologi. Ada syarat, batas usia, dan cara mengurusnya.', isi, skrip=['biaya.js'], jejak=bc, ld=[ld_tanya(fq)])


def praktik():
    bc = jejak(('Ujian praktik SIM C', '/sim/ujian-praktik/'))
    kr = lambda *t: ''.join(f'<circle cx="{x}" cy="{y}" r="5" fill="#d9541e"/><circle cx="{x}" cy="{y}" r="2.200" fill="#fff"/>' for x, y in t)
    mt = lambda x, y, a: f'<g transform="translate({x} {y})rotate({a})scale(1.2)"><path d="M-3-16.500Q0-21 3-16.500V17Q0 21-3 17Z" fill="#16191c"/><path d="M-4.500-9Q0-15 4.500-9L5.500 9Q0 14-5.500 9Z" fill="#ffc20e"/><path d="M-9.500-8.500H9.500" stroke="#16191c" stroke-width="2.400"/><path d="M-9 3.500Q0-2.500 9 3.500 9.500 9 0 9.500-9.500 9-9 3.500Z" fill="#2b2f33"/><circle cy="1.500" r="5.400" fill="#ffc20e"/></g>'
    jl = lambda d: f'<path d="{d}" fill="none" stroke="#ffc20e" stroke-width="3" stroke-dasharray="9 7"/>'
    dasar = lambda isi, alt: f'<svg viewBox="0 0 440 200" role="img" aria-label="{alt}"><rect width="440" height="200" fill="#4b5157"/>{isi}</svg>'
    tx = lambda x, y, t, s=13: f'<text x="{x}" y="{y}" fill="#fff" font-size="{s}" font-weight="700" text-anchor="middle">{t}</text>'
    g1 = dasar('<rect x="250" y="70" width="70" height="60" fill="#ffc20e"/><rect x="330" y="70" width="64" height="60" fill="none" stroke="#fff" stroke-width="4"/>' + tx(210, 106, 'REM') + tx(362, 105, 'STOP', 15) + kr(*[(40 + i * 30, y) for i in range(12) for y in (58, 142)]) + jl('M75 100H180M320 100H330') + mt(58, 100, 90), 'Lintasan uji rem: lurus 20 meter, tulisan REM, kotak kuning, lalu kotak STOP')
    g2 = dasar(kr((60, 60), (120, 60), (180, 60), (240, 60), (60, 100), (120, 100), (180, 100), (240, 100), (60, 140), (120, 140), (180, 140), (240, 140), (300, 48), (346, 68), (364, 100), (346, 132), (300, 152)) + jl('M90 80H280Q322 80 322 100T280 120H70') + mt(66, 80, 90), 'Lintasan putar balik: lurus lalu berbalik arah ke kanan di antara patok')
    g3 = dasar(kr((40, 122), (40, 166), (110, 120), (104, 166), (160, 84), (180, 146), (216, 54), (232, 116), (286, 56), (276, 112), (330, 90), (320, 140), (400, 92), (400, 136)) + jl('M66 144H112Q150 142 176 112T244 84 300 100 390 114') + mt(58, 144, 90), 'Lintasan huruf S sepanjang 35 meter')
    g4 = dasar(kr(*[(40 + i * 40, y) for i in range(5) for y in (78, 122)], (250, 54), (300, 36), (360, 30), (250, 146), (300, 164), (360, 170), (300, 88), (300, 112), (360, 78), (360, 122)) + '<rect x="372" y="42" width="6" height="30" fill="#fff"/><rect x="372" y="128" width="6" height="30" fill="#fff"/><circle cx="262" cy="100" r="9" fill="#2bd36f"/><circle cx="262" cy="100" r="16" fill="rgb(43 211 111/.3)"/>' + jl('M80 100H216Q250 100 284 66T368 56') + '<path d="M216 100Q250 100 284 134T368 144" fill="none" stroke="#fff" stroke-width="2.500" stroke-dasharray="4 7" opacity=".7"/>' + mt(58, 100, 90), 'Lintasan reaksi menghindar: lurus lalu menghindar ke kiri atau kanan sesuai isyarat')
    bag = [('Uji rem', g1, 'Lintasan 20 meter dengan patok tiap 2,5 meter.', ['Melaju lurus sampai tulisan REM.', 'Tarik rem depan dan injak rem belakang bersamaan, dengan halus.', 'Berhenti di dalam kotak STOP tanpa menyentuh garisnya.', 'Turunkan kaki setelah motor benar-benar berhenti.']),
           ('Uji putar balik', g2, 'Lintasan 10 meter dengan jarak patok 3 meter.', ['Nyalakan sein kanan dan tengok ke belakang.', 'Pelankan motor, lalu arahkan pandangan ke titik keluar, bukan ke roda depan.', 'Pakai rem belakang sedikit untuk menjaga keseimbangan.', 'Matikan sein setelah selesai berputar.']),
           ('Tikungan kombinasi (huruf S)', g3, 'Panjang lintasan 35 meter, kecepatan paling rendah 20 km/jam.', ['Jaga putaran gas tetap stabil.', 'Kedua kaki tetap di pijakan.', 'Lihat ke ujung tikungan berikutnya sebelum sampai.', 'Hindari rem depan saat setang sedang berbelok.']),
           ('Uji reaksi menghindar', g4, 'Panjang total 24 meter dengan percabangan di ujungnya.', ['Melaju lurus sambil memperhatikan petugas atau lampu isyarat.', 'Menghindar ke kiri atau kanan sesuai isyarat.', 'Berhenti sebelum garis henti dengan satu kaki turun.', 'Tengok kiri dan kanan sebelum jalan lagi.'])]
    lint = ''.join(f'<section class="lintasan">{g}<div><h2>{i}. {n}</h2><p style="margin:6px 0 10px;color:var(--redup)">{u}</p><ul>{"".join(f"<li>{x}</li>" for x in l)}</ul></div></section>' for i, (n, g, u, l) in enumerate(bag, 1))
    gagal = '<ul class="bacaan"><li>Kaki turun sebelum waktunya, terutama saat putar balik.</li><li>Rem depan ditarik keras saat setang berbelok, lalu motor jatuh.</li><li>Menyentuh garis atau menjatuhkan patok.</li><li>Motor tidak siap: spion lepas, lampu mati, atau tekanan ban kurang.</li><li>Tali helm tidak dikunci.</li></ul>'
    latih = '<p class="bacaan">Lapangan kosong dan delapan botol air sudah cukup. Susun dua baris botol berjarak 3 langkah kecil, lalu latih putar balik sepuluh kali ke kanan dan sepuluh kali ke kiri. Setelah kaki tidak lagi turun, tambah kecepatannya sedikit. Pakai motor yang akan dibawa ke ujian supaya terbiasa dengan berat dan panjangnya.</p>'
    isi = f'<main id="isi">{wadah(remah(bc) + """<div class="pembuka"><h1>Ujian praktik SIM C</h1><p>Empat uji dalam satu lintasan. Angka 8 dan zig-zag sudah tidak dipakai, diganti lintasan berbentuk huruf S.</p></div>""" + lint + blok("Yang membuat gagal", gagal) + blok("Cara berlatih di rumah", latih) + """<p class="bantu">Ukuran lintasan dikutip dari panduan Korlantas Polri yang dimuat <a href="https://oto.detik.com/berita/d-8745895/tutorial-ujian-praktik-sim-c-biar-bisa-langsung-lulus" target="_blank" rel="noopener">detikOto, 10 November 2026</a>. Gambar di halaman ini tidak berskala. Ikuti contoh dari petugas sebelum ujian.</p><p><a href="/sim/ujian-sim-c/">Kembali berlatih ujian teori SIM C</a></p>""")}</main>'
    C.halaman('ujian-praktik/', 'Ujian Praktik SIM C: Urutan Lintasan, Ukuran, dan Cara Lulus', 'Empat uji praktik SIM C terbaru dengan gambar lintasan: uji rem, putar balik, huruf S, dan reaksi menghindar. Lengkap dengan ukuran dan penyebab gagal.', isi, aktif='/sim/ujian-sim-c/', jejak=bc)


DENDA = [
    ('Surat dan kendaraan', [
        ('Tidak punya SIM', '281', '4 bulan', 1000000), ('Punya SIM tetapi tidak bisa menunjukkannya', '288 ayat 2', '1 bulan', 250000), ('Tidak membawa STNK', '288 ayat 1', '2 bulan', 500000), ('Pelat nomor tidak dipasang', '280', '2 bulan', 500000),
        ('Motor tanpa spion, klakson, atau lampu, dan knalpot bising', '285 ayat 1', '1 bulan', 250000), ('Mobil tanpa kelengkapan teknis seperti spion, lampu, dan penghapus kaca', '285 ayat 2', '2 bulan', 500000), ('Mobil tanpa ban cadangan, segitiga pengaman, dongkrak, atau P3K', '278', '1 bulan', 250000), ('Memasang perlengkapan yang mengganggu keselamatan, misalnya lampu strobo', '279', '2 bulan', 500000), ('Mobil angkutan tanpa bukti uji berkala', '288 ayat 3', '2 bulan', 500000)]),
    ('Helm, sabuk, dan penumpang', [
        ('Tidak memakai helm SNI', '291 ayat 1', '1 bulan', 250000), ('Membonceng orang yang tidak memakai helm', '291 ayat 2', '1 bulan', 250000), ('Membonceng lebih dari satu orang', '292', '1 bulan', 250000), ('Tidak memakai sabuk keselamatan', '289', '1 bulan', 250000)]),
    ('Cara mengemudi', [
        ('Memakai ponsel atau kegiatan lain yang mengganggu konsentrasi', '283', '3 bulan', 750000), ('Menerobos lampu merah', '287 ayat 2', '2 bulan', 500000), ('Melanggar rambu atau marka, termasuk melawan arus', '287 ayat 1', '2 bulan', 500000), ('Melebihi batas kecepatan', '287 ayat 5', '2 bulan', 500000), ('Melanggar tata cara berhenti dan parkir', '287 ayat 3', '1 bulan', 250000), ('Tidak memberi jalan kepada ambulans atau pemadam', '287 ayat 4', '1 bulan', 250000),
        ('Berbelok atau berbalik arah tanpa sein', '294', '1 bulan', 250000), ('Pindah lajur tanpa sein', '295', '1 bulan', 250000), ('Tidak mengutamakan pejalan kaki atau pesepeda', '284', '2 bulan', 500000), ('Menerobos palang atau sinyal kereta', '296', '3 bulan', 750000), ('Balapan di jalan umum', '297', '1 tahun', 3000000), ('Tidak menyalakan lampu utama pada malam hari', '293 ayat 1', '1 bulan', 250000), ('Motor tidak menyalakan lampu utama pada siang hari', '293 ayat 2', '15 hari', 100000), ('Tidak memasang segitiga pengaman saat mogok', '298', '2 bulan', 500000), ('Tidak mematuhi perintah petugas', '282', '1 bulan', 250000)]),
    ('Angkutan', [
        ('Mobil barang dipakai mengangkut orang', '303', '1 bulan', 250000), ('Muatan melebihi batas', '307', '2 bulan', 500000), ('Angkutan umum menurunkan penumpang sembarangan', '302', '1 bulan', 250000)]),
]


def denda():
    bc = jejak(('Denda tilang', '/sim/denda-tilang/'))
    d = ''.join(f'<section class="kel-denda bagian"><header><h2>{n}</h2></header><ul class="daftar-denda">' + ''.join(f'<li><label><input type="checkbox" value="{r}"><span><b>{e(a)}</b><small>Pasal {p}, atau kurungan paling lama {k}</small></span><span class="rp">{rp(r)}</span></label></li>' for a, p, k, r in x) + '</ul></section>' for n, x in DENDA)
    bayar = '''<ol class="bacaan"><li>Baca surat tilang atau surat konfirmasi ETLE dan pastikan data kendaraannya benar.</li><li>Untuk tilang di jalan, bayar lewat kode BRIVA dari petugas atau ikuti sidang pada tanggal yang tertulis.</li><li>Cek besar dendanya di <a href="https://tilang.kejaksaan.go.id/" target="_blank" rel="noopener">tilang.kejaksaan.go.id</a> setelah putusan keluar.</li><li>Ambil barang bukti di kejaksaan dengan membawa bukti bayar.</li></ol><div class="catat awas"><p>Pesan WhatsApp berisi file APK “surat tilang” adalah penipuan. Jangan dibuka. Surat resmi tidak pernah meminta memasang aplikasi.</p></div>'''
    celaka = '''<div class="gulir"><table class="tb1"><thead><tr><th>Akibat karena kelalaian</th><th>Pasal</th><th class="kn">Penjara paling lama</th><th class="kn">Denda paling banyak</th></tr></thead><tbody><tr><th scope="row">Kendaraan atau barang rusak</th><td>310 ayat 1</td><td class="kn">6 bulan</td><td class="kn">Rp1.000.000</td></tr><tr><th scope="row">Korban luka ringan</th><td>310 ayat 2</td><td class="kn">1 tahun</td><td class="kn">Rp2.000.000</td></tr><tr><th scope="row">Korban luka berat</th><td>310 ayat 3</td><td class="kn">5 tahun</td><td class="kn">Rp10.000.000</td></tr><tr><th scope="row">Korban meninggal</th><td>310 ayat 4</td><td class="kn">6 tahun</td><td class="kn">Rp12.000.000</td></tr><tr><th scope="row">Meninggalkan korban (tabrak lari)</th><td>312</td><td class="kn">3 tahun</td><td class="kn">Rp75.000.000</td></tr></tbody></table></div>'''
    fq = [('Apakah dendanya pasti sebesar itu?', 'Belum tentu. Angka di sini adalah batas paling banyak menurut undang-undang. Besar yang dibayar ditetapkan pengadilan dan biasanya lebih kecil.'), ('Kalau melanggar dua hal, dendanya dijumlahkan?', 'Setiap pelanggaran punya ancaman sendiri. Centang beberapa pelanggaran di atas untuk melihat jumlah paling banyaknya.'), ('Apakah aturan dendanya sudah berubah?', 'Sampai Desember 2026 dendanya masih memakai UU Nomor 22 Tahun 2009.')]
    isi = f'<main id="isi">{wadah(remah(bc) + """<div class="pembuka"><h1>Daftar denda tilang</h1><p>Denda paling banyak untuk tiap pelanggaran menurut UU 22 Tahun 2009. Centang untuk menjumlahkan.</p></div>""" + """<div class="saring"><label class="isian">Cari pelanggaran<input type="search" id="cari-denda" placeholder="helm, STNK, ponsel" autocomplete="off"></label></div><div id="denda">""" + d + """<p id="kosong-denda" class="catat" hidden>Tidak ada yang cocok. Coba kata yang lebih pendek.</p></div><div class="jumlah" aria-live="polite"><span id="jml-denda"></span><b id="total-denda"></b></div>""" + blok("Ancaman bila menyebabkan kecelakaan", celaka) + blok("Kalau terkena tilang", bayar) + blok("Yang sering ditanyakan", tanya(fq)), "sempit")}</main>'
    C.halaman('denda-tilang/', 'Daftar Denda Tilang 2027 dan Pasalnya: Motor dan Mobil', 'Besar denda tilang motor dan mobil menurut UU 22/2009: tidak pakai helm, tanpa SIM atau STNK, main ponsel, lampu merah, dan lainnya. Bisa dicari dan dijumlahkan.', isi, skrip=['biaya.js'], jejak=bc, ld=[ld_tanya(fq)])


def cetak():
    bc = jejak(('Cetak rambu', '/sim/cetak-rambu/'))
    form = f'''<form id="cetak"><fieldset class="pil" style="margin-bottom:16px"><legend>Kelompok rambu</legend>{"".join(f'<label><input type="checkbox" name="g" value="{k}"{" checked" if k == "larangan" else ""}><span>{n.replace("Rambu ", "").capitalize()}</span></label>' for k, n, _, _ in KELOMPOK)}</fieldset><div class="bidang"><label class="isian">Judul<input type="text" name="judul" value="Rambu Lalu Lintas" maxlength="60"></label><label class="isian">Di bawah gambar<select name="isi"><option value="nama">Tulis namanya</option><option value="garis">Garis kosong untuk diisi</option><option value="tanpa">Kosong</option></select></label><label class="isian">Gambar per baris<select name="kol"><option>3</option><option>4</option><option selected>5</option><option>6</option></select></label><label class="isian">Jumlah rambu<select name="jml"><option value="0">Semua</option><option>10</option><option>20</option><option>30</option></select></label></div><label class="centang"><input type="checkbox" name="acak"><span>Acak urutannya</span></label><div class="baris"><button type="button" class="tb isi" id="cetak-kini">Cetak atau simpan PDF</button><span class="bantu" id="info-cetak" role="status"></span></div></form>'''
    isi = f'<main id="isi"><div class="lebar jangan-cetak">{remah(bc)}<div class="pembuka"><h1>Cetak poster rambu lalu lintas</h1><p>Untuk ditempel di kelas, pos satpam, atau dijadikan lembar latihan. Pilih “Garis kosong” supaya anak menulis sendiri artinya.</p></div>{form}</div><div class="lebar cetak-ini"><div class="kertas" id="kertas"></div></div></main>'
    C.halaman('cetak-rambu/', 'Poster Rambu Lalu Lintas Siap Cetak dan Lembar Latihan', 'Cetak poster rambu lalu lintas ukuran A4 atau F4 beserta namanya, atau lembar latihan dengan garis kosong untuk siswa. Pilih kelompok dan jumlah gambarnya.', isi, aktif='/sim/rambu/', skrip=['rambu-data.js', 'soal-alat.js', 'cetak.js'], jejak=bc)


beranda()
for x in 'ca':
    ujian(x)
    soal_jawaban(x)
persepsi()
rambu()
marka()
tes_rambu()
biaya()
praktik()
denda()
cetak()
C.selesai()
gambar_rambu.simpan()
print(f'{NR} rambu, {NM} marka, {NB} adegan, {NS} soal')
