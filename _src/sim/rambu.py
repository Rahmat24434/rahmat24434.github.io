"""Daftar rambu lalu lintas Indonesia (nama mengikuti Permenhub PM 13 Tahun 2014) beserta gambarnya.
Setiap baris: (id, nama, yang harus dilakukan atau penjelasan singkat, gambar)."""
from gambar_rambu import B, CK, H, HJ, K, M, PT, bebas, cermin, garis, huruf, ikon, ketupat, larang, layanan, panah, papan, wajib

W = ketupat
_tikung = panah('M59 74V60Q59 53 54 48L45 39', 36.6, 30.6, -45)
_tajam = panah('M61 74V54Q61 45.500 52.500 45.500H43', 30, 45.5, -90)
_ganda = panah('M58 75V68Q58 61.500 52.500 58L47.500 55Q42 51.500 42 45V40', 42, 26.5, 0)
_gandatajam = panah('M59 75V62Q59 56 53 56H47.500Q41 56 41 50V40', 41, 26.5, 0)
_banyak = panah('M52 78V75Q52 71 47.500 68.500Q41 65 41 60.500Q41 56 47.500 53L53 50.500Q59 47.500 59 43Q59 39 54 36.500Q50 34.500 50 31.500', 50, 19.5, 0, t=7, lb=16, pj=12)
_putar = panah('M63 75V46Q63 32 50 32Q37 32 37 45V52', 37, 65.5, 180)
_sempitkanan = garis('M36 75V25M64 75V62L54 48V25')
_serong = garis('M50 76V24', t=9) + garis('M50 54 33 37', t=6.5)
_samping = garis('M50 76V24', t=9) + garis('M50 50H29', t=6.5)
_gabung = panah('M55 76V38', 55, 23, 0, t=9, lb=20, pj=15) + garis('M55 56Q38 56 38 74', t=6)
_dua = panah('M39 73V41', 39, 27, 0, t=7, lb=17, pj=14) + panah('M61 27V59', 61, 73, 180, t=7, lb=17, pj=14)
_median = lambda y: f'<path d="M50 {y}h6.500v18q0 3.200-3.200 3.200h-6.600q-3.200 0-3.200-3.200v-18Z" fill="{H}"/>'
_lereng = lambda d: f'<path d="{d}" fill="{H}"/>'
_kabin = lambda x: f'<path d="M{x}Z" fill="{H}"/>'
_orang = lambda x, y, s, w=H: ikon('m:walk', x, y, s, w)

