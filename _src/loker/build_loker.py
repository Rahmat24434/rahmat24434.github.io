#!/usr/bin/env python3
"""Pembangun Loker (https://urusanku.id/loker/). Pakai: python3 _src/loker/build_loker.py"""
import json
import os
import re
import sys

sys.dont_write_bytecode = True
SINI = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [SINI, os.path.dirname(SINI)]
from cabang import Cabang, e, ik, kartu, ld_tanya, lucide, remah, ribu, rp, slug, tanya  # noqa: E402
import interview as IV  # noqa: E402
from posisi import P  # noqa: E402
from resmi import KELOMPOK  # noqa: E402

D = json.load(open(os.path.join(SINI, 'data.json'), encoding='utf-8'))  # dibuat oleh data.py: provinsi, kota, UMP, UMK, id Karirhub
C = Cabang('loker', 'Loker Urusanku', [('/loker/#cari', 'Cari'), ('/loker/#provinsi', 'Per daerah'), ('/loker/rekrutmen-resmi/', 'Rekrutmen resmi'), ('/loker/cek-loker-palsu/', 'Cek loker palsu'), ('/loker/latihan-interview/', 'Latihan interview'), ('/loker/catatan-lamaran/', 'Catatan lamaran'), ('/loker/siap-kerja/', 'Siap kerja')],
           '#f1f2ef', '#131517', 'Lowongannya dibuka langsung di situs penyelenggara, seperti Karirhub Kementerian Ketenagakerjaan. Urusanku tidak memungut biaya, tidak menerima lamaran, dan tidak bekerja sama dengan perekrut mana pun.',
           huruf=['/aset/schibsted-grotesk-latin-700-normal.woff2', '/aset/schibsted-grotesk-latin-400-normal.woff2'], desk='Cari lowongan kerja resmi per kota, cek loker palsu, latihan interview, dan catat lamaranmu.')
KH = 'https://karirhub.kemnaker.go.id/lowongan-dalam-negeri/lowongan'
LINGKAR = '<svg class="lingkar" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M86 9C58 -3 20 0 7 21C-7 46 1 86 35 96C63 103 97 93 99 57C101 28 82 6 44 4"/></svg>'
BARU = ' target="_blank" rel="noopener"'


def q(t):
    from urllib.parse import quote
    return quote(t, safe='')


def uuid(b):
    import base64
    h = base64.urlsafe_b64decode(b + '==').hex()
    return f'{h[:8]}-{h[8:12]}-{h[12:16]}-{h[16:20]}-{h[20:]}'


def karirhub(kata='', w=None, jenis='city'):
    p = [f'keyword={q(kata)}'] if kata else []
    if w:
        p += [f'locations%5B0%5D%5Bid%5D={uuid(w["id"])}', f'locations%5B0%5D%5Btype%5D={jenis}', f'locations%5B0%5D%5Blabel%5D={q(w["nama"])}']
    return e(KH + ('?' + '&'.join(p) if p else ''))


def pendek(n):
    return re.sub(r'^(Kabupaten Administrasi|Kabupaten|Kota Administrasi|Kota) ', '', n)


def iklan(daftar, pilih=(), akhir=''):
    return '<ul class="iklan">' + ''.join(f'<li{" class=\"pilih\"" if x["slug"] in pilih else ""}><a href="/loker/posisi/{x["slug"]}/"><b>{x["nama"]}</b> {x["iklan"]}</a>{LINGKAR}</li>' for x in daftar) + akhir + '</ul>'


DEPAN = [next(x for x in P if x['slug'] == s) for s in ('lulusan-sma-smk', 'fresh-graduate', 'part-time', 'kerja-dari-rumah')]
AWAS = f'<li><a class="awas-iklan" href="/loker/cek-loker-palsu/"><b>Awas loker palsu</b> Diminta uang, tiket, atau OTP? Tempel teksnya di sini.</a>{LINGKAR}</li>'
PORTAL_KOTA = [('jobstreet', 'Jobstreet'), ('indeed', 'Indeed'), ('linkedin', 'LinkedIn'), ('google', 'Google Lowongan')]
PORTAL_LAIN = [('kitalulus', 'KitaLulus'), ('toploker', 'Toploker'), ('lokerid', 'Loker.id'), ('glints', 'Glints'), ('kalibrr', 'Kalibrr'), ('dealls', 'Dealls')]
DASAR_PORTAL = {'jobstreet': 'https://id.jobstreet.com/id/jobs', 'indeed': 'https://id.indeed.com/jobs', 'linkedin': 'https://www.linkedin.com/jobs/search/', 'google': 'https://www.google.com/search?udm=8&amp;hl=id&amp;q=lowongan+kerja', 'kitalulus': 'https://www.kitalulus.com/lowongan', 'toploker': 'https://toploker.com/loker', 'lokerid': 'https://www.loker.id/cari-lowongan-kerja', 'glints': 'https://glints.com/id/opportunities/jobs/explore?country=ID', 'kalibrr': 'https://www.kalibrr.com/id-ID/home', 'dealls': 'https://dealls.com/loker'}


