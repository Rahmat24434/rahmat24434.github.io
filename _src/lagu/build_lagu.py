#!/usr/bin/env python3
"""Pembangun Lagu Gratis (https://urusanku.id/lagu/). Pakai: python3 -B _src/lagu/build_lagu.py
Lagunya diputar dan diunduh langsung dari Internet Archive dan Wikimedia Commons; di sini hanya katalog dan pemutarnya."""
import hashlib
import io
import json
import os
import re
import sys
from urllib.parse import quote, quote_plus

sys.dont_write_bytecode = True
SINI = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [SINI, os.path.dirname(SINI)]
import data as D  # noqa: E402
from cabang import DASAR, Cabang, e, ik, ld_tanya, lucide, remah, slug, tanya  # noqa: E402

HURUF = '/home/claude/alat-libs-lagu/node_modules/@fontsource/{0}/files/{0}-latin-{1}-normal.woff2'
HURUF_L = '/home/claude/alat-libs/node_modules/@fontsource/{0}/files/{0}-latin-{1}-normal.woff2'
PUNGGUNG = {'Shrikhand': ('shrikhand', 400), 'Yellowtail': ('yellowtail', 400), 'Titan': ('titan-one', 400), 'Bungee': ('bungee', 400), 'Audiowide': ('audiowide', 400), 'Anton': ('anton', 400), 'MetalMania': ('metal-mania', 400),
            'SpecialElite': ('special-elite', 400), 'Limelight': ('limelight', 400), 'Abril': ('abril-fatface', 400), 'Chango': ('chango', 400), 'Rye': ('rye', 400), 'AlfaSlab': ('alfa-slab-one', 400), 'Playfair': ('playfair-display', 700),
            'Lobster': ('lobster', 400), 'UnicaOne': ('unica-one', 400), 'Righteous': ('righteous', 400), 'Monoton': ('monoton', 400), 'RubikMono': ('rubik-mono-one', 400), 'Fredoka': ('fredoka', 600), 'Pacifico': ('pacifico', 400), 'Cinzel': ('cinzel', 700), 'Marker': ('permanent-marker', 400), 'Messiri': ('el-messiri', 700)}
# ukuran huruf di punggung kaset supaya semua nama muat dan tampak seimbang
UKUR = {'RubikMono': 1.18, 'Bungee': 1.42, 'Monoton': 1.42, 'Chango': 1.28, 'Audiowide': 1.12, 'AlfaSlab': 1.2, 'Rye': 1.15, 'UnicaOne': 1.6, 'Yellowtail': 1.9, 'Pacifico': 1.4, 'Limelight': 1.6, 'MetalMania': 1.75, 'Fredoka': 1.5, 'Cinzel': 1.4, 'Marker': 1.4, 'Messiri': 1.6}

C = Cabang('lagu', 'Lagu Gratis', [('/lagu/', 'Cari lagu'), ('/lagu/indonesia/', 'Musisi Indonesia'), ('/lagu/daerah/', 'Lagu daerah'), ('/lagu/backsound/', 'Backsound'), ('/lagu/simpanan/', 'Simpanan')], '#b0124f', '#241d2d',
           'Lagunya diputar dan diunduh langsung dari <a href="https://archive.org/details/netlabels" rel="noopener">Internet Archive</a> dan <a href="https://commons.wikimedia.org/" rel="noopener">Wikimedia Commons</a>. Hak ciptanya tetap milik musisinya, dan syarat pemakaiannya tertulis di tiap lagu.',
           huruf=['/lagu/aset/rubik-latin-wght-normal.woff2'], tanggal='2026-12-28', desk='Cari, dengarkan, dan unduh lagu yang memang dibagikan gratis oleh musisinya.')


def potong_huruf():
    """Tiap huruf punggung kaset dipotong jadi hanya huruf yang dipakai (2 sampai 5 KB)."""
    from fontTools import subset
    css = ''
    for j, nama, judul, h in [x[:4] for x in D.GENRE] + [(j, n, '', h) for j, n, h, *_ in D.RAK_LAIN]:
        f, w = PUNGGUNG[h]
        p = HURUF.format(f, w)
        p = p if os.path.exists(p) else HURUF_L.format(f, w)
        o = subset.Options(flavor='woff2', layout_features=['kern', 'liga'], hinting=False, desubroutinize=True)
        t = subset.load_font(p, o)
        s = subset.Subsetter(o)
        s.populate(text=nama + judul)
        s.subset(t)
        b = io.BytesIO()
        t.flavor = 'woff2'
        t.save(b)
        n = f'p-{j}.woff2'
        C.tambah(n, b.getvalue())
        css += f"@font-face{{font-family:P{h};src:url({n}) format('woff2');font-display:swap}}\n"
    return css


def wc(f):
    n = f.replace(' ', '_')
    h = hashlib.md5(n.encode()).hexdigest()
    b = f'{h[0]}/{h[:2]}/{quote(n)}'
    return 'https://upload.wikimedia.org/wikipedia/commons/' + (b if n.lower().endswith('.mp3') else f'transcoded/{b}/{quote(n)}.mp3')


def menit(d):
    return f'{d // 60}:{d % 60:02d}' if d < 3600 else f'{d // 3600}:{d % 3600 // 60:02d}:{d % 60:02d}'


def iso(d):
    return f'PT{d // 60}M{d % 60}S'


def lagu(x):  # susunan yang dibaca lagu.js: berkas, judul, artis, detik, lisensi, alamat, keterangan
    f, j, a, d, l, k = x
    return [f, j, a, d, l, wc(f), k]


