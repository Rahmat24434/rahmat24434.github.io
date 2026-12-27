"""Halaman per jenis undangan: judul, pengantar, contoh kata-kata untuk WhatsApp, dan tanya jawab.
Penanda {nama} {tamu} {tanggal} {jam} {tempat} diganti langsung oleh isian di atas halaman."""

S1 = "Assalamu'alaikum warahmatullahi wabarakatuh"
S2 = "Wassalamu'alaikum warahmatullahi wabarakatuh"
WT = '{tanggal}\n{jam}\n{tempat}'
WT2 = 'Hari, tanggal: {tanggal}\nWaktu: {jam}\nTempat: {tempat}'

# slug: jenis, judul halaman, deskripsi, h1, pengantar, label nama, contoh nama, daftar contoh [(judul, teks)], tanya jawab
HAL = {}


def hal(slug, jenis, judul, desk, h1, lede, label, contoh, kata, tanya):
    HAL[slug] = dict(jenis=jenis, judul=judul, desk=desk, h1=h1, lede=lede, label=label, contoh=contoh, kata=kata, tanya=tanya)


hal('pernikahan', 'nikah', 'Undangan Pernikahan Digital Gratis dan Contoh Kata-Katanya',
    'Buat undangan nikah digital dengan nama tamu, peta, dan konfirmasi WhatsApp. Ada juga contoh kata-kata undangan pernikahan untuk dikirim lewat WA.',
    'Undangan pernikahan digital', 'Pilih tema, isi nama dan tempat, lalu kirim ke tiap tamu dengan namanya sendiri. Kalau cukup lewat pesan, contoh kata-katanya ada di bawah.',
    'Nama mempelai', 'Nurul & Fikri', [
        ('Resmi, bernuansa Islam', f'{S1}\n\nKepada Yth.\n{{tamu}}\n\nDengan memohon rahmat dan rida Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami:\n\n*{{nama}}*\n\n{WT2}\n\nMerupakan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.\n\n{S2}'),
        ('Resmi, umum', f'Kepada Yth.\n{{tamu}}\n\nDengan penuh sukacita, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di hari pernikahan kami:\n\n*{{nama}}*\n\n{WT2}\n\nKehadiran dan doa restu Bapak/Ibu/Saudara/i sangat berarti bagi kami.\n\nHormat kami,\n{{nama}} beserta keluarga'),
        ('Kristen dan Katolik', f'Salam sejahtera dalam kasih Tuhan,\n\nKepada Yth.\n{{tamu}}\n\nAtas kasih karunia Tuhan, kami akan menerima pemberkatan pernikahan:\n\n*{{nama}}*\n\n{WT2}\n\nKami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan rumah tangga kami.\n\nTuhan memberkati.'),
        ('Singkat untuk teman', f'Halo {{tamu}}!\n\nAkhirnya sampai juga di kabar ini: kami mau menikah.\n\n*{{nama}}*\n{WT}\n\nKami senang sekali kalau kamu bisa datang. Kabari ya kalau jadi hadir.'),
        ('Untuk grup kantor', f'Selamat pagi, Bapak/Ibu dan rekan-rekan.\n\nMohon izin menyampaikan kabar bahagia. Kami mengundang Bapak/Ibu dan rekan-rekan untuk hadir di pernikahan kami:\n\n*{{nama}}*\n{WT}\n\nMohon maaf undangannya saya sampaikan lewat grup, tanpa mengurangi rasa hormat. Terima kasih atas doanya.'),
        ('Untuk warga satu RT', f'{S1}\n\nBapak/Ibu warga yang kami hormati,\n\nKami mohon izin sekaligus mengundang Bapak/Ibu untuk hadir di acara pernikahan putra/putri kami:\n\n*{{nama}}*\n\n{WT2}\n\nMohon maaf bila selama persiapan dan pelaksanaan acara ada jalan yang tertutup atau suara yang mengganggu. Terima kasih atas pengertian dan bantuannya.\n\n{S2}'),
        ('Pengingat sehari sebelum acara', f'Halo {{tamu}}, sekadar mengingatkan ya. Besok kami menikah:\n\n*{{nama}}*\n{WT}\n\nHati-hati di jalan dan sampai jumpa di sana!'),
        ('Mohon doa, acara terbatas', f'Kepada Yth.\n{{tamu}}\n\nKami bermaksud melangsungkan pernikahan:\n\n*{{nama}}*\n{{tanggal}}\n\nKarena tempatnya terbatas, acaranya hanya dihadiri keluarga inti. Kami mohon doa restu Bapak/Ibu/Saudara/i dari rumah. Semoga lain waktu kita bisa berkumpul.'),
    ], [
        ('Apakah sopan mengundang lewat WhatsApp?', 'Sekarang sudah lazim. Kirim satu per satu dengan menyebut nama tamunya, dan untuk orang yang dituakan sebaiknya tetap datang langsung atau menelepon dulu.'),
        ('Berapa lama sebelum acara undangannya dikirim?', 'Umumnya dua sampai tiga minggu sebelumnya, lalu diingatkan lagi sehari sebelum acara. Tamu dari luar kota lebih baik diberi tahu sebulan sebelumnya.'),
        ('Apakah nama tamu bisa ditulis di undangannya?', 'Bisa. Tempel daftar nama di bagian Tamu, dan setiap orang mendapat tautan dengan namanya sendiri di sampul.'),
    ])

