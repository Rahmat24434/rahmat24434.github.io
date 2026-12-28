"""Isi menu Lagu Gratis: rak genre, backsound per suasana, album musisi Indonesia, lagu daerah, karawitan, Indonesia Raya, dan musik klasik."""

# jalur, nama di punggung kaset, judul besar, huruf punggung, warna, warna tulisan, kueri Arsip, pembuka, cocok untuk, kata kunci lain
GENRE = [
    ('pop', 'Pop', 'Lagu pop gratis', 'Shrikhand', '#d6195a', '#fff', 'subject:(pop OR electropop OR poprock)',
     'Pop dari musisi mandiri di berbagai negara: ada yang manis, ada yang siap dinyanyikan bareng.', 'teman perjalanan, senam ringan, atau diputar di warung', ['electropop', 'pop rock', 'love song']),
    ('akustik', 'Akustik', 'Lagu akustik gratis', 'Yellowtail', '#f47a1f', '#241300', 'subject:(acoustic OR acousticguitar OR singersongwriter)',
     'Gitar kayu, suara apa adanya, dan sedikit iringan. Enak untuk sore hari.', 'kafe, video resep, atau menemani menulis', ['acoustic guitar', 'singer songwriter', 'unplugged']),
    ('lofi', 'Lo-fi', 'Musik lofi untuk belajar', 'Titan', '#6552e0', '#fff', 'subject:(lofi OR chillhop OR "lo-fi")',
     'Ketukan pelan dengan bunyi sedikit berdebu seperti kaset lama. Jarang ada vokalnya, jadi tidak mengganggu waktu membaca.', 'belajar, mengerjakan tugas, atau lembur', ['chillhop', 'study beats', 'jazzhop']),
    ('hip-hop', 'Hip-hop', 'Lagu hip hop dan rap gratis', 'Bungee', '#ffc400', '#1b1400', 'subject:(hiphop OR rap OR trap)',
     'Rap, trap, dan beat instrumental yang bisa kamu isi dengan lirikmu sendiri.', 'olahraga, latihan menari, atau belajar membuat lirik', ['rap', 'trap', 'boom bap']),
    ('edm', 'EDM dan elektronik', 'Musik EDM dan elektronik gratis', 'Audiowide', '#0f69c9', '#fff', 'subject:(edm OR dance OR house OR techno OR trance)',
     'House, techno, trance, dan musik lantai dansa lain dengan ketukan rapat.', 'pesta tahun baru, lari, atau game balap', ['house', 'techno', 'trance']),
    ('rock', 'Rock', 'Lagu rock gratis', 'Anton', '#d4202c', '#fff', 'subject:(rock OR alternativerock OR hardrock)',
     'Gitar listrik dan drum yang dipukul sungguhan, dari rock alternatif sampai rock klasik.', 'perjalanan jauh atau membereskan rumah', ['alternative rock', 'hard rock', 'garage rock']),
    ('metal', 'Metal', 'Lagu metal gratis', 'MetalMania', '#26262c', '#f4f4f6', 'subject:(metal OR heavymetal)',
     'Heavy metal, thrash, sampai doom dari band yang membagikan albumnya sendiri.', 'olahraga berat atau menonton latihan band', ['heavy metal', 'thrash', 'doom']),
    ('indie', 'Indie', 'Lagu indie gratis', 'SpecialElite', '#f2f2ee', '#22222a', 'subject:(indie OR indierock OR indiepop)',
     'Band kecil dengan bunyi yang belum tentu kamu dengar di radio.', 'menemukan band baru sebelum temanmu', ['indie rock', 'indie pop', 'dream pop']),
    ('jazz', 'Jazz', 'Musik jazz gratis', 'Limelight', '#16316e', '#ffd56b', 'subject:(jazz OR smoothjazz OR jazzfusion)',
     'Saksofon, piano, dan bas betot. Dari jazz santai sampai fusion yang ramai.', 'makan malam, kafe, atau hujan sore', ['smooth jazz', 'jazz fusion', 'swing']),
    ('blues', 'Blues', 'Musik blues gratis', 'Abril', '#2f6fae', '#fff', 'subject:(blues OR bluesrock)',
     'Gitar yang merintih dan cerita sedih yang tetap enak digoyangkan.', 'memperbaiki motor atau menyetir malam', ['blues rock', 'delta blues', 'slide guitar']),
    ('reggae', 'Reggae', 'Lagu reggae gratis', 'Chango', '#0b7a40', '#fff', 'subject:(reggae OR dub OR ska)',
     'Reggae, dub, dan ska dengan ketukan yang jatuh di belakang.', 'pantai, warung kopi, atau hari libur', ['dub', 'ska', 'roots reggae']),
    ('country-folk', 'Country dan folk', 'Lagu country dan folk gratis', 'Rye', '#a4622a', '#fff', 'subject:(country OR folk OR celtic)',
     'Banjo, biola, harmonika, dan cerita dari kampung halaman orang lain.', 'api unggun, berkebun, atau perjalanan darat', ['folk', 'bluegrass', 'celtic']),
    ('rnb-soul', 'R&B dan soul', 'Lagu R&B dan soul gratis', 'AlfaSlab', '#8c2466', '#fff', 'subject:(rnb OR soul OR funk)',
     'Vokal tebal, bas empuk, dan irama yang membuat kepala mengangguk.', 'makan malam berdua atau memasak', ['soul', 'funk', 'neo soul']),
    ('piano', 'Piano', 'Musik piano gratis', 'Playfair', '#fbfbfb', '#15151a', 'subject:(piano) AND subject:(peaceful OR classical OR neoclassical OR sad OR calm OR soft OR emotional)',
     'Piano tunggal dan piano dengan sedikit gesekan biola.', 'membaca, video kenangan, atau pengantar tidur', ['solo piano', 'neoclassical', 'emotional piano']),
    ('gitar', 'Gitar', 'Instrumental gitar gratis', 'Lobster', '#bd3b26', '#fff', 'subject:(acousticguitar OR (guitar AND (peaceful OR calm OR classical OR folk OR instrumental)))',
     'Petikan gitar tanpa banyak vokal, dari klasik sampai fingerstyle.', 'latihan memetik atau latar suara orang bicara', ['fingerstyle', 'classical guitar', 'instrumental guitar']),
    ('relaksasi', 'Relaksasi dan tidur', 'Musik relaksasi dan tidur', 'UnicaOne', '#18a3a3', '#04201f', 'subject:(ambient OR meditative OR meditation OR relaxing OR soundscape) AND subject:(peaceful OR relaxing OR calm OR newage OR meditative OR soft)',
     'Bunyi panjang yang berubah pelan. Pasang pengatur waktu di pemutar supaya berhenti sendiri setelah kamu terlelap.', 'tidur, yoga, atau menenangkan bayi', ['ambient', 'meditation', 'new age']),
    ('dunia', 'Musik dunia', 'Musik dunia gratis', 'Righteous', '#e6a100', '#201500', 'subject:(world OR ethno OR latin OR tribal OR flute)',
     'Irama Latin, Afrika, Timur Tengah, dan Asia dari musisi setempat.', 'pentas budaya atau tugas seni budaya', ['ethnic', 'latin', 'flute']),
    ('retro', 'Retro 80-an', 'Musik retro dan synthwave gratis', 'Monoton', '#1a1040', '#ff7ac8', 'subject:(synthwave OR retro OR 80s OR disco)',
     'Synthesizer tebal, drum elektronik, dan suasana permainan dingdong.', 'video mobil, game, atau pesta kostum', ['synthwave', 'disco', 'outrun']),
    ('punk', 'Punk', 'Lagu punk gratis', 'RubikMono', '#f7e017', '#17171c', 'subject:(punk OR punkrock OR hardcore)',
     'Tiga kunci, tempo ngebut, dan lagu yang selesai sebelum kamu sempat duduk.', 'membersihkan kamar dengan cepat', ['punk rock', 'hardcore', 'pop punk']),
    ('anak', 'Anak-anak', 'Musik anak gratis', 'Fredoka', '#ff9a3d', '#2a1400', 'subject:(children OR kids OR childrens OR toys OR ukulele) AND NOT subject:(metal OR dark OR rap)',
     'Musik ringan dengan ukulele, lonceng, dan pianika. Dengarkan dulu sebelum diputar untuk anak karena sebagian berbahasa asing.', 'kelas PAUD, video ulang tahun, atau permainan kursi', ['kids', 'ukulele', 'playful']),
    ('natal', 'Natal', 'Lagu Natal gratis', 'Pacifico', '#b3122d', '#fff', 'subject:(christmas OR xmas) OR title:(christmas)',
     'Lagu Natal klasik dan baru dari musisi yang mengizinkan karyanya diunduh.', 'perayaan di rumah, gereja, atau toko', ['christmas', 'jingle bells', 'holiday']),
]