def beranda():
    wil = [[p['nama'], 'p', p['id']] for p in D['provinsi']] + [[k['nama'], 'k', k['id']] for p in D['provinsi'] for k in p['kota']]
    C.tambah('wilayah.json', json.dumps(wil, ensure_ascii=False, separators=(',', ':')))
    awal = 'Karirhub milik Kementerian Ketenagakerjaan. Lowongannya diperiksa petugas dan melamar tidak dipungut biaya.'
    portal = lambda d: ''.join(f'<li><a href="{DASAR_PORTAL[k]}" data-portal="{k}"{BARU}>{n}</a></li>' for k, n in d)
    fq = [('Apakah lowongannya asli?', 'Tombol utama membuka Karirhub, layanan resmi Kementerian Ketenagakerjaan. Portal lain punya pemeriksaannya sendiri, jadi tetap pastikan perusahaannya. Kalau ragu, tempel teksnya di <a href="/loker/cek-loker-palsu/">pemeriksa loker palsu</a>.'),
          ('Perlu bayar untuk melamar?', 'Tidak. Perusahaan yang benar tidak memungut biaya apa pun, termasuk untuk seragam, tes kesehatan, atau pelatihan.'),
          ('Mengapa lowongan di kotaku sedikit?', 'Coba kosongkan posisinya, lalu buka provinsinya atau kabupaten tetangga. Banyak toko kecil hanya menempel pengumuman di depan toko atau di grup warga.'),
          ('Bisa melamar tanpa ijazah kuliah?', 'Bisa. Lihat <a href="/loker/posisi/lulusan-sma-smk/">lowongan untuk lulusan SMA dan SMK</a>.')]
    isi = f'''<main id="isi"><div class="lebar">
<section class="dicari" id="cari-loker">
<h1>Info lowongan kerja per kota, langsung ke situs resminya</h1>
<form id="cari" action="{KH}" method="get"{BARU} data-wilayah="{C.aset('wilayah.json')}">
<div class="kalimat"><label for="posisi">Dicari</label><input type="text" id="posisi" name="keyword" placeholder="admin" autocomplete="off" enterkeyhint="search" aria-label="Posisi yang dicari">
<label for="daerah">di</label><input type="text" id="daerah" list="daftar-daerah" placeholder="semua kota" autocomplete="off" enterkeyhint="search" aria-label="Kota, kabupaten, atau provinsi"></div>
<datalist id="daftar-daerah"></datalist>
<div class="buka"><a class="tb isi" id="buka" href="{KH}"{BARU}>{ik('search')}Buka lowongannya</a><button type="submit" class="sr" tabindex="-1">Cari</button><p id="ket-buka" data-awal="{awal}" aria-live="polite">{awal}</p></div>
</form>
<div class="lain"><p>Cari hal yang sama di tempat lain</p><ul>{portal(PORTAL_KOTA)}{portal(PORTAL_LAIN)}</ul></div>
</section>
<section class="bagian"><header><h2>Iklan baris menurut pekerjaan</h2><p>Isi tiap iklan: tugas, syarat, tes yang biasa muncul, kata kunci untuk CV, dan pertanyaan interview.</p></header>{iklan(DEPAN + [x for x in P if x not in DEPAN], ('lulusan-sma-smk',), AWAS)}</section>
<section class="bagian" id="provinsi"><header><h2>Lowongan menurut daerah</h2><p>Angka di kanan adalah upah minimum provinsi 2027, supaya kamu tahu tawaran gajinya wajar atau tidak.</p></header>
<ul class="harga">{''.join(f'<li><a href="/loker/{p["slug"]}/"><b>{p["nama"]}</b><i></i><span>{ribu(p["ump"])}</span></a></li>' for p in sorted(D['provinsi'], key=lambda x: x['nama']))}</ul></section>
<section class="bagian"><header><h2>Dari melamar sampai diterima</h2></header>{kartu([
        ('/cvku/', 'file-user', 'Buat CV yang lolos ATS', 'Isi datanya, unduh PDF atau Word.'), ('/cvku/surat-lamaran/', 'mail', 'Surat lamaran kerja', 'Tinggal pilih posisi dan perusahaan.'),
        ('/loker/cek-loker-palsu/', 'shield-alert', 'Cek loker palsu', 'Tempel teks lowongannya, tandanya langsung ditunjukkan.'), ('/psikotesku/', 'brain', 'Latihan psikotes', 'Kraepelin, DISC, gambar pohon, dan lainnya.'),
        ('/loker/latihan-interview/', 'messages-square', 'Latihan interview', f'{IV.JML} pertanyaan dengan contoh jawaban, waktu, dan rekaman.'), ('/loker/catatan-lamaran/', 'clipboard-list', 'Catatan lamaran', 'Ingat sudah melamar ke mana saja dan kapan ditindaklanjuti.'),
        ('/hitungku/kalkulator-gaji-bersih.html', 'wallet', 'Hitung gaji bersih', 'Setelah BPJS dan PPh 21.'), ('/loker/rekrutmen-resmi/', 'landmark', 'Situs rekrutmen resmi', 'CPNS, TNI, Polri, BUMN, bank, dan perusahaan besar.')])}</section>
<section class="bagian bacaan"><h2>Pertanyaan umum</h2>{tanya(fq)}</section>
</div></main>'''
    C.halaman('', 'Info Lowongan Kerja Resmi per Kota dan Cek Loker Palsu | Urusanku', 'Cari lowongan kerja di 514 kabupaten dan kota lewat Karirhub Kemnaker dan portal lain. Ada UMP 2027, cek loker palsu, latihan interview, dan catatan lamaran.', isi,
              aktif='/loker/#cari', skrip=['loker.js'], ld=[{'@type': 'WebSite', 'name': 'Loker Urusanku', 'url': 'https://urusanku.id/loker/', 'inLanguage': 'id'}, ld_tanya(fq)])