hal('lamaran', 'lamaran', 'Undangan Lamaran dan Tunangan Digital, Lengkap Contoh Katanya',
    'Buat undangan lamaran atau tunangan yang bisa dibuka di HP, plus contoh kata-kata undangan lamaran untuk keluarga, teman, dan tetangga lewat WA.',
    'Undangan lamaran dan tunangan', 'Untuk acara keluarga yang tamunya sedikit tetapi tetap ingin rapi.', 'Nama pasangan', 'Dinda & Reza', [
        ('Untuk keluarga besar', f'{S1}\n\nKepada Yth.\n{{tamu}}\n\nDengan memohon rida Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menyaksikan acara lamaran:\n\n*{{nama}}*\n\n{WT2}\n\nKehadiran dan doa Bapak/Ibu/Saudara/i sangat berarti bagi kedua keluarga.\n\n{S2}'),
        ('Resmi, umum', f'Kepada Yth.\n{{tamu}}\n\nKami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara lamaran:\n\n*{{nama}}*\n\n{WT2}\n\nAcaranya sederhana dan dihadiri keluarga dekat. Terima kasih atas kesediaannya.'),
        ('Singkat untuk sahabat', f'{{tamu}}, tolong luangkan waktu ya. Kami mau lamaran!\n\n*{{nama}}*\n{WT}\n\nTidak banyak yang kami undang, jadi kedatanganmu berarti sekali.'),
        ('Minta bantuan jadi rombongan', f'{S1}\n\nPakde, Bude, Om, dan Tante,\n\nKami mohon kesediaannya mendampingi rombongan lamaran:\n\n*{{nama}}*\n{WT}\n\nRombongan berkumpul satu jam sebelumnya di rumah. Mohon kabar siapa saja yang bisa ikut supaya kendaraannya cukup.\n\n{S2}'),
    ], [
        ('Apa bedanya lamaran dan tunangan?', 'Lamaran adalah kedatangan keluarga untuk meminta kesediaan, biasanya dari pihak laki-laki. Tunangan menandai bahwa keduanya sudah sepakat menikah, sering dengan tukar cincin. Banyak keluarga menggabungkannya dalam satu acara.'),
        ('Siapa saja yang diundang?', 'Biasanya keluarga inti, om dan tante, sahabat dekat, serta tetangga kiri kanan. Tamu lainnya diundang saat resepsi.'),
    ])

