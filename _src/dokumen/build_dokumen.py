#!/usr/bin/env python3
"""Pembangun Urus Dokumen (https://urusanku.id/dokumen/). Pakai: python3 -B _src/dokumen/build_dokumen.py"""
import json
import os
import sys

sys.dont_write_bytecode = True
SINI = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [SINI, os.path.dirname(SINI)]
from cabang import Cabang, e, ik, ld_tanya, remah, rp, tanya  # noqa: E402
from data import DOK, MAP, S  # noqa: E402
from peristiwa import DOMPET, PER  # noqa: E402

js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
D = {d['slug']: d for d in DOK}
PERIKSA = '27 Desember 2026'
C = Cabang('dokumen', 'Urus Dokumen', [('/dokumen/', 'Semua'), ('/dokumen/dompet-hilang/', 'Dompet hilang'), ('/dokumen/#penduduk', 'KTP dan KK'), ('/dokumen/#kendaraan', 'Kendaraan'), ('/dokumen/#tanah', 'Tanah')], '#e9ebf1', '#13151c',
           'Halaman ini panduan bebas, bukan situs pemerintah dan tidak menerima pengurusan dokumen. Syarat tambahan bisa berbeda di tiap daerah, jadi hubungi kantornya sebelum berangkat.',
           huruf=['/dokumen/aset/atkinson-hyperlegible-next-latin-wght-normal.woff2'], desk='Syarat, biaya, dan langkah mengurus KTP, KK, akta, paspor, SKCK, STNK, dan sertifikat.')
SK = ['dokumen.js']
JS = '<script>document.documentElement.className="js"</script>'
jejak = lambda *x: [('Urus Dokumen', '/dokumen/'), *x]


def beranda():
    cap = ''.join(f'<li><a href="/dokumen/{p["slug"]}/"><span class="cap" style="--p:{r}deg">{ik(p["ikon"])}</span>{p["nama"]}</a></li>' for p, r in zip([{'slug': 'dompet-hilang', 'nama': 'Dompet hilang', 'ikon': 'wallet'}] + PER, (-8, 5, -3, 9, -6, 4, -9, 6)))
    peta = ''
    for k, (nama, warna, ket) in MAP.items():
        li = ''.join(f'<li data-cari="{e((d["nama"] + " " + d["ket"] + " " + d["kata"]).lower())}"><a href="/dokumen/{d["slug"]}/"><b>{d["nama"]}</b><span>{d["ket"]}</span></a></li>' for d in DOK if d['kel'] == k)
        if k == 'kendaraan':
            li += '<li data-cari="sim a c baru perpanjang hilang satpas ujian teori"><a href="/sim/biaya-syarat/"><b>SIM baru dan perpanjangan</b><span>Biaya, syarat, dan latihan ujiannya.</span></a></li>'
        peta += f'<section class="map m-{warna}" id="{k}"><h2>{nama}</h2><div class="kertas"><p class="bantu">{ket}</p><ul class="isi-map">{li}</ul></div></section>'
    fq = [('Apakah pengurusan KTP, KK, dan akta benar-benar gratis?', 'Ya. Undang-Undang Administrasi Kependudukan melarang pungutan untuk semua dokumen kependudukan. Laporkan kalau ada petugas yang meminta bayaran.'),
          ('Kenapa syaratnya berbeda dengan yang diminta kantor di tempat saya?', 'Yang tertulis di sini syarat umum dari aturan pusat. Daerah kadang menambah formulir atau saksi. Tanyakan lewat telepon atau situs kantornya sebelum berangkat.'),
          ('Apakah centang saya tersimpan?', 'Ya, hanya di browser perangkatmu. Kamu bisa menutup halaman dan melanjutkannya besok.'),
          ('Bisakah dokumennya diurus lewat situs ini?', 'Tidak. Situs ini hanya panduan dan alat bantu, misalnya untuk membuat pas foto dan surat kuasa. Pengajuannya tetap ke kantor atau aplikasi resmi.')]
    isi = f'''<main id="isi"><div class="lebar"><header class="muka"><h1>Urus dokumen cukup sekali datang</h1><p>Pilih keadaanmu, centang syaratnya, lalu berangkat dengan berkas lengkap.</p>
<div class="cari"><label class="sr" for="cari">Cari dokumen</label>{ik("search")}<input type="search" id="cari" placeholder="KTP hilang, paspor, balik nama motor" autocomplete="off"></div></header>
<section class="kejadian" aria-labelledby="jd-kejadian"><h2 id="jd-kejadian">Yang baru terjadi</h2><ul>{cap}</ul></section>
<p id="kosong" class="catat" hidden>Belum ada yang cocok. Coba kata lain, misalnya “akta”, “plat”, atau “warisan”.</p>
<div class="rak">{peta}</div>
<section class="bagian sempit-isi"><header><h2>Yang sering ditanyakan</h2></header>{tanya(fq)}</section></div></main>'''
    C.halaman('', 'Syarat Mengurus KTP, KK, Akta, Paspor, SKCK, dan STNK', f'Syarat, biaya, dan langkah mengurus {len(DOK)} dokumen: KTP hilang, KK baru, akta, paspor, SKCK, STNK, sertifikat, sampai NIB. Ceklisnya mengikuti keadaanmu.', isi, aktif='/dokumen/', skrip=SK, kepala=JS, ld=[ld_tanya(fq)])