PULAU = {'Sumatera': '11 12 13 14 15 16 17 18 19 21'.split(), 'Jawa': '31 32 33 34 35 36'.split(), 'Bali dan Nusa Tenggara': '51 52 53'.split(), 'Kalimantan': '61 62 63 64 65'.split(), 'Sulawesi': '71 72 73 74 75 76'.split(), 'Maluku dan Papua': '81 82 91 92 93 94 95 96'.split()}


def daerah(p):
    n, kota = p['nama'], p['kota']
    umk = any(k.get('umk') for k in kota)
    naik = (p['ump'] / p['ump26'] - 1) * 100 if p.get('ump26') else None
    kab, ko = sum(k['nama'].startswith('Kab') for k in kota), sum(k['nama'].startswith('Kota') for k in kota)
    jml = ' dan '.join(x for x in (f'{kab} kabupaten' if kab else '', f'{ko} kota' if ko else '') if x)
    atas = sorted((k for k in kota if k.get('umk')), key=lambda k: -k['umk'])
    fakta = [('UMP 2027', rp(p['ump']))] + ([('Kenaikan dari 2026', f'{naik:.2f}%'.replace('.', ','))] if naik and naik > .05 else []) + ([('UMK tertinggi', f'{pendek(atas[0]["nama"])}, {rp(atas[0]["umk"])}')] if atas else []) + [('Wilayah', jml)]
    baris = ''.join(f'''<tr><td>{k['nama']}</td>{f'<td class="kn">{ribu(k["umk"])}</td>' if k.get('umk') else '<td class="kn">ikut UMP</td>' if umk else ''}<td class="ak"><a class="tb kecil" href="{karirhub('', k)}"{BARU}>Lihat lowongan<span class="sr"> di {k['nama']}</span></a></td><td class="ak"><a href="https://id.jobstreet.com/id/jobs?where={q(pendek(k['nama']))}"{BARU}>Jobstreet</a></td><td class="ak"><a href="https://www.google.com/search?udm=8&amp;hl=id&amp;q={q('lowongan kerja ' + pendek(k['nama']))}"{BARU}>Google</a></td></tr>''' for k in kota)
    cari = ''.join(f'<li><a href="{karirhub(x["cari"], p, "province")}"{BARU}>{x["nama"]}</a></li>' for x in P if x['slug'] not in ('fresh-graduate', 'lulusan-sma-smk', 'kerja-dari-rumah'))
    pl = next(k for k, v in PULAU.items() if p['kode'] in v)
    dekat = ''.join(f'<li><a href="/loker/{o["slug"]}/"><b>{o["nama"]}</b><i></i><span>{ribu(o["ump"])}</span></a></li>' for o in D['provinsi'] if o['kode'] in PULAU[pl] and o is not p)
    fq = [(f'Berapa UMP {n} 2027?', f'UMP {n} 2027 adalah {rp(p["ump"])} per bulan, berlaku mulai 1 Januari 2027.' + (f' Sebagai pembanding, UMP 2026 sebesar {rp(p["ump26"])}.' if p.get('ump26') else '') + ' <a href="/hitungku/ump-2027.html">Lihat UMP semua provinsi</a>.'),
          ('Kabupatenku kosong, bagaimana?', f'Buka <a href="{karirhub("", p, "province")}"{BARU}>semua lowongan di {n}</a>, lalu urutkan menurut jarak dari rumahmu. Tanyakan juga ke dinas tenaga kerja setempat dan BKK sekolah.'),
          ('Bolehkah gaji di bawah upah minimum?', 'Untuk usaha mikro dan kecil, upah boleh disepakati dengan ketentuan tersendiri. Perusahaan menengah dan besar wajib membayar paling sedikit upah minimum.')]
    judul = f'Lowongan Kerja {n} 2027 per Kabupaten dan Kota | Urusanku'
    if len(judul) > 70:
        judul = f'Lowongan Kerja {n} 2027 per Kota | Urusanku'
    isi = f'''<main id="isi"><div class="lebar">{remah([('Loker', '/loker/'), (n, '')])}
<header class="pembuka"><h1>Lowongan kerja {n}</h1><p>Pilih kabupaten atau kotamu untuk membuka lowongan terbaru di Karirhub, layanan resmi Kementerian Ketenagakerjaan.</p>
<div class="baris" style="margin-top:20px"><a class="tb isi" href="{karirhub('', p, 'province')}"{BARU}>Semua lowongan di {n}</a><a class="tb" href="/loker/cek-loker-palsu/">Cek loker palsu</a></div>
<dl class="fakta">{''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a, b in fakta)}</dl></header>
<section class="bagian" style="margin-top:26px"><header><h2>Pilih daerah</h2></header>
<table class="tb1 daerah"><thead><tr><th>Kabupaten atau kota</th>{'<th class="kn">UMK 2027</th>' if umk else ''}<th>Karirhub</th><th colspan="2">Tempat lain</th></tr></thead><tbody>{baris}</tbody></table></section>
<section class="bagian"><header><h2>Cari pekerjaan tertentu di {n}</h2></header><div class="lain" style="margin:0"><ul>{cari}</ul></div></section>
<section class="bagian"><header><h2>Provinsi lain di {pl}</h2><p>Dengan UMP 2027.</p></header><ul class="harga">{dekat}</ul></section>
<section class="bagian bacaan"><h2>Pertanyaan umum</h2>{tanya(fq)}</section>
</div></main>'''
    desk = f'Buka lowongan kerja terbaru di {jml} di {n} lewat Karirhub Kemnaker dan portal lain. UMP 2027 {rp(p["ump"])}. Gratis, tanpa daftar.'
    C.halaman(p['slug'] + '/', judul, desk, isi, aktif='/loker/#provinsi', jejak=[('Loker', '/loker/'), (n, f'/loker/{p["slug"]}/')], ld=[ld_tanya(fq)])


