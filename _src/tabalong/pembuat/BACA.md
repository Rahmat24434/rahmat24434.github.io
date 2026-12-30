# Bahan pembuat game Keliling Tabalong

Folder ini berisi naskah untuk membuat ulang data peta, gambar, model 3D, dan suara game.
Hasil jadinya sudah ada di `/tabalong/`. Naskah permainannya sendiri ada di `_src/tabalong/js`.

## Urutan membuat ulang

1. **Data wilayah** (`ambil/`). Jalankan `ambil.yml`, `ambil2.yml`, `ambil3.yml`, dan `ambil4.yml` di GitHub Actions.
   Naskah ini mengunduh peta jalan dan bangunan (OpenStreetMap, ODbL), bangunan tambahan (Google Open Buildings v3, CC BY 4.0),
   tutupan lahan (ESA WorldCover 2021, CC BY 4.0), ketinggian (Copernicus GLO-30), citra Sentinel-2 bebas awan,
   tempat usaha (Overture Places, CDLA-Permissive-2.0), dan foto berlisensi CC dari Wikimedia Commons.
   Setelah itu `osm1.py`, `osm2.py`, dan `peta1.py` mengubahnya ke bentuk yang mudah dibaca.
2. **Dunia** (`dunia/`). Urutannya: `dasar.py`, `sungai.py`, `danau.py`, `jalan.py`, `kolong.py`, `bangunan.py`, `ov.py`,
   `tempat.py`, `khusus.py`, `petak.py`, `petabesar.py`, `petakec.py`, `rambu.mjs`.
   `petak.py` membuat petak 4 km berisi foto satelit, ketinggian, jarak air, pohon, dan bangunan.
3. **Gambar** (`seni/`, Blender 5.3 lewat modul `bpy`). Orang memakai badan MakeHuman (CC0) melalui MPFB.
   `label*.cjs` menggambar papan dan kemasan. Pekerjaan berat dijalankan di GitHub Actions, lihat `alur/render*.yml`.
   Hasilnya dirapikan dengan `dunia/kemas.py`, `dunia/kemas2.py`, `dunia/kemascatur.py`, `dunia/plang.py`, dan `dunia/ekspor.py`.
4. **Model 3D** (`seni3/`). `ekspor3d.py`, `orang3d.py`, dan `satwa3d.py` membuat jala ringan, `tingkat.py` membuat tingkat rincian,
   `orang_kemas.py`, `kemasorang.py`, dan `kemas3d.py` mengemasnya. `seni/sikap2.py` berisi sikap duduk, menyapu, salat, dan lainnya.
   `prop3.py` membuat perabot kecil untuk kegiatan warga. `dunia/tapak.mjs`, `dunia/ukurkend.mjs`, dan `dunia/tiang.mjs` mengukur bagian padatnya. `mampat.py` adalah pasangan dari `js/tiga/bongkar.js`.
   `tampak/` berisi program C kecil untuk menghitung segitiga yang terlihat.
5. **Suara** (`suara/`). `ucap.txt` berisi kalimat, `cari.txt` berisi suara CC0 dari Freesound. Alurnya di `alur/suara*.yml`.
6. **Permainan**. `python3 _src/tabalong/build_tabalong.py`, lalu `python3 _src/build.py`.
7. **Kalimat warga** (`isi/`). `ritme1.py` berisi kalimat tiap kecamatan menurut jam dan cuaca, `kawan1.py` dan `kawan2.py` berisi warga tetap beserta sapaannya
   dalam bahasa Indonesia, Inggris, dan Banjar. `pasang280.py` menulisnya ke `js/kawan.js` dan `bahasa/kamus.json`.
8. **Hadap bangunan umum di 3D** (`dunia/hadap.js`). Model 3D diputar lurus menghadap jalannya, termasuk kantor, sekolah, masjid, warung, dan rumah adat.
   Sudut dan gesernya dihitung di dalam permainan yang sedang terbuka (`bash uji/jalan.sh uji/main.cjs dunia/hadap.js`) dan ditulis ke `js/hadap.json`.
   Jalankan lagi setiap kali `tempat.json` berubah: berkas itu berurutan sama dengan daftar `khusus`, dan diabaikan bila banyaknya berbeda.
   Rumah biasa tidak memakai berkas itu; hadapnya dihitung saat ubin disusun (`letak()` di `js/dunia.js`).
9. **Aplikasi Android** (`android/`). Alurnya di `alur/android.yml`. Kunci tanda tangannya disimpan pemilik situs, tidak ada di sini.

## Uji

`uji/main.cjs` membuka permainan di Chromium lewat Playwright dan menjalankan satu naskah uji, misalnya:

    bash uji/jalan.sh uji/main.cjs uji/semuajb.js

