"""Buku teks Kurikulum Merdeka per kelas. Nomor buku diambil dari katalog resmi SIBI (buku.kemendikdasmen.go.id) pada 28 Desember 2026.
Format: nama: [jenjang]kelas[r]=nomor ... ; r = edisi revisi; A = SMA/MA, K = SMK/MAK, A+K = keduanya."""
import re

AG = '''Pendidikan Agama Islam dan Budi Pekerti: I=571 II=1132 III=2256 IV=596 V=1216 VI=2304 VII=625 VIII=1312 IX=2328 A+KX=656 A+KXI=1476 A+KXII=2454
Pendidikan Agama Kristen dan Budi Pekerti: I=577 II=1150 III=2039 IV=602 V=1234 VI=2310 VII=631 VIII=1336 IX=2102 A+KX=662 A+KXI=1458 A+KXII=2183
Pendidikan Agama Katolik dan Budi Pekerti: I=573 II=1138 III=2259 IV=598 V=1222 VI=2307 VII=627 VIII=1318 IX=2108 A+KX=658 A+KXI=1470 A+KXII=2457
Pendidikan Agama Hindu dan Budi Pekerti: I=569 II=1126 III=2042 IV=594 V=1210 VI=2072 VII=623 VIII=1288 IX=2114 A+KX=654 A+KXI=1482 A+KXII=2189
Pendidikan Agama Buddha dan Budi Pekerti: I=567 II=1120 III=2253 IV=592 V=1204 VI=2301 VII=621 VIII=1276 IX=2120 A+KX=652 A+KXI=1488 A+KXII=2448
Pendidikan Agama Khonghucu dan Budi Pekerti: I=575 II=1144 III=2262 IV=600 V=1240 VI=2075 VII=629 VIII=1330 IX=2126 A+KX=660 A+KXI=1464 A+KXII=2195
Pendidikan Kepercayaan terhadap Tuhan YME: I=583 II=1156 III=2265 IV=610 V=1228 VI=2078 VII=641 VIII=1324 IX=2132 A+KX=672 A+KXI=1452 A+KXII=2466'''
UM = '''Bahasa Indonesia: Ir=3257 IIr=3669 IIIr=3942 IVr=3261 Vr=3718 VIr=3915 VIIr=3265 VIIIr=3742 IXr=3927 A+KXr=3269 A+KXIr=3685 A+KXIIr=3941
Matematika: I=1491 II=1868 III=2250 IV=1500 V=1871 VI=2298 VII=1509 VIII=1874 IX=2484 A+KXr=3564 A+KXIr=3998 A+KXIIr=3925
Pendidikan Pancasila: I=2786 II=2833 III=2792 IV=2798 V=2804 VI=2810 VII=2816 VIII=2822 IX=2837 A+KX=2828 A+KXI=2843 A+KXII=2849
IPAS (Ilmu Pengetahuan Alam dan Sosial): IIIr=3919 IVr=3289 Vr=3677 VIr=3885
IPA (Ilmu Pengetahuan Alam): VIIr=3273 VIIIr=3679 IXr=3887 AXr=3277
IPS (Ilmu Pengetahuan Sosial): VIIr=3281 VIIIr=3823 IXr=3953 AXr=3285
Bahasa Inggris: III=3708 IV=3710 V=3712 VI=3714 VII=1535 VIII=1844 IX=2490 A+KX=1541 AXI=1850 AXII=2496
Informatika: VIIr=3744 VIIIr=3729 IXr=3923 A+KXr=3893 AXIr=3864 AXII=2439
Koding dan Kecerdasan Artifisial: V=3848 VII=3861 AX=3852 AXI=3854
PJOK (Pendidikan Jasmani, Olahraga, dan Kesehatan): I=3700 II=3822 III=3997 IV=3702 V=3737 VI=3965 VII=3704 VIII=3732 IX=3992 A+KX=3739 A+KXI=3735 A+KXII=3976
Fisika: AXI=1808 AXII=2433
Kimia: AXI=1802 AXII=2442
Biologi: AXI=1814 AXII=2337
Matematika Tingkat Lanjut: AXIr=3720 AXIIr=3956
Sejarah: KX=683 A+KXIr=3966 AXII=2472
Geografi: AXIr=3694 AXII=2436
Ekonomi: AXIr=3696 AXII=2430
Sosiologi: AXIr=3692 AXII=2475
Antropologi: AXIr=3716 AXII=2331
Bahasa Indonesia Tingkat Lanjut: AXIr=3975 AXIIr=3892
Bahasa Inggris Tingkat Lanjut: AXIr=3698 AXII=2502
Bahasa Korea: AXI=3856 AXII=3936
Bahasa Mandarin: AXI=3890 AXII=4002
Bahasa Jepang: AXI=3931
Projek IPAS: KX=2598'''
SMK = '''Agribisnis Perikanan: X=2652
Agribisnis Tanaman: X=2670
Agribisnis Perbenihan Tanaman: XI=3929
Agribisnis Ternak: X=2673
Agriteknologi Pengolahan Hasil Pertanian: X1=1599 X2=1937
Akuntansi dan Keuangan Lembaga: X=2562
Animasi: X=2568 XI=3809
Broadcasting dan Perfilman: X=2574
Produksi dan Siaran Program Televisi: XI=3559
Busana: X=2580
Desain dan Produksi Kriya: X=2718
Desain Komunikasi Visual: X1=1611 X2=1973
Desain Pemodelan dan Informasi Bangunan: X=2688
Kecantikan dan Spa: X=2622
Kehutanan: X=2628
Kimia Analisis: X=2694
Konstruksi dan Perawatan Bangunan Sipil: X=2781
Konstruksi Jalan, Irigasi, dan Jembatan: XI=3806 XII=3949
Kuliner: X1=1616 X2=1967 XI=3894 XII=3901
Layanan Kesehatan: X1=1596 X2=1931
Layanan Penunjang Keperawatan dan Caregiving: XI=3817 XII=3951
Manajemen Logistik: XI=3811 XII=3947
Manajemen Perkantoran dan Layanan Bisnis: X1=1602 X2=1985
Nautika Kapal Niaga: X=2610 XI=3900
Nautika Kapal Penangkap Ikan: X=2616
Pekerjaan Sosial: X=2634
Pemasaran: X=2757
Pengembangan Perangkat Lunak dan Gim: X=2664 XI=3897
Perhotelan: X=2646
Seni Pertunjukan: X=2724
Seni Rupa: X1=1608 X2=2730
Teknik Alat Berat: XI=3819 XII=3945
Teknik Elektronika: X1=1578 X2=1952
Teknik Energi Terbarukan: X=2682
Teknik Energi Surya, Hidro, dan Angin: XI=3807 XII=3943
Teknik Furnitur: X1=1618 X2=2898
Teknik Geologi Pertambangan: X1=1593 X2=2754
Teknik Geospasial: X1=1590 X2=1925
Teknik Jaringan Komputer dan Telekomunikasi: X=2604
Teknik Ketenagalistrikan: X1=1587 X2=1919
Teknik Kimia Industri: X=2766
Teknik Konstruksi dan Perumahan: X1=1572 X2=1940
Teknik Konstruksi Kapal: X1=1584 X2=2700
Teknik Laboratorium Medik: X=2775
Teknik Logistik: X=2736
Teknik Mesin: X=2742
Teknik Otomotif: X1=1575 X2=1946
Teknik Pengelasan dan Fabrikasi Logam: X=2640
Teknik Perawatan Gedung: X=2706
Teknik Perminyakan: X=2658
Teknik Pesawat Udara: X1=1581 X2=1958
Teknik Tekstil: X=2748
Teknika Kapal Niaga: X=3815
Teknika Kapal Penangkap Ikan: X=3804
Teknologi Farmasi: X=2586
Usaha Layanan Pariwisata: X1=1605 X2=1979
Usaha Pertanian Terpadu: X=2712'''
ROM = {'I': 1, 'II': 2, 'III': 3, 'IV': 4, 'V': 5, 'VI': 6, 'VII': 7, 'VIII': 8, 'IX': 9, 'X': 10, 'XI': 11, 'XII': 12}
WARNA = ['#b0410e', '#0b5a44', '#24355c', '#7a1b31', '#165f70', '#5a2a72', '#735300', '#2d2a70', '#8b361b', '#2b5239', '#9a2b50', '#0c5c7c']
SIBI = 'https://buku.kemendikdasmen.go.id'