JUDUL = {'fresh-graduate': 'Lowongan fresh graduate dan magang', 'part-time': 'Lowongan kerja part time', 'kerja-dari-rumah': 'Lowongan kerja dari rumah (WFH)', 'lulusan-sma-smk': 'Lowongan untuk lulusan SMA dan SMK'}


def posisi(x):
    khusus = x['slug'] in JUDUL
    h1 = JUDUL.get(x['slug'], f'Lowongan {x["nama"][0].lower() + x["nama"][1:] if x["slug"] not in ("it",) else x["nama"]}')
    jud = {'fresh-graduate': 'Lowongan Fresh Graduate dan Magang: Syarat, Tes, Interview', 'part-time': 'Lowongan Part Time: Pilihan Kerja, Syarat, dan Bayarannya', 'kerja-dari-rumah': 'Lowongan Kerja dari Rumah (WFH) yang Asli dan Cirinya', 'lulusan-sma-smk': 'Lowongan Lulusan SMA dan SMK: Posisi, Syarat, dan Tesnya'}.get(x['slug'], f'Lowongan {x["nama"]}: Syarat, Tes, Interview')
    lain = [('Jobstreet', f'https://id.jobstreet.com/id/jobs?keywords={q(x["cari"])}'), ('KitaLulus', f'https://www.kitalulus.com/lowongan?keyword={q(x["cari"])}'), ('Toploker', f'https://toploker.com/loker?q={q(x["cari"])}'), ('Loker.id', f'https://www.loker.id/cari-lowongan-kerja?q={q(x["cari"])}'), ('Google Lowongan', f'https://www.google.com/search?udm=8&amp;hl=id&amp;q={q("lowongan kerja " + x["cari"])}')]
    li = lambda d: '<ul>' + ''.join(f'<li>{t}</li>' for t in d) + '</ul>'
    fq = [(a, b) for a, b in x['tanya']]
    iv = IV.KE_ID[x['slug']]
    i = P.index(x)
    mirip = [P[(i + k) % len(P)] for k in (1, 2, 3, 4, 5)]
    isi = f'''<main id="isi"><div class="lebar">{remah([('Loker', '/loker/'), (x['nama'], '')])}
<header class="pembuka"><h1>{h1}</h1><p>{x['iklan']}</p>
<div class="baris" style="margin-top:20px"><a class="tb isi" href="{karirhub(x['cari'])}"{BARU}>Buka di Karirhub</a><a class="tb" href="/loker/?posisi={q(x['cari'])}#cari">Pilih kotanya</a></div>
<div class="lain"><p>Atau buka di</p><ul>{''.join(f'<li><a href="{u}"{BARU}>{t}</a></li>' for t, u in lain)}</ul></div></header>
<div class="dua bagian" style="margin-top:26px">
<section><h2>{'Pilihan pekerjaannya' if khusus else 'Tugasnya'}</h2>{li(x['tugas'])}</section>
<section><h2>Syarat yang umum</h2>{li(x['syarat'])}</section>
<section><h2>Yang biasa diuji</h2>{li(x['uji'])}<p>{', '.join(f'<a href="{u}">{t}</a>' for u, t in x['taut'])}</p></section>
<section><h2>Kata untuk CV</h2><p>Banyak perusahaan menyaring CV dengan mencari kata tertentu. Pakai yang memang kamu kuasai:</p><p id="kata-cv" style="font-weight:600">{', '.join(x['cv'])}</p><div class="baris"><button type="button" class="tb kecil" data-salin="#kata-cv">Salin</button><a class="tb kecil" href="/cvku/">Buat CV</a></div></section>
</div>
<section class="bagian bacaan"><h2>Pertanyaan interview dan cara menjawab</h2>{tanya(fq)}<div class="baris" style="margin-top:20px"><a class="tb" href="/loker/latihan-interview/{IV.HAL[iv][0]}/">{len(IV.G[iv]['q'])} pertanyaan lain dengan contoh jawaban</a><a class="tb" href="/loker/latihan-interview/#{iv}">Latihan dengan suara</a></div></section>
<section class="bagian bacaan"><h2>Hati-hati</h2><div class="catat awas"><p>{x['awas']}</p></div><p>Punya teks lowongannya? <a href="/loker/cek-loker-palsu/">Periksa di sini</a>.</p></section>
<section class="bagian"><header><h2>Iklan lain</h2></header>{iklan(mirip)}</section>
</div></main>'''
    desk = f'Buka {h1[0].lower() + h1[1:]} terbaru, lalu pelajari {"pilihan kerjanya" if khusus else "tugasnya"}, syarat, tes yang biasa muncul, kata kunci CV, dan contoh jawaban interview.'
    C.halaman(f'posisi/{x["slug"]}/', jud, desk, isi, skrip=['salin.js'], jejak=[('Loker', '/loker/'), (x['nama'], f'/loker/posisi/{x["slug"]}/')], ld=[ld_tanya(fq)])