hal('ulang-tahun', 'ultah', 'Undangan Ulang Tahun Digital Anak dan Dewasa, Gratis',
    'Buat undangan ulang tahun anak atau dewasa dengan tema roket, kado, dan domba. Ada contoh kata-kata undangan ulang tahun untuk dikirim lewat WA.',
    'Undangan ulang tahun', 'Kadonya terbuka atau roketnya meluncur waktu undangan dibuka. Cocok untuk anak, remaja, sampai orang tua.', 'Nama yang berulang tahun', 'Arka', [
        ('Anak, ditulis dari si kecil', f'Halo {{tamu}}!\n\nAku {{nama}}. Sebentar lagi aku ulang tahun. Datang ya, kita main dan makan kue bersama!\n\n{WT}\n\nSampai ketemu!'),
        ('Anak, untuk orang tua teman', f'Selamat pagi, Bapak/Ibu.\n\nKami mengundang {{tamu}} untuk ikut merayakan ulang tahun anak kami, *{{nama}}*.\n\n{WT}\n\nBapak/Ibu boleh ikut menemani. Kalau anaknya punya alergi makanan, mohon kabari kami supaya hidangannya bisa disesuaikan. Terima kasih.'),
        ('Teman sekelas', f'Teman-teman, *{{nama}}* mau ulang tahun!\n\n{WT}\n\nPakai baju yang nyaman karena ada permainan. Ditunggu ya.'),
        ('Ulang tahun ke-17', f'Hai {{tamu}},\n\nUmur 17 cuma sekali, jadi aku ingin merayakannya bersama orang-orang dekat.\n\n*Ulang tahun {{nama}}*\n{WT}\n\nBusana: hitam atau putih. Kabari paling lambat tiga hari sebelumnya ya.'),
        ('Dewasa, makan malam', f'Halo {{tamu}},\n\nSaya mengundang kamu makan malam di hari ulang tahun saya.\n\n{WT}\n\nTidak perlu bawa apa-apa, cukup datang dan bercerita. Tolong kabari kalau bisa hadir.\n\n{{nama}}'),
        ('Pesta kejutan', f'Ssst, jangan bilang siapa-siapa.\n\nKami mau membuat kejutan untuk *{{nama}}*.\n\n{WT}\n\nTolong datang 30 menit lebih awal dan jangan mengirim pesan apa pun ke orangnya. Sampai jumpa di tempat!'),
        ('Syukuran ulang tahun orang tua', f'{S1}\n\nKepada Yth.\n{{tamu}}\n\nDengan rasa syukur atas umur dan kesehatan yang Allah berikan, kami mengundang Bapak/Ibu/Saudara/i di acara syukuran ulang tahun orang tua kami, *{{nama}}*.\n\n{WT2}\n\nMohon doanya. Terima kasih.\n\n{S2}'),
    ], [
        ('Tema apa yang cocok untuk anak?', 'Roket antariksa, Kado kejutan, dan dua tema domba. Kalau umurnya diisi 12 tahun atau kurang, kalimat di undangannya ikut menyesuaikan untuk anak.'),
        ('Apakah bisa dipakai tanpa nomor WhatsApp?', 'Bisa. Nomor hanya diperlukan kalau ingin tamu mengonfirmasi kehadiran.'),
    ])