def baris(x):
    f, j, a, d, l, u, k = x
    q = lambda t: e(t, quote=True)
    return (f'<li class="bl" data-i="wc/{q(f)}"><button type="button" class="pt" data-a="putar" aria-label="Putar {q(j)}">{ik("play")}</button><span class="jd"><b>{e(j)}</b><i>{e(k or a)}</i></span><span class="wk">{menit(d) if d else ""}</span>'
            f'<span class="tmb"><button type="button" class="ib hati" data-a="simpan" aria-pressed="false" aria-label="Simpan {q(j)}">{ik("heart")}</button><button type="button" class="un" data-a="unduh" aria-label="Unduh {q(j)}">{ik("download")}<span>Unduh</span></button>'
            f'<button type="button" class="ib" data-a="info" aria-label="Lisensi dan bagikan {q(j)}">{ik("ellipsis")}</button></span></li>')


def daftar(L):
    return f'<section class="rl"><ol class="dl">{"".join(baris(x) for x in L)}</ol></section>'


def konfig(**k):
    return '<script type="application/json" id="konfig">' + json.dumps(k, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + '</script>'


def warna(g):
    return f'--k:{g[4]};--t:{g[5]};--h:P{g[3]},var(--ui)'


def rak(kini=''):
    return '<ul class="rak">' + ''.join(f'<li><a href="/lagu/{g[0]}/" style="{warna(g)}"{" aria-current=page" if g[0] == kini else ""}><b style="font-size:{UKUR.get(g[3], 1.5)}rem">{e(g[1])}</b></a></li>' for g in D.GENRE + [(j, n, '', h, w, t) for j, n, h, w, t in D.RAK_LAIN]) + '</ul>'


def suasana(kini=''):
    return '<ul class="suasana">' + ''.join(f'<li><a href="/lagu/backsound/{s[0]}/">{ik(s[2])}<b>{s[1]}</b><span>{s[5]}</span></a></li>' for s in D.SUASANA if s[0] != kini) + '</ul>'


def kartu_album(x):
    return (f'<li><a href="/lagu/indonesia/{x["jalur"]}/"><span class="kv"><span aria-hidden="true">{e(x["j"])}</span><img src="https://archive.org/services/img/{x["id"]}" alt="" width="180" height="180" loading="lazy" decoding="async"></span>'
            f'<b>{e(x["j"])}<i>{e(x["a"])}</i></b></a></li>')


GIGI = lambda x, y, r: f'<g class="gigi"><circle cx="{x}" cy="{y}" r="{r}" fill="#f4f1f8"/><g stroke="#2b2433" stroke-width="{r / 3.4:.1f}" stroke-linecap="round">' + ''.join(f'<path d="M{x + r * .55 * c:.1f} {y + r * .55 * s:.1f}L{x + r * .95 * c:.1f} {y + r * .95 * s:.1f}"/>' for c, s in ((1, 0), (.5, .866), (-.5, .866), (-1, 0), (-.5, -.866), (.5, -.866))) + '</g></g>'
JENDELA = ('<div class="jendela" aria-hidden="true"><svg viewBox="0 0 420 84" data-pita="1.35"><rect x="20" y="4" width="380" height="76" rx="38" fill="#1a1520"/><clipPath id="jb"><rect x="20" y="4" width="380" height="76" rx="38"/></clipPath>'
           '<g clip-path="url(#jb)" fill="#6b4431"><circle class="gulungan" cx="104" cy="42" r="39"/><circle class="gulungan" cx="316" cy="42" r="17.500"/></g>' + GIGI(104, 42, 16) + GIGI(316, 42, 16) +
           '<g stroke="#8d839b" stroke-width="2">' + ''.join(f'<path d="M{x} 30v{12 if i % 2 else 20}"/>' for i, x in enumerate(range(174, 254, 12))) + '</g></svg></div>')


def kotak_cari():
    return f'<form class="cari-l" id="fc" role="search" action="/lagu/"><input type="search" name="q" id="q" placeholder="Judul atau suasana" aria-label="Cari lagu" autocomplete="off" enterkeyhint="search"><button>{ik("search")}Cari</button></form>'


SARING = '<label>Pemakaian <select id="sr"><option value="">Semua lagu</option><option value="konten">Boleh untuk konten</option><option value="jualan">Boleh untuk konten dan jualan</option></select></label>'
URUT = '<label>Urutkan <select id="ur"><option value="downloads desc">Paling sering diunduh</option><option value="publicdate desc">Terbaru</option><option value="random">Acak</option></select></label>'
RESMI = f'''<div class="resmi"><h2>Mencari lagu yang sedang ramai?</h2><p>Lagu yang diputar di radio dan TikTok umumnya tidak dibagikan gratis oleh pemiliknya, jadi tidak ada di sini. Tulis judulnya untuk membukanya di layanan resmi.</p>
<label class="isian">Judul atau nama penyanyi<input type="text" id="resmi-q" placeholder="Misalnya judul lagu yang sedang kamu suka" autocomplete="off"></label><div class="baris" id="resmi-t"></div></div>'''
CARA = '''<ol class="langkah"><li><b>Ketik yang kamu cari.</b> Bisa judul, nama musisi, genre, atau suasana seperti “sedih” dan “buat belajar”.</li><li><b>Dengarkan dulu.</b> Ketuk tombol putar. Lagu berikutnya menyusul sendiri.</li><li><b>Ketuk Unduh.</b> Berkas MP3 tersimpan di folder Unduhan (Download), lengkap dengan judul dan nama musisinya.</li></ol>'''
T_LEGAL = ('Apakah mengunduh lagu di sini sah?', 'Ya. Semua lagunya dilepas musisinya dengan lisensi Creative Commons, atau sudah menjadi domain publik. Artinya pemiliknya memang mengizinkan kamu mendengarkan, mengunduh, dan membagikannya.')
T_KONTEN = ('Boleh dipakai untuk video YouTube, TikTok, atau jualan?', 'Lihat tanda di tiap lagu. “Boleh untuk konten dan jualan” berarti aman untuk video bermonetisasi asal kreditnya ditulis. “Boleh untuk konten tanpa jualan” hanya untuk video yang tidak menghasilkan uang. “Untuk didengar dan dibagikan” berarti jangan dijadikan latar video.')
T_KREDIT = ('Bagaimana cara menulis kreditnya?', 'Ketuk titik tiga di samping lagu, lalu Salin kredit. Tempelkan di keterangan video atau di halaman terakhir presentasi.')
T_KLAIM = ('Kenapa videoku tetap kena klaim hak cipta?', 'Sebagian musisi mendaftarkan lagunya ke sistem otomatis YouTube. Simpan tautan halaman asli lagunya, lalu ajukan sanggahan dengan menyebut lisensinya.')
TANYA = [T_LEGAL,
         ('Kenapa lagu penyanyi terkenal tidak ada?', 'Lagu mereka tidak dilepas gratis. Mengunduhnya dari situs tidak resmi melanggar hak cipta, dan situs seperti itu sering menyisipkan iklan jebakan atau berkas APK. Dengarkan lewat layanan resmi yang tautannya ada di atas.'),
         T_KONTEN, T_KREDIT,
         ('Di mana hasil unduhannya?', 'Di Android ada di aplikasi File atau Files, folder Download. Di iPhone ada di aplikasi File, folder Unduhan. Di laptop ada di folder Downloads.'),
         ('Bisa dijadikan nada dering?', 'Bisa untuk HP-mu sendiri. Unduh lagunya, lalu pilih dari pengaturan suara di HP. Kalau mau bagian tertentu saja, potong dulu di aplikasi pemotong suara.')]


def rangkai_ld(nama, L, url):
    return {'@type': 'MusicPlaylist', 'name': nama, 'url': url, 'numTracks': len(L), 'track': [{'@type': 'MusicRecording', 'name': x[1], 'byArtist': {'@type': 'MusicGroup', 'name': x[2]}, **({'duration': iso(x[3])} if x[3] else {})} for x in L]}


def beranda(album):
    contoh = [('lofi buat belajar', 'lofi'), ('piano sedih', ''), ('akustik santai', ''), ('Indonesia Raya', 'indonesia-raya'), ('Ampar-Ampar Pisang', ''), ('musik pernikahan', ''), ('Frau', '')]
    ch = ''.join(f'<li><a href="/lagu/{b + "/" if b else "?q=" + quote_plus(a)}">{a}</a></li>' for a, b in contoh)
    pilih = [x for x in album if x['jalur'].split('-')[0] in ('frau', 'silampukau', 'white', 'bangkutaman', 'bottlesmoker', 'semakbelukar', 'senyawa', 'sigmun', 'rani', 'asep', 'afternoon', 'the')][:12]
    isi = f'''<main id="isi"><div class="panggung"><div class="kaset"><div class="label"><h1>Unduh lagu gratis yang memang boleh diunduh</h1><p>Musisinya sendiri yang membagikan. Dengarkan dulu, lalu simpan MP3-nya tanpa daftar.</p>{kotak_cari()}{JENDELA}</div><div class="kaki-kaset"></div></div>
<ul class="contoh" aria-label="Contoh pencarian">{ch}</ul></div>
<div class="lebar"><section class="bagian" id="hasil" hidden><header><h2 id="judul-hasil">Hasil untuk “<span id="kata"></span>”</h2></header><div id="rak-cocok"></div><div class="saring" id="saring-hasil">{SARING}<p class="jml" id="jml" role="status"></p></div>
<div data-daftar><div class="daftar" id="lokal" style="margin-bottom:14px"></div><div class="daftar" id="hs"></div></div><div class="baris" style="margin-top:18px"><button type="button" class="tb" id="lagi" hidden>Tampilkan lebih banyak</button></div><div class="resmi" id="resmi-hasil" style="margin-top:34px"></div></section>
<section class="bagian" data-depan><header><h2>Pilih dari raknya</h2><p>Buka satu genre, lalu putar berurutan sambil bekerja.</p></header>{rak()}</section>
<section class="bagian" data-depan><header><h2>Musisi Indonesia yang membagikan albumnya</h2><p>Frau, Silampukau, White Shoes &amp; The Couples Company, Bottlesmoker, dan lainnya. Albumnya boleh diunduh utuh.</p></header><ul class="alb">{''.join(kartu_album(x) for x in pilih)}</ul><p style="margin:22px 0 0"><a class="tb" href="/lagu/indonesia/">Lihat semua {len(album)} album</a></p></section>
<section class="bagian" data-depan><header><h2>Dari Nusantara dan ruang konser</h2></header><ul class="tj"><li><a href="/lagu/indonesia-raya/">{ik('flag')}<b>Indonesia Raya</b><span>{len(D.RAYA)} versi: satu dan tiga stanza, dengan atau tanpa vokal.</span></a></li><li><a href="/lagu/daerah/">{ik('map')}<b>Lagu daerah</b><span>Dari Bungong Jeumpa sampai Yamko Rambe Yamko, plus iringan tanpa vokal.</span></a></li><li><a href="/lagu/gamelan/">{ik('bell')}<b>Gamelan dan karawitan</b><span>Ladrang, ketawang, jineman, dan rekaman Keraton Yogyakarta.</span></a></li><li><a href="/lagu/klasik/">{ik('piano')}<b>Musik klasik</b><span>{len(D.KLASIK)} karya terkenal, dari Für Elise sampai pengiring pengantin.</span></a></li></ul></section>
<section class="bagian" data-depan><header><h2>Backsound untuk videomu</h2><p>Dipilah menurut suasana, dan semuanya boleh dipakai di video yang menghasilkan uang.</p></header>{suasana()}</section>
<section class="bagian" data-depan>{RESMI}</section>
<section class="bagian" data-depan><header><h2>Cara mengunduhnya</h2></header>{CARA}</section>
<section class="bagian bacaan" data-depan><header><h2>Pertanyaan yang sering muncul</h2></header>{tanya(TANYA)}</section></div></main>'''
    C.halaman('', 'Download Lagu Gratis MP3 yang Sah, Bisa Dicari', 'Cari, dengarkan, dan unduh MP3 dari 290 ribu rilis berlisensi bebas: pop, akustik, lofi, piano, backsound, lagu daerah, dan album musisi Indonesia.', isi, aktif='/lagu/', skrip=('lagu.js',), data=konfig(jenis='depan'),
              ld=[ld_tanya(TANYA), {'@type': 'WebSite', 'name': 'Lagu Gratis Urusanku', 'url': DASAR + '/lagu/', 'potentialAction': {'@type': 'SearchAction', 'target': DASAR + '/lagu/?q={kata}', 'query-input': 'required name=kata'}}])


def tombol_putar(w='#hs'):
    return f'<button type="button" class="tb" data-a="putar-semua" data-w="{w}">{ik("play")}Putar semua</button>'


def genre(g):
    j, nama, judul, h, w, t, kueri, buka, cocok, kata = g
    jejak = [('Lagu Gratis', '/lagu/'), (nama, f'/lagu/{j}/')]
    nt = [lagu(x) for x in D.NATAL] if j == 'natal' else []
    khusus = f'<section class="bagian" style="margin-top:26px"><header><h2>Yang paling dikenal</h2></header>{daftar(nt)}</section>' if nt else ''
    isi = f'''<main id="isi"><div class="kepala" style="{warna(g)}"><div class="lebar">{remah(jejak)}<h1 style="font-family:var(--h);font-weight:400;letter-spacing:0">{judul}</h1><p>{buka} Cocok untuk {cocok}.</p><div class="baris">{tombol_putar()}</div></div></div>
<div class="lebar" data-daftar>{khusus}<div class="saring">{URUT}{SARING}<p class="jml" id="jml" role="status"></p></div><div class="daftar" id="hs"></div><div class="baris" style="margin-top:18px"><button type="button" class="tb" id="lagi" hidden>Tampilkan lebih banyak</button></div></div>
<div class="lebar"><section class="bagian"><header><h2>Cari yang lebih khusus</h2></header><ul class="contoh">{''.join(f'<li><a href="/lagu/?q={quote_plus(x)}">{x}</a></li>' for x in kata)}</ul></section>
<section class="bagian"><header><h2>Genre lain</h2></header>{rak(j)}</section>
<section class="bagian bacaan"><header><h2>Sebelum dipakai</h2></header>{tanya([T_LEGAL, T_KONTEN, T_KREDIT])}</section></div></main>'''
    jd = f'Download {judul} MP3, Boleh Diunduh' if 'gratis' in judul.lower() else f'{judul} Gratis, Bisa Diunduh MP3'
    C.halaman(j + '/', jd, f'Dengarkan dan unduh {judul[0].lower() + judul[1:]} dari musisi yang mengizinkannya. {buka}'[:172], isi, jejak=jejak, skrip=('lagu.js',), data=konfig(jenis='rak', kueri=[kueri], lagu=nt))


def backsound():
    jejak = [('Lagu Gratis', '/lagu/'), ('Backsound', '/lagu/backsound/')]
    T = [('Apakah backsound ini bebas hak cipta?', 'Hak ciptanya tetap milik musisinya, tetapi mereka mengizinkan siapa saja memakainya, termasuk untuk video bermonetisasi. Syaratnya kredit ditulis di keterangan video. Untuk lagu domain publik, kredit tidak wajib.'), T_KREDIT, T_KLAIM,
         ('Bolehkah lagunya dipotong atau dikecilkan suaranya?', 'Boleh. Semua lagu di halaman backsound berlisensi CC BY, CC BY-SA, atau domain publik, jadi boleh dipotong dan dicampur dengan suaramu. Khusus CC BY-SA, videonya juga perlu dibagikan dengan lisensi yang sama.')]
    isi = f'''<main id="isi"><div class="kepala"><div class="lebar">{remah(jejak)}<h1>Backsound gratis untuk video</h1><p>Pilih suasananya. Semua lagunya boleh dipakai di YouTube, TikTok, Reels, video sekolah, dan video jualan asal kreditnya ditulis.</p></div></div>
<div class="lebar"><section class="bagian" style="margin-top:30px">{suasana()}</section>
<section class="bagian"><header><h2>Cara memakainya</h2></header><ol class="langkah"><li><b>Unduh lagunya.</b> Dengarkan dulu sampai bagian yang cocok dengan videomu.</li><li><b>Salin kreditnya.</b> Ketuk titik tiga di samping lagu, lalu Salin kredit.</li><li><b>Pasang di video.</b> Kecilkan musik sampai sekitar seperlima volume suara orang bicara, lalu tempel kredit di keterangan.</li></ol></section>
<section class="bagian"><header><h2>Lanjut mengedit</h2></header><ul class="tj"><li><a href="/alatku/edit-video.html">{ik('clapperboard')}<b>Editor video</b><span>Potong klip, tambah teks, efek, dan musik di browser.</span></a></li><li><a href="/alatku/tambah-musik-video.html">{ik('music')}<b>Tambah musik ke video</b><span>Pasang satu lagu di satu video, tanpa menu yang ramai.</span></a></li><li><a href="/alatku/efek-suara.html">{ik('volume-2')}<b>Efek suara</b><span>Pop, whoosh, ding, dan ratusan bunyi pendek lain.</span></a></li><li><a href="/alatku/musik-latar.html">{ik('audio-lines')}<b>Musik latar buatan sendiri</b><span>Dibuat otomatis sepanjang videomu, tanpa kredit.</span></a></li></ul></section>
<section class="bagian bacaan"><header><h2>Tentang hak ciptanya</h2></header>{tanya(T)}</section></div></main>'''
    C.halaman('backsound/', 'Backsound No Copyright Gratis untuk Video dan Konten', 'Unduh backsound ceria, sedih, sinematik, semangat, dan santai untuk YouTube, TikTok, dan video jualan. Boleh dimonetisasi asal kreditnya ditulis.', isi, aktif='/lagu/backsound/', jejak=jejak, ld=[ld_tanya(T)], skrip=('lagu.js',), data=konfig(jenis='teks'))
    for s in D.SUASANA:
        j, nama, ikon, kueri, untuk, ket = s
        jj = jejak + [(nama, f'/lagu/backsound/{j}/')]
        kc = nama.lower()
        isi = f'''<main id="isi"><div class="kepala"><div class="lebar">{remah(jj)}<h1>Backsound {kc}</h1><p>{ket} Biasa dipakai untuk {untuk}. Boleh dipakai di video yang menghasilkan uang asal kreditnya ditulis.</p><div class="baris">{tombol_putar()}</div></div></div>
<div class="lebar"><div data-daftar><div class="saring">{URUT}<p class="jml" id="jml" role="status"></p></div><div class="daftar" id="hs"></div><div class="baris" style="margin-top:18px"><button type="button" class="tb" id="lagi" hidden>Tampilkan lebih banyak</button></div></div>
<section class="bagian"><header><h2>Suasana lain</h2></header>{suasana(j)}</section><section class="bagian bacaan"><header><h2>Sebelum dipakai</h2></header>{tanya([T[0], T_KREDIT, T_KLAIM])}</section></div></main>'''
        C.halaman(f'backsound/{j}/', f'Backsound {nama} No Copyright, Unduh MP3 Gratis', f'Kumpulan backsound {kc} untuk {untuk}. {ket} Unduh MP3 gratis, boleh dimonetisasi asal kreditnya ditulis.'[:172], isi, aktif='/lagu/backsound/', jejak=jj, skrip=('lagu.js',), data=konfig(jenis='rak', kueri=[kueri], saring='jualan'))


def indonesia(album):
    jejak = [('Lagu Gratis', '/lagu/'), ('Musisi Indonesia', '/lagu/indonesia/')]
    n = sum(len(x['lagu']) for x in album)
    T = [('Kenapa musisinya membagikan gratis?', 'Sejak 2007 banyak musisi mandiri Indonesia merilis lewat netlabel seperti Yes No Wave Music, Hujan! Rekords, dan Inmyroom Records. Karyanya dilepas dengan lisensi Creative Commons supaya mudah menyebar.'), T_KONTEN,
         ('Bagaimana cara mendukung musisinya?', 'Datang ke konsernya, beli rilisan fisik atau kausnya, dan sebut namanya saat kamu membagikan lagunya.')]
    bag = ''.join(f'<section class="bagian"><header><h2>{nm}</h2></header><ul class="alb">{"".join(kartu_album(x) for x in album if x["g"] == g)}</ul></section>' for g, nm in D.KEL_ALBUM)
    isi = f'''<main id="isi"><div class="kepala"><div class="lebar">{remah(jejak)}<h1>Album gratis dari musisi Indonesia</h1><p>{len(album)} rilis dan {n} lagu yang dibagikan sendiri oleh musisi atau labelnya. Buka sampulnya untuk mendengarkan dan mengunduh.</p></div></div><div class="lebar">{bag}
<section class="bagian bacaan"><header><h2>Tentang rilisan ini</h2></header>{tanya(T)}</section></div></main>'''
    C.halaman('indonesia/', 'Download Album Musisi Indonesia Gratis dan Legal', f'{len(album)} album dan {n} lagu gratis dari Frau, Silampukau, White Shoes, Bottlesmoker, Senyawa, Bangkutaman, dan musisi Indonesia lain yang membagikan karyanya.', isi, aktif='/lagu/indonesia/', jejak=jejak, ld=[ld_tanya(T)], skrip=('lagu.js',), data=konfig(jenis='teks'))
    for i, x in enumerate(album):
        jj = jejak + [(x['j'], f'/lagu/indonesia/{x["jalur"]}/')]
        lain = [y for y in album if y is not x and y['g'] == x['g']][:6] or [y for y in album if y is not x][:6]
        teks = ''.join(f'<li class="bl"><span class="pt" aria-hidden="true">{ik("play")}</span><span class="jd"><b>{e(a)}</b><i>{e(x["a"])}</i></span><span class="wk">{menit(d)}</span></li>' for a, d in x['lagu'])
        th = f', {x["t"]}' if x['t'] else ''
        isi = f'''<main id="isi"><div class="kepala"><div class="lebar">{remah(jj)}<div class="sampul-b"><div class="kv"><img src="https://archive.org/services/img/{x['id']}" alt="Sampul {e(x['j'])}" width="250" height="250"></div><div><h1>{e(x['j'])}</h1><p>{e(x['a'])}{th}. {x['k']}.</p><div class="baris">{tombol_putar('#album')}</div></div></div></div></div>
<div class="lebar"><div data-daftar data-tunggal id="album" class="daftar" style="margin-top:26px"><section class="rl tunggu" data-r="{x['id']}" data-semua><header><span class="sm"></span><div><h3>{e(x['j'])}</h3><p>{len(x['lagu'])} lagu</p></div></header><ol class="dl">{teks}</ol></section></div>
<section class="bagian"><header><h2>Dengarkan juga</h2></header><ul class="alb">{''.join(kartu_album(y) for y in lain)}</ul><p style="margin:22px 0 0"><a class="tb" href="/lagu/indonesia/">Semua album Indonesia</a></p></section></div></main>'''
        al = {'@type': 'MusicAlbum', 'name': x['j'], 'byArtist': {'@type': 'MusicGroup', 'name': x['a']}, 'numTracks': len(x['lagu']), 'url': f'{DASAR}/lagu/indonesia/{x["jalur"]}/', 'image': f'https://archive.org/services/img/{x["id"]}', **({'datePublished': x['t']} if x['t'] else {}),
              'track': [{'@type': 'MusicRecording', 'name': a, 'duration': iso(d)} for a, d in x['lagu']]}
        jd = f'{x["j"]} - {x["a"]}: Unduh MP3 Gratis'
        jd = jd if len(jd) <= 70 else f'{x["j"]} - {x["a"]}'[:67].rstrip(' -,') + '...' if len(f'{x["j"]} - {x["a"]}') > 70 else f'{x["j"]} - {x["a"]}'
        ds = f'Dengarkan dan unduh {x["j"]} dari {x["a"]}: ' + ', '.join(a for a, _ in x['lagu'][:4]) + (', dan lainnya' if len(x['lagu']) > 4 else '') + '. Dibagikan gratis oleh musisinya.'
        ds = ds if len(ds) <= 172 else f'Dengarkan dan unduh {len(x["lagu"])} lagu dari {x["j"]} oleh {x["a"]}. {x["k"]}. Dibagikan gratis dan legal oleh musisinya.'[:172]
        C.halaman(f'indonesia/{x["jalur"]}/', jd, ds, isi, aktif='/lagu/indonesia/', jejak=jj, ld=[al], skrip=('lagu.js',), data=konfig(jenis='album', album=[{k: x[k] for k in ('id', 'j', 'a', 't', 'l')}]))


def statis(j, judul_h, buka, bagian, judul, desk, tambahan='', T=None, menu=''):
    """Halaman dengan lagu yang sudah tertulis: [(judul bagian, keterangan, [lagu])]."""
    jejak = [('Lagu Gratis', '/lagu/'), (judul_h, f'/lagu/{j}/')]
    semua = [x for _, _, L in bagian for x in L]
    isi_b = ''.join(f'<section class="bagian"{" style=margin-top:28px" if i == 0 else ""}><header><h2>{h}</h2>{f"<p>{k}</p>" if k else ""}</header>{daftar(L)}</section>' for i, (h, k, L) in enumerate(bagian))
    isi = f'''<main id="isi"><div class="kepala"><div class="lebar">{remah(jejak)}<h1>{judul_h}</h1><p>{buka}</p><div class="baris">{tombol_putar('#semua')}<button type="button" class="tb lis" data-a="unduh-semua-w" data-w="#semua">{ik('download')}<span>Unduh {len(semua)} lagu</span></button></div></div></div>
<div class="lebar"><div data-daftar id="semua">{isi_b}</div>{tambahan}{f'<section class="bagian bacaan"><header><h2>Yang sering ditanyakan</h2></header>{tanya(T)}</section>' if T else ''}</div></main>'''
    C.halaman(j + '/', judul, desk, isi, aktif=menu, jejak=jejak, ld=[rangkai_ld(judul_h, semua, f'{DASAR}/lagu/{j}/')] + ([ld_tanya(T)] if T else []), skrip=('lagu.js',), data=konfig(jenis='teks', lagu=semua))


def nusantara():
    raya = [lagu(x[:4] + ('raya',) + x[5:]) for x in D.RAYA]
    T = [('Kapan memakai satu stanza dan tiga stanza?', 'Keduanya sah. Upacara harian biasanya memakai stanza pertama. Versi tiga stanza dipakai di banyak acara resmi. Bila dinyanyikan lengkap, bait ketiga pada stanza kedua dan ketiga diulang satu kali (Pasal 61 UU 24/2009).'),
         ('Bagaimana sikap saat lagu diputar?', 'Setiap orang yang hadir wajib berdiri tegak dengan sikap hormat (Pasal 62 UU 24/2009).'),
         ('Bolehkah dipakai di video?', 'Boleh untuk upacara, video kegiatan sekolah, dan dokumentasi. Undang-undang melarang pemakaian Lagu Kebangsaan untuk iklan dengan tujuan komersial (Pasal 64 UU 24/2009).'),
         ('Rekaman mana yang cocok untuk upacara?', 'Pakai “orkestra tanpa vokal” kalau peserta bernyanyi bersama, dan “orkestra dan vokal” kalau tidak ada paduan suara.')]
    statis('indonesia-raya', 'Lagu Indonesia Raya', 'Rekaman satu stanza dan tiga stanza untuk upacara, rapat, latihan paduan suara, dan pelajaran sejarah. Ciptaan W.R. Supratman, sudah menjadi domain publik.',
           [('Satu stanza', '', [x for x in raya if '1 stanza' in x[1]]), ('Tiga stanza', '', [x for x in raya if '3 stanza' in x[1]]), ('Versi lain dan rekaman lama', '', [x for x in raya if 'stanza' not in x[1]])],
           'Download Lagu Indonesia Raya MP3: 1 dan 3 Stanza, Instrumental', f'Unduh {len(raya)} versi Indonesia Raya: satu dan tiga stanza, orkestra, piano, dengan atau tanpa vokal, untuk upacara sekolah dan kantor.', T=T, menu='/lagu/daerah/')
    dr, bl, bi = ([lagu(x) for x in L] for L in (D.DAERAH, D.BALI, D.BALI_IRING))
    asal = '<section class="bagian"><header><h2>Asal tiap lagu</h2><p>Untuk tugas seni budaya.</p></header><div class="gulir"><table class="tb1"><thead><tr><th>Lagu</th><th>Asal</th></tr></thead><tbody>' + ''.join(f'<tr><td>{e(x[1])}</td><td>{e(x[6])}</td></tr>' for x in dr) + '</tbody></table></div></section>'
    lanjut = f'<section class="bagian"><header><h2>Masih tentang Nusantara</h2></header><ul class="tj"><li><a href="/lagu/gamelan/">{ik("bell")}<b>Gamelan dan karawitan</b><span>Gending Jawa dengan sinden dan rekaman keraton.</span></a></li><li><a href="/lagu/indonesia-raya/">{ik("flag")}<b>Indonesia Raya</b><span>Satu dan tiga stanza untuk upacara.</span></a></li><li><a href="/lagu/indonesia/">{ik("disc-3")}<b>Album musisi Indonesia</b><span>Dari folk sampai elektronik.</span></a></li><li><a href="/alatku/angklung-online.html">{ik("music")}<b>Main angklung</b><span>Mainkan lagunya sendiri di layar.</span></a></li></ul></section>'
    statis('daerah', 'Lagu daerah Indonesia', 'Rekaman lagu dari Aceh sampai Papua, ditambah sembilan tembang anak Bali yang punya versi iringan tanpa vokal untuk latihan menyanyi.',
           [('Dari Sabang sampai Merauke', 'Dibawakan Duoviotheo dalam proyek WikiDendang dan musisi setempat.', dr), ('Gending rare, tembang anak Bali', 'Dibawakan Anggabuana.', bl), ('Iringan tanpa vokal', 'Untuk karaoke, lomba, dan pentas kelas.', bi)],
           'Download Lagu Daerah MP3 Gratis dari Aceh sampai Papua', 'Unduh lagu daerah: Bungong Jeumpa, Ampar-Ampar Pisang, Soleram, Yamko Rambe Yamko, Janger, dan tembang anak Bali lengkap dengan iringan tanpa vokal.', asal + lanjut, menu='/lagu/daerah/')
    T = [('Apa beda slendro dan pelog?', 'Keduanya nama laras atau tangga nada gamelan. Slendro punya lima nada dengan jarak yang hampir rata. Pelog punya tujuh nada dengan jarak yang tidak sama, dan biasanya dimainkan lima nada saja dalam satu gending.'),
         ('Apa arti ladrang, ketawang, dan jineman?', 'Ladrang dan ketawang adalah bentuk gending menurut panjang satu gongannya: ladrang 32 ketukan balungan, ketawang 16. Jineman adalah gending pendek yang menonjolkan suara sinden.'),
         ('Boleh dipakai untuk pentas atau video?', 'Boleh asal kreditnya ditulis. Rekaman berlisensi CC BY-SA juga boleh dipakai untuk jualan, dan karya turunannya perlu berlisensi sama.')]
    statis('gamelan', 'Gamelan dan karawitan Jawa', 'Gending dengan sinden dan gerong, serta rekaman gamelan Keraton Yogyakarta. Untuk pentas tari, pernikahan adat, pelajaran seni, atau sekadar menemani malam.',
           [('Gending dan rekaman keraton', '', [lagu(x) for x in D.GAMELAN])],
           'Download Musik Gamelan Jawa MP3 Gratis', 'Unduh gending gamelan Jawa: Ladrang Wilujeng, Ketawang Subakastawa, Jineman Uler Kambang, dan rekaman Keraton Yogyakarta, lengkap dengan artinya.',
           f'<section class="bagian"><header><h2>Lanjut dari sini</h2></header><ul class="tj"><li><a href="/lagu/indonesia/{next(x["jalur"] for x in ALBUM if x["id"].startswith("AR113"))}/">{ik("disc-3")}<b>Gamelan Music of Central Java</b><span>Rekaman panjang keraton dan wayang kulit.</span></a></li><li><a href="/alatku/gamelan-online.html">{ik("bell")}<b>Main gamelan</b><span>Pukul saron dan bonang di layar.</span></a></li></ul></section>', T=T, menu='/lagu/daerah/')
    kl = lambda g: [lagu((f, j, k + (f', {p}' if p else ''), d, l, k)) for f, j, k, p, d, l, u, gg in D.KLASIK if gg == g]
    pakai = '<section class="bagian"><header><h2>Dipakai kapan</h2></header><div class="gulir"><table class="tb1"><thead><tr><th>Karya</th><th>Komponis</th><th>Cocok untuk</th></tr></thead><tbody>' + ''.join(f'<tr><td>{e(x[1])}</td><td>{e(x[2])}</td><td>{e(x[6])}</td></tr>' for x in D.KLASIK) + '</tbody></table></div></section>'
    statis('klasik', 'Musik klasik terkenal', 'Karya yang sering kamu dengar di film, iklan, dan pernikahan, tetapi jarang disebut judulnya. Komponisnya sudah lama wafat dan rekamannya berlisensi bebas.',
           [(n, '', kl(g)) for g, n in D.KEL_KLASIK], 'Download Musik Klasik MP3 Gratis: Mozart, Beethoven, Bach', f'{len(D.KLASIK)} musik klasik terkenal untuk belajar, tidur bayi, wisuda, dan pernikahan: Für Elise, Canon in D, Clair de Lune, Four Seasons, dan Wedding March.', pakai,
           T=[('Apakah musik klasik bebas hak cipta?', 'Lagunya iya, karena komponisnya sudah lama wafat. Rekamannya belum tentu. Rekaman di halaman ini dipilih yang berlisensi Creative Commons atau domain publik.'), ('Yang cocok untuk pengantin masuk dan keluar?', 'Bridal Chorus karya Wagner atau Canon in D untuk masuk, dan Wedding March karya Mendelssohn untuk keluar.'), T_KREDIT])


def simpanan():
    isi = f'''<main id="isi"><div class="lebar">{remah([('Lagu Gratis', '/lagu/'), ('Simpanan', '')])}<div class="pembuka"><h1>Lagu yang kamu simpan</h1><p>Tersimpan di perangkat ini. Putar berurutan, unduh, atau salin semua kreditnya sekaligus.</p></div>
<div class="baris" id="alat-s" hidden style="margin-bottom:18px"><button type="button" class="tb isi" data-a="putar-semua" data-w="#hs">{ik('play')}Putar semua</button><button type="button" class="tb" data-a="unduh-semua-w" data-w="#hs">{ik('download')}<span>Unduh semua</span></button><button type="button" class="tb" id="s-kredit">{ik('copy')}Salin semua kredit</button><p class="jml" id="jml" style="margin:0"></p></div>
<div id="hs" data-daftar></div></div></main>'''
    C.halaman('simpanan/', 'Lagu yang Disimpan', 'Daftar lagu gratis yang kamu simpan dari menu Lagu Gratis. Putar berurutan, unduh, atau salin kreditnya. Tersimpan di perangkatmu sendiri.', isi, aktif='/lagu/simpanan/', skrip=('lagu.js',), peta=False, data=konfig(jenis='simpanan'))


if __name__ == '__main__':
    ALBUM = D.album()
    for x in ALBUM:
        x['jalur'] = slug((x['a'] if slug(x['a']) not in slug(x['j']) else '') + ' ' + x['j'])[:60].strip('-')
    assert len({x['jalur'] for x in ALBUM}) == len(ALBUM)
    C.berkas['lagu.css'] = (C.berkas['lagu.css'].decode() + potong_huruf()).encode()
    C.tambah('lagu.css', C.berkas['lagu.css'])
    ket = lambda x: lagu(x) + ['']
    semua_wc = {}
    for L, tag in ((D.RAYA, 'lagu kebangsaan upacara'), (D.DAERAH, 'lagu daerah tradisional'), (D.BALI, 'gending rare anak bali daerah'), (D.BALI_IRING, 'gending rare bali karaoke minus one'), (D.GAMELAN, 'gamelan jawa karawitan'), (D.NATAL, 'natal')):
        for x in L:
            y = lagu(x)
            if L is D.RAYA:
                y[4] = 'raya'
            semua_wc.setdefault(x[0], y + [tag])
    for f, j, k, p, d, l, u, g in D.KLASIK:
        semua_wc.setdefault(f, lagu((f, j, k + (f', {p}' if p else ''), d, l, u)) + ['klasik ' + ('pernikahan pengantin wedding' if g == 'nikah' else '')])
    lokal = {'al': [{**{k: x[k] for k in ('id', 'j', 'a', 't', 'l', 'k')}, 'lagu': [a for a, _ in x['lagu']]} for x in ALBUM], 'wc': list(semua_wc.values())}
    C.tambah('lokal.json', json.dumps(lokal, ensure_ascii=False, separators=(',', ':')))
    halaman = [[f'/lagu/{g[0]}/', g[1], w] for g, w in ((g, [g[0].replace('-', ''), *g[0].split('-'), *re.findall(r'[a-z]+', g[1].lower())]) for g in D.GENRE)] + [[f'/lagu/backsound/{s[0]}/', 'Backsound ' + s[1].lower(), re.findall(r'[a-z]+', s[1].lower())] for s in D.SUASANA] + [
        ['/lagu/indonesia-raya/', 'Indonesia Raya', ['kebangsaan', 'upacara', 'raya', 'stanza', 'supratman']], ['/lagu/daerah/', 'Lagu daerah', ['daerah', 'nusantara', 'tradisional', 'bali', 'papua', 'aceh', 'banjar', 'maluku', 'sunda']], ['/lagu/gamelan/', 'Gamelan', ['gamelan', 'karawitan', 'jawa', 'gending', 'sinden', 'campursari']],
        ['/lagu/klasik/', 'Musik klasik', ['klasik', 'mozart', 'beethoven', 'bach', 'chopin', 'vivaldi', 'orkestra', 'pernikahan', 'pengantin', 'wedding', 'wisuda']], ['/lagu/indonesia/', 'Album musisi Indonesia', ['indonesia', 'indo', 'lokal']], ['/lagu/lofi/', 'Lo-fi', ['belajar', 'lofi', 'kerja']], ['/lagu/relaksasi/', 'Relaksasi dan tidur', ['tidur', 'bayi', 'yoga', 'meditasi', 'hujan']]]
    buang = {'dan', 'n', 'b', 'r', 'an'}
    gab = {}
    for u, n, w in halaman:
        gab.setdefault(u, [u, n, []])[2].extend(x for x in w if x not in buang and len(x) > 1)
    js = open(os.path.join(SINI, 'aset', 'lagu.js'), encoding='utf-8').read()
    nama_ik = 'play pause heart download ellipsis badge-check video headphones skip-back skip-forward repeat repeat-1 moon x check copy share-2 external-link'.split()
    js = js.replace('/*IKON*/{}', json.dumps({n: lucide(n) for n in nama_ik}, separators=(',', ':'))).replace('/*HALAMAN*/[]', json.dumps([[a, b, sorted(set(c))] for a, b, c in gab.values()], ensure_ascii=False, separators=(',', ':'))).replace("/*VLOKAL*/'1'", repr(C.v['lokal.json']))
    assert '/*IKON*/' not in js and '/*HALAMAN*/' not in js and '/*VLOKAL*/' not in js
    C.tambah('lagu.js', js)
    beranda(ALBUM)
    for g in D.GENRE:
        genre(g)
    backsound()
    indonesia(ALBUM)
    nusantara()
    simpanan()
    C.selesai()