def urai(teks):
    o = []
    for l in teks.split('\n'):
        n, s = l.rsplit(': ', 1)
        for t in s.split():
            m = re.fullmatch(r'(A\+K|A|K)?([IVX]+)(\d?)(r?)=(\d+)', t)
            assert m, t
            o.append((n, m.group(1) or '', ROM[m.group(2)], m.group(3), bool(m.group(4)), int(m.group(5))))
    return o


UMUM, AGAMA, KEJURUAN = urai(UM), urai(AG), urai(SMK)
assert len({x[5] for x in UMUM + AGAMA + KEJURUAN}) == len(UMUM + AGAMA + KEJURUAN)


def halaman(C, remah, ik, e):
    warna = {}

    def w(n):
        return warna.setdefault(n, WARNA[len(warna) % len(WARNA)])

    def li(n, kls, id_, ket=''):
        pendek = re.sub(r' \(.*\)$', '', n)
        return (f'<li><a class="bu" href="{SIBI}/katalog/{id_}" target="_blank" rel="noopener" data-stat="buku-sekolah"><span class="sp"><span class="cs" style="--k:{w(pendek)}"><b>{e(pendek, False)}</b><i>{kls}</i></span></span>'
                f'<span class="rl"><span class="hg">Rp0<i>PDF</i></span></span><span class="jj"><b>{e(pendek, False)}</b><small>{ket}</small></span></a></li>')

    def jenjang(k):
        return 'SD/MI' if k < 7 else 'SMP/MTs' if k < 10 else 'SMA/MA'

    def saring(k, xs, smk=False):
        return [x for x in xs if x[2] == k and (x[1] != 'A' if smk else x[1] != 'K')]
    kelas = {k: (saring(k, UMUM), saring(k, AGAMA)) for k in range(1, 13)}
    semua = len({x[5] for x in UMUM + AGAMA + KEJURUAN})
    cara = f'''<section class="bagian bacaan"><header><h2>Cara mengunduhnya</h2></header><ol><li>Ketuk bukunya. Halaman resmi SIBI milik Kemendikdasmen terbuka di tab baru.</li><li>Tekan tombol baca untuk membukanya langsung, atau tombol unduh untuk menyimpan PDF.</li><li>PDF-nya besar, jadi pakai Wi-Fi. Kalau terlalu berat untuk HP, kecilkan dengan <a href="/alatku/kompres-pdf.html">kompres PDF</a> atau ambil bab yang perlu dengan <a href="/alatku/pisah-pdf.html">pisah PDF</a>.</li></ol><p>Bukunya diterbitkan pemerintah dan gratis. Kalau ada yang memungut biaya untuk mengunduhnya, itu bukan dari Kemendikdasmen.</p></section>'''
    jejak0 = [('Toko Buku', '/buku/'), ('Buku sekolah', '/buku/sekolah/')]
    papan = ''.join(f'<li><a href="/buku/sekolah/kelas-{k}/" style="--k:{WARNA[(k * 5) % len(WARNA)]}"><b>Kelas {k}</b><span>{jenjang(k)}, {len(kelas[k][0]) + len(kelas[k][1])} buku</span><em>{k}</em></a></li>' for k in range(1, 13)) + f'<li><a href="/buku/sekolah/smk/" style="--k:#33415c"><b>SMK</b><span>{len(set(x[0] for x in KEJURUAN))} kejuruan</span><em>K</em></a></li>'
    isi = f'''<main id="isi"><div class="lebar">{remah(jejak0)}<div class="pembuka"><h1>Buku sekolah Kurikulum Merdeka</h1><p>{semua} buku siswa dari SD sampai SMA dan SMK. Pilih kelasnya, lalu unduh PDF dari situs resmi Kemendikdasmen.</p></div>
<ul class="papan kls">{papan}</ul>{cara}
<section class="bagian"><header><h2>Buku resmi lainnya</h2></header><ul class="tj"><li><a href="{SIBI}/katalog/buku-teks-k13" target="_blank" rel="noopener">{ik('book')}<b>Buku teks K-13</b><span>Untuk sekolah yang masih memakai Kurikulum 2013.</span></a></li><li><a href="{SIBI}/katalog/buku-non-teks" target="_blank" rel="noopener">{ik('library')}<b>Buku nonteks</b><span>Bacaan pengayaan dan referensi yang lulus penilaian.</span></a></li>
<li><a href="{SIBI}/katalog/buku-kurikulum-merdeka" target="_blank" rel="noopener">{ik('presentation')}<b>Buku panduan guru</b><span>Pasangan setiap buku siswa. Ketik "panduan guru" di kotak pencariannya.</span></a></li><li><a href="https://budi.kemendikdasmen.go.id" target="_blank" rel="noopener">{ik('book-heart')}<b>BUDI, bacaan anak</b><span>Buku cerita berjenjang dari Badan Bahasa.</span></a></li></ul></section></div></main>'''
    C.halaman('sekolah/', 'Buku Kurikulum Merdeka SD, SMP, SMA, SMK: Unduh PDF Resmi', f'{semua} buku siswa Kurikulum Merdeka kelas 1 sampai 12 dan SMK, tertata per kelas dan mata pelajaran. Tautannya langsung ke situs resmi Kemendikdasmen.', isi, jejak=jejak0, skrip=('toko.js',))
    for k in range(1, 13):
        um, ag = kelas[k]
        ket = lambda x: ('Edisi revisi' if x[4] else 'Buku siswa') + (', SMA dan SMK' if x[1] == 'A+K' else '')
        nav = ''.join(f'<a class="tb kecil" href="/buku/sekolah/kelas-{n}/"{" aria-current=page" if n == k else ""}>{n}</a>' for n in range(1, 13)) + '<a class="tb kecil" href="/buku/sekolah/smk/">SMK</a>'
        jk = jejak0 + [(f'Kelas {k}', f'/buku/sekolah/kelas-{k}/')]
        mapel = [re.sub(r' \(.*\)$', '', x[0]) for x in um]
        isi = f'''<main id="isi"><div class="lebar">{remah(jk)}<div class="pembuka"><h1>Buku Kurikulum Merdeka kelas {k}</h1><p>{len(um) + len(ag)} buku siswa {jenjang(k)}, langsung ke halaman unduh resminya.</p></div>
<div class="baris" style="margin-bottom:26px" aria-label="Pilih kelas">{nav}</div>
<ul class="bk kisi">{''.join(li(x[0], k, x[5], ket(x)) for x in um)}</ul>
<section class="rak"><header><h2>Pendidikan agama dan kepercayaan</h2></header><ul class="bk kisi">{''.join(li(x[0].replace(' dan Budi Pekerti', '').replace('Pendidikan ', ''), k, x[5], 'Dan Budi Pekerti') for x in ag)}</ul></section>
{cara}{f'<p><a href="/buku/sekolah/smk/">Buku kejuruan SMK kelas {k}</a></p>' if k > 9 else ''}</div></main>'''
        C.halaman(f'sekolah/kelas-{k}/', f'Buku Kurikulum Merdeka Kelas {k} {jenjang(k)}: Unduh PDF Resmi', f'Unduh buku siswa kelas {k} {jenjang(k)} Kurikulum Merdeka: {", ".join(mapel[:5])}, dan lainnya. PDF resmi dari Kemendikdasmen, gratis.'[:172], isi, jejak=jk, skrip=('toko.js',))
    kel = {}
    for x in KEJURUAN:
        kel.setdefault(x[0], []).append(x)
    jk = jejak0 + [('SMK', '/buku/sekolah/smk/')]
    bar = lambda n, xs: f'<li><b>{e(n, False)}</b><div class="baris" style="margin-top:8px">' + ''.join(f'<a class="tb kecil" target="_blank" rel="noopener" href="{SIBI}/katalog/{x[5]}">Kelas {x[2]}{", semester " + x[3] if x[3] else ""}</a>' for x in xs) + '</div></li>'
    isi = f'''<main id="isi"><div class="lebar">{remah(jk)}<div class="pembuka"><h1>Buku SMK Kurikulum Merdeka</h1><p>{len(kel)} program keahlian. Buku mata pelajaran umum ada di halaman <a href="/buku/sekolah/kelas-10/">kelas 10</a>, <a href="/buku/sekolah/kelas-11/">11</a>, dan <a href="/buku/sekolah/kelas-12/">12</a>.</p></div>
<ul class="pn">{''.join(bar(n, xs) for n, xs in kel.items())}</ul>{cara}</div></main>'''
    C.halaman('sekolah/smk/', 'Buku SMK Kurikulum Merdeka per Jurusan: Unduh PDF Resmi', f'Buku dasar-dasar kejuruan SMK untuk {len(kel)} program keahlian: otomotif, kuliner, busana, akuntansi, DKV, jaringan, dan lainnya. PDF resmi Kemendikdasmen.', isi, jejak=jk, skrip=('toko.js',))