hal('aqiqah', 'aqiqah', 'Undangan Aqiqah Digital dan Contoh Kata Tasyakuran Aqiqah',
    'Buat undangan aqiqah bergambar domba tidur di awan, dengan nama bayi, tanggal lahir, dan peta. Lengkap dengan contoh kata undangan aqiqah untuk WA.',
    'Undangan aqiqah', 'Nama si kecil, tanggal lahirnya, dan doa untuknya dalam satu tautan.', 'Nama bayi', 'Aisyah Humaira', [
        ('Resmi', f'{S1}\n\nKepada Yth.\n{{tamu}}\n\nDengan rasa syukur kepada Allah SWT atas kelahiran buah hati kami, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara tasyakuran aqiqah:\n\n*{{nama}}*\n\n{WT2}\n\nMohon doanya agar anak kami tumbuh sehat, saleh, dan berbakti kepada orang tua.\n\n{S2}'),
        ('Singkat', f'{S1}\n\nKami mengundang {{tamu}} di acara aqiqah putra/putri kami, *{{nama}}*.\n\n{WT}\n\nMohon doa dan kehadirannya. Terima kasih.'),
        ('Dengan pengajian ibu-ibu', f'{S1}\n\nIbu-ibu yang dirahmati Allah,\n\nKami mengundang Ibu untuk mengaji bersama di acara aqiqah dan pemberian nama anak kami, *{{nama}}*.\n\n{WT}\n\nMohon membawa buku Yasin atau maulid masing-masing. Terima kasih atas kehadirannya.\n\n{S2}'),
        ('Mengantar nasi kotak aqiqah', f'{S1}\n\nAlhamdulillah, telah lahir buah hati kami, *{{nama}}*.\n\nBersama pesan ini kami kirimkan hidangan aqiqah untuk {{tamu}}. Semoga berkenan, dan mohon doanya agar anak kami menjadi anak yang saleh.\n\n{S2}'),
        ('Kabar kelahiran', f'Alhamdulillah, sudah lahir dengan selamat anak kami, *{{nama}}*, pada {{tanggal}}.\n\nIbu dan bayinya sehat. Terima kasih atas doa {{tamu}}. Kabar aqiqahnya menyusul ya.'),
    ], [
        ('Kapan aqiqah dilaksanakan?', 'Banyak keluarga memilih hari ketujuh setelah kelahiran. Kalau belum memungkinkan, sebagian ulama membolehkannya di hari lain. Tanyakan kepada ustaz atau penyuluh agama di KUA setempat untuk keadaan keluargamu.'),
        ('Apakah tanggal lahir harus diisi?', 'Tidak. Kalau dikosongkan, bagian tanggal lahirnya tidak ditampilkan.'),
    ])

hal('khitanan', 'khitan', 'Undangan Khitanan Digital dan Contoh Kata Undangan Sunatan',
    'Buat undangan khitanan atau sunatan dengan tema pintu ukir, songket, dan lampion. Tersedia contoh kata undangan khitanan untuk WA dan warga sekitar.',
    'Undangan khitanan', 'Untuk tasyakuran sunatan di rumah atau di gedung, dengan nama tamu di sampulnya.', 'Nama anak', 'Muhammad Rafa Alfarizi', [
        ('Resmi', f'{S1}\n\nKepada Yth.\n{{tamu}}\n\nDengan rasa syukur kepada Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara tasyakuran khitanan putra kami:\n\n*{{nama}}*\n\n{WT2}\n\nMohon doanya agar putra kami lekas sembuh dan menjadi anak yang saleh.\n\n{S2}'),
        ('Singkat untuk tetangga', f'{S1}\n\nBapak/Ibu tetangga yang kami hormati, kami mengundang di acara syukuran khitanan anak kami, *{{nama}}*.\n\n{WT}\n\nMohon doa dan kehadirannya.\n\n{S2}'),
        ('Dengan hiburan malam', f'{S1}\n\nKami mengundang {{tamu}} di acara khitanan putra kami, *{{nama}}*.\n\n{WT}\n\nMalamnya ada hiburan untuk warga. Kami mohon maaf bila suaranya terdengar sampai larut, dan terima kasih atas izinnya.\n\n{S2}'),
        ('Grup teman kantor', f'Selamat siang, rekan-rekan.\n\nMohon izin menyampaikan undangan khitanan anak saya, *{{nama}}*.\n\n{WT}\n\nTanpa mengurangi rasa hormat, undangannya saya sampaikan lewat grup. Terima kasih atas doanya.'),
    ], [
        ('Kapan waktu yang pas mengadakan syukuran?', 'Banyak keluarga mengadakannya beberapa hari setelah khitan supaya anaknya sudah lebih nyaman duduk dan bertemu tamu.'),
    ])