PERINGATAN = [
    ('Tikungan dan bentuk jalan', [
        ('tikungan-kiri', 'Tikungan ke kiri', 'Kurangi kecepatan sebelum menikung dan tetap di lajur kiri.', W(_tikung)),
        ('tikungan-kanan', 'Tikungan ke kanan', 'Kurangi kecepatan sebelum menikung. Jangan memotong tikungan.', W(cermin(_tikung))),
        ('tikungan-tajam-kiri', 'Tikungan tajam ke kiri', 'Kurangi kecepatan lebih banyak. Jangan menyalip di sini.', W(_tajam)),
        ('tikungan-tajam-kanan', 'Tikungan tajam ke kanan', 'Kurangi kecepatan lebih banyak. Jangan menyalip di sini.', W(cermin(_tajam))),
        ('tikungan-ganda-kiri', 'Tikungan ganda, yang pertama ke kiri', 'Ada dua tikungan berurutan. Jaga kecepatan rendah sampai lewat tikungan kedua.', W(_ganda)),
        ('tikungan-ganda-kanan', 'Tikungan ganda, yang pertama ke kanan', 'Ada dua tikungan berurutan. Jaga kecepatan rendah sampai lewat tikungan kedua.', W(cermin(_ganda))),
        ('tikungan-ganda-tajam-kiri', 'Tikungan tajam ganda, yang pertama ke kiri', 'Dua tikungan tajam berurutan. Pelankan kendaraan dan jangan menyalip.', W(_gandatajam)),
        ('tikungan-ganda-tajam-kanan', 'Tikungan tajam ganda, yang pertama ke kanan', 'Dua tikungan tajam berurutan. Pelankan kendaraan dan jangan menyalip.', W(cermin(_gandatajam))),
        ('banyak-tikungan-kiri', 'Banyak tikungan, yang pertama ke kiri', 'Jalan berkelok-kelok. Pakai kecepatan rendah dan bersiap di tiap tikungan.', W(_banyak)),
        ('banyak-tikungan-kanan', 'Banyak tikungan, yang pertama ke kanan', 'Jalan berkelok-kelok. Pakai kecepatan rendah dan bersiap di tiap tikungan.', W(cermin(_banyak))),
        ('tikungan-memutar-kiri', 'Tikungan memutar ke kiri', 'Tikungan hampir balik arah. Pakai gigi rendah dan jaga jarak.', W(_putar)),
        ('tikungan-memutar-kanan', 'Tikungan memutar ke kanan', 'Tikungan hampir balik arah. Pakai gigi rendah dan jaga jarak.', W(cermin(_putar))),
        ('penyempitan', 'Jalan menyempit di kedua sisi', 'Lebar jalan berkurang. Pelankan kendaraan dan beri jalan bila berpapasan.', W(garis('M33 75V62L42 48V25M67 75V62L58 48V25'))),
        ('pelebaran', 'Jalan melebar di kedua sisi', 'Lebar jalan bertambah di depan. Perhatikan kendaraan yang berpindah lajur.', W(garis('M42 75V52L33 38V25M58 75V52L67 38V25'))),
        ('penyempitan-kiri', 'Jalan menyempit di sisi kiri', 'Sisi kiri jalan menyempit. Geser perlahan dan lihat spion kanan.', W(cermin(_sempitkanan))),
        ('penyempitan-kanan', 'Jalan menyempit di sisi kanan', 'Sisi kanan jalan menyempit. Waspadai kendaraan yang masuk ke lajurmu.', W(_sempitkanan)),
        ('pengurangan-lajur-kiri', 'Lajur kiri berakhir', 'Lajur kiri habis di depan. Beri isyarat lalu pindah saat aman.', W(garis('M35 75V60L47 45V25M66 75V25') + garis('M50.500 75V63M55 52V42M56.500 34V25', t=4))),
        ('pengurangan-lajur-kanan', 'Lajur kanan berakhir', 'Lajur kanan habis di depan. Beri ruang untuk kendaraan yang pindah.', W(cermin(garis('M35 75V60L47 45V25M66 75V25') + garis('M50.500 75V63M55 52V42M56.500 34V25', t=4)))),
        ('jembatan-sempit', 'Jembatan menyempit', 'Jembatan lebih sempit dari jalan. Dahulukan kendaraan yang lebih dulu masuk.', W(garis('M33 26Q42 31 42 39V61Q42 69 33 74M67 26Q58 31 58 39V61Q58 69 67 74'))),
        ('awal-median', 'Awal pemisah jalur', 'Jalan terbagi median di depan. Ambil sisi kiri.', W(panah('M36 60V47', 36, 33, 0, t=7, lb=17, pj=14) + panah('M64 40V53', 64, 67, 180, t=7, lb=17, pj=14) + _median(26))),
        ('akhir-median', 'Akhir pemisah jalur', 'Median berakhir. Setelah ini ada kendaraan dari arah depan tanpa pemisah.', W(panah('M36 60V47', 36, 33, 0, t=7, lb=17, pj=14) + panah('M64 40V53', 64, 67, 180, t=7, lb=17, pj=14) + _median(53))),
        ('dua-arah', 'Lalu lintas dua arah', 'Mulai ada kendaraan dari arah berlawanan. Tetap di lajur kiri.', W(_dua)),
    ]),
    ('Permukaan dan kondisi jalan', [
        ('turunan', 'Turunan', 'Pakai gigi rendah supaya mesin ikut menahan laju. Jangan terus menginjak rem.', W(_lereng('M29 46 72 66H29Z') + ikon('m:car-side', 53, 45, 25, putar=25))),
        ('turunan-curam', 'Turunan curam', 'Turunan panjang dan curam. Pindah ke gigi rendah sebelum turun.', W(_lereng('M31 38 70 67H31Z') + ikon('m:truck', 55, 42, 25, putar=36))),
        ('tanjakan', 'Tanjakan', 'Pilih gigi yang sesuai sebelum menanjak dan jaga jarak dengan kendaraan di depan.', W(_lereng('M71 46 28 66H71Z') + ikon('m:car-side', 47, 45, 25, putar=-25))),
        ('tanjakan-curam', 'Tanjakan curam', 'Kendaraan berat berjalan lambat atau bisa mundur. Jaga jarak lebih jauh.', W(_lereng('M69 38 30 67H69Z') + ikon('m:truck', 45, 42, 25, putar=-36))),
        ('jalan-licin', 'Jalan licin', 'Kurangi kecepatan dan hindari mengerem mendadak.', W(ikon('m:car-traction-control', 50, 48, 46))),
        ('bahu-berbahaya', 'Bahu jalan berbahaya', 'Tepi jalan lebih rendah atau lunak. Jangan keluar dari badan jalan.', W(garis('M24 58H56V66H76', t=5) + ikon('m:car-back', 56, 45, 25, putar=16))),
        ('tebing', 'Tepi jalan berupa jurang', 'Ada jurang di tepi jalan. Pelan dan jangan terlalu ke pinggir.', W(f'<path d="M27 58H53L60 74H40Z" fill="{H}"/>' + ikon('m:car-side', 59, 47, 26, putar=26))),
        ('tepi-air', 'Jalan menuju tepi air', 'Jalan berakhir di sungai, danau, atau dermaga. Siap berhenti.', W(f'<path d="M26 53H48V66H33Z" fill="{H}"/>' + ikon('m:car-side', 56, 42, 25, putar=28) + garis('M50 63q3.500-4 7 0t7 0 7 0M50 70q3.500-4 7 0t7 0', t=2.8))),
        ('cekungan', 'Permukaan jalan cekung', 'Jalan turun lalu naik lagi. Pelankan supaya tidak terpental.', W(f'<path d="M25 50H37Q43 50 45.500 54T50 58 54.500 54 63 50H75V59Q72 63 66 63H34Q28 63 25 59Z" fill="{H}"/>')),
        ('cembung', 'Ada gundukan atau polisi tidur', 'Pelankan kendaraan sebelum melewati gundukan.', W(f'<path d="M25 58H35Q41 44 50 44T65 58H75V62Q74 63 72 63H28Q26 63 25 62Z" fill="{H}"/>')),
        ('bergelombang', 'Jalan bergelombang', 'Permukaan tidak rata. Kurangi kecepatan dan pegang kemudi lebih mantap.', W(f'<path d="M25 58H29Q33 46 39 46T49 56.500H51Q55 46 61 46T71 58H75V62Q74 63 72 63H28Q26 63 25 62Z" fill="{H}"/>')),
        ('kerikil', 'Kerikil lepas', 'Batu kecil bisa terlempar ban. Pelankan dan jaga jarak.', W(ikon('m:car-side', 43, 48, 34) + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{H}"/>' for x, y, r in ((63, 56, 2.6), (68, 50, 2.2), (71.500, 57, 2.4), (64.500, 45, 1.900), (75, 51, 1.800))) + garis('M28 62H73', t=2.600))),
        ('longsor-kiri', 'Rawan batu jatuh dari sisi kiri', 'Jangan berhenti di sini. Lihat ke tebing dan ke permukaan jalan.', W(ikon('t:cliff_falling_rocks', 50, 50, 42))),
        ('longsor-kanan', 'Rawan batu jatuh dari sisi kanan', 'Jangan berhenti di sini. Lihat ke tebing dan ke permukaan jalan.', W(ikon('t:cliff_falling_rocks', 50, 50, 42, cermin=True))),
        ('angin', 'Angin kencang dari samping', 'Pegang kemudi erat, terutama untuk motor dan kendaraan tinggi.', W(ikon('m:windsock', 51, 50, 46))),
        ('jembatan-angkat', 'Jembatan angkat', 'Jembatan bisa terbuka untuk kapal. Berhenti bila ada isyarat.', W(garis('M27 56 45 38M73 56 55 38', t=6) + f'<path d="M27 56H36V66H27ZM64 56H73V66H64Z" fill="{H}"/>' + garis('M39 66q3.700-4 7.300 0t7.300 0 7.300 0', t=2.800))),
        ('batas-tinggi-depan', 'Ruang bebas terbatas ke atas', 'Ada batas tinggi di depan. Pastikan muatanmu tidak melebihi angka di rambu.', W(f'<path d="M41 25H59L50 36ZM41 75H59L50 64Z" fill="{H}"/>' + huruf('4,2 m', 50, 50, 14))),
        ('batas-lebar-depan', 'Ruang bebas terbatas ke samping', 'Jalan di depan sempit. Pastikan lebar kendaraanmu cukup.', W(f'<path d="M22 41V59L33 50ZM78 41V59L67 50Z" fill="{H}"/>' + huruf('2,5 m', 50, 50, 12.500, lebar=29))),
    ]),
    ('Persimpangan', [
        ('lampu-lalu-lintas', 'Ada lampu lalu lintas', 'Bersiap berhenti. Lihat warna lampunya dari jauh.', W(f'<rect x="38" y="24" width="24" height="52" rx="5" fill="{H}"/><circle cx="50" cy="34" r="6.400" fill="#e0162b"/><circle cx="50" cy="50" r="6.400" fill="#ffd23f"/><circle cx="50" cy="66" r="6.400" fill="#1fa65a"/>')),
        ('lampu-pejalan-kaki', 'Ada lampu untuk penyeberangan', 'Lampu merah bisa menyala untuk pejalan kaki. Bersiap berhenti.', W(f'<rect x="29" y="28" width="19" height="42" rx="4" fill="{H}"/><circle cx="38.500" cy="36.500" r="5" fill="#e0162b"/><circle cx="38.500" cy="49" r="5" fill="#ffd23f"/><circle cx="38.500" cy="61.500" r="5" fill="#1fa65a"/>' + _orang(62, 50, 32))),
        ('simpang-empat', 'Persimpangan empat', 'Kurangi kecepatan dan lihat kiri, kanan, lalu depan.', W(garis('M50 24V76M24 50H76', t=9))),
        ('simpang-empat-prioritas', 'Persimpangan empat dengan prioritas', 'Kamu di jalan utama, tetapi tetap waspada pada jalan kecil di kiri dan kanan.', W(garis('M50 24V76', t=12) + garis('M26 50H74', t=5.500))),
        ('simpang-tiga-t', 'Persimpangan tiga berbentuk T', 'Jalan lurus habis. Pilih belok kiri atau kanan dan beri isyarat.', W(garis('M50 74V41M26 41H74', t=9))),
        ('simpang-tiga-y', 'Persimpangan tiga berbentuk Y', 'Jalan bercabang dua di depan. Tentukan arah sebelum sampai.', W(garis('M50 75V54L31 34M50 54 69 34', t=9))),
        ('simpang-tiga-kiri', 'Persimpangan tiga sisi kiri', 'Ada jalan masuk dari kiri. Waspadai kendaraan yang keluar.', W(_samping)),
        ('simpang-tiga-kanan', 'Persimpangan tiga sisi kanan', 'Ada jalan masuk dari kanan. Waspadai kendaraan yang memotong.', W(cermin(_samping))),
        ('simpang-serong-kiri', 'Persimpangan tiga serong kiri', 'Ada jalan masuk serong dari kiri.', W(_serong)),
        ('simpang-serong-kanan', 'Persimpangan tiga serong kanan', 'Ada jalan masuk serong dari kanan.', W(cermin(_serong))),
        ('simpang-tidak-sejajar', 'Persimpangan tidak sejajar, kiri lebih dulu', 'Dua jalan kecil bertemu di titik yang berbeda. Lihat kiri lebih dulu, lalu kanan.', W(garis('M50 76V24', t=9) + garis('M50 58H29M50 42H71', t=6.500))),
        ('simpang-tidak-sejajar-kanan', 'Persimpangan tidak sejajar, kanan lebih dulu', 'Dua jalan kecil bertemu di titik yang berbeda. Lihat kanan lebih dulu, lalu kiri.', W(cermin(garis('M50 76V24', t=9) + garis('M50 58H29M50 42H71', t=6.500)))),
        ('gabung-kiri', 'Lalu lintas bergabung dari kiri', 'Kendaraan masuk dari kiri. Beri ruang atau pindah lajur bila aman.', W(_gabung)),
        ('gabung-kanan', 'Lalu lintas bergabung dari kanan', 'Kendaraan masuk dari kanan. Beri ruang untuk bergabung.', W(cermin(_gabung))),
        ('bundaran', 'Bundaran', 'Dahulukan kendaraan yang sudah berada di dalam bundaran.', W(''.join(f'<g transform="rotate({a} 50 50)">' + panah('M35.500 58.400A16.800 16.800 0 0 1 48 33.300', 60, 34, 96, t=6.200, lb=15, pj=11.500) + '</g>' for a in (0, 120, 240)))),
        ('kereta-berpalang', 'Perlintasan kereta berpalang pintu', 'Berhenti bila sinyal berbunyi atau palang mulai turun.', W(garis('M27 40H73M27 56H73', t=5.500) + garis('M32 32V68M44 32V68M56 32V68M68 32V68', t=5.500))),
        ('kereta-tanpa-palang', 'Perlintasan kereta tanpa palang pintu', 'Berhenti sejenak, tengok kiri dan kanan, dengarkan, lalu melintas saat aman.', W(ikon('m:train-variant', 50, 49, 43))),
    ]),
    ('Pengguna jalan lain dan bahaya khusus', [
        ('penyeberangan', 'Tempat penyeberangan pejalan kaki', 'Kurangi kecepatan. Berhenti bila ada yang menyeberang.', W(ikon('t:pedestrian_crosswalk', 50, 48, 44))),
        ('pejalan-kaki', 'Banyak pejalan kaki', 'Banyak orang berjalan di tepi jalan. Pelan dan beri jarak.', W(_orang(50, 50, 44))),
        ('anak-anak', 'Banyak anak-anak', 'Biasanya dekat sekolah atau taman. Anak bisa berlari tiba-tiba.', W(ikon('m:human-male-child', 50, 50, 46))),
        ('disabilitas', 'Banyak penyandang disabilitas', 'Beri waktu lebih lama untuk menyeberang.', W(ikon('m:wheelchair', 50, 49, 41))),
        ('pesepeda', 'Banyak pesepeda', 'Beri jarak sedikitnya satu meter saat melewati sepeda.', W(ikon('m:bicycle', 50, 50, 46))),
        ('hewan-ternak', 'Banyak hewan ternak melintas', 'Pelan dan jangan membunyikan klakson keras supaya hewan tidak panik.', W(ikon('m:cow', 50, 50, 42))),
        ('hewan-liar', 'Banyak hewan liar melintas', 'Hewan bisa muncul mendadak, terutama malam hari.', W(ikon('b:deer', 50, 50, 42))),
        ('hati-hati', 'Hati-hati, ada bahaya lain', 'Bahayanya dijelaskan di papan tambahan di bawah rambu.', W(f'<path d="M44.500 27H55.500L53.500 58H46.500Z" fill="{H}"/><circle cx="50" cy="68" r="5" fill="{H}"/>')),
        ('pekerjaan-jalan', 'Ada pekerjaan di jalan', 'Pelankan kendaraan dan ikuti arahan petugas.', W(f'<circle cx="47" cy="32" r="4.800" fill="{H}"/><path d="M55 72Q62 58 69 72Z" fill="{H}"/>' + garis('M46 40 40 53 46 61 45 72M40 53 35 62 33 72', t=5.400, x=' stroke-linecap="round" stroke-linejoin="round"') + garis('M46 42 52 50 59 49', t=4, x=' stroke-linecap="round" stroke-linejoin="round"') + garis('M46 49 64 61', t=2.800, x=' stroke-linecap="round"'))),
        ('pesawat', 'Pesawat terbang rendah', 'Bandara dekat jalan. Jangan kaget oleh suara pesawat.', W(ikon('m:airplane', 50, 50, 44, putar=45))),
        ('pengarah-tikungan-kiri', 'Pengarah tikungan ke kiri', 'Penanda tikungan. Arah panah menunjukkan arah belokan.', f'<rect x="24" y="8" width="52" height="84" rx="5" fill="{H}"/><path d="M58 18 34 50 58 82H70L46 50 70 18Z" fill="{K}"/>'),
        ('pengarah-tikungan-kanan', 'Pengarah tikungan ke kanan', 'Penanda tikungan. Arah panah menunjukkan arah belokan.', cermin(f'<rect x="24" y="8" width="52" height="84" rx="5" fill="{H}"/><path d="M58 18 34 50 58 82H70L46 50 70 18Z" fill="{K}"/>')),
        *[(f'jarak-{j}', f'{j} meter lagi menuju perlintasan kereta', f'{["Satu", "Dua", "Tiga"][k - 1]} garis merah berarti jaraknya sekitar {j} meter lagi.', f'<rect x="33" y="5" width="34" height="90" rx="3" fill="{PT}" stroke="{H}" stroke-width="1.600"/>' + ''.join(f'<path d="M34 {y + 17}L66 {y}V{y + 11}L34 {y + 28}Z" fill="{M}"/>' for y in ([36], [20, 50], [9, 35, 61])[k - 1])) for j, k in ((450, 3), (300, 2), (150, 1))],
    ]),
]

_c = lambda k, s=44, y=50: ikon(k, 50, y, s)
_belok = lambda w: panah('M59 72V54Q59 45 50 45H44', 29.5, 45, -90, w, 8.500, 21, 15)
_balik = lambda w: panah('M61 72V45Q61 34 50.500 34T40 45V52', 40, 67, 180, w, 8.500, 20, 14.500)
_silang = lambda ganda: f'<g transform="translate(50 {41 if ganda else 50})">' + ''.join(f'<g transform="rotate({a})"><rect x="-43" y="-7.500" width="86" height="15" rx="2" fill="{PT}" stroke="{M}" stroke-width="3.400"/></g>' for a in (30, -30)) + '</g>' + (garis('M14 88 50 68 86 88', M, 15) + garis('M17 86.300 50 68 83 86.300', PT, 8.500) if ganda else '')

LARANGAN = [
    ('Berhenti dan memberi jalan', [
        ('stop', 'Berhenti sejenak (STOP)', 'Berhenti penuh di garis henti. Lanjut setelah jalan benar-benar aman.', f'<path d="M31 4H69L96 31V69L69 96H31L4 69V31Z" fill="{M}"/><path d="M32.500 7.600H67.500L92.400 32.500V67.500L67.500 92.400H32.500L7.600 67.500V32.500Z" fill="none" stroke="{PT}" stroke-width="2.200"/>' + huruf('STOP', 50, 50.5, 27, PT, lebar=74)),
        ('beri-jalan', 'Beri kesempatan (beri jalan)', 'Dahulukan kendaraan di jalan yang akan kamu masuki.', f'<path d="M9 10H91Q97 10 94 15.500L53.500 88Q50 93.500 46.500 88L6 15.500Q3 10 9 10Z" fill="{M}"/><path d="M20 20.500H80L50 74Z" fill="{PT}"/>'),
        ('dahulukan-arah-depan', 'Dahulukan kendaraan dari arah depan', 'Jalan sempit. Tunggu sampai kendaraan dari depan lewat.', larang(panah('M39 72V43', 39, 29, 0, M, 7, 17, 14) + panah('M61 28V57', 61, 71, 180, H, 9, 21, 16))),
        ('kereta-satu-jalur', 'Perlintasan kereta satu jalur', 'Dilarang melintas sebelum yakin aman. Ada satu jalur rel.', _silang(False)),
        ('kereta-dua-jalur', 'Perlintasan kereta dua jalur atau lebih', 'Setelah satu kereta lewat, bisa ada kereta lain dari arah sebaliknya.', _silang(True)),
    ]),
    ('Dilarang masuk', [
        ('dilarang-masuk', 'Dilarang masuk', 'Kendaraan dilarang masuk dari arah ini. Biasanya ujung jalan satu arah.', f'<circle cx="50" cy="50" r="46" fill="{M}"/><rect x="17" y="41" width="66" height="18" rx="2" fill="{PT}"/>'),
        ('semua-kendaraan', 'Semua kendaraan dilarang masuk dari kedua arah', 'Jalan ditutup untuk semua kendaraan dari dua arah.', larang('')),
        ('motor-dilarang', 'Sepeda motor dilarang masuk', 'Jalan ini tidak boleh dilalui sepeda motor.', larang(_c('t:motorcycle', 46), True)),
        ('mobil-dilarang', 'Mobil dilarang masuk', 'Jalan ini tidak boleh dilalui mobil penumpang.', larang(_c('m:car', 42), True)),
        ('truk-dilarang', 'Mobil barang dilarang masuk', 'Jalan ini tidak boleh dilalui truk dan mobil barang.', larang(_c('m:truck', 45), True)),
        ('bus-dilarang', 'Mobil bus dilarang masuk', 'Jalan ini tidak boleh dilalui bus.', larang(_c('m:bus-side', 46), True)),
        ('roda-tiga-dilarang', 'Kendaraan bermotor roda tiga dilarang masuk', 'Berlaku untuk bajaj, bemo, dan sejenisnya.', larang(_c('m:rickshaw', 42), True)),
        ('traktor-dilarang', 'Traktor dilarang masuk', 'Berlaku untuk traktor dan alat pertanian bermotor.', larang(_c('m:tractor', 42), True)),
        ('mobil-motor-dilarang', 'Mobil dan sepeda motor dilarang masuk', 'Semua kendaraan bermotor dilarang masuk dari kedua arah.', larang(ikon('t:motorcycle', 50, 37, 30) + ikon('m:car', 50, 62, 29), True)),
        ('truk-bus-dilarang', 'Mobil barang dan bus dilarang masuk', 'Berlaku untuk kendaraan besar, baik barang maupun penumpang.', larang(ikon('m:truck', 50, 38, 30) + ikon('m:bus-side', 50, 62, 30), True)),
        ('sepeda-dilarang', 'Sepeda dilarang masuk', 'Jalan ini tidak boleh dilalui sepeda.', larang(_c('m:bicycle', 46), True)),
        ('becak-dilarang', 'Becak dilarang masuk', 'Jalan ini tidak boleh dilalui becak.', larang(garis('M31 40H51V55H34ZM51 55 62 38H68', t=4) + ''.join(f'<circle cx="{x}" cy="62" r="7.500" fill="none" stroke="{H}" stroke-width="3.600"/>' for x in (36, 64)), True)),
        ('gerobak-dilarang', 'Gerobak dorong dilarang masuk', 'Jalan ini tidak boleh dilalui gerobak.', larang(f'<path d="M37 40H70V54H37Z" fill="{H}"/>' + garis('M37 45 27 41', t=4) + f'<circle cx="54" cy="61" r="7.500" fill="none" stroke="{H}" stroke-width="3.800"/>', True)),
        ('pejalan-dilarang', 'Pejalan kaki dilarang masuk', 'Contohnya jalan tol dan jalan layang.', larang(_c('m:walk', 44), True)),
    ]),
    ('Dilarang melakukan', [
        ('dilarang-berhenti', 'Dilarang berhenti (S dicoret)', 'Tidak boleh berhenti sama sekali, termasuk menurunkan penumpang.', larang(huruf('S', 50, 50, 42), True)),
        ('dilarang-parkir', 'Dilarang parkir (P dicoret)', 'Boleh berhenti sebentar, tetapi tidak boleh meninggalkan kendaraan.', larang(huruf('P', 51, 50, 42), True)),
        ('dilarang-belok-kiri', 'Dilarang belok kiri', 'Jalan terus atau cari jalan lain.', larang(_belok(H), True)),
        ('dilarang-belok-kanan', 'Dilarang belok kanan', 'Jalan terus atau cari jalan lain.', larang(cermin(_belok(H)), True)),
        ('dilarang-putar-balik', 'Dilarang memutar balik', 'Cari tempat putar balik yang diizinkan.', larang(cermin(_balik(H)), True)),
        ('dilarang-menyalip', 'Dilarang mendahului', 'Tetap di belakang kendaraan di depan sampai batas larangan berakhir.', larang(panah('M39 72V44', 39, 30, 0, H, 7, 17, 14) + panah('M50 74Q63 66 63 52V44', 63, 30, 0, H, 7, 17, 14), True)),
        ('dilarang-klakson', 'Dilarang membunyikan klakson', 'Biasanya dekat rumah sakit, sekolah, atau tempat ibadah.', larang(_c('m:bugle', 44), True)),
    ]),
    ('Batas kecepatan dan ukuran', [
        ('batas-40', 'Batas kecepatan paling tinggi 40 km/jam', 'Jangan melaju lebih cepat dari angka di rambu.', larang(huruf('40', 50, 50, 34, lebar=58))),
        ('batas-berat', 'Batas berat kendaraan 8 ton', 'Kendaraan yang berat totalnya lebih dari angka di rambu dilarang lewat.', larang(huruf('8 ton', 50, 50, 22, lebar=62))),
        ('batas-tinggi', 'Batas tinggi kendaraan 3,5 meter', 'Kendaraan yang lebih tinggi dari angka di rambu dilarang lewat.', larang(f'<path d="M42 17H58L50 27ZM42 83H58L50 73Z" fill="{H}"/>' + huruf('3,5 m', 50, 50, 21, lebar=60))),
        ('batas-lebar', 'Batas lebar kendaraan 2,1 meter', 'Kendaraan yang lebih lebar dari angka di rambu dilarang lewat.', larang(f'<path d="M16.500 42V58L25.500 50ZM83.500 42V58L74.500 50Z" fill="{H}"/>' + huruf('2,1 m', 50, 50, 17, lebar=45))),
        ('batas-panjang', 'Batas panjang kendaraan 9 meter', 'Kendaraan yang lebih panjang dari angka di rambu dilarang lewat.', larang(ikon('m:truck', 50, 38, 34, cermin=True) + garis('M28 58H72', t=2.600) + f'<path d="M24 58 32 53.500V62.500ZM76 58 68 53.500V62.500Z" fill="{H}"/>' + huruf('9 m', 50, 71, 13))),
        ('jarak-antar', 'Jaga jarak antarkendaraan', 'Dilarang lebih dekat dari angka di rambu.', larang(ikon('m:car-side', 32, 44, 23) + ikon('m:car-side', 68, 44, 23) + garis('M43 57H57', t=2.400) + f'<path d="M38 57 45 53V61ZM62 57 55 53V61Z" fill="{H}"/>' + huruf('70 m', 50, 69, 13))),
    ]),
    ('Akhir larangan', [
        ('akhir-batas-40', 'Akhir batas kecepatan 40 km/jam', 'Batas 40 km/jam tidak berlaku lagi. Ikuti batas umum jalan itu.', bebas(huruf('40', 50, 50, 34, '#8a9096', lebar=58))),
        ('akhir-menyalip', 'Akhir larangan mendahului', 'Boleh mendahului lagi kalau marka dan keadaan mengizinkan.', bebas(panah('M39 72V44', 39, 30, 0, '#8a9096', 7, 17, 14) + panah('M50 74Q63 66 63 52V44', 63, 30, 0, '#8a9096', 7, 17, 14))),
        ('akhir-semua', 'Akhir semua larangan', 'Semua larangan setempat berakhir di sini.', bebas('')),
    ]),
]

_bawah = panah('M63 34 45 56', 33, 70, 219, PT, 9.5, 23, 17)
PERINTAH = [
    ('Arah yang wajib diikuti', [
        ('wajib-lurus', 'Wajib lurus', 'Hanya boleh berjalan lurus.', wajib(panah('M50 76V40', 50, 21, 0, PT, 10, 27, 20))),
        ('wajib-kiri', 'Wajib belok kiri', 'Hanya boleh berbelok ke kiri.', wajib(panah('M76 50H40', 21, 50, -90, PT, 10, 27, 20))),
        ('wajib-kanan', 'Wajib belok kanan', 'Hanya boleh berbelok ke kanan.', wajib(panah('M24 50H60', 79, 50, 90, PT, 10, 27, 20))),
        ('belok-kiri-depan', 'Wajib belok kiri di depan', 'Belok kiri di persimpangan setelah rambu ini.', wajib(panah('M62 76V55Q62 44 51 44H43', 25, 44, -90, PT, 10, 27, 19))),
        ('belok-kanan-depan', 'Wajib belok kanan di depan', 'Belok kanan di persimpangan setelah rambu ini.', wajib(cermin(panah('M62 76V55Q62 44 51 44H43', 25, 44, -90, PT, 10, 27, 19)))),
        ('lurus-atau-kiri', 'Wajib lurus atau belok kiri', 'Pilih salah satu dari dua arah itu.', wajib(panah('M59 77V37', 59, 20, 0, PT, 8.500, 22, 17) + panah('M59 62Q59 51 47 51H40', 24, 51, -90, PT, 8.500, 22, 17))),
        ('lurus-atau-kanan', 'Wajib lurus atau belok kanan', 'Pilih salah satu dari dua arah itu.', wajib(cermin(panah('M59 77V37', 59, 20, 0, PT, 8.500, 22, 17) + panah('M59 62Q59 51 47 51H40', 24, 51, -90, PT, 8.500, 22, 17)))),
        ('lewat-kiri', 'Wajib melewati sisi kiri', 'Lewat di kiri pulau jalan atau penghalang.', wajib(_bawah)),
        ('lewat-kanan', 'Wajib melewati sisi kanan', 'Lewat di kanan pulau jalan atau penghalang.', wajib(cermin(_bawah))),
        ('lewat-dua-sisi', 'Boleh lewat kiri atau kanan', 'Pilih salah satu sisi. Keduanya menuju jalan yang sama.', wajib(panah('M46 30 35 51', 27, 67, 207, PT, 8, 20, 16) + panah('M54 30 65 51', 73, 67, 153, PT, 8, 20, 16))),
        ('wajib-bundaran', 'Wajib mengikuti arah bundaran', 'Putari bundaran sesuai arah panah, yaitu searah jarum jam.', wajib(''.join(f'<g transform="rotate({a} 50 50)">' + panah('M30.500 61.300A22.500 22.500 0 0 1 47.500 27.700', 63, 28.6, 97, PT, 7.500, 19, 14.500) + '</g>' for a in (0, 120, 240)))),
    ]),
    ('Jalur khusus', [
        ('jalur-motor', 'Jalur wajib sepeda motor', 'Pengendara motor wajib memakai jalur ini.', wajib(ikon('t:motorcycle', 50, 50, 54, PT))),
        ('jalur-bus', 'Jalur khusus bus', 'Hanya untuk bus. Kendaraan lain dilarang masuk.', wajib(ikon('m:bus', 50, 50, 48, PT))),
        ('jalur-truk', 'Jalur wajib mobil barang', 'Mobil barang wajib memakai jalur ini.', wajib(ikon('m:truck', 50, 50, 52, PT))),
        ('jalur-pejalan', 'Jalur khusus pejalan kaki', 'Kendaraan dilarang masuk. Pejalan kaki wajib memakai jalur ini.', wajib(ikon('m:walk', 50, 50, 54, PT))),
        ('jalur-sepeda', 'Jalur khusus sepeda', 'Hanya untuk sepeda.', wajib(ikon('m:bicycle', 50, 50, 56, PT))),
        ('jalur-becak', 'Jalur khusus becak', 'Hanya untuk becak.', wajib(garis('M26 36H51V56H30ZM51 56 65 34H73', PT, 5) + ''.join(f'<circle cx="{x}" cy="64" r="9.500" fill="none" stroke="{PT}" stroke-width="4.500"/>' for x in (33, 68)))),
        ('jalur-kuda', 'Jalur khusus penunggang kuda', 'Hanya untuk penunggang kuda.', wajib(ikon('m:horse-human', 50, 50, 50, PT))),
    ]),
    ('Kecepatan paling rendah', [
        ('minimal-60', 'Kecepatan paling rendah 60 km/jam', 'Jangan melaju lebih pelan dari angka di rambu. Biasanya di jalan tol.', wajib(huruf('60', 50, 50, 34, PT, lebar=60))),
        ('akhir-minimal-60', 'Akhir kecepatan paling rendah 60 km/jam', 'Batas kecepatan paling rendah tidak berlaku lagi.', wajib(huruf('60', 50, 50, 34, PT, lebar=60), True)),
    ]),
]

_q = lambda k, s=46, w=H: layanan(ikon(k, 50, 50, s, w))
_e = lambda k: papan(ikon(k, 50, 45, 46, PT) + panah('M36 79H58', 71, 79, 90, PT, 5, 13, 10), HJ)
PETUNJUK = [
    ('Pengaturan lalu lintas', [
        ('satu-arah', 'Jalan satu arah', 'Kendaraan hanya boleh berjalan searah panah.', papan(panah('M50 79V41', 50, 20, 0, PT, 11, 30, 22))),
        ('buntu', 'Jalan buntu', 'Jalan tidak tembus. Cari jalan lain.', papan(garis('M50 80V38', PT, 11) + garis('M28 32H72', M, 14))),
        ('prioritas-depan', 'Mendapat prioritas dari arah depan', 'Kamu boleh jalan lebih dulu. Kendaraan dari depan harus menunggu.', papan(panah('M37 76V42', 37, 23, 0, PT, 10, 25, 19) + panah('M66 26V58', 66, 74, 180, M, 7, 18, 15))),
        ('tempat-putar-balik', 'Tempat putar balik', 'Boleh memutar balik di sini setelah lalu lintas aman.', papan(cermin(_balik(PT)))),
        ('zebra', 'Tempat penyeberangan pejalan kaki', 'Letak penyeberangan persis di sini. Dahulukan orang yang menyeberang.', papan(f'<path d="M50 18 84 78H16Z" fill="{PT}"/>' + ikon('t:pedestrian_crosswalk', 50, 58, 34))),
        ('tol-awal', 'Awal jalan tol', 'Setelah rambu ini berlaku aturan jalan tol. Sepeda motor dan pejalan kaki dilarang masuk.', papan(garis('M39 80 45 22M61 80 55 22', PT, 6.500) + garis('M26 40H74', PT, 7) + garis('M50 72V62M50 54V48M50 33V28', PT, 3))),
        ('tol-akhir', 'Akhir jalan tol', 'Aturan jalan tol berakhir. Siap untuk jalan biasa.', papan(garis('M39 80 45 22M61 80 55 22', PT, 6.500) + garis('M26 40H74', PT, 7) + garis('M50 72V62M50 54V48M50 33V28', PT, 3) + garis('M14 86 86 14', M, 7))),
        ('terowongan', 'Terowongan', 'Nyalakan lampu utama dan jangan berhenti di dalam.', papan(f'<path d="M20 78V47A30 28 0 0 1 80 47V78H66L58 50H42L34 78Z" fill="{PT}"/>')),
        ('jurusan', 'Petunjuk jurusan', 'Papan hijau menunjukkan arah kota atau tempat yang dituju.', papan(huruf('Tanjung', 41, 38, 11, PT, 700) + huruf('Amuntai', 42, 62, 11, PT, 700) + panah('M82 46V38', 82, 29.5, 0, PT, 4, 11, 8.500) + panah('M88 62H82', 74, 62, -90, PT, 4, 11, 8.500) + garis('M8 50H92', PT, 1.300), HJ, 96, 58)),
    ]),
    ('Kendaraan dan angkutan umum', [
        ('parkir', 'Tempat parkir', 'Boleh parkir di sini.', papan(huruf('P', 51, 50, 48, PT))),
        ('parkir-disabilitas', 'Parkir khusus penyandang disabilitas', 'Jangan dipakai kalau bukan penyandang disabilitas.', papan(huruf('P', 33, 50, 34, PT) + ikon('m:wheelchair', 65, 50, 34, PT))),
        ('halte', 'Tempat berhenti bus', 'Bus menaikkan dan menurunkan penumpang di sini.', _q('m:bus-stop', 48)),
        ('taksi', 'Tempat berhenti taksi', 'Taksi menunggu penumpang di sini.', _q('m:taxi')),
        ('terminal', 'Terminal bus', 'Arah atau letak terminal penumpang.', _q('m:bus', 44)),
        ('stasiun', 'Stasiun kereta api', 'Arah atau letak stasiun.', _q('m:train', 44)),
        ('pelabuhan', 'Pelabuhan', 'Arah atau letak pelabuhan.', _q('m:ferry', 48)),
        ('bandara', 'Bandar udara', 'Arah atau letak bandara.', layanan(ikon('m:airplane', 50, 50, 48, H, putar=45))),
        ('spbu', 'Pompa bensin (SPBU)', 'Tempat mengisi bahan bakar.', _q('m:gas-station', 44)),
        ('bengkel', 'Bengkel', 'Tempat memperbaiki kendaraan.', _q('m:wrench', 42)),
        ('jembatan-timbang', 'Jembatan timbang', 'Mobil barang wajib masuk untuk ditimbang.', layanan(ikon('m:truck', 50, 42, 36) + garis('M28 60H72', t=4) + huruf('TON', 50, 71, 9))),
    ]),
    ('Fasilitas umum dan sosial', [
        ('rumah-sakit', 'Rumah sakit', 'Jangan membunyikan klakson keras di sekitarnya.', layanan(f'<path d="M42 26H58V42H74V58H58V74H42V58H26V42H42Z" fill="{M}"/>')),
        ('puskesmas', 'Balai pertolongan pertama atau puskesmas', 'Tempat pertolongan kesehatan terdekat.', _q('m:medical-bag', 46, M)),
        ('apotek', 'Apotek', 'Tempat membeli obat.', _q('t:pharmacy', 42)),
        ('masjid', 'Masjid', 'Rumah ibadah umat Islam.', _q('m:mosque', 48)),
        ('gereja', 'Gereja', 'Rumah ibadah umat Kristen dan Katolik.', _q('m:church', 48)),
        ('pura', 'Pura', 'Rumah ibadah umat Hindu.', _q('m:temple-hindu', 48)),
        ('vihara', 'Wihara', 'Rumah ibadah umat Buddha.', _q('m:temple-buddhist', 48)),
        ('sekolah', 'Sekolah', 'Banyak anak-anak pada jam masuk dan pulang.', _q('m:school', 48)),
        ('perpustakaan', 'Perpustakaan', 'Arah atau letak perpustakaan.', _q('m:library', 48)),
        ('kantor-pos', 'Kantor pos', 'Arah atau letak kantor pos.', _q('m:email', 46)),
        ('telepon', 'Telepon umum', 'Tempat menelepon untuk keadaan darurat.', _q('m:phone', 42)),
        ('buang-sampah', 'Tempat pembuangan sampah', 'Buang sampah di tempat ini, bukan di jalan.', _q('m:delete', 44)),
        ('rumah-makan', 'Rumah makan', 'Tempat makan terdekat.', _q('m:silverware-fork-knife', 44)),
        ('kafe', 'Kedai minum', 'Tempat minum dan beristirahat.', _q('m:coffee', 44)),
        ('hotel', 'Hotel atau penginapan', 'Tempat menginap.', _q('m:bed', 48)),
        ('swalayan', 'Pasar swalayan', 'Tempat berbelanja.', _q('m:cart', 44)),
    ]),
    ('Wisata dan olahraga', [
        ('museum', 'Museum', 'Rambu wisata memakai warna dasar cokelat.', papan(ikon('m:bank', 50, 50, 52, PT), CK)),
        ('taman', 'Taman', 'Arah atau letak taman.', papan(ikon('m:pine-tree', 50, 50, 54, PT), CK)),
        ('pantai', 'Pantai', 'Arah atau letak pantai.', papan(ikon('m:beach', 50, 50, 54, PT), CK)),
        ('bumi-perkemahan', 'Bumi perkemahan', 'Tempat berkemah.', papan(ikon('m:tent', 50, 50, 54, PT), CK)),
        ('kolam-renang', 'Kolam renang', 'Arah atau letak kolam renang.', papan(ikon('m:swim', 50, 50, 54, PT), CK)),
        ('stadion', 'Lapangan olahraga', 'Banyak orang pada hari pertandingan.', papan(ikon('m:soccer', 50, 50, 52, PT), CK)),
    ]),
    ('Keadaan darurat', [
        ('evakuasi-tsunami', 'Jalur evakuasi tsunami', 'Ikuti panah ke tempat yang lebih tinggi.', _e('m:waves')),
        ('evakuasi-gunung', 'Jalur evakuasi gunung api', 'Ikuti panah menjauhi gunung.', _e('m:volcano')),
        ('evakuasi-gempa', 'Jalur evakuasi gempa bumi', 'Ikuti panah ke tempat terbuka.', _e('m:home-alert')),
        ('titik-kumpul', 'Titik kumpul', 'Berkumpul di sini saat keadaan darurat.', papan(ikon('m:account-group', 50, 50, 46, PT) + ''.join(f'<g transform="rotate({a} 50 50)">' + panah('M20 20 24 24', 31, 31, 135, PT, 5, 12, 9) + '</g>' for a in (0, 90, 180, 270)), HJ)),
        ('jalur-penyelamat', 'Jalur penyelamat', 'Tempat menghentikan kendaraan yang remnya blong.', papan(ikon('m:truck', 44, 42, 34, PT, putar=-24) + f'<path d="M80 40 22 72H80Z" fill="{PT}"/>')),
    ]),
]
KELOMPOK = [
    ('peringatan', 'Rambu peringatan', 'Belah ketupat kuning dengan gambar hitam. Isinya memberi tahu ada bahaya atau perubahan jalan di depan.', PERINGATAN),
    ('larangan', 'Rambu larangan', 'Lingkaran putih bertepi merah. Isinya hal yang tidak boleh dilakukan.', LARANGAN),
    ('perintah', 'Rambu perintah', 'Lingkaran biru dengan gambar putih. Isinya hal yang wajib dilakukan.', PERINTAH),
    ('petunjuk', 'Rambu petunjuk', 'Papan persegi berwarna biru, hijau, atau cokelat. Isinya arah, tempat, dan fasilitas.', PETUNJUK),
]
SEMUA = [(g, *r) for g, _, _, d in KELOMPOK for _, s in d for r in s]


def svg(isi, judul='', kls='rb'):
    return f'<svg class="{kls}" viewBox="0 0 100 100"' + (f' role="img" aria-label="{judul}"' if judul else ' aria-hidden="true"') + f'>{isi}</svg>'


if __name__ == '__main__':
    import collections
    import gambar_rambu
    ulang = [k for k, v in collections.Counter(r[1] for r in SEMUA).items() if v > 1]
    print(len(SEMUA), {k[0]: sum(len(s) for _, s in k[3]) for k in KELOMPOK}, 'id ganda:', ulang, 'KB:', round(sum(len(r[4]) for r in SEMUA) / 1024))
    gambar_rambu.simpan()
    open('/tmp/rambu.html', 'w').write('<meta charset="utf-8"><style>body{margin:8px;font:11px/1.2 sans-serif;display:grid;grid-template-columns:repeat(14,1fr);gap:8px;background:#dfe5e3}div{text-align:center}svg{width:100%}</style>' + ''.join(f'<div>{svg(r[4])}{r[1]}</div>' for r in SEMUA))