def kata_jika(d, c):
    """Tulisan syarat tampil untuk pembaca tanpa JavaScript dan mesin pencari."""
    o = {k: dict(v) for k, _, v in d['tanya']}
    return ' dan '.join(' atau '.join(o[k][z].lower() for z in v.split('/')) for k, v in (b.split('=') for b in c.split(',')))


def dokumen(d):
    nama, warna, _ = MAP[d['kel']]
    awal = {k: o[0][0] for k, _, o in d['tanya']}
    cocok = lambda c: all(awal[k] in v.split('/') for k, v in (b.split('=') for b in c.split(',')))
    jika = lambda c: f' data-jika="{c}"{"" if cocok(c) else " class=lain"}' if c else ''
    li = ''
    for n, x in enumerate(d['syarat']):
        a, b, c = (x.split('|') + ['', ''])[:3]
        k = f'<i class="jika">Kalau {kata_jika(d, c)}</i>' if c else ''
        li += f'<li{jika(c)}><label><input type="checkbox" data-n="{n}"><span><b>{a}</b>{f"<small>{b}</small>" if b else ""}{k}</span></label></li>'
    form = ''.join(f'<fieldset class="pil"><legend>{t}</legend>' + ''.join(f'<label><input type="radio" name="{k}" value="{v}"{" checked" if i == 0 else ""}><span>{l}</span></label>' for i, (v, l) in enumerate(o)) + '</fieldset>' for k, t, o in d['tanya'])
    tarif = ''
    if d['tarif']:
        tarif = '<h3>Biaya resmi</h3><table class="ongkos"><tbody>' + ''.join(f'<tr{jika(c)} data-rp="{r}"><th scope="row">{a}{f"<i class=jika>{kata_jika(d, c)}</i>" if c else ""}</th><td>{rp(r) if r else "Gratis"}</td></tr>' for a, r, c in d['tarif']) + '</tbody><tfoot hidden><tr><th scope="row">Jumlah</th><td data-total></td></tr></tfoot></table>'
    fakta = ''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a, b in (('Biaya', d['biaya']), ('Lama', d['lama']), ('Tempat', d['tempat']), ('Online', d['online'])))
    siap = '<ul class="siap">' + ''.join(f'<li><a href="{S[k][0]}">{S[k][1]}</a></li>' for k in d['siap']) + '</ul>' if d['siap'] else ''
    lagi = '<ul class="isi-map lagi">' + ''.join(f'<li><a href="/dokumen/{k}/"><b>{D[k]["nama"]}</b><span>{D[k]["ket"]}</span></a></li>' for k in d['terkait']) + '</ul>'
    resmi = ', '.join(f'<a href="{u}" target="_blank" rel="noopener">{n}</a>' for n, u in d['resmi'])
    isi = f'''<main id="isi"><div class="lebar">{remah(jejak((d["nama"], "")))}
<header class="pembuka"><h1>{d["h1"]}</h1><p>{d["ket"]}</p></header><dl class="fakta">{fakta}</dl>
<div class="map m-{warna} periksa" data-periksa="{d["slug"]}" data-nama="{e(d["nama"])}">{f'<form class="keadaan jangan-cetak"><h2>Keadaanmu</h2>{form}</form>' if form else ''}<div class="kertas"><span class="klip" aria-hidden="true"></span><header><h2>Yang perlu dibawa</h2><p data-maju aria-live="polite"></p></header><ul class="syarat">{li}</ul>{tarif}<p class="lengkap" data-lengkap aria-hidden="true">Lengkap</p><div class="baris jangan-cetak"><button type="button" class="tb isi" data-cetak>Cetak daftar</button><button type="button" class="tb" data-kirim>Salin untuk WhatsApp</button><button type="button" class="tx-tb" data-ulang>Kosongkan</button></div></div></div>
<div class="dua"><section class="bagian"><header><h2>Langkahnya</h2></header><ol class="langkah">{"".join(f"<li>{x}</li>" for x in d["langkah"])}</ol></section>
<div class="sisi">{f'<section class="bagian"><header><h2>Siapkan di sini</h2></header>{siap}</section>' if siap else ''}<section class="bagian"><header><h2>Supaya tidak bolak-balik</h2></header><ul class="tips">{"".join(f"<li>{x}</li>" for x in d["tips"])}</ul></section></div></div>
<section class="bagian sempit-isi"><header><h2>Yang sering ditanyakan</h2></header>{tanya(d["fq"])}</section>
<p class="catat sumber">Dasar: {d["dasar"]}. Situs resmi: {resmi}. Diperiksa {PERIKSA}. Kantor di daerahmu bisa meminta berkas tambahan.</p>
<section class="bagian"><header><h2>Urusan yang berdekatan</h2></header><div class="map m-{warna} tipis"><div class="kertas">{lagi}</div></div></section></div></main>'''
    C.halaman(d['slug'] + '/', d['judul'], d['desk'], isi, skrip=SK, kepala=JS, ld=[ld_tanya(d['fq'])], jejak=jejak((d['nama'], f'/dokumen/{d["slug"]}/')))


