#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '919f422bc4a958b8973b82fe367be252480e01b49b9edb2fe3af93b8ef5b5d6c  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git clone -q --depth 1 -b ruang3-jadi https://github.com/Rahmat24434/wallpaper.git /tmp/ruang3-jadi
mkdir -p tabalong/ruang
git clone -q --depth 1 -b ruang4-jadi https://github.com/Rahmat24434/wallpaper.git /tmp/ruang4-jadi
mkdir -p tabalong/ruang
cp /tmp/ruang3-jadi/ruang/bangunan-k.webp tabalong/ruang/bangunan-k.webp
cp /tmp/ruang3-jadi/ruang/bangunan-p.png tabalong/ruang/bangunan-p.png
cp /tmp/ruang3-jadi/ruang/bangunan.bin tabalong/ruang/bangunan.bin
cp /tmp/ruang3-jadi/ruang/bangunan.webp tabalong/ruang/bangunan.webp
cp /tmp/ruang3-jadi/ruang/bengkel-k.webp tabalong/ruang/bengkel-k.webp
cp /tmp/ruang3-jadi/ruang/bengkel-p.png tabalong/ruang/bengkel-p.png
cp /tmp/ruang3-jadi/ruang/bengkel.bin tabalong/ruang/bengkel.bin
cp /tmp/ruang3-jadi/ruang/bengkel.json tabalong/ruang/bengkel.json
cp /tmp/ruang3-jadi/ruang/bengkel.webp tabalong/ruang/bengkel.webp
cp /tmp/ruang3-jadi/ruang/beton-malam-k.webp tabalong/ruang/beton-malam-k.webp
cp /tmp/ruang3-jadi/ruang/beton-malam-p.png tabalong/ruang/beton-malam-p.png
cp /tmp/ruang3-jadi/ruang/beton-malam.webp tabalong/ruang/beton-malam.webp
cp /tmp/ruang3-jadi/ruang/beton-siang-k.webp tabalong/ruang/beton-siang-k.webp
cp /tmp/ruang3-jadi/ruang/beton-siang-p.png tabalong/ruang/beton-siang-p.png
cp /tmp/ruang3-jadi/ruang/beton-siang.webp tabalong/ruang/beton-siang.webp
cp /tmp/ruang3-jadi/ruang/beton.bin tabalong/ruang/beton.bin
cp /tmp/ruang3-jadi/ruang/beton.json tabalong/ruang/beton.json
cp /tmp/ruang3-jadi/ruang/bunga-k.webp tabalong/ruang/bunga-k.webp
cp /tmp/ruang3-jadi/ruang/bunga-p.png tabalong/ruang/bunga-p.png
cp /tmp/ruang3-jadi/ruang/bunga.bin tabalong/ruang/bunga.bin
cp /tmp/ruang3-jadi/ruang/bunga.json tabalong/ruang/bunga.json
cp /tmp/ruang3-jadi/ruang/bunga.webp tabalong/ruang/bunga.webp
cp /tmp/ruang3-jadi/ruang/busana-k.webp tabalong/ruang/busana-k.webp
cp /tmp/ruang3-jadi/ruang/busana-p.png tabalong/ruang/busana-p.png
cp /tmp/ruang3-jadi/ruang/busana.bin tabalong/ruang/busana.bin
cp /tmp/ruang3-jadi/ruang/busana.json tabalong/ruang/busana.json
cp /tmp/ruang3-jadi/ruang/busana.webp tabalong/ruang/busana.webp
cp /tmp/ruang3-jadi/ruang/kafe-k.webp tabalong/ruang/kafe-k.webp
cp /tmp/ruang3-jadi/ruang/kafe-p.png tabalong/ruang/kafe-p.png
cp /tmp/ruang3-jadi/ruang/kafe.bin tabalong/ruang/kafe.bin
cp /tmp/ruang3-jadi/ruang/kafe.json tabalong/ruang/kafe.json
cp /tmp/ruang3-jadi/ruang/kafe.webp tabalong/ruang/kafe.webp
cp /tmp/ruang3-jadi/ruang/kantor-k.webp tabalong/ruang/kantor-k.webp
cp /tmp/ruang3-jadi/ruang/kantor-p.png tabalong/ruang/kantor-p.png
cp /tmp/ruang3-jadi/ruang/kantor.bin tabalong/ruang/kantor.bin
cp /tmp/ruang3-jadi/ruang/kantor.json tabalong/ruang/kantor.json
cp /tmp/ruang3-jadi/ruang/kantor.webp tabalong/ruang/kantor.webp
cp /tmp/ruang3-jadi/ruang/kayu-malam-k.webp tabalong/ruang/kayu-malam-k.webp
cp /tmp/ruang3-jadi/ruang/kayu-malam-p.png tabalong/ruang/kayu-malam-p.png
cp /tmp/ruang3-jadi/ruang/kayu-malam.webp tabalong/ruang/kayu-malam.webp
cp /tmp/ruang3-jadi/ruang/kayu-siang-k.webp tabalong/ruang/kayu-siang-k.webp
cp /tmp/ruang3-jadi/ruang/kayu-siang.webp tabalong/ruang/kayu-siang.webp
cp /tmp/ruang3-jadi/ruang/kayu.bin tabalong/ruang/kayu.bin
cp /tmp/ruang3-jadi/ruang/kayu.json tabalong/ruang/kayu.json
cp /tmp/ruang4-jadi/ruang/kebun-malam-k.webp tabalong/ruang/kebun-malam-k.webp
cp /tmp/ruang4-jadi/ruang/kebun-malam.webp tabalong/ruang/kebun-malam.webp
cp /tmp/ruang4-jadi/ruang/kebun-siang-k.webp tabalong/ruang/kebun-siang-k.webp
cp /tmp/ruang4-jadi/ruang/kebun-siang.webp tabalong/ruang/kebun-siang.webp
cp /tmp/ruang4-jadi/ruang/kebun.bin tabalong/ruang/kebun.bin
cp /tmp/ruang4-jadi/ruang/kebun.json tabalong/ruang/kebun.json
cp /tmp/ruang3-jadi/ruang/klinik-k.webp tabalong/ruang/klinik-k.webp
cp /tmp/ruang3-jadi/ruang/klinik-p.png tabalong/ruang/klinik-p.png
cp /tmp/ruang3-jadi/ruang/klinik.bin tabalong/ruang/klinik.bin
cp /tmp/ruang3-jadi/ruang/klinik.json tabalong/ruang/klinik.json
cp /tmp/ruang3-jadi/ruang/klinik.webp tabalong/ruang/klinik.webp
cp /tmp/ruang3-jadi/ruang/makan-k.webp tabalong/ruang/makan-k.webp
cp /tmp/ruang3-jadi/ruang/makan-p.png tabalong/ruang/makan-p.png
cp /tmp/ruang3-jadi/ruang/makan.bin tabalong/ruang/makan.bin
cp /tmp/ruang3-jadi/ruang/makan.json tabalong/ruang/makan.json
cp /tmp/ruang3-jadi/ruang/makan.webp tabalong/ruang/makan.webp
cp /tmp/ruang3-jadi/ruang/mebel-k.webp tabalong/ruang/mebel-k.webp
cp /tmp/ruang3-jadi/ruang/mebel-p.png tabalong/ruang/mebel-p.png
cp /tmp/ruang3-jadi/ruang/mebel.bin tabalong/ruang/mebel.bin
cp /tmp/ruang3-jadi/ruang/mebel.json tabalong/ruang/mebel.json
cp /tmp/ruang3-jadi/ruang/mebel.webp tabalong/ruang/mebel.webp
cp /tmp/ruang3-jadi/ruang/mobil-k.webp tabalong/ruang/mobil-k.webp
cp /tmp/ruang3-jadi/ruang/mobil-p.png tabalong/ruang/mobil-p.png
cp /tmp/ruang3-jadi/ruang/mobil.bin tabalong/ruang/mobil.bin
cp /tmp/ruang3-jadi/ruang/mobil.json tabalong/ruang/mobil.json
cp /tmp/ruang3-jadi/ruang/mobil.webp tabalong/ruang/mobil.webp
cp /tmp/ruang3-jadi/ruang/motor-k.webp tabalong/ruang/motor-k.webp
cp /tmp/ruang3-jadi/ruang/motor-p.png tabalong/ruang/motor-p.png
cp /tmp/ruang3-jadi/ruang/motor.bin tabalong/ruang/motor.bin
cp /tmp/ruang3-jadi/ruang/motor.json tabalong/ruang/motor.json
cp /tmp/ruang3-jadi/ruang/motor.webp tabalong/ruang/motor.webp
cp /tmp/ruang3-jadi/ruang/olahraga-k.webp tabalong/ruang/olahraga-k.webp
cp /tmp/ruang3-jadi/ruang/olahraga-p.png tabalong/ruang/olahraga-p.png
cp /tmp/ruang3-jadi/ruang/olahraga.bin tabalong/ruang/olahraga.bin
cp /tmp/ruang3-jadi/ruang/olahraga.json tabalong/ruang/olahraga.json
cp /tmp/ruang3-jadi/ruang/olahraga.webp tabalong/ruang/olahraga.webp
cp /tmp/ruang3-jadi/ruang/salon-k.webp tabalong/ruang/salon-k.webp
cp /tmp/ruang3-jadi/ruang/salon-p.png tabalong/ruang/salon-p.png
cp /tmp/ruang3-jadi/ruang/salon.bin tabalong/ruang/salon.bin
cp /tmp/ruang3-jadi/ruang/salon.json tabalong/ruang/salon.json
cp /tmp/ruang3-jadi/ruang/salon.webp tabalong/ruang/salon.webp
cp /tmp/ruang3-jadi/ruang/sepeda-k.webp tabalong/ruang/sepeda-k.webp
cp /tmp/ruang3-jadi/ruang/sepeda-p.png tabalong/ruang/sepeda-p.png
cp /tmp/ruang3-jadi/ruang/sepeda.bin tabalong/ruang/sepeda.bin
cp /tmp/ruang3-jadi/ruang/sepeda.json tabalong/ruang/sepeda.json
cp /tmp/ruang3-jadi/ruang/sepeda.webp tabalong/ruang/sepeda.webp
cp /tmp/ruang3-jadi/ruang/bioskop-k.webp tabalong/ruang/bioskop-k.webp
cp /tmp/ruang3-jadi/ruang/bioskop-p.png tabalong/ruang/bioskop-p.png
cp /tmp/ruang3-jadi/ruang/bioskop.bin tabalong/ruang/bioskop.bin
cp /tmp/ruang3-jadi/ruang/bioskop.json tabalong/ruang/bioskop.json
cp /tmp/ruang3-jadi/ruang/bioskop.webp tabalong/ruang/bioskop.webp
cp /tmp/ruang3-jadi/ruang/gereja-k.webp tabalong/ruang/gereja-k.webp
cp /tmp/ruang3-jadi/ruang/gereja-p.png tabalong/ruang/gereja-p.png
cp /tmp/ruang3-jadi/ruang/gereja.bin tabalong/ruang/gereja.bin
cp /tmp/ruang3-jadi/ruang/gereja.json tabalong/ruang/gereja.json
cp /tmp/ruang3-jadi/ruang/gereja.webp tabalong/ruang/gereja.webp
cp /tmp/ruang3-jadi/ruang/gym-k.webp tabalong/ruang/gym-k.webp
cp /tmp/ruang3-jadi/ruang/gym-p.png tabalong/ruang/gym-p.png
cp /tmp/ruang3-jadi/ruang/gym.bin tabalong/ruang/gym.bin
cp /tmp/ruang3-jadi/ruang/gym.json tabalong/ruang/gym.json
cp /tmp/ruang3-jadi/ruang/gym.webp tabalong/ruang/gym.webp
cp /tmp/ruang3-jadi/ruang/hotel-k.webp tabalong/ruang/hotel-k.webp
cp /tmp/ruang3-jadi/ruang/hotel-p.png tabalong/ruang/hotel-p.png
cp /tmp/ruang3-jadi/ruang/hotel.bin tabalong/ruang/hotel.bin
cp /tmp/ruang3-jadi/ruang/hotel.json tabalong/ruang/hotel.json
cp /tmp/ruang3-jadi/ruang/hotel.webp tabalong/ruang/hotel.webp
cp /tmp/ruang3-jadi/ruang/kelas-k.webp tabalong/ruang/kelas-k.webp
cp /tmp/ruang3-jadi/ruang/kelas-p.png tabalong/ruang/kelas-p.png
cp /tmp/ruang3-jadi/ruang/kelas.bin tabalong/ruang/kelas.bin
cp /tmp/ruang3-jadi/ruang/kelas.json tabalong/ruang/kelas.json
cp /tmp/ruang3-jadi/ruang/kelas.webp tabalong/ruang/kelas.webp
cp /tmp/ruang3-jadi/ruang/masjid-k.webp tabalong/ruang/masjid-k.webp
cp /tmp/ruang3-jadi/ruang/masjid-p.png tabalong/ruang/masjid-p.png
cp /tmp/ruang3-jadi/ruang/masjid.bin tabalong/ruang/masjid.bin
cp /tmp/ruang3-jadi/ruang/masjid.json tabalong/ruang/masjid.json
cp /tmp/ruang3-jadi/ruang/masjid.webp tabalong/ruang/masjid.webp
cp /tmp/ruang3-jadi/ruang/pasar-k.webp tabalong/ruang/pasar-k.webp
cp /tmp/ruang3-jadi/ruang/pasar-p.png tabalong/ruang/pasar-p.png
cp /tmp/ruang3-jadi/ruang/pasar.bin tabalong/ruang/pasar.bin
cp /tmp/ruang3-jadi/ruang/pasar.json tabalong/ruang/pasar.json
cp /tmp/ruang3-jadi/ruang/pasar.webp tabalong/ruang/pasar.webp
cp /tmp/ruang3-jadi/ruang/perpus-k.webp tabalong/ruang/perpus-k.webp
cp /tmp/ruang3-jadi/ruang/perpus-p.png tabalong/ruang/perpus-p.png
cp /tmp/ruang3-jadi/ruang/perpus.bin tabalong/ruang/perpus.bin
cp /tmp/ruang3-jadi/ruang/perpus.json tabalong/ruang/perpus.json
cp /tmp/ruang3-jadi/ruang/perpus.webp tabalong/ruang/perpus.webp
cp /tmp/ruang3-jadi/ruang/polisi-k.webp tabalong/ruang/polisi-k.webp
cp /tmp/ruang3-jadi/ruang/polisi-p.png tabalong/ruang/polisi-p.png
cp /tmp/ruang3-jadi/ruang/polisi.bin tabalong/ruang/polisi.bin
cp /tmp/ruang3-jadi/ruang/polisi.json tabalong/ruang/polisi.json
cp /tmp/ruang3-jadi/ruang/polisi.webp tabalong/ruang/polisi.webp
echo '49ead4fd8aa9b302d92a124ef6995456141934025988b48f25d8b578efb6f775  tabalong/ruang/bangunan-k.webp' | sha256sum -c
echo 'dd6c383e367e5a98071409068ff87da35166d1d56b4baaea9abd0a3117a291b3  tabalong/ruang/bangunan-p.png' | sha256sum -c
echo '4d047acb79ea538eed4909e8e5bd74bbf83541931eca30dbf6a03d01bb5feaf9  tabalong/ruang/bangunan.bin' | sha256sum -c
echo '27008d6329ff88e8c7148fba72b5c22780e0252dba665d6e9f523211e0796d4c  tabalong/ruang/bangunan.webp' | sha256sum -c
echo '11008f4abb8a273e51ee241be79e3e96d7f19ffa4f8aebb3e07de468d71c186b  tabalong/ruang/bengkel-k.webp' | sha256sum -c
echo '7202bc9395ba2dcfed4cd2150b77d91a1f60df0f4aa7945f6a51a62f0e30d9b8  tabalong/ruang/bengkel-p.png' | sha256sum -c
echo '3ed3591b02f60d7a8d3d3daa654e4d663334d13801abd52045929726be39cea5  tabalong/ruang/bengkel.bin' | sha256sum -c
echo '3a38726be81c16f51fba0d30d0324b0bd89a48036676df18489d066cb12ca111  tabalong/ruang/bengkel.json' | sha256sum -c
echo '83f32b6218410af2d90132be838ea6fe5ecc2e05e7cc449e857c0dd6543307cd  tabalong/ruang/bengkel.webp' | sha256sum -c
echo '973aeff0a12a51bb201e3d630d82dc7ff72ce9f20075fd527da90ef029ff8673  tabalong/ruang/beton-malam-k.webp' | sha256sum -c
echo 'bf84638b22cca1633933c7ea5735b72b3afbcf080b438ac4810837d8c75959f7  tabalong/ruang/beton-malam-p.png' | sha256sum -c
echo '0685efa8c1b438335fd7e8baafaee6a4d84a8ad33a169b462b90ef442e636ec4  tabalong/ruang/beton-malam.webp' | sha256sum -c
echo '7b30f3667b68f846d8b75bd708342cf1bf455e28ed2f82b84e7ca73e4ac837ad  tabalong/ruang/beton-siang-k.webp' | sha256sum -c
echo '25355049d1c8f13358392cfd9a586bd2e5ed218be4d963dc953d4ce371960357  tabalong/ruang/beton-siang-p.png' | sha256sum -c
echo '0e19df0a4a585fa4f33fd8f5393c70b17962f8e86858ce353e1824c00ae8b287  tabalong/ruang/beton-siang.webp' | sha256sum -c
echo '7cd9323383611d3161ee318192c26a5f677ba32ba5c40a148457a4106143de28  tabalong/ruang/beton.bin' | sha256sum -c
echo 'ed0bff79dd86d3497a484fd80f275a07252ce027505fce6271e4de567ac3babf  tabalong/ruang/beton.json' | sha256sum -c
echo '54bd25ea7387778fd7662076ea4d5b6852e6b249f5719bdca3683e14515a8063  tabalong/ruang/bunga-k.webp' | sha256sum -c
echo '418a4ff39a17226b18c3361be36d737cd5ae30481b811c3c871b847745cd9bf3  tabalong/ruang/bunga-p.png' | sha256sum -c
echo 'f94b8b49e1bb972a3672683e0ce0ec3c814ae2795e7d50c2915a69c0748c7a2a  tabalong/ruang/bunga.bin' | sha256sum -c
echo 'c928a3423fd74980eccc13e5c6fe683925df5ce6d2d69bf8c27979a2d40f286c  tabalong/ruang/bunga.json' | sha256sum -c
echo '493e0dc6906b3a20856252ad9fe7dd15f9c515b647469891d0a0316a6fa3da97  tabalong/ruang/bunga.webp' | sha256sum -c
echo 'd09b4b0fd65fc83660e8d4236025d86daf3a73ff3144e3327afce50d1efd4363  tabalong/ruang/busana-k.webp' | sha256sum -c
echo '53e83a638d1474e3175fc4d3157e6c41c1e4b7aa5a4c945200c270a5fd8c79ae  tabalong/ruang/busana-p.png' | sha256sum -c
echo '4297fc093ae5f17e379551fbbba94f2b15573679449be834fdd34c99f6be1004  tabalong/ruang/busana.bin' | sha256sum -c
echo '9d10ca55d71289d235d19e1c50867c1bf1ae794c4ff1d2893b0a4374cbe808f1  tabalong/ruang/busana.json' | sha256sum -c
echo '5ebe8ace9df6bf02e9eca3079f8ec8d2fe40246e63437e5b0d73456146340a35  tabalong/ruang/busana.webp' | sha256sum -c
echo '3c36e7f08fb53cb6b9700aba067665e267f11bed41ccc5078aee091605f5e161  tabalong/ruang/kafe-k.webp' | sha256sum -c
echo '72f04e3c72d6a3ee1eb2291628c2458c84aea87fc220ed86b37002175d7973f3  tabalong/ruang/kafe-p.png' | sha256sum -c
echo 'cd40b73de92ff00f760ed3d0c438feb4a3d813e2e1b5e4f2e07acc61e22eee14  tabalong/ruang/kafe.bin' | sha256sum -c
echo '8cb80dd2699f4ccc30bee3cd321dff902050e480adc03b81c0e81953644199ea  tabalong/ruang/kafe.json' | sha256sum -c
echo 'c71a869096af521f643684913999f0ed5214e4fa875ee29b53e191fd86e323ce  tabalong/ruang/kafe.webp' | sha256sum -c
echo '5ef3a72bb748008a9d5c5c924eeaf5ed7ad197acacf269cd7d2779f66794438d  tabalong/ruang/kantor-k.webp' | sha256sum -c
echo '773b14914d586c0360289b8ed00da49558247ca3418332916593ca445122e4dc  tabalong/ruang/kantor-p.png' | sha256sum -c
echo 'bae895e336fe40652ad2b5f5b016a3f1b9880209e869af0decaf9f1229763039  tabalong/ruang/kantor.bin' | sha256sum -c
echo 'aee37be8af33c79780cd9e7b05e644ee77e34bb0489c177b665b8cb2e9b3783a  tabalong/ruang/kantor.json' | sha256sum -c
echo '12fe6512dac387558d0feaa3aef5b180327afe9422cb0b2bda7a62cf98e50f94  tabalong/ruang/kantor.webp' | sha256sum -c
echo '6212c79698754c542a34a62cb853dd2030d4c6bc1c7d45c40ffb81fffdfbca0c  tabalong/ruang/kayu-malam-k.webp' | sha256sum -c
echo '1aad627aef0faa581259206f8b71eafda41f39008ba5c2b291e989cc5f58ce0c  tabalong/ruang/kayu-malam-p.png' | sha256sum -c
echo '987871e9aec8bcb6c4eef05d1925e716dc7af99011c30ff5784201decf0c486b  tabalong/ruang/kayu-malam.webp' | sha256sum -c
echo '7c410842d64704ef97c03fb523fbce6b7b07028fff736e6a216c1ec9a142e851  tabalong/ruang/kayu-siang-k.webp' | sha256sum -c
echo '1c18c515c5c290d9f7986948e7d7cc21ffd85cfd505da55554148c6834ac0fe7  tabalong/ruang/kayu-siang.webp' | sha256sum -c
echo 'c0dada4cc455c0a9135728d075eccd04f1fec7d8bf3650191156cf00883172cb  tabalong/ruang/kayu.bin' | sha256sum -c
echo '996a7a4beb92ca7fa42b3688908780601b301790663eb2a3ce56faede5d323f5  tabalong/ruang/kayu.json' | sha256sum -c
echo 'aa1433093296d197341b084e71c5e485f93ea8dfc9caa12362da4084bed24995  tabalong/ruang/kebun-malam-k.webp' | sha256sum -c
echo 'c23b4f87641fa6227c548220312b19066c9f2970b277674627c6fe26a7321bcb  tabalong/ruang/kebun-malam.webp' | sha256sum -c
echo '2f38e734e4701ecfa8f47e718d70fdc6ee6a848415b8b416dfdf90ee9b7ce1c6  tabalong/ruang/kebun-siang-k.webp' | sha256sum -c
echo '3f5f6f717534f9c550894362a7f534a56c13b9f83bb22e9d03678bfc65c230ef  tabalong/ruang/kebun-siang.webp' | sha256sum -c
echo 'f1ce2f41d119ff48e331ff90df87d9b825cbec1421e7c2b3d9c7899e2bd019e4  tabalong/ruang/kebun.bin' | sha256sum -c
echo '8c05f9105c3257889fd11b33685e41e630a1660849e791e479d140e630b1c223  tabalong/ruang/kebun.json' | sha256sum -c
echo '65ee8f6106c8edcc3e189dfc9c5a88a4f2e745875acb6fce7d054007b0cce9a7  tabalong/ruang/klinik-k.webp' | sha256sum -c
echo '1116fc6fc494e2a5f350f3e592fadc1286f260701331783e33258622915c8ea7  tabalong/ruang/klinik-p.png' | sha256sum -c
echo '9e71436431354c9d0c0f6b16e1d86fbeafebbd6b71ebbf48bde631f28537a1d6  tabalong/ruang/klinik.bin' | sha256sum -c
echo '4a73659e031e586a53f7e2fcd106a794abfd6c3cd25a3958908631874ea8b3c4  tabalong/ruang/klinik.json' | sha256sum -c
echo '2c352bfb94e4fd17c0513b8c74d446b9e4a39d63d1962e8e671bcdde1edda93d  tabalong/ruang/klinik.webp' | sha256sum -c
echo 'b2336834c11c35fce2b2e8ab82d6ac1d551a964398f0d97a4f7bd691bd1702e5  tabalong/ruang/makan-k.webp' | sha256sum -c
echo '35d3d35de96ed11a74b75b8d7dcb93fc0b0cc97bbdfa0f006d1c5669379d9bbf  tabalong/ruang/makan-p.png' | sha256sum -c
echo '6ea2a931698bffb678a08239674cf491c22f841d8b586636af17caae7386ef2a  tabalong/ruang/makan.bin' | sha256sum -c
echo '5e852c498f8e950f86cd6d26f630086a7ef4a539fc0d8f57cd0d7be3afe2f22e  tabalong/ruang/makan.json' | sha256sum -c
echo '12522578feaeb8092c214e9d08d4997b9134d6e8c288adad803ddf55abd58323  tabalong/ruang/makan.webp' | sha256sum -c
echo '046545fa5afe1210799b1afd19f2024188112b60894b1da3b8e52c9f298c1927  tabalong/ruang/mebel-k.webp' | sha256sum -c
echo '3a779dec6dcdaf2bdb0819be91f8672ee308b74f146df918ba199878240a0798  tabalong/ruang/mebel-p.png' | sha256sum -c
echo '73d1e7428a9fcf7db5be96b22b986e5d2a19da26c7398c374e11b7ed648f3403  tabalong/ruang/mebel.bin' | sha256sum -c
echo 'b149317a3d2fb14313918761c1cbd14eab60f8df652c8eec79147bd377738445  tabalong/ruang/mebel.json' | sha256sum -c
echo 'e0485b32d49dd376353e20dbac5297bfe4dbc8ab496447c82c78436a40733dd0  tabalong/ruang/mebel.webp' | sha256sum -c
echo 'c1c4500b675d7595d4a962a59212ea804af0a21100b2308a3a3c4618c627fe35  tabalong/ruang/mobil-k.webp' | sha256sum -c
echo '197bb41236ff3584c822fc4078b6e38fff40facb6443c3e467adce4f59ad1e10  tabalong/ruang/mobil-p.png' | sha256sum -c
echo 'aa6628b490b2b10488dd2b0d4dbd3eb9b88c03eb35cc34e3c78893293da7b34f  tabalong/ruang/mobil.bin' | sha256sum -c
echo '0c54f000757634cabf90093342022dc6dbfcc4d5ff482ae41e99a061cf5db5b4  tabalong/ruang/mobil.json' | sha256sum -c
echo 'b768667b15a40196370cbf6c8a6757442346d0463944909b6f1b7dc49b367bf4  tabalong/ruang/mobil.webp' | sha256sum -c
echo '01a4fbafaa5149a708c1ef3599d3e5858a1117fc918fd023dd3d22d79289ca13  tabalong/ruang/motor-k.webp' | sha256sum -c
echo 'a933ba77aa851bd341a067b044d93a6b1b33676a5b05a08a1e100a6b85bcd5e6  tabalong/ruang/motor-p.png' | sha256sum -c
echo '64228786bc11a61ed829de89a4e518f7aa0fded835b0505bb075e745d039f5e7  tabalong/ruang/motor.bin' | sha256sum -c
echo 'ee9dab406b313fb6f3284b6c92fc318bc8f508c18ed40156684bc5d8cb97f418  tabalong/ruang/motor.json' | sha256sum -c
echo '2f25f5079e3f1a271c918553dcaa5014ca3a466c7f34a9ff07724b297b499c4a  tabalong/ruang/motor.webp' | sha256sum -c
echo '1c7400afed509f34a2e55906c4a583dc7e398f7435f50ad36e0e4935bc2f8eb6  tabalong/ruang/olahraga-k.webp' | sha256sum -c
echo '5549f0d24989b5acfe4fd41915489596d06586423d31430b580d56d26c2ccadd  tabalong/ruang/olahraga-p.png' | sha256sum -c
echo '6abd414c5baccdb614a8d62925ec84248dae3826958ab03861aed1308dc153f6  tabalong/ruang/olahraga.bin' | sha256sum -c
echo '1cb3d7ca1db2839eb2ba1f7753f55ab53ef943369d7f1e0ff66fb95fea307b48  tabalong/ruang/olahraga.json' | sha256sum -c
echo 'a1e46e7085701f182f5498f423d55228b239b7013e421428eb5287551d8e61db  tabalong/ruang/olahraga.webp' | sha256sum -c
echo '27b70af7e1c046d945959e1a5414e2633dc6bd207ec830c0f90d9444dd4f1e37  tabalong/ruang/salon-k.webp' | sha256sum -c
echo '50d10c8b5ad0d5394091bd891ad3bf39c4abc186cc930280e80fcfb5e143ec6c  tabalong/ruang/salon-p.png' | sha256sum -c
echo '9dd9044407838b1aeb2295fef8e9c936dcf0d028590f7bb98040b15656559936  tabalong/ruang/salon.bin' | sha256sum -c
echo '66b8dbe485e1104f18c7c3a88b188facc43f08d102943b0b8008f10735a04b07  tabalong/ruang/salon.json' | sha256sum -c
echo '1431d6f39c91b5e7f1cab72c280a2e306d8dca9939a423656adea9d98fe8defa  tabalong/ruang/salon.webp' | sha256sum -c
echo 'bc77dc658afe847e380886e2e2d80f0c56793b5d9756c2efb0d6ee8217e5915a  tabalong/ruang/sepeda-k.webp' | sha256sum -c
echo 'd913cc2a1789d22061fa16660720aa78d0795dd486110df727866e1257248086  tabalong/ruang/sepeda-p.png' | sha256sum -c
echo '1ee7bc8414fd60a7b14aa4f5c977c5852f031e0e105dc952b780e19448c9cbb5  tabalong/ruang/sepeda.bin' | sha256sum -c
echo '3ceeeaf708dd5c2bb292bd2da3fc399a0c94e097f0e113c5662701cae1e1a376  tabalong/ruang/sepeda.json' | sha256sum -c
echo '5016c109176efc4ba68d6cf16c12f346b7d3b1e35e8fcba1d1412406754f039b  tabalong/ruang/sepeda.webp' | sha256sum -c
echo '208c446f928850d514f1ffb61e9763c621af7b25eec32363c210a9199da30a25  tabalong/ruang/bioskop-k.webp' | sha256sum -c
echo 'd90e7dc38b494defc745d2d77af171a1b81b1df2aeb925f66fad9238ab9a8580  tabalong/ruang/bioskop-p.png' | sha256sum -c
echo 'f25e05fd71acb7856f459ebf97fe2f491fd2d95f50c0f03d3517672fd6ecb7f0  tabalong/ruang/bioskop.bin' | sha256sum -c
echo '37e0b670346739320285b185be8f344c3b12f7eb443ea67a1c4bcfb32d4ee34e  tabalong/ruang/bioskop.json' | sha256sum -c
echo '18794aad14c4b1b0eed28847a87243c965a5db40a313b4fe93d216316499b45b  tabalong/ruang/bioskop.webp' | sha256sum -c
echo '1feb0f107eee30f667b5b32d6ed72f243172bc4185562d8a57ec498f416625bf  tabalong/ruang/gereja-k.webp' | sha256sum -c
echo 'bee4a5a5723472d7cb7c460d77230803bf8a3e7431abe7e0f136cf180fac1ac2  tabalong/ruang/gereja-p.png' | sha256sum -c
echo '9c6e31f9d05aef8a6ef383b6303278e5709aa66760ceb732c499ffdf126461a1  tabalong/ruang/gereja.bin' | sha256sum -c
echo '90b7c902dba239a2a435533f804e0d997aaaadb5e6bba82782ae30e9b07a6310  tabalong/ruang/gereja.json' | sha256sum -c
echo '9d2e5ad00c3c7afe9e509662e0a16a2225c7e58d2bf72091f85578541bf15f2a  tabalong/ruang/gereja.webp' | sha256sum -c
echo '2d4f87827adfcd0053392705338f743162681c586e858aaf772987faeac605d4  tabalong/ruang/gym-k.webp' | sha256sum -c
echo 'bea6c5b90ed8031b4fb5c1d44f39e4dfe144045bfb074f2ccbafcad11d71252c  tabalong/ruang/gym-p.png' | sha256sum -c
echo '5f7d36065690a91b37e430a4caffe3279aadbd03ddff2516b8294374f644e1a5  tabalong/ruang/gym.bin' | sha256sum -c
echo '67c29e378c7ae212e6d06ffe48e494c2482214ee9bc368953ac126a4f4976623  tabalong/ruang/gym.json' | sha256sum -c
echo '61015b541d86d8987d3673c795396225040d0c8a75305837ed1aa89f98df0f4c  tabalong/ruang/gym.webp' | sha256sum -c
echo '4883ee08acb8d3a407b134a7099811a3fa7c55fa95195b5c80d7c9d8ee4cdeaf  tabalong/ruang/hotel-k.webp' | sha256sum -c
echo '6a88e0f371fe77316502eafc7921e57ce9c6e30d5d657623f319194b9067c883  tabalong/ruang/hotel-p.png' | sha256sum -c
echo 'd60d694bba736138486e4a243a38b6516fd8d0db4bb28252fb27dcaa417c3034  tabalong/ruang/hotel.bin' | sha256sum -c
echo '2d5d3f046786bf1c616907fff48ddcfaa153ef31e12d13bb7301984477f75573  tabalong/ruang/hotel.json' | sha256sum -c
echo '5e94db281dfd0aa68d7f5fd70b5f0f1de0b88b703bfe6c4689aea2b0066d7527  tabalong/ruang/hotel.webp' | sha256sum -c
echo '2541d5666cde2b12b5ddb58d9e08341ebb31e4f62826da56cf5e5056313fcbf2  tabalong/ruang/kelas-k.webp' | sha256sum -c
echo 'cf1b1d16d8b4c87828455142d8e5f9cad3d10e4656501cc26cd4ea5e8cadbfe9  tabalong/ruang/kelas-p.png' | sha256sum -c
echo 'b45b14611e2be8e47c2a2abed53abaf257347c9dc725f89854b4170efbf23364  tabalong/ruang/kelas.bin' | sha256sum -c
echo 'a386229b992b60cd3fd543737a0f65da096d44f430fca0fba6ad9a2a96804eec  tabalong/ruang/kelas.json' | sha256sum -c
echo '833da3b40d33f795c431d732317daa5b527a419c285a5383aaed65d69715be50  tabalong/ruang/kelas.webp' | sha256sum -c
echo '18775930c3f6aaa2afc1fdd7e1b2171e51322e3fb29683869788cd7e80df5ae3  tabalong/ruang/masjid-k.webp' | sha256sum -c
echo '75a3f8d78582247262e1ccd67583a5e5d79e009219bc98f5340b1c6af1952ea2  tabalong/ruang/masjid-p.png' | sha256sum -c
echo 'cf7a53e87ac95fa9f5a3b6682ea2981d92c04d8860cb361aa41d21f84a8bb0af  tabalong/ruang/masjid.bin' | sha256sum -c
echo 'ddfb2348cc870260c6e561c39b52e28fd61ea7b42caf7822bd0fd79e8435b1ce  tabalong/ruang/masjid.json' | sha256sum -c
echo '80324377ad15aa981ef4a8eb7b123b7171c336de9382f29f34e2ac2f83297a36  tabalong/ruang/masjid.webp' | sha256sum -c
echo '9b5d95c74f918d27193d01ce0f8df348c9e2ff4d513699bfed98dc0c8e62c038  tabalong/ruang/pasar-k.webp' | sha256sum -c
echo 'a8af83eb8c40d85062b075ec06e214f137e51100f810d271f4e53737130226b5  tabalong/ruang/pasar-p.png' | sha256sum -c
echo '5a632255b9486e1c3da8fde69242b9b575db9b5045e59283e515a9c7e69ac681  tabalong/ruang/pasar.bin' | sha256sum -c
echo '22d3e4c7b886fc5f610493fd8c0f2af0182a658de777547709671f84add73b22  tabalong/ruang/pasar.json' | sha256sum -c
echo '20d0c5fe29c1380643da3638e6dbe19e33fd8a252c5f26d05d1142c94ad112c4  tabalong/ruang/pasar.webp' | sha256sum -c
echo 'a80395888afb51997310e66c361c20012f0bb0ef21a0f7bd596ef342f97278c2  tabalong/ruang/perpus-k.webp' | sha256sum -c
echo '2215b69b554465f6e86d604e997b85104b4b0206471c5231d478fa61a1670700  tabalong/ruang/perpus-p.png' | sha256sum -c
echo '84c2646ed42132f9133618f41d87de4f9e5640fe2ab02f5a19f0fd844ab09405  tabalong/ruang/perpus.bin' | sha256sum -c
echo 'c45335d13d14ad47a37d2580d945e8b0f7256a42fe96b183ef0591cb588a4675  tabalong/ruang/perpus.json' | sha256sum -c
echo 'b888403008736484d52c54959b061cf7e4bbd47733a71f106ff5c25490238e00  tabalong/ruang/perpus.webp' | sha256sum -c
echo '3aa9cb956969abfe8a5f4f41fee6ee541ad3933de72f8fc1199cf414ac792840  tabalong/ruang/polisi-k.webp' | sha256sum -c
echo 'cf3fe60a5654b5200dd550206a8e8030b314bb3de2f607cf1639c57e24391514  tabalong/ruang/polisi-p.png' | sha256sum -c
echo '499a2c9dc189d51bc63ddb0d082eb45f185f77466c0e88c1972300eb09c8111a  tabalong/ruang/polisi.bin' | sha256sum -c
echo 'd882f22aaf739959a542d931a7105c58d608fb80b4985fcc28fd4b2882aeeaa4  tabalong/ruang/polisi.json' | sha256sum -c
echo 'b5d57c36b76efeb2c3bc3d0d9e511edcae0ebded062eec4b8444fcb78c5b4c0b  tabalong/ruang/polisi.webp' | sha256sum -c
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Game Tabalong: bangunan umum bisa dimasuki, voli, basket, bulu tangkis, dan tenis 3D'
git push