# punggung kaset tambahan di rak: jalur, nama, huruf, warna, warna tulisan
RAK_LAIN = [('klasik', 'Klasik', 'Cinzel', '#6b1a2c', '#f3d9a0'), ('daerah', 'Lagu daerah', 'Marker', '#0c6e63', '#fff'), ('gamelan', 'Gamelan', 'Messiri', '#4a2a14', '#f6c56b')]

# backsound per suasana: hanya lisensi yang boleh dipakai di konten berpenghasilan (CC BY, CC BY-SA, domain publik)
SUASANA = [
    ('ceria', 'Ceria', 'smile', 'subject:(happy) AND subject:(upbeat OR ukulele OR advertising OR vlog OR summer OR groovy OR jingle)', 'video jualan, ulang tahun, dan konten anak', 'Ketukan ringan, ukulele, siulan, dan tepuk tangan.'),
    ('sedih', 'Sedih', 'cloud-rain', 'subject:(sad) AND subject:(piano OR strings OR emotional OR cinematic OR melancholic OR ambient)', 'cerita perpisahan, video kenangan, dan narasi haru', 'Piano dan gesekan biola yang pelan.'),
    ('semangat', 'Semangat', 'flame', 'subject:(energetic) AND subject:(uplifting OR sport OR powerful OR corporate OR motivational OR upbeat OR rock)', 'video olahraga, lomba, dan motivasi', 'Drum besar dan gitar yang mendorong.'),
    ('sinematik', 'Sinematik', 'clapperboard', 'subject:(cinematic OR trailer OR epic OR orchestra)', 'cuplikan film pendek, video drone, dan pembuka acara', 'Orkestra dan bunyi lebar seperti musik film.'),
    ('romantis', 'Romantis', 'heart', 'subject:(romantic OR love OR sentimental) AND NOT subject:(rap OR metal)', 'video lamaran, prewedding, dan pernikahan', 'Lembut, hangat, dan tidak menutupi suara orang bicara.'),
    ('santai', 'Santai', 'coffee', 'subject:(chillout OR lounge OR chillhop OR relaxing OR easylistening)', 'vlog harian, tutorial, dan video memasak', 'Tempo pelan yang tidak merebut perhatian.'),
    ('presentasi', 'Presentasi', 'presentation', 'subject:(corporate OR inspirational OR motivational OR advertising)', 'profil perusahaan, laporan kegiatan, dan video instansi', 'Rapi, optimistis, dan aman untuk acara resmi.'),
    ('horor', 'Horor dan tegang', 'ghost', 'subject:(horror OR tense OR darkambient OR scary)', 'cerita misteri, game, dan video malam', 'Dengung rendah dan bunyi yang membuat waswas.'),
    ('lucu', 'Lucu', 'laugh', 'subject:(funny OR comedy OR cartoon OR quirky OR playful OR circus)', 'video kucing, prank ringan, dan konten komedi', 'Tuba, xilofon, dan langkah kaki berjingkat.'),
    ('perjalanan', 'Perjalanan', 'plane', 'subject:(travel OR vlog OR adventure OR summer)', 'vlog wisata, video desa, dan promosi pariwisata', 'Cerah dan melaju seperti jendela bus.'),
    ('game', 'Game', 'gamepad-2', 'subject:(videogame OR chiptune OR 8bit OR game)', 'game buatanmu, streaming, dan video main game', 'Bunyi konsol lama dan elektronik cepat.'),
]