def peristiwa(p):
    li = ''
    for n, (j, h, t, l) in enumerate(p['langkah']):
        wajib = isinstance(h, int)
        hari = h if wajib else int(h[1:]) if h else None
        teks = '' if hari is None else f'Paling lambat {hari} hari' if wajib else 'Di hari yang sama' if hari == 0 else f'Sebaiknya dalam {hari} hari'
        li += f'<li><label><input type="checkbox" data-n="{n}"><span class="sr">Selesai: {e(j)}</span></label><div><h3>{j}</h3>{f"<p class=tenggat data-hari={hari} data-wajib={int(wajib)}>{teks}</p>" if teks else ""}<p>{t}</p>{"<p class=taut>" + " ".join(f'<a href="{u}">{x}</a>' for u, x in l) + "</p>" if l else ""}</div></li>'
    isi = f'''<main id="isi"><div class="lebar">{remah(jejak((p["nama"], "")))}
<header class="pembuka"><h1>{p["h1"]}</h1><p>{p["ket"]}</p></header>
<div class="map m-{p["warna"]} urut" data-peristiwa="{p["slug"]}" data-nama="{e(p["nama"])}"><form class="keadaan jangan-cetak"><label class="isian">{p["tgl"]}<input type="date" data-tgl></label><p data-maju aria-live="polite"></p><div class="baris"><button type="button" class="tb" data-ics>Pasang di kalender</button><button type="button" class="tb" data-cetak>Cetak</button><button type="button" class="tb" data-kirim>Salin</button></div></form><div class="kertas"><span class="klip" aria-hidden="true"></span><ol class="runtut">{li}</ol></div></div>
<section class="bagian sempit-isi"><header><h2>Yang sering ditanyakan</h2></header>{tanya(p["fq"])}</section>
<p class="catat sumber">Batas waktu mengikuti aturan yang berlaku per {PERIKSA}. Yang ditulis “sebaiknya” adalah anjuran.</p></div></main>'''
    C.halaman(p['slug'] + '/', p['judul'], p['desk'], isi, skrip=SK, kepala=JS, ld=[ld_tanya(p['fq'])], jejak=jejak((p['nama'], f'/dokumen/{p["slug"]}/')))