hal('syukuran', 'syukuran', 'Undangan Syukuran Digital: Rumah Baru, Wisuda, Haji, Usaha',
    'Buat undangan syukuran rumah baru, wisuda, keberangkatan haji atau umrah, dan usaha baru. Ada contoh kata-kata undangan syukuran untuk WA.',
    'Undangan syukuran', 'Rumah baru, kelulusan, keberangkatan haji, atau usaha yang baru dibuka.', 'Tuan rumah', 'Keluarga Bapak Hartono', [
        ('Rumah baru', f'{S1}\n\nKepada Yth.\n{{tamu}}\n\nDengan rasa syukur kepada Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara syukuran rumah baru kami.\n\n{WT2}\n\nMohon doanya agar rumah ini membawa berkah dan ketenteraman.\n\nHormat kami,\n{{nama}}\n\n{S2}'),
        ('Berangkat haji atau umrah', f'{S1}\n\nKepada Yth.\n{{tamu}}\n\nInsyaallah dalam waktu dekat kami berangkat ke Tanah Suci. Kami mengundang Bapak/Ibu/Saudara/i di acara pamitan dan doa bersama.\n\n{WT2}\n\nKami mohon maaf lahir dan batin atas segala kesalahan, serta mohon doa agar perjalanan ibadahnya lancar.\n\n{{nama}}\n\n{S2}'),
        ('Wisuda', f'Halo {{tamu}},\n\nAlhamdulillah, kuliahnya selesai juga. Kami mengadakan syukuran kecil dan ingin merayakannya bersama kamu.\n\n{WT}\n\nDatang ya, sekalian makan siang.\n\n{{nama}}'),
        ('Usaha baru', f'Kepada Yth.\n{{tamu}}\n\nDengan rasa syukur, kami mengundang Bapak/Ibu/Saudara/i di acara syukuran pembukaan usaha kami.\n\n{WT2}\n\nMohon doanya agar usaha ini lancar dan bermanfaat bagi banyak orang.\n\n{{nama}}'),
        ('Umum dan singkat', f'Kami mengundang {{tamu}} untuk hadir di acara syukuran di rumah.\n\n{WT}\n\nAcaranya sederhana, doa bersama lalu makan. Kami tunggu kedatangannya.\n\n{{nama}}'),
    ], [
        ('Apakah judul syukurannya bisa diganti?', 'Bisa. Tulis sendiri judulnya, misalnya Syukuran Wisuda atau Walimatus Safar, dan judul itu tampil besar di sampul.'),
    ])