def rekrutmen():
    o = ''
    for kunci, nama, ket, daftar in KELOMPOK:
        o += f'<section class="bagian" id="{kunci}"><header><h2>{nama}</h2><p>{ket}</p></header><ul class="resmi">' + ''.join(f'<li><div><b>{n}</b><code>{u}</code></div><p>{k}</p><a class="tb kecil" href="https://{u}"{BARU}>Buka<span class="sr"> situs {n}</span></a></li>' for _, n, _, _, u, k in daftar) + '</ul></section>'
    isi = f'''<main id="isi"><div class="lebar">{remah([('Loker', '/loker/'), ('Rekrutmen resmi', '')])}
<header class="pembuka"><h1>Situs rekrutmen resmi</h1><p>Alamat asli untuk mendaftar CPNS, TNI, Polri, BUMN, bank, dan perusahaan besar. Dicek pada 27 Desember 2026. Beberapa situs hanya menyala saat pendaftarannya dibuka.</p></header>
<div class="catat awas bacaan"><p><b>Alamat lama Rekrutmen Bersama BUMN jangan dipakai lagi.</b> Banyak artikel masih menyebut rekrutmenbersama.fhcibumn.id, padahal saat kami buka nama domainnya sudah lepas dan ditawarkan untuk dijual. Siapa pun bisa membelinya. Tunggu tautan baru dari <a href="https://fhcibumn.com/"{BARU}>fhcibumn.com</a> atau <a href="https://www.bumn.go.id/"{BARU}>bumn.go.id</a>, dan jangan mengisi data di alamat lama.</p></div>
{o}
<section class="bagian" id="luar-negeri"><header><h2>Kerja ke luar negeri</h2><p>Periksa tiga hal ini sebelum menyerahkan paspor atau uang.</p></header>
<ol class="bacaan"><li>Lowongannya tercantum di <a href="https://siskop2mi.bp2mi.go.id/lowongan/list"{BARU}>daftar lowongan SISKOP2MI</a>, sistem resmi pemerintah.</li><li>Perusahaan penempatannya ada di <a href="https://siskop2mi.bp2mi.go.id/profil/lembaga/list"{BARU}>daftar penyelenggara SISKOP2MI</a>.</li><li>Visanya visa kerja. Berangkat dengan visa turis untuk bekerja melanggar hukum dan membuatmu tidak dilindungi.</li></ol>
<p class="bacaan">Pengaduan Kementerian Pelindungan Pekerja Migran Indonesia: telepon <a href="tel:08001000">0800-1000</a> atau WhatsApp <a href="https://wa.me/628118080141"{BARU}>0811-8080-141</a>.</p></section>
<section class="bagian bacaan"><h2>Cara membaca alamat situs</h2><p>Lihat bagian tepat sebelum garis miring pertama, lalu baca dari belakang. Alamat <b>karir.bca.co.id</b> milik BCA karena berakhir dengan bca.co.id. Alamat <b>karir-bca.co.id-pendaftaran.site</b> berakhir dengan id-pendaftaran.site, jadi pemiliknya orang lain.</p><p>Tidak menemukan perusahaan yang kamu cari? Buka situs utamanya lewat Google, cari menu Karier di bagian bawah halaman, dan bandingkan dengan tautan yang kamu terima.</p></section>
</div></main>'''
    C.halaman('rekrutmen-resmi/', 'Situs Rekrutmen Resmi: CPNS, TNI, Polri, BUMN, Bank, Swasta', 'Alamat asli untuk mendaftar kerja: SSCASN, rekrutmen TNI dan Polri, Pertamina, PLN, BRI, BCA, Astra, Alfamart, Indomaret, dan SISKOP2MI. Dicek 27 Desember 2026.', isi,
              aktif='/loker/rekrutmen-resmi/', jejak=[('Loker', '/loker/'), ('Rekrutmen resmi', '/loker/rekrutmen-resmi/')])


PALSU = '''LOWONGAN KERJA TERBARU 2027
PT Energi Nusantara Jaya membuka lowongan Admin, Operator, dan Driver.
Syarat: SMA/SMK semua jurusan, tanpa pengalaman. Gaji 12 juta + bonus. Pasti diterima!
Kirim foto KTP, KK, dan CV ke hrd.energinusantara@gmail.com atau daftar di rekrutmen-energinusantara.site
Peserta tes wajib memesan tiket dan hotel lewat travel rekanan, biaya diganti saat hari tes.
Biaya administrasi dan seragam Rp350.000.
Info: WhatsApp 0812-0000-0000'''
WAJAR = '''CV Banua Kreatif, percetakan di Jl. Tanjung Selatan No. 17, Tabalong, mencari Admin Penjualan.
Tugas: membuat nota, rekap pesanan, dan membalas pelanggan.
Syarat: SMA/SMK, bisa Excel dasar, teliti.
Jam kerja Senin sampai Sabtu, 08.00 sampai 16.00. Gaji sesuai UMP, BPJS setelah masa percobaan 3 bulan.
Kirim CV ke karier@contoh.co.id paling lambat 15 Januari 2027. Tidak dipungut biaya apa pun.'''