# album yang dibagikan gratis oleh musisi dan label Indonesia lewat Internet Archive: id, judul, artis, tahun, lisensi, keterangan, kelompok, lagu
_ALBUM = r'''
yesno-042|Starlit Carousel|Frau||by-nc-sa|Piano dan suara dari Yogyakarta|pop|I'm a Sir~205;Mesin Penenun Hujan~206;Salahku, Sahabatku~270;Rat and Cat~206;Sepasang Kekasih yang Pertama Bercinta di Luar Angkasa~388;Glow~154
yesno073|Happy Coda|Frau||by-nc|Album kedua Frau, masih berdua dengan pianonya|pop|Something More~259;Water~250;Empat Satu~153;Tarian Sari~253;Mr. Wolf~226;Arah~205;Suspens~211;Whispers~127
subside007|Sementara Ini|Silampukau|2014|by-nc-sa|Folk Surabaya sebelum album Dosa, Kota, dan Kenangan|folk|Pagi~202;Cinta Itu~303;Hei~216;Sampai Jumpa~260;Berbenah (lagu bonus)~232
yesno031|Senja Menggila|White Shoes & The Couples Company||by-nc-sa|Pop Jakarta dengan rasa film lama|pop|Senja Menggila~209;Zamrud Khatulistiwa~228;Bersandar~240;Nothing to Fear~317
yesno16|Ku Nobatkan Jadi Fantasi|The Upstairs|2008|by-nc-sa|New wave Jakarta|pop|Ku Nobatkan Jadi Fantasi~204;Dansa Akhir Pekan (2008)~251;Alexander Graham Bell~264;Televisi~243;Terekam (Tak Pernah Mati) langsung~475;Lompat, akustik langsung~289
yesno038|IX: Singles, B-Sides, Lives 1999-2009|Bangkutaman||by-nc-sa|Kumpulan sepuluh tahun Bangkutaman|rock|Catch Me When I Fall~228;Kera~306;Kabut~200;Watching You Burning~269;Waiting for the Sun~419;She Burns the Disco~211;Finding Rainbows (langsung)~215;Robby~455;Looking for the Sunday~234;Miracle Shall Not Come So Soon~294;Satelit (langsung)~577;Ode Buat Kota~237
yesno094|Bergoyang Again|Barakatak||by-nc|Musik goyang Bandung|elektronik|Bandung Bergoyang Lagi~369;Buka-Bukaan~238;Musiknya Asyik~295;Bunga Jalang~308;Maju Maju Maju~257
yesno084|Parakosmos|Bottlesmoker||by-nc|Elektronik Bandung bertemu bunyi Nusantara|elektronik|Bei Mau Loops~302;Bonet Circle~209;Ba Aluk~295;Batara Pandita~475;Ratapan Timor~315;Humba Sumba~335;East Indies feat. Kronutz~235;Vertical~286;Sacrum~142;Equator~330
DN.02|Walls / Messenger Day|Bottlesmoker|2008|by-nc-nd|Dua lagu awal Bottlesmoker|elektronik|Walls~277;Messenger Day~302
hujan018|Let's Die Together in 2012|Bottlesmoker|2011|by-nc-sa|Lagu langka dan sisi B|elektronik|Up the Creek Without a Paddle~495;Diminished (More Less)~166;(((((ox)))))~247;Bubble Butterflies~222;Ageratum Conyzoides~299;303~183;Like Ali Said in Munich~268;West Dander~433;Goof Off~351;Lo-Fi-History-Steeped~292;Frogner~131;Typography~689
yesno065|Drohaka|Semakbelukar||by-nc-sa|Musik Melayu dari Palembang|tradisi|Be(Re)ncana~160;Gita Cempala~116;Malasmarah~130
yesno114|Vibra Genetika|Rani Jambak||by-nc|Bunyi Minangkabau dan Sumatera dalam elektronik|tradisi|Suara Minangkabau - Dare (Extended)~232;Orang Piaman~317;Joget Sumatera~283;As I Stand in Fire~312;Merantau~715;Kembang Mengembang~480;Parade Waktu~296
yesno103|Etai Wisisi Waga O Wamena Hanorasuok|Asep Nayak||by|Wisisi, musik pesta dari Wamena, Papua|tradisi|Luk Lak Wamena Nen~240;Ap Apikon Ane~141;Pikalu Haqmare~132;Adug Werek Negen Nerop~120;Aworok Werek Negen~140;Nayaklak Werni Wamena Aworok Haok Nen~240;Bujuk Tidur~163;Nayak Nen Hamare Nerop~131;Erogar Nerop~177;Aweleken Milaq~188
yesno095|Ludu Humba|Musisi Sumba||by-nc|Nyanyian dan petikan jungga dari Pulau Sumba|tradisi|Jaka Ninya Na Pambaili~390;Barangu Na Eti Nggu~368;Rambu Kuna Mu Kau~417;Nahanduka Na Eti Nggu~399;Ai Kanggiki Na Umayau Biangga Duku Eri~530;Lua Kau Pandengi~231;Pamandu Nya Na Randi Nda Jaka Hili Ngu Nggau~361;Nggara Mbawa Nggara Mai Mu~457;Nda Ningu Anda Monungu~275
AR113GamelanMusicOfCentralJava|Gamelan Music of Central Java|Rekaman lapangan|2019|by-nc-nd|Gamelan Keraton Yogyakarta, wayang kulit, dan Tutup Ngisor|tradisi|Yogyakarta Kraton Gamelan Sunday Dance, bagian 1~1140;Yogyakarta Kraton Gamelan Sunday Dance, bagian 2~568;Yogyakarta Kraton Gamelan Sunday Dance, bagian 3~812;Old Gamelan from Kemiri Village~1559;Wayang Kulit, bagian 1~1199;Wayang Kulit, bagian 2~1194;Wayang Kulit, bagian 3~1669;Wayang Kulit, bagian 4~1683;Wayang Kulit, bagian 5~489;Tutup Ngisor Pak Citras Gamelan, bagian 1~338;Tutup Ngisor Pak Citras Gamelan, bagian 2~5192;Tutup Ngisor Pak Citras Gamelan, bagian 3~844;Tutup Ngisor Pak Citras Gamelan, bagian 4~1136
YESNO051|Senyawa|Rully Shabara dan Wukir Suryadi||by-nc-sa|Suara manusia dan alat musik bambu buatan sendiri|eksperimen|Tanah~200;Hujan~243;Geni~155;Warna~595;Angin~170;Abu~199
yesno099|Alkisah Dikisahkan|Senyawa||by-nc|Kisah tentang kekuasaan dan akhir zaman|eksperimen|Kekuasaan~394;Menuju Muara~312;Alkisah I~240;Kabau~205;Alkisah II (Dalam Dua Bagian)~558;Istana~513;Fasih~288;Trap Akhir Zaman~263
yesno097|Rampokan|Raja Kirik||by-nc|Jathilan dan reog dalam bunyi eksperimental|eksperimen|Bujang Ganong~711;Barongan I~272;Barongan II~202;Barongan III~215;Tarian Maut dari Gunung~234;Tanah Prahara~772;Rampokan I~250;Rampokan II~391;Kubro~406;DOR~491
yesno111|Horeg|Y-DRA||by-nc|Terinspirasi sound horeg dan musik jalanan Jawa|elektronik|Horeg Sound Sistim~307;Rob~306;Tarung Suara~291;No Brain (Y-DRA x DJ Scotch Egg)~309;Oleng~290;Pegon (feat. OPX)~310;OT di Atas Kapal (feat. ASARA)~331;Pusing Menahun~228;Koplo 2000 (feat. OPX)~235;The Occupation~266;Jalan yang Terbakar~309;Death Hierarchy (feat. Teguh Permana)~363
yesno108|Budi Pekerti (musik film)|Yennu Ariendra||by-nc-nd|Musik latar film Budi Pekerti|film|Cahaya di Ujung~99;Antrian~150;Symphonic No 40 Java Remix~198;Terlambat~92;Asui Remix~87;Klarifikasi~189;Dunia di Depan Kamera~50;Keyboard Warrior~231;Harapan~281;Pencarian I~295;Antri Dong~97;Pencarian II~136
yesno037|Hidup Itu Pendek, Seni Itu Panjang|Indie Art Wedding||by-nc-sa|Pop akustik dengan lirik yang dibaca pelan|folk|Dua Langkah Kecil~250;Cinta Itu Sengit~251;Untuk Anakku dan Anak dari Anak-Anakku~158;Hidup Itu Pendek Seni Itu Panjang~220
hujan023|Afternoon Talk|Afternoon Talk|2012|by-nc-sa|Folk pop yang manis dari Lampung|folk|Love Letter~308;There's One Thing You Should Know~152;Please Tell Me How to Turn Back the Time~169;So Far Away~189;The Ship Will Bring You Home~143
yesno068|Cerebro|Sigmun||by-nc|Rock psikedelik Bandung|rock|Cerebro~344;The Long Haul~320
yesno059|Preamble|Risky Summerbee & The Honeythief||by-nc-sa|Rock Yogyakarta dengan banyak ruang untuk gitar|rock|Unfollow~316;Mind Game~502;BBM~240;All Survive in the End~131;Where Are We Heading To~390;Flight to Amsterdam (langsung di Salihara)~497;The Place I Wanna Go (langsung di JNM)~408
hujan014|Demi Eksistensi|The Safari|2011|by-nc-sa|Rock dengan lirik Indonesia|rock|Terserah~215;Terpapar di Layar~194;Sputnik Sweetheart~155;On~169;Demi Eksistensi~214;Desperate Houseband~180;Pesta Sebelum Kiamat~303
yesno056TheFrankenstoneaKidsRefugeFromTheAdult|A Kid's Refuge from the Adult|The Frankenstone||by-nc-sa|Garage rock Yogyakarta|rock|I Hate Those Who Hate Me (langsung)~85;Got No Respect~187;We're Friends We're Gonna Stick Together~272;Too Many Anxiety in My Life~169;I Wish I Got a Pill That Makes Me Sleep a Week~219;For the Dummies~183;I Salute Your Attitude~242
yesno008|Apparently... I'm in Medicine|Shorthand Phonetics|2007|by-nc-nd|Indie rock dengan judul lagu sepanjang cerita pendek|rock|Chivalry Is Lost on Some People~260;Your Name Is Fujioka Tsubasa, Right...~251;New Adventures in Meta-Songwriting~263;Love Is Evol Spelled Backwards~292;Luck, Is All~446;The She's Got What She Needed from Me Waltz~325;Yes in the Morning, No in the Evening~326;My Alice Can Kill You, My Alice Can Kill You Dead~424;Natalies for Glasses II~311;It's Not That She Is Nothing~315
SalmanAditya-TheWunderland|The Wunderland|Salman Aditya||by-nc-nd|Pop kamar tidur berbahasa Inggris|pop|Raindrops~210;Love Story~195;Petitio Principii~209;Whispered Fellony~222;Polymath Gong~201;Stereotypical Poet~204;Scotch Neat~275;Adjustment Argument~223;Jump Abhibhava Run (lagu bonus)~221
yesno052|Penyusup Misterius dan Suara-Suara dari Kamar|Belkastrelka||by-nc-sa|Elektronik pop Yogyakarta|elektronik|Fiksi Pencuri Mimpi~333;Glitch of Dream~269;Halaman~304;Lirik untuk Lagu Pop~342;Penyusup~319;Sputnik Darling~260
yesno062|Bela Bangsa|Belkastrelka||by-nc-sa|Lagu tentang kampung kota dan tetangga|elektronik|Rumah Kardus~173;Pujian Ekspatriat feat. Fraya~191;Agen Gosip~194;Pertarungan di Atas Selokan feat. WVLV~253;Nyanyian Pengantin feat. Iwan Aryanto~101;Epik Jalanan~379;Gugur Gunung feat. Iwan Aryanto~289
hujan001|Kota Hujan Compilation|Bogor Collective Chiptunes|2009|by-nc-sa|Enam lagu chiptune tentang Bogor|elektronik|Langit Senja Kotaku~140;Sempur Gunung Batu~164;Kota Hujan~168;Dan Hujan pun Terkunci di Tengah Kujang~194;Angkutan Kota~243;Disini Kotaku~203
hujan027|Kota Hujan|Lepas Landas|2012|by|Satu lagu untuk Bogor|pop|Kota Hujan~370
subside002|Taman Nada EP|Taman Nada|2013|by-nc-sa|Tiga lagu ringan berbahasa Indonesia|folk|Fase~219;Marilah Mari~231;Pulang~207
yesno082|Parasite Lottery|Frau dan Wok the Rock|2016|by-nc-sa|Empat lagu untuk proyek seni|eksperimen|Pull the Plug~216;Slow Burn~224;Storm Over Cut~229;We Are Parasites~181
Etza-Collapse|Collapse|Etza||by-nc-nd|Elektronik pelan dan melayang|elektronik|Collapse~277;Sound Sleep~154;Marionette Opera~215
YesterdaysHeadline-LonelyheartedEp|Lonelyhearted|Yesterday's Headline||by-nc-nd|Akustik pelan untuk malam yang sepi|folk|If You Go~221;Would You Be~208;Lonelyhearted~248;Yellow Train~148
45rpm051-2011LongRoadToSchool-SummerBreeze|Summer Breeze|Long Road to School|2011|by-nc-nd|Indie pop yang cerah|pop|Good Morning Summer!~322;Summer Time~278;Love Your Smile~238;Sad to Be Happy~272;Fading Winter Night~244
TheTelegraphReverb-MindUniverse|Mind Universe|The Telegraph Reverb||by-nc-nd|Instrumental melamun dengan gitar bergema|rock|The Blue Sea~258;Cloud n Trees~221;I Am Looking Something at Trees~252;Lighting of Harmony~254
foot204|Hug for Weirdo|Push and Play|2012|by-nc-sa|Akustik bertemu bunyi elektronik|folk|Good Morning~243;My Disderi~173;My Bedroom~181;Quena~194;Fix~175
K30_003|Koalisi Nada|Berbagai musisi||by-nc-sa|Kumpulan band netlabel Indonesia|rock|Red Wine~157;Little Miss Sunshine~280;Bisa Ular~161;Uang~267;Norma & Etika~165;Terekam~215;Addicted~231;Nothing~154
'''
KEL_ALBUM = [('pop', 'Pop'), ('folk', 'Folk dan akustik'), ('rock', 'Rock dan indie'), ('elektronik', 'Elektronik'), ('tradisi', 'Tradisi dan daerah'), ('film', 'Musik film'), ('eksperimen', 'Eksperimen')]