def dompet():
    pil = ''.join(f'<label><input type="checkbox" value="{x["k"]}"{" checked" if x["k"] in ("ktp", "atm", "sim", "stnk") else ""}><span>{x["n"]}</span></label>' for x in DOMPET)
    fq = [('Dompet hilang, apa yang pertama dilakukan?', 'Blokir kartu ATM, kartu kredit, dan dompet digital. Setelah itu baru ke polisi dan mengurus kartunya satu per satu.'),
          ('Perlu surat kehilangan untuk setiap kartu?', 'Tidak. Satu surat bisa memuat semua barang yang hilang. Fotokopi beberapa lembar karena tiap kantor mengambil satu.'),
          ('KTP hilang bisa dipakai orang untuk pinjaman online?', 'Bisa disalahgunakan. Simpan surat kehilangan dengan tanggalnya, dan periksa pinjaman atas namamu lewat layanan iDeb OJK sebulan kemudian.'),
          ('Kalau dompetnya ditemukan lagi?', 'KTP dan kartu yang sudah diganti tidak berlaku. Gunting kartu lamanya dan jangan dipakai bergantian.')]
    isi = f'''<main id="isi"><div class="lebar">{remah(jejak(("Dompet hilang", "")))}
<header class="pembuka"><h1>Dompet hilang, lakukan berurutan</h1><p>Pilih isi dompetmu. Urutan dan berkas yang dibawa langsung tersusun.</p></header>
<div class="map m-kuning urut" data-dompet><form class="keadaan jangan-cetak"><fieldset class="pil"><legend>Yang ikut hilang</legend>{pil}</fieldset><div class="baris"><button type="button" class="tb" data-cetak>Cetak</button><button type="button" class="tb" data-kirim>Salin untuk WhatsApp</button></div></form><div class="kertas"><span class="klip" aria-hidden="true"></span><div data-rencana aria-live="polite"><ol class="runtut"><li><div><h3>Blokir dulu</h3><p>Matikan kartu ATM, kartu kredit, dan dompet digital lewat aplikasi atau call center resmi.</p></div></li><li><div><h3>Buat satu surat kehilangan</h3><p>Sebutkan semua barang dalam satu laporan di polsek.</p></div></li><li><div><h3>Urus KTP lebih dulu</h3><p>Setelah KTP jadi, lanjutkan ke bank, Satpas, dan Samsat.</p></div></li></ol></div></div></div>
<section class="bagian sempit-isi"><header><h2>Yang sering ditanyakan</h2></header>{tanya(fq)}</section></div></main>'''
    C.halaman('dompet-hilang/', 'Dompet Hilang: Urutan Blokir, Lapor, dan Ganti Kartu', 'Yang harus dilakukan saat dompet hilang: blokir ATM, buat satu surat kehilangan, lalu ganti KTP, SIM, STNK, dan kartu lain sesuai urutan. Ada daftar berkasnya.', isi, aktif='/dokumen/dompet-hilang/', skrip=SK, kepala=JS, ld=[ld_tanya(fq)],
              jejak=jejak(('Dompet hilang', '/dokumen/dompet-hilang/')), data=f'<script type="application/json" id="data-dompet">{js(DOMPET)}</script>')


beranda()
for x in DOK:
    dokumen(x)
for x in PER:
    peristiwa(x)
dompet()
C.selesai()