hal('buka-bersama', 'bukber', 'Undangan Buka Puasa Bersama Digital dan Contoh Kata Bukber',
    'Buat undangan buka puasa bersama dengan tema malam dan lampion, lalu bagikan lewat WA. Ada contoh kata undangan bukber untuk kantor, alumni, dan warga.',
    'Undangan buka puasa bersama', 'Bulan sabitnya naik dan lampionnya turun waktu undangan dibuka. Tamu bisa mengabari jumlah orangnya lewat WhatsApp.', 'Yang mengundang', 'Alumni SMAN 1 angkatan 2015', [
        ('Kantor, resmi', f'{S1}\n\nBapak/Ibu dan rekan-rekan yang kami hormati,\n\nDalam rangka mempererat silaturahmi di bulan Ramadan, kami mengundang Bapak/Ibu untuk hadir di acara buka puasa bersama.\n\n{WT2}\n\nMohon konfirmasi kehadiran paling lambat tiga hari sebelumnya untuk kebutuhan konsumsi. Terima kasih.\n\n{{nama}}\n\n{S2}'),
        ('Alumni', f'Assalamu\'alaikum, teman-teman!\n\nSudah setahun tidak kumpul. Ayo buka bersama:\n\n{WT}\n\nIsi daftar hadirnya di grup ya supaya mejanya bisa dipesan. Ditunggu!\n\n{{nama}}'),
        ('Warga dan jemaah masjid', f'{S1}\n\nBapak/Ibu jemaah yang dirahmati Allah,\n\nKami mengundang Bapak/Ibu sekeluarga untuk berbuka puasa bersama, dilanjutkan salat Magrib berjemaah.\n\n{WT2}\n\nBagi yang ingin menyumbang takjil, silakan menghubungi panitia.\n\n{{nama}}\n\n{S2}'),
        ('Patungan dengan teman', f'Halo {{tamu}}, jadi bukber ya!\n\n{WT}\n\nPatungannya ditransfer ke bendahara paling lambat dua hari sebelumnya. Kalau batal, tolong kabari lebih awal supaya tempatnya tidak kosong.\n\n{{nama}}'),
        ('Keluarga besar', f'{S1}\n\nPakde, Bude, Om, Tante, dan sepupu semua,\n\nTahun ini kami jadi tuan rumah buka puasa bersama.\n\n{WT}\n\nSilakan bawa satu masakan andalan supaya mejanya ramai. Sampai jumpa!\n\n{{nama}}'),
    ], [
        ('Kapan Ramadan 2027 dimulai?', 'Diperkirakan sekitar 8 Februari 2027. Tanggal pastinya menunggu sidang isbat Kementerian Agama. Jadwal magrib tiap kota ada di <a href="/hitungku/jadwal-imsakiyah-2027.html">jadwal imsakiyah 2027</a>.'),
        ('Jam berapa sebaiknya tamu datang?', 'Tulis jam mulai 30 menit sebelum magrib, supaya ada waktu parkir, duduk, dan mengambil takjil.'),
    ])

hal('halalbihalal', 'halal', 'Undangan Halalbihalal Digital dan Contoh Kata-Katanya',
    'Buat undangan halalbihalal keluarga, kantor, RT, atau alumni setelah Idulfitri, plus contoh kata-kata undangan halalbihalal untuk dikirim lewat WA.',
    'Undangan halalbihalal', 'Kumpul keluarga, kantor, atau alumni setelah Lebaran, dengan satu tautan untuk semua orang.', 'Yang mengundang', 'Keluarga besar almarhum Bapak Sastro', [
        ('Kantor', f'{S1}\n\nBapak/Ibu dan rekan-rekan yang kami hormati,\n\nMasih dalam suasana Idulfitri, kami mengundang Bapak/Ibu untuk hadir di acara halalbihalal.\n\n{WT2}\n\nMohon maaf lahir dan batin. Terima kasih atas kehadirannya.\n\n{{nama}}\n\n{S2}'),
        ('Keluarga besar', f'{S1}\n\nKeluarga besar yang kami sayangi,\n\nMari berkumpul di acara halalbihalal tahun ini.\n\n{WT}\n\nTolong tulis jumlah keluarga yang ikut di grup supaya hidangannya cukup. Mohon maaf lahir dan batin.\n\n{{nama}}\n\n{S2}'),
        ('Warga RT', f'{S1}\n\nBapak/Ibu warga yang kami hormati,\n\nKami mengundang Bapak/Ibu sekeluarga untuk bersilaturahmi dan saling memaafkan di acara halalbihalal warga.\n\n{WT2}\n\nHidangan dibawa dari rumah masing-masing untuk dinikmati bersama. Terima kasih.\n\n{{nama}}\n\n{S2}'),
        ('Alumni', f'Halo {{tamu}}, mohon maaf lahir dan batin ya!\n\nMumpung banyak yang mudik, ayo halalbihalal:\n\n{WT}\n\nBoleh bawa keluarga. Kabari di grup kalau bisa datang.\n\n{{nama}}'),
    ], [
        ('Ditulis halalbihalal atau halal bihalal?', 'KBBI menulisnya serangkai: halalbihalal.'),
        ('Kapan Idulfitri 2027?', 'Diperkirakan sekitar 10 Maret 2027. Tanggal pastinya menunggu sidang isbat Kementerian Agama.'),
    ])