def cek():
    resmi = [[n, pola, dom, u] for _, _, _, d in KELOMPOK for _, n, pola, dom, u, _ in d if pola]
    T = [('b', 'Diminta membayar atau menalangi sesuatu', 'Diminta membayar', 'Rekrutmen yang benar tidak memungut biaya dan tidak meminta talangan dalam bentuk apa pun.'),
         ('b', 'Diminta kode OTP, PIN, atau berbagi layar HP', 'Diminta kode rahasia', 'Dengan OTP atau layar yang dibagikan, pelaku bisa mengambil alih WhatsApp dan m-banking.'),
         ('b', 'Diminta memasang aplikasi dari tautan', 'Diminta memasang aplikasi', 'Aplikasi di luar Play Store dan App Store bisa membaca SMS dan menguras rekening.'),
         ('a', 'Dapat panggilan padahal tidak pernah melamar', 'Tidak pernah melamar', 'Datamu mungkin beredar dari kebocoran. Tanyakan posisi dan tanggal kamu melamar.'),
         ('a', 'Hanya lewat chat, menolak telepon atau bertemu', 'Menolak bicara langsung', 'Minta wawancara di kantor atau panggilan video dengan wajah yang terlihat.'),
         ('a', 'Alamat kantornya tidak ada di peta', 'Alamat kantor tidak ditemukan', 'Lihat foto jalannya di Google Maps, lalu tanyakan ke tetangga alamat itu bila dekat.')]
    fq = [('Apakah teksnya dikirim ke server?', 'Tidak. Pemeriksaannya berjalan di HP atau laptopmu, dan teksnya hilang saat halaman ditutup.'),
          ('Hasilnya pasti benar?', 'Tidak. Alat ini mengenali pola yang sering dipakai penipu. Lowongan asli kadang ditulis ceroboh, dan penipu selalu mencari kalimat baru. Pakai hasilnya sebagai pengingat, lalu pastikan ke perusahaannya.'),
          ('Usaha kecil memakai Gmail dan WhatsApp, apa itu penipuan?', 'Belum tentu. Banyak usaha kecil memang begitu. Datanglah ke tempatnya, dan jangan menyerahkan uang atau ijazah asli.')]
    isi = f'''<main id="isi"><div class="lebar">{remah([('Loker', '/loker/'), ('Cek loker palsu', '')])}
<header class="pembuka"><h1>Cek loker palsu</h1><p>Tempel teks lowongan dari WhatsApp, Facebook, atau email. Tanda penipuannya langsung ditunjukkan beserta cara memastikannya.</p></header>
<div class="sempit" style="margin:0;width:min(820px,100%)">
<label class="isian" for="teks">Teks lowongan<textarea id="teks" rows="9" placeholder="Tempel di sini"></textarea></label>
<div class="baris" style="margin:8px 0 18px"><span class="bantu">Coba dengan contoh:</span><button type="button" class="tx-tb" data-contoh="contoh-palsu">loker mencurigakan</button><button type="button" class="tx-tb" data-contoh="contoh-wajar">loker biasa</button></div>
<fieldset class="pil" id="tanya-cek" style="display:block"><legend>Centang yang kamu alami</legend>{''.join(f'<label class="centang" style="display:flex"><input type="checkbox" value="{j}" data-judul="{a}" data-ket="{k}" style="position:static;opacity:1;width:20px;height:20px"><span style="border:0;padding:0;min-height:0;background:none">{t}</span></label>' for j, t, a, k in T)}</fieldset>
<div class="baris" style="margin-top:16px"><button type="button" class="tb isi" id="periksa">Periksa</button><button type="button" class="tb" id="bersih">Kosongkan</button></div>
<div id="hasil" class="hasil" tabindex="-1" hidden></div>
</div>
<section class="bagian bacaan"><h2>Sudah telanjur mengirim uang atau data?</h2><ol><li>Hubungi banknya sekarang juga lewat nomor resmi di kartu ATM. Minta transaksinya diblokir.</li><li>Laporkan ke Indonesia Anti-Scam Centre OJK di <a href="https://iasc.ojk.go.id/"{BARU}>iasc.ojk.go.id</a> atau telepon <a href="tel:157">157</a>. Makin cepat, makin besar kemungkinan uangnya ditahan.</li><li>Kalau sudah mengirim foto KTP atau OTP, ganti kata sandi, nyalakan verifikasi dua langkah WhatsApp, dan periksa pinjaman atas namamu di layanan SLIK OJK.</li><li>Simpan tangkapan layar, nomor rekening, dan bukti transfer, lalu buat laporan polisi.</li></ol><p>Lowongan palsu juga bisa dilaporkan ke Kementerian Ketenagakerjaan di <a href="tel:1500630">1500-630</a>.</p></section>
<section class="bagian bacaan"><h2>Pertanyaan umum</h2>{tanya(fq)}</section>
</div></main>'''
    data = f'<script type="text/plain" id="contoh-palsu">{PALSU}</script><script type="text/plain" id="contoh-wajar">{WAJAR}</script><script type="application/json" id="data-resmi">{json.dumps(resmi, ensure_ascii=False, separators=(",", ":"))}</script><svg hidden aria-hidden="true"><g id="ik-b">{lucide("octagon-x")}</g><g id="ik-a">{lucide("circle-alert")}</g></svg>'
    C.halaman('cek-loker-palsu/', 'Cek Loker Palsu: Tempel Teksnya, Lihat Tanda Penipuannya', 'Tempel teks lowongan kerja, lalu lihat tanda penipuannya: minta biaya, travel fiktif, tugas like, email gratisan, dan situs tiruan. Diperiksa di perangkatmu.', isi,
              aktif='/loker/cek-loker-palsu/', skrip=['cek.js'], data=data, jejak=[('Loker', '/loker/'), ('Cek loker palsu', '/loker/cek-loker-palsu/')], ld=[ld_tanya(fq), {'@type': 'WebApplication', 'name': 'Cek Loker Palsu', 'url': 'https://urusanku.id/loker/cek-loker-palsu/', 'applicationCategory': 'UtilitiesApplication', 'operatingSystem': 'Web', 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'IDR'}}])