- `semuajb.js`: melewati semua jembatan dari dua arah.
- `bawahlayang.js`: jalan di bawah jalan layang tetap di bawah.
- `kolong2.js`: jalan otomatis jarak jauh, mencari titik macet.
- `gesek.js`: menyerempet pagar dan dinding.
- `rendam2.js`: menyusuri ratusan kilometer untuk mencari galat.
- `sentak.js`: mencari bagian yang membuat bingkai lama.
- `ujilaju.mjs`: tiruan pengatur mutu gambar pada berbagai perangkat.
- `salipan.js` dan `salipnpc.js`: lewat di samping kendaraan lain, dan kendaraan lain menyalip pemain yang berhenti.
- `moncong.js` dan `batang.js`: menabrak dinding, pohon, dan tiang dari berbagai arah.
- `antar.js`: jalan otomatis ke banyak tujuan dengan lalu lintas menyala.
- `giattes.js` dan `giatdinding.js`: memotret kegiatan warga dan mencari orang yang berdiri di dalam dinding.
- `sisir.js`: memotret setiap jenis bangunan khusus di letak aslinya.
- `cahaya.js` dan `cahaya2.js`: memotret tempat yang sama pada siang, sore, hujan, senja, dan malam untuk dibandingkan dengan foto asli.
- `batas.js` dan `sambung.js`: menyusuri batas kecamatan dan sambungan petak, mencari lompatan warna, kabut, suara, dan tinggi tanah.
- `kawan.js`: 24 warga tetap di tiap bagian hari dan saat hujan, lengkap dengan potretnya.
- `hangat.js` dan `buku.js`: pita waktu, sapaan, duduk sebentar, dan buku kunjungan.
- `pulang.js` dan `teduh.js`: kegiatan mulai, selesai, atau kehujanan di depan mata; orangnya harus datang, pulang, atau berteduh dengan berjalan.
- `tepijalan.js` dan `ramaijalan.js`: pejalan kaki tidak menembus dinding, dan tidak ada orang atau kendaraan yang muncul mendadak saat melaju.
- `pamerbenda.js`: semua benda kecil dari dekat.
- `sudut.js`: sudut persimpangan yang membulat, dari atas dan 3D.
- `hadapjalan.js` dan `bendahadap.js`: semua kegiatan, orang, tanaman, tiang, dan dinding di sekitar bangunan umum yang diputar; tidak boleh ada yang di jalan atau di dalam dinding. `LH=0` untuk pandangan atas.
- `gantilihat.js`: berganti pandangan berulang di depan bangunan yang diputar.
- `pintu.js`: pintu semua tempat lapang dan bisa dicapai dari jalan (`LH=2` untuk 3D).
- `kepadatan.js` dan `lintasubin.js`: rumah yang bertumpuk atau menjorok ke jalan, di dalam satu ubin dan di antara ubin yang bersebelahan.
- `hadaprumah.js`: berapa persen rumah yang pintunya menghadap jalan. `halamanpohon.js`: pohon di atas halaman semen. `tugujalan.js`: tugu dan gapura yang menjorok ke jalan. `waktuubin.js`: lama menyusun satu ubin.
- `kameradekat.js`: kamera di belakang pengendara saat ada dinding, papan, atau pohon di dekatnya.
- `ojekuji.js`: penumpang ojek dan taksi dari melambai sampai turun. `daruratuji.js`: tugas ambulans, pemadam, dan patroli tahap demi tahap.
- `balapuji.js`: satu balapan lengkap dengan gambar. `jalurbalap.js`: menempuh seluruh lintasan tanpa menggambar, mencari titik yang membuat tersangkut.
- `modifuji.js` dan `catatas.js`: hasil cat, velg, dan lampu di 3D dan dari atas. `tilanguji.js`: zona sekolah, lampu merah, dan surat tilang.

## Kerja jalan
- `js/jalanan.js` memegang kelima kegiatan dan memanggilnya tiap bingkai dari `keliling.js`. Tidak ada yang memakai `K.tiap` atau `K.fokus`, jadi pandangan 3D tetap berjalan.
- `js/lampu.js`: 36 lampu lalu lintas di letak aslinya, dikelompokkan per simpang. `depan(x, y, h)` memberi lampu yang sedang didekati.
- `js/lintas.json`: garis lintasan (seperempat meter, selisih dari titik sebelumnya). Dibuat dari jaring jalan; lintasan trail diambil dari jalan tanah yang tersambung ke jalan besar.
- `js/warnacat.js`: daftar warna bengkel. Dipakai bersama oleh shader 3D (`KD_V`), shader papan (`SP_F`), dan jendelanya.