hal('pengajian', 'pengajian', 'Undangan Pengajian, Tahlil, dan Tabligh Akbar Digital',
    'Buat undangan pengajian, tahlil, haul, atau tabligh akbar yang bisa dibagikan lewat WA, lengkap dengan contoh kata-kata undangan yang sopan.',
    'Undangan pengajian dan tahlil', 'Pengajian rutin, tabligh akbar, tahlil, haul, Maulid, atau Isra Mikraj.', 'Yang mengundang', 'Pengurus Masjid Al-Hidayah', [
        ('Pengajian rutin', f'{S1}\n\nBapak/Ibu jemaah yang dirahmati Allah,\n\nKami mengundang Bapak/Ibu untuk hadir di pengajian rutin.\n\n{WT2}\n\nSemoga Allah memudahkan langkah kita ke majelis ilmu. Terima kasih.\n\n{{nama}}\n\n{S2}'),
        ('Tabligh akbar', f'{S1}\n\nHadirilah tabligh akbar bersama penceramah dari luar daerah.\n\n{WT2}\n\nTerbuka untuk umum. Mohon menjaga ketertiban, kebersihan, dan parkir yang rapi.\n\n{{nama}}\n\n{S2}'),
        ('Tahlil 7, 40, atau 100 hari', f'{S1}\n\nKepada Yth.\n{{tamu}}\n\nKami mengundang Bapak/Ibu/Saudara/i untuk mendoakan almarhum/almarhumah orang tua kami di acara tahlil dan doa bersama.\n\n{WT2}\n\nAtas doa dan kehadirannya, kami mengucapkan terima kasih. Semoga Allah membalas dengan kebaikan.\n\n{{nama}}\n\n{S2}'),
        ('Haul', f'{S1}\n\nKepada Yth.\n{{tamu}}\n\nDalam rangka haul almarhum/almarhumah, kami mengundang Bapak/Ibu/Saudara/i untuk berdoa bersama.\n\n{WT2}\n\nTerima kasih atas kehadiran dan doanya.\n\n{{nama}}\n\n{S2}'),
        ('Isra Mikraj atau Maulid', f'{S1}\n\nBapak/Ibu yang kami hormati,\n\nKami mengundang Bapak/Ibu sekeluarga di peringatan hari besar Islam di masjid kita.\n\n{WT2}\n\nMari hadir bersama anak-anak agar mereka mengenal dan mencintai Rasulullah.\n\n{{nama}}\n\n{S2}'),
    ], [
        ('Bagaimana menulis nama almarhum di judul?', 'Isi judulnya, misalnya Tahlil 40 Hari Almarhum Bapak Sastro. Judul panjang otomatis dikecilkan supaya muat.'),
    ])

hal('reuni', 'reuni', 'Undangan Reuni Digital Sekolah dan Keluarga, Contoh Katanya',
    'Buat undangan reuni sekolah, kampus, atau keluarga dengan hitung mundur dan konfirmasi WhatsApp. Ada contoh kata undangan reuni yang santai dan resmi.',
    'Undangan reuni', 'Kumpulkan lagi teman satu angkatan. Yang hadir bisa langsung mengabari panitia lewat WhatsApp.', 'Yang mengundang', 'Panitia Reuni Angkatan 2007', [
        ('Santai', f'Halo {{tamu}}!\n\nMasih ingat bangku belakang dan kantin yang selalu penuh? Ayo kumpul lagi:\n\n{WT}\n\nBoleh bawa pasangan dan anak. Kabari ya kalau bisa datang.\n\n{{nama}}'),
        ('Resmi', f'Kepada Yth.\n{{tamu}}\n\nDalam rangka mempererat hubungan antaralumni, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara reuni.\n\n{WT2}\n\nBesar harapan kami Bapak/Ibu/Saudara/i dapat hadir. Terima kasih.\n\n{{nama}}'),
        ('Mengumpulkan iuran', f'Teman-teman, persiapan reuni sudah jalan.\n\n{WT}\n\nIuran dipakai untuk tempat, makan siang, dan kaus. Mohon ditransfer paling lambat dua minggu sebelum acara supaya pesanannya bisa dikunci. Terima kasih!\n\n{{nama}}'),
        ('Mengundang guru', f'Kepada Yth.\nBapak/Ibu Guru kami\n\nKami, para murid Bapak/Ibu, akan mengadakan reuni dan sangat berharap Bapak/Ibu berkenan hadir.\n\n{WT2}\n\nKami siap menjemput dan mengantar pulang. Terima kasih atas semua ilmu dan kesabarannya.\n\nHormat kami,\n{{nama}}'),
    ], [
        ('Bagaimana mendata siapa yang hadir?', 'Isi nomor WhatsApp panitia di bagian Konfirmasi kehadiran. Setiap jawaban masuk sebagai pesan berisi nama dan jumlah orangnya.'),
    ])