def catatan():
    st = [('rencana', 'Akan dilamar'), ('terkirim', 'Terkirim'), ('tes', 'Tes atau psikotes'), ('interview', 'Interview'), ('tawaran', 'Dapat tawaran'), ('diterima', 'Diterima'), ('ditolak', 'Tidak lanjut')]
    sr = [('semua', 'Semua'), ('aktif', 'Masih berjalan'), ('interview', 'Interview'), ('diterima', 'Diterima'), ('ditolak', 'Tidak lanjut')]
    isi = f'''<main id="isi"><div class="lebar">{remah([('Loker', '/loker/'), ('Catatan lamaran', '')])}
<header class="pembuka"><h1>Catatan lamaran kerja</h1><p>Tulis setiap lamaran yang kamu kirim. Kamu akan diingatkan saat ada jadwal tes, interview, atau lamaran yang dua minggu tidak dijawab.</p></header>
<dl class="ringkas" id="ringkas" hidden></dl>
<div class="baris" style="margin-bottom:18px"><button type="button" class="tb isi" id="tambah">{ik('plus')}Tambah lamaran</button></div>
<div id="alat-daftar" hidden><fieldset class="pil" style="margin-bottom:16px"><legend class="sr">Saring status</legend>{''.join(f'<label><input type="radio" name="saring" value="{k}"{" checked" if k == "semua" else ""}><span>{n}</span></label>' for k, n in sr)}</fieldset></div>
<ul class="lamar" id="daftar-lamaran"></ul>
<div class="baris" style="margin-top:20px"><button type="button" class="tb kecil" id="unduh-csv">Unduh untuk Excel</button><button type="button" class="tb kecil" id="cadang">Cadangkan</button><label class="tb kecil" style="cursor:pointer">Pulihkan cadangan<input type="file" id="pulih" accept=".json,application/json" class="sr"></label></div>
<p class="bantu" style="margin-top:14px">Catatannya tersimpan di peramban ini saja. Cadangkan sebelum ganti HP atau menghapus data peramban.</p>
<dialog id="ubah" aria-labelledby="judul-ubah"><form id="form-lamaran" method="dialog"><h2 id="judul-ubah" style="margin-bottom:16px">Tambah lamaran</h2>
<div class="bidang"><label class="isian">Perusahaan<input type="text" name="usaha" autocomplete="off"></label><label class="isian">Posisi<input type="text" name="posisi" autocomplete="off"></label><label class="isian">Status<select name="status">{''.join(f'<option value="{k}">{n}</option>' for k, n in st)}</select></label><label class="isian">Tanggal dikirim<input type="date" name="tgl"></label><label class="isian">Lewat mana<input type="text" name="lewat" list="lewat-mana" autocomplete="off"></label><label class="isian">Tautan lowongan<input type="url" name="tautan" placeholder="https://"></label><label class="isian">Langkah berikutnya<input type="text" name="lanjut" placeholder="Interview dengan HR"></label><label class="isian">Tanggalnya<input type="date" name="tglLanjut"></label></div>
<label class="isian" style="margin-top:16px">Catatan<textarea name="catatan" rows="3" style="min-height:80px" placeholder="Nama pewawancara, gaji yang ditawarkan, hal yang perlu disiapkan"></textarea></label>
<datalist id="lewat-mana">{''.join(f'<option value="{n}">' for n in ('Karirhub', 'Jobstreet', 'LinkedIn', 'KitaLulus', 'Glints', 'Email', 'WhatsApp', 'Datang langsung', 'Kenalan'))}</datalist>
<div class="baris" style="margin-top:20px"><button type="submit" class="tb isi">Simpan</button><button type="button" class="tb" id="batal">Batal</button><button type="button" class="tx-tb" id="hapus" style="margin-left:auto;color:var(--bahaya)" hidden>Hapus lamaran ini</button></div></form></dialog>
<section class="bagian bacaan"><h2>Kapan boleh menanyakan kabar?</h2><p>Kalau iklan tidak menyebut batas waktu, tunggu dua minggu setelah melamar atau satu minggu setelah interview. Kirim satu email singkat: sebut namamu, posisi, tanggal melamar, lalu tanyakan perkembangannya. Contoh kalimatnya ada di <a href="/cvku/panduan/contoh-email-lamaran-kerja/">panduan email lamaran</a>.</p></section>
</div></main>'''
    C.halaman('catatan-lamaran/', 'Catatan Lamaran Kerja: Lacak Status dan Jadwal Interview', 'Catat lamaran kerja yang sudah dikirim, statusnya, jadwal tes, dan interview. Ada pengingat, unduhan Excel, dan cadangan. Gratis, tersimpan di perangkatmu.', isi,
              aktif='/loker/catatan-lamaran/', skrip=['catatan.js'], jejak=[('Loker', '/loker/'), ('Catatan lamaran', '/loker/catatan-lamaran/')])