def album():
    o = []
    for b in _ALBUM.strip().split('\n'):
        i, j, a, t, l, k, g, lg = b.split('|')
        o.append({'id': i, 'j': j, 'a': a, 't': t, 'l': l, 'k': k, 'g': g, 'lagu': [(x.rsplit('~', 1)[0], int(x.rsplit('~', 1)[1])) for x in lg.split(';')]})
    return o


# berkas Wikimedia Commons: (nama berkas, judul, pemain, detik, lisensi, keterangan)
DUO, ANG = 'Duoviotheo', 'Anggabuana'
DAERAH = [
    ('Aceh - Bungong Jeumpa.wav', 'Bungong Jeumpa', DUO, 152, 'by-sa', 'Aceh'),
    ('Sumatera Utara - Sigulempong.wav', 'Sigulempong', DUO, 141, 'by-sa', 'Sumatera Utara'),
    ('Riau - Soleram.wav', 'Soleram', DUO, 124, 'by-sa', 'Riau'),
    ('Lampung - Pang Lipangdang.wav', 'Pang Lipang Dang', DUO, 174, 'by-sa', 'Lampung'),
    ('DKI Jakarta - Kicir-Kicir.wav', 'Kicir-Kicir', DUO, 208, 'by-sa', 'DKI Jakarta'),
    ('Jawa Barat - Tokecang.wav', 'Tokecang', DUO, 101, 'by-sa', 'Jawa Barat'),
    ('Jawa Tengah - Cublak-Cublak Suweng.wav', 'Cublak-Cublak Suweng', DUO, 125, 'by-sa', 'Jawa Tengah'),
    ('Jawa Timur - Tanjung Perak.wav', 'Tanjung Perak', DUO, 224, 'by-sa', 'Jawa Timur'),
    ('Bali - Janger.wav', 'Janger', DUO, 171, 'by-sa', 'Bali'),
    ('Kalimantan Barat - Cik Cik Periuk.wav', 'Cik Cik Periuk', DUO, 150, 'by-sa', 'Kalimantan Barat'),
    ('Kalimantan Selatan - Ampar-Ampar Pisang.wav', 'Ampar-Ampar Pisang', DUO, 97, 'by-sa', 'Kalimantan Selatan'),
    ('Sulawesi Utara - Si Patokaan.wav', 'Si Patokaan', DUO, 181, 'by-sa', 'Sulawesi Utara'),
    ('Maluku - Hela Rotane.wav', 'Hela Rotane', DUO, 139, 'by-sa', 'Maluku'),
    ('Maluku - Waktu Hujan Sore-Sore.wav', 'Waktu Hujan Sore-Sore', DUO, 181, 'by-sa', 'Maluku'),
    ('Maluku Utara - Rasa Sayange.wav', 'Rasa Sayange', DUO, 122, 'by-sa', 'Maluku'),
    ('Papua - Yamko Rambe Yamko.wav', 'Yamko Rambe Yamko', DUO, 127, 'by-sa', 'Papua'),
    ('Papua - Sajojo.wav', 'Sajojo', DUO, 217, 'by-sa', 'Papua'),
    ('Ata Ratu Lagu Perjalanan.wav', 'Lagu Perjalanan', 'Kahi Ata Ratu', 469, 'by-sa', 'Sumba, NTT'),
    ('Cuplikan Iringan Tarian Japin Sigam.ogg', 'Iringan Tari Japin Sigam (cuplikan)', 'Kepadalisna', 50, 'by-sa', 'Kotabaru, Kalimantan Selatan'),
]
BALI = [(f'GENDING RARE {n.upper()}.wav', n, ANG, d, 'by-sa', 'Bali') for n, d in (('Meong Meong', 79), ('Juru Pencar', 100), ('Ketut Garing', 98), ('Gowak Maling', 146), ('Ratu Anom', 152), ('Pangelong', 153), ('Don Dapdape', 183), ('Peteng Bulan', 187), ('Majangeran', 190))]
BALI_IRING = [(f'GENDING RARE {n.upper()} (MINUS ONE).wav', n + ' (iringan saja)', ANG, d, 'by-sa', 'Bali') for n, d in (('Meong Meong', 79), ('Juru Pencar', 100), ('Ketut Garing', 98), ('Gowak Maling', 134), ('Ratu Anom', 151), ('Pangelong', 153), ('Don Dapdape', 182), ('Peteng Bulan', 133), ('Majangeran', 190))]
DAN, NIN = 'Karawitan Marta Yogiswara, Dandung Adityo Argo Prasetyo', 'Karawitan Marta Yogiswara, Anindya Ayu Puspa Nugraheni'
GAMELAN = [
    ('Ladrang Wilujeng Slendro Manyura.oga', 'Ladrang Wilujeng, slendro manyura', NIN, 317, 'by-sa', 'Karawitan Jawa'),
    ('Ladrang Dhengklung Pelog Nem.oga', 'Ladrang Dhengklung, pelog nem', NIN, 261, 'by-sa', 'Karawitan Jawa'),
    ('Ketawang Subakastawa Rinengga Pelog Nem.oga', 'Ketawang Subakastawa Rinengga, pelog nem', DAN, 301, 'by-sa', 'Karawitan Jawa'),
    ('Ketawang Mijil Wigaringtyas Pelog Nem.oga', 'Ketawang Mijil Wigaringtyas, pelog nem', DAN, 299, 'by-sa', 'Karawitan Jawa'),
    ('Ketawang Sekar Teja Slendro Manyura.oga', 'Ketawang Sekar Teja, slendro manyura', DAN, 418, 'by-sa', 'Karawitan Jawa'),
    ('Ketawang Retna Wigena Pelog Nem.oga', 'Ketawang Retna Wigena, pelog nem', DAN, 292, 'by-sa', 'Karawitan Jawa'),
    ('Ketawang Suka Sukur Pelog Nem.oga', 'Ketawang Suka Sukur, pelog nem', DAN, 183, 'by-sa', 'Karawitan Jawa'),
    ('Jineman Uler Kambang Slendro Sanga.oga', 'Jineman Uler Kambang, slendro sanga', DAN, 233, 'by-sa', 'Karawitan Jawa'),
    ('Jineman Glathik Glindhing Slendro Sanga.oga', 'Jineman Glathik Glindhing, slendro sanga', DAN, 299, 'by-sa', 'Karawitan Jawa'),
    ('Jineman Tatanya Slendro Sanga.oga', 'Jineman Tatanya, slendro sanga', DAN, 159, 'by-sa', 'Karawitan Jawa'),
    ('Gending Nyawiji.ogg', 'Gending Nyawiji', 'Sanggar Seni Laras Siwi', 271, 'by-sa', 'Karawitan Jawa'),
    ('Gamelan angka 1 Kraton Ngayogyakarta.ogg', 'Gamelan Keraton Yogyakarta, rekaman 1', 'RTB45', 134, 'by', 'Keraton Yogyakarta'),
    ('Gamelan angka 2 Kraton Ngayogyakarta.ogg', 'Gamelan Keraton Yogyakarta, rekaman 2', 'RTB45', 236, 'by', 'Keraton Yogyakarta'),
]
WR = 'W.R. Supratman'
RAYA = [
    ('Indonesia Raya Simfoni dan Vokal 1 Bait.ogg', 'Indonesia Raya 1 stanza, orkestra dan vokal', WR, 110, 'pd', 'Upacara harian dan rapat'),
    ('Indonesia Raya Simfoni 1 Bait.ogg', 'Indonesia Raya 1 stanza, orkestra tanpa vokal', WR, 110, 'pd', 'Mengiringi peserta yang bernyanyi'),
    ('Indonesia Raya Simfoni dan Vokal 3 Bait.ogg', 'Indonesia Raya 3 stanza, orkestra dan vokal', WR, 270, 'pd', 'Acara resmi dan peringatan hari besar'),
    ('Indonesia Raya Simfoni 3 Bait.ogg', 'Indonesia Raya 3 stanza, orkestra tanpa vokal', WR, 270, 'pd', 'Mengiringi paduan suara tiga stanza'),
    ('Indonesia Raya Piano dan Paduan Suara 1 Bait.ogg', 'Indonesia Raya 1 stanza, piano dan paduan suara', WR, 109, 'pd', 'Contoh untuk latihan paduan suara'),
    ('Indonesia Raya Piano 1 Bait.ogg', 'Indonesia Raya 1 stanza, piano saja', WR, 109, 'pd', 'Latihan bernyanyi di kelas'),
    ('Indonesia Raya Piano dan Paduan Suara 3 Bait.ogg', 'Indonesia Raya 3 stanza, piano dan paduan suara', WR, 269, 'pd', 'Contoh untuk latihan paduan suara'),
    ('Indonesia Raya Piano 3 Bait.ogg', 'Indonesia Raya 3 stanza, piano saja', WR, 269, 'pd', 'Latihan tiga stanza di kelas'),
    ('Indonesia Raya Satu Suara 1 Bait.ogg', 'Indonesia Raya 1 stanza, satu suara', WR, 104, 'pd', 'Menghafal nada utama'),
    ('Indonesia Raya Satu Suara 3 Bait.ogg', 'Indonesia Raya 3 stanza, satu suara', WR, 264, 'pd', 'Menghafal lirik stanza 2 dan 3'),
    ('Indonesia Raya Harmoni.ogg', 'Indonesia Raya 1 stanza, harmoni', WR, 104, 'pd', 'Melatih pembagian suara'),
    ('Indonesia Raya Fanfare.ogg', 'Indonesia Raya, fanfare', WR, 105, 'pd', 'Marching band dan drum band'),
    ('Indonesia Raja by Orkes Cosmopolitan.ogg', 'Indonesia Raja, rekaman lama Orkes Cosmopolitan', WR, 103, 'pd', 'Pelajaran sejarah'),
    ('Indonesia Raya Keroncong 1927.oga', 'Indonesia Raya, versi keroncong 1927', WR, 220, 'pd', 'Pelajaran sejarah'),
]
KM, AF, MR, MP = 'Kevin MacLeod', 'US Air Force Band', 'US Marine Band', 'Musopen Symphony'
# berkas, judul, komponis, pemain, detik, lisensi, dipakai untuk, kelompok
KLASIK = [
    ('For Elise (Für Elise) Beethoven JMC Han.ogg', 'Für Elise', 'Ludwig van Beethoven', 'JMC Han', 160, 'by-sa', 'Nada bel yang paling dikenal di dunia', 'populer'),
    ('Pachelbel - Canon in D major, P. 37 (Guitar).ogg', 'Canon in D, versi gitar', 'Johann Pachelbel', '', 201, 'by-sa', 'Pengiring pernikahan', 'nikah'),
    ('Clair de lune (Claude Debussy) Suite bergamasque.ogg', 'Clair de Lune', 'Claude Debussy', '', 304, 'pd', 'Malam yang tenang', 'tenang'),
    ('Chopin Nocturne No. 2 in E Flat Major, Op. 9.ogg', 'Nocturne Op. 9 No. 2', 'Frédéric Chopin', '', 259, 'cc0', 'Pengantar tidur', 'tenang'),
    ('Gymnopedie No. 1..ogg', 'Gymnopédie No. 1', 'Erik Satie', '', 205, 'cc0', 'Membaca dan melamun', 'tenang'),
    ('Satie - Gnossienne 1.ogg', 'Gnossienne No. 1', 'Erik Satie', '', 218, 'pd', 'Suasana misterius', 'tenang'),
    ('Beethoven Moonlight sonata sequenced.ogg', 'Moonlight Sonata, bagian 1', 'Ludwig van Beethoven', '', 337, 'by-sa', 'Adegan malam', 'tenang'),
    ('Träumerei (Kinderszenen, Op 15 No 7) - Robert Schumann.wav', 'Träumerei', 'Robert Schumann', '', 159, 'by-sa', 'Pengantar tidur anak', 'tenang'),
    ('Guten Abend gut Nacht.ogg', 'Wiegenlied (nina bobo Brahms)', 'Johannes Brahms', '', 154, 'by-sa', 'Pengantar tidur bayi', 'tenang'),
    ('JOHN MICHEL CELLO-SAINT SAENS CARNIVAL OF ANIMALS THE SWAN.ogg', 'The Swan', 'Camille Saint-Saëns', 'John Michel', 156, 'by-sa', 'Latar video slow motion', 'tenang'),
    ('Air - Air Force Strings - United States Air Force Band.mp3', 'Air on the G String', 'Johann Sebastian Bach', AF, 183, 'pd', 'Acara khidmat', 'tenang'),
    ('Mozart Clarinet Concert - 2. Adagio.ogg', 'Konserto Klarinet, Adagio', 'Wolfgang Amadeus Mozart', '', 435, 'by', 'Bekerja dan belajar', 'tenang'),
    ('Ständchen (Schubert)-Serenade D957 No.4, Player Jason, Han.ogg', 'Serenade', 'Franz Schubert', 'Jason Han', 220, 'by-sa', 'Makan malam berdua', 'tenang'),
    ('Franz Liszt - Liebestraum, Ab Major.ogg', 'Liebestraum', 'Franz Liszt', '', 283, 'by-sa', 'Video lamaran', 'nikah'),
    ('Recuerdos de la Alhambra.ogg', 'Recuerdos de la Alhambra', 'Francisco Tárrega', '', 240, 'by-sa', 'Contoh teknik tremolo gitar', 'tenang'),
    ('Greensleeves for solo piano.wav', 'Greensleeves, piano', 'Tradisional Inggris', '', 129, 'by-sa', 'Ruang tunggu dan tidur siang', 'tenang'),
    ('Wagner Bridal Chorus (ISRC USUAN1100021).mp3', 'Bridal Chorus', 'Richard Wagner', KM, 139, 'by', 'Mengiringi pengantin masuk', 'nikah'),
    ("A Midsummer Night's Dream Op. 61 Wedding March (Mendelssohn) European Archive.ogg", 'Wedding March', 'Felix Mendelssohn', '', 294, 'pd', 'Mengiringi pengantin keluar', 'nikah'),
    ("Schubert's Ave Maria, D.839 (accordion orchestra) - Paul De Bra.ogg", 'Ave Maria', 'Franz Schubert', 'Paul De Bra', 260, 'by', 'Upacara dan perenungan', 'nikah'),
    ('Mozart - Eine kleine Nachtmusik - 1. Allegro.ogg', 'Eine kleine Nachtmusik, bagian 1', 'Wolfgang Amadeus Mozart', '', 355, 'by-sa', 'Pembuka acara yang ceria', 'populer'),
    ('Rondo Alla Turka.ogg', 'Rondo alla Turca', 'Wolfgang Amadeus Mozart', '', 225, 'pd', 'Video cepat dan lucu', 'populer'),
    ('Mozart - Symphony No. 40 in G minor, K550 - I. Molto allegro (Musopen Symphony).flac', 'Simfoni No. 40, bagian 1', 'Wolfgang Amadeus Mozart', MP, 359, 'pd', 'Nada dering klasik sejak HP lama', 'populer'),
    ('Mozart - Le nozze di Figaro, K492 - Overture (Musopen Symphony).flac', 'Overture The Marriage of Figaro', 'Wolfgang Amadeus Mozart', MP, 241, 'pd', 'Adegan kejar-kejaran ringan', 'populer'),
    ('Vivaldi - Four Seasons 1 Spring mvt 1 Allegro - John Harrison violin.oga', 'The Four Seasons: Spring, bagian 1', 'Antonio Vivaldi', 'John Harrison', 215, 'by-sa', 'Pembuka acara dan video taman', 'populer'),
    ('Vivaldi - Four Seasons 2 Summer mvt 3 Presto - John Harrison violin.oga', 'The Four Seasons: Summer, Presto', 'Antonio Vivaldi', 'John Harrison', 159, 'by-sa', 'Badai dan adegan genting', 'megah'),
    ('Vivaldi - Four Seasons 3 Autumn mvt 1 Allegro - John Harrison violin.oga', 'The Four Seasons: Autumn, bagian 1', 'Antonio Vivaldi', 'John Harrison', 304, 'by-sa', 'Panen dan pesta kebun', 'populer'),
    ('Vivaldi - Four Seasons 4 Winter mvt 1 Allegro non molto - John Harrison violin.oga', 'The Four Seasons: Winter, bagian 1', 'Antonio Vivaldi', 'John Harrison', 209, 'by-sa', 'Suasana dingin dan tegang', 'megah'),
    ('Tchaikovsky Swan Lake Op.20 No.10. Scène.ogg', 'Swan Lake, tema utama', 'Pyotr Ilyich Tchaikovsky', '', 150, 'pd', 'Pentas balet dan drama', 'megah'),
    ('Dance of the Sugar Plum Fairies (ISRC USUAN1100270).mp3', 'Dance of the Sugar Plum Fairy', 'Pyotr Ilyich Tchaikovsky', KM, 106, 'by', 'Adegan sihir dan dongeng', 'populer'),
    ("P.I. Tchaikovsky's Waltz of the Flowers Performed by The U.S. Army Band, c. 2019.mp3", 'Waltz of the Flowers', 'Pyotr Ilyich Tchaikovsky', 'US Army Band', 399, 'pd', 'Dansa dan pesta', 'populer'),
    ('Grieg - Peer Gynt Suite No. 1, Op. 46 - I. Morning Mood (Musopen Symphony).flac', 'Morning Mood', 'Edvard Grieg', MP, 229, 'pd', 'Matahari terbit', 'populer'),
    ('Grieg - Peer Gynt Suite No. 1, Op. 46 - IV. In the Hall of the Mountain King (Musopen Symphony).flac', 'In the Hall of the Mountain King', 'Edvard Grieg', MP, 154, 'pd', 'Pelan lalu makin ngebut', 'megah'),
    ('Flight of the Bumblebee - Concert Band - United States Air Force Band of the Rockies.mp3', 'Flight of the Bumblebee', 'Nikolai Rimsky-Korsakov', AF, 84, 'pd', 'Tantangan serba cepat', 'megah'),
    ('Richard Wagner - Ride of the Valkyries.ogg', 'Ride of the Valkyries', 'Richard Wagner', '', 258, 'pd', 'Serbuan dan adegan pertempuran', 'megah'),
    ('Toccata and Fugue in D Minor (ISRC USUAN1100350).mp3', 'Toccata and Fugue in D Minor', 'Johann Sebastian Bach', KM, 521, 'by', 'Horor klasik dan rumah tua', 'megah'),
    ("Jesu, Joy of Man's Desiring (ISRC USUAN1100189).mp3", "Jesu, Joy of Man's Desiring", 'Johann Sebastian Bach', KM, 193, 'by', 'Acara khidmat', 'nikah'),
    ('Bach - Brandenburg Concerto No. 3 - 1. Allegro.ogg', 'Brandenburg Concerto No. 3, bagian 1', 'Johann Sebastian Bach', '', 319, 'by-sa', 'Bekerja dengan semangat', 'populer'),
    ('JOHN MICHEL CELLO-J S BACH CELLO SUITE 1 in G Prelude.ogg', 'Cello Suite No. 1, Prelude', 'Johann Sebastian Bach', 'John Michel', 130, 'by-sa', 'Dokumenter dan renungan', 'tenang'),
    ('Handel - messiah - 44 hallelujah.ogg', 'Hallelujah (Messiah)', 'George Frideric Handel', '', 227, 'by-sa', 'Perayaan dan kemenangan', 'megah'),
    ("Handel's Water Music - 12. Alla hornpipe - Chamber Orchestra - United States Marine Band.opus", 'Water Music, Alla Hornpipe', 'George Frideric Handel', MR, 229, 'pd', 'Menyambut tamu penting', 'megah'),
    ('ELGAR Pomp and Circumstance in D, Opus 39, No. 1 - United States Marine Band.mp3', 'Pomp and Circumstance', 'Edward Elgar', MR, 346, 'pd', 'Prosesi wisuda', 'megah'),
    ('STRAUSS Radetzky March - "The President\'s Own" U.S. Marine Band.opus', 'Radetzky March', 'Johann Strauss I', MR, 155, 'pd', 'Tepuk tangan bersama dan parade', 'megah'),
    ('"An der schönen, blauen Donau" performed by the U.S. Marine Band.flac', 'The Blue Danube', 'Johann Strauss II', MR, 549, 'pd', 'Dansa waltz', 'populer'),
    ('Gioachino Rossini, William Tell Overture (military band version, 2000).ogg', 'William Tell Overture', 'Gioachino Rossini', '', 662, 'pd', 'Balapan kuda dan adegan kejar-kejaran', 'megah'),
    ('Jacques Offenbach - Galop Infernal from Orpheus in the Underworld (Can Can) (1858).ogg', 'Can-Can', 'Jacques Offenbach', '', 149, 'pd', 'Tarian dan video kocak', 'populer'),
    ('Carmen - Prelude to Act 1.ogg', 'Carmen, Prelude', 'Georges Bizet', '', 125, 'cc0', 'Pembuka acara yang meriah', 'megah'),
    ("Antonin Dvorak - symphony no. 9 in e minor 'from the new world', op. 95 - ii. largo.ogg", 'New World Symphony, Largo', 'Antonín Dvořák', '', 694, 'pd', 'Rindu kampung halaman', 'tenang'),
    ('The Entertainer - Scott Joplin.ogg', 'The Entertainer', 'Scott Joplin', '', 234, 'pd', 'Film bisu dan suasana es krim', 'populer'),
    ('Scott Joplin - Maple Leaf Rag.ogg', 'Maple Leaf Rag', 'Scott Joplin', '', 148, 'pd', 'Permainan dan komedi', 'populer'),
    ('Paganini Caprice-24.ogg', 'Caprice No. 24', 'Niccolò Paganini', '', 311, 'pd', 'Contoh permainan biola tingkat tinggi', 'megah'),
    ('Auld Lang Syne - Concert Band - United States Air Force Heritage of America Band.mp3', 'Auld Lang Syne', 'Tradisional Skotlandia', AF, 102, 'pd', 'Malam tahun baru dan perpisahan', 'populer'),
]
KEL_KLASIK = [('populer', 'Yang paling dikenal'), ('tenang', 'Untuk tidur, belajar, dan bayi'), ('nikah', 'Untuk pernikahan dan acara khidmat'), ('megah', 'Megah, cepat, dan menegangkan')]
NATAL = [
    ('Silent Night - Singing Sergeants - United States Air Force Band.mp3', 'Silent Night (Malam Kudus)', AF, 197, 'pd', 'Paduan suara'),
    ('Jingle Bells (2020) - Starlifter and Roots in Blue - United States Air Force Band of Mid-America.mp3', 'Jingle Bells', AF, 133, 'pd', 'Band'),
    ('Dance of the Sugar Plum Fairies (ISRC USUAN1100270).mp3', 'Dance of the Sugar Plum Fairy', KM, 106, 'by', 'Tchaikovsky'),
    ('Handel - messiah - 44 hallelujah.ogg', 'Hallelujah (Messiah)', 'Handel', 227, 'by-sa', 'Paduan suara dan orkestra'),
]