hal('acara', 'acara', 'Undangan Rapat, Arisan, Peresmian, dan Acara Lain, Gratis',
    'Buat undangan digital untuk rapat, arisan, peresmian usaha, wisuda, atau acara kantor. Ada contoh kata-kata undangan rapat dan peresmian untuk WA.',
    'Undangan acara lainnya', 'Rapat, arisan, peresmian, bazar, lomba, wisuda, sampai perpisahan sekolah.', 'Yang mengundang', 'Ketua RT 05', [
        ('Rapat RT atau RW', f'{S1}\n\nKepada Yth.\n{{tamu}}\n\nMengharap kehadiran Bapak/Ibu di rapat warga.\n\n{WT2}\nAcara: membahas keamanan lingkungan dan iuran\n\nMengingat pentingnya acara, mohon hadir tepat waktu. Terima kasih.\n\n{{nama}}\n\n{S2}'),
        ('Rapat wali murid', f'Yth. Bapak/Ibu Wali Murid,\n\nKami mengundang Bapak/Ibu untuk hadir di pertemuan wali murid.\n\n{WT2}\n\nMohon hadir sendiri dan tidak diwakilkan karena ada hal yang perlu diputuskan bersama. Terima kasih.\n\n{{nama}}'),
        ('Arisan', f'Halo, Ibu-ibu!\n\nArisan bulan ini:\n\n{WT}\n\nJangan lupa setorannya ya. Yang berhalangan mohon titip lewat bendahara. Sampai jumpa!\n\n{{nama}}'),
        ('Peresmian usaha', f'Kepada Yth.\n{{tamu}}\n\nKami mengundang Bapak/Ibu/Saudara/i untuk hadir di pembukaan usaha kami.\n\n{WT2}\n\nAda potongan harga khusus di hari pertama. Kami tunggu kedatangannya!\n\n{{nama}}'),
        ('Kerja bakti', f'{S1}\n\nBapak/Ibu warga yang kami hormati,\n\nMari bergotong royong membersihkan lingkungan kita.\n\n{WT2}\n\nMohon membawa alat kebersihan dari rumah. Sarapan disediakan ibu-ibu PKK. Terima kasih.\n\n{{nama}}\n\n{S2}'),
        ('Perpisahan sekolah', f'Yth. Bapak/Ibu Wali Murid,\n\nKami mengundang Bapak/Ibu untuk hadir di acara pelepasan siswa.\n\n{WT2}\n\nAnanda diharapkan datang satu jam lebih awal untuk persiapan. Terima kasih atas dukungan Bapak/Ibu selama ini.\n\n{{nama}}'),
    ], [
        ('Kalau butuh undangan berbentuk surat resmi?', 'Pakai <a href="/suratku/surat-undangan/">surat undangan di Suratku</a>. Ada kop, nomor surat, dan hasilnya PDF atau Word.'),
    ])