def siap():
    centang = '<svg class="sk-cek" viewBox="0 0 64 56" aria-hidden="true"><path d="M7 31c5 4 9 9 13 17C27 31 38 16 57 6"/></svg>'
    L = [('cv', 'CV dan berkas', 'Satu CV rapi satu halaman, surat lamaran, dan pas foto.', [('/cvku/buat-cv/', 'Buat CV'), ('/cvku/cek-cv-ats/', 'Cek CV terhadap iklan'), ('/cvku/surat-lamaran/', 'Surat lamaran'), ('/pasfotoku/', 'Pas foto')]),
         ('lamar', 'Cari dan lamar', 'Lamar lewat situs resminya, periksa iklan yang mencurigakan, lalu catat.', [('/loker/#cari', 'Cari di kotamu'), ('/loker/cek-loker-palsu/', 'Cek loker palsu'), ('/loker/rekrutmen-resmi/', 'Rekrutmen resmi'), ('/loker/catatan-lamaran/', 'Catatan lamaran')]),
         ('psikotes', 'Psikotes', 'Latihan harian sampai hari tes, sesuai pekerjaan yang dilamar.', [('/psikotesku/program-latihan/', 'Program latihan harian'), ('/psikotesku/psikotes-operator-pabrik/', 'Operator pabrik'), ('/psikotesku/psikotes-bank/', 'Bank'), ('/psikotesku/psikotes-kasir-pramuniaga/', 'Kasir'), ('/psikotesku/psikotes-admin/', 'Admin'), ('/psikotesku/tes-akhlak-bumn/', 'BUMN')]),
         ('interview', 'Interview', 'Susun perkenalan diri, siapkan tiga cerita, lalu latihan menjawab dengan suara.', [('/loker/latihan-interview/', 'Latihan interview'), ('/loker/perkenalan-diri/', 'Perkenalan diri'), ('/loker/latihan-interview/pertanyaan-umum/', 'Pertanyaan umum')]),
         ('hari', 'Hari tes atau interview', 'Centang malam sebelumnya supaya paginya tinggal berangkat.', [])]
    cek = ['KTP, kartu tes, dan map berkas', 'Alat tulis: dua pulpen, pensil, penghapus', 'Rute dan jam berangkat, lebih awal 30 menit', 'Pakaian sudah disetrika', 'Nama dan nomor orang yang dihubungi', 'HP terisi penuh, alarm terpasang']
    baris = ''.join(f'''<li id="sk-{k}" data-langkah="{k}"><span class="sk-no">{i}</span><div><h2>{n}</h2><p class="sk-ket">{t}</p>{'<ul class="sk-senarai">' + ''.join(f'<li><label><input type="checkbox" data-cek="{j}"> <span>{c}</span></label></li>' for j, c in enumerate(cek)) + '</ul>' if k == 'hari' else ''}{'<p class="sk-tautan">' + ''.join(f'<a href="{u}">{l}</a>' for u, l in T) + '</p>' if T else ''}</div><p class="sk-tanda"><span>Belum</span>{centang}</p></li>''' for i, (k, n, t, T) in enumerate(L, 1))
    fq = [('Mulai dari mana kalau belum pernah kerja?', 'Dari CV. Isi pendidikan, praktik kerja, organisasi, dan keahlian yang benar-benar bisa kamu lakukan. Setelah itu lamar yang syaratnya cocok, bukan sebanyak-banyaknya.'),
          ('Berapa lama persiapan psikotes yang cukup?', 'Dua sampai tiga minggu dengan 15 menit sehari sudah membuatmu terbiasa. Kalau jadwalnya mendadak, <a href="/psikotesku/program-latihan/">program latihan</a> otomatis dipadatkan.'),
          ('Apakah urutannya harus begini?', 'Tidak. Ini urutan yang paling umum. Kalau sudah dipanggil interview, langsung buka langkah keempat.'),
          ('Dari mana halaman ini tahu kemajuanku?', 'Dari data yang tersimpan di perangkatmu saat memakai CVku, catatan lamaran, Psikotesku, dan latihan interview. Tidak ada yang dikirim ke server.')]
    isi = f'''<main id="isi"><div class="lebar">{remah([('Loker', '/loker/'), ('Siap kerja', '')])}
<header class="sk-atas"><h1>Siap kerja, langkah demi langkah</h1><p class="sk-kalimat" id="sk-kini" aria-live="polite">Langkahmu berikutnya: <mark>buat CV</mark></p><p class="baris"><a class="tb isi" id="sk-buka" href="/cvku/buat-cv/">Buka pembuat CV</a><span id="sk-alasan">Lima langkah dari CV sampai hari interview. Kemajuanmu terisi sendiri.</span></p></header>
<section id="sk-jadwal" class="sk-jadwal" hidden aria-labelledby="skj"><h2 id="skj">Jadwal terdekat</h2><ul></ul></section>
<ol class="sk-jalur">{baris}</ol>
<section class="bagian bacaan"><h2>Setelah diterima</h2><p>Minta tawaran tertulis yang menyebut gaji, tunjangan, masa percobaan, dan jam kerja. Hitung dulu yang benar-benar masuk ke rekeningmu lewat <a href="/hitungku/kalkulator-gaji-bersih.html">kalkulator gaji bersih</a>. Masih bekerja di tempat lain? Kirim <a href="/suratku/surat-pengunduran-diri/">surat pengunduran diri</a> sesuai masa pemberitahuan di kontrakmu.</p></section>
<section class="bagian bacaan"><h2>Pertanyaan umum</h2>{tanya(fq)}</section>
</div></main>'''
    C.halaman('siap-kerja/', 'Siap Kerja: Langkah Melamar dari CV sampai Interview', 'Lima langkah melamar kerja: buat CV, cari lowongan, latihan psikotes harian, latihan interview, dan daftar periksa hari-H. Kemajuanmu terisi sendiri. Gratis.', isi,
              aktif='/loker/siap-kerja/', skrip=['siap.js'], jejak=[('Loker', '/loker/'), ('Siap kerja', '/loker/siap-kerja/')], ld=[ld_tanya(fq)])


def latihan():
    IV.buat(C, dict(ik=ik, tanya=tanya, ld_tanya=ld_tanya, remah=remah, P=P, BARU=BARU))


def main():
    C.tambah('salin.js', '/* tombol salin memakai cabang.js */\n')
    beranda()
    for p in D['provinsi']:
        daerah(p)
    for x in P:
        posisi(x)
    rekrutmen()
    cek()
    catatan()
    siap()
    latihan()
    C.selesai()


if __name__ == '__main__':
    main()
