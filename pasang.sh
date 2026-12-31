#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo 'a83fab73d38ef287346d2b994e026eb8653c0ecd8651cfd2d584f177a653f803  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git clone -q --depth 1 -b kebun-jadi https://github.com/Rahmat24434/wallpaper.git /tmp/kebun-jadi
mkdir -p tabalong/ruang
git clone -q --depth 1 -b ruang-jadi https://github.com/Rahmat24434/wallpaper.git /tmp/ruang-jadi
mkdir -p tabalong/ruang
cp /tmp/ruang-jadi/ruang/bangunan-k.webp tabalong/ruang/bangunan-k.webp
cp /tmp/ruang-jadi/ruang/bangunan-p.png tabalong/ruang/bangunan-p.png
cp /tmp/ruang-jadi/ruang/bangunan.bin tabalong/ruang/bangunan.bin
cp /tmp/ruang-jadi/ruang/bangunan.json tabalong/ruang/bangunan.json
cp /tmp/ruang-jadi/ruang/bangunan.webp tabalong/ruang/bangunan.webp
cp /tmp/ruang-jadi/ruang/bengkel-k.webp tabalong/ruang/bengkel-k.webp
cp /tmp/ruang-jadi/ruang/bengkel-p.png tabalong/ruang/bengkel-p.png
cp /tmp/ruang-jadi/ruang/bengkel.bin tabalong/ruang/bengkel.bin
cp /tmp/ruang-jadi/ruang/bengkel.json tabalong/ruang/bengkel.json
cp /tmp/ruang-jadi/ruang/bengkel.webp tabalong/ruang/bengkel.webp
cp /tmp/ruang-jadi/ruang/beton-malam-k.webp tabalong/ruang/beton-malam-k.webp
cp /tmp/ruang-jadi/ruang/beton-malam-p.png tabalong/ruang/beton-malam-p.png
cp /tmp/ruang-jadi/ruang/beton-malam.webp tabalong/ruang/beton-malam.webp
cp /tmp/ruang-jadi/ruang/beton-siang-k.webp tabalong/ruang/beton-siang-k.webp
cp /tmp/ruang-jadi/ruang/beton-siang-p.png tabalong/ruang/beton-siang-p.png
cp /tmp/ruang-jadi/ruang/beton-siang.webp tabalong/ruang/beton-siang.webp
cp /tmp/ruang-jadi/ruang/beton.bin tabalong/ruang/beton.bin
cp /tmp/ruang-jadi/ruang/beton.json tabalong/ruang/beton.json
cp /tmp/ruang-jadi/ruang/bunga-k.webp tabalong/ruang/bunga-k.webp
cp /tmp/ruang-jadi/ruang/bunga-p.png tabalong/ruang/bunga-p.png
cp /tmp/ruang-jadi/ruang/bunga.bin tabalong/ruang/bunga.bin
cp /tmp/ruang-jadi/ruang/bunga.json tabalong/ruang/bunga.json
cp /tmp/ruang-jadi/ruang/bunga.webp tabalong/ruang/bunga.webp
cp /tmp/ruang-jadi/ruang/busana-k.webp tabalong/ruang/busana-k.webp
cp /tmp/ruang-jadi/ruang/busana-p.png tabalong/ruang/busana-p.png
cp /tmp/ruang-jadi/ruang/busana.bin tabalong/ruang/busana.bin
cp /tmp/ruang-jadi/ruang/busana.json tabalong/ruang/busana.json
cp /tmp/ruang-jadi/ruang/busana.webp tabalong/ruang/busana.webp
cp /tmp/ruang-jadi/ruang/gim-k.webp tabalong/ruang/gim-k.webp
cp /tmp/ruang-jadi/ruang/gim-p.png tabalong/ruang/gim-p.png
cp /tmp/ruang-jadi/ruang/gim.bin tabalong/ruang/gim.bin
cp /tmp/ruang-jadi/ruang/gim.json tabalong/ruang/gim.json
cp /tmp/ruang-jadi/ruang/gim.webp tabalong/ruang/gim.webp
cp /tmp/ruang-jadi/ruang/kafe-k.webp tabalong/ruang/kafe-k.webp
cp /tmp/ruang-jadi/ruang/kafe-p.png tabalong/ruang/kafe-p.png
cp /tmp/ruang-jadi/ruang/kafe.bin tabalong/ruang/kafe.bin
cp /tmp/ruang-jadi/ruang/kafe.json tabalong/ruang/kafe.json
cp /tmp/ruang-jadi/ruang/kafe.webp tabalong/ruang/kafe.webp
cp /tmp/ruang-jadi/ruang/kantor-k.webp tabalong/ruang/kantor-k.webp
cp /tmp/ruang-jadi/ruang/kantor-p.png tabalong/ruang/kantor-p.png
cp /tmp/ruang-jadi/ruang/kantor.bin tabalong/ruang/kantor.bin
cp /tmp/ruang-jadi/ruang/kantor.json tabalong/ruang/kantor.json
cp /tmp/ruang-jadi/ruang/kantor.webp tabalong/ruang/kantor.webp
cp /tmp/ruang-jadi/ruang/kayu-malam-k.webp tabalong/ruang/kayu-malam-k.webp
cp /tmp/ruang-jadi/ruang/kayu-malam-p.png tabalong/ruang/kayu-malam-p.png
cp /tmp/ruang-jadi/ruang/kayu-malam.webp tabalong/ruang/kayu-malam.webp
cp /tmp/ruang-jadi/ruang/kayu-siang-k.webp tabalong/ruang/kayu-siang-k.webp
cp /tmp/ruang-jadi/ruang/kayu-siang-p.png tabalong/ruang/kayu-siang-p.png
cp /tmp/ruang-jadi/ruang/kayu-siang.webp tabalong/ruang/kayu-siang.webp
cp /tmp/ruang-jadi/ruang/kayu.bin tabalong/ruang/kayu.bin
cp /tmp/ruang-jadi/ruang/kayu.json tabalong/ruang/kayu.json
cp /tmp/kebun-jadi/ruang/kebun-malam-k.webp tabalong/ruang/kebun-malam-k.webp
cp /tmp/kebun-jadi/ruang/kebun-malam-p.png tabalong/ruang/kebun-malam-p.png
cp /tmp/kebun-jadi/ruang/kebun-malam.webp tabalong/ruang/kebun-malam.webp
cp /tmp/kebun-jadi/ruang/kebun-siang-k.webp tabalong/ruang/kebun-siang-k.webp
cp /tmp/kebun-jadi/ruang/kebun-siang-p.png tabalong/ruang/kebun-siang-p.png
cp /tmp/kebun-jadi/ruang/kebun-siang.webp tabalong/ruang/kebun-siang.webp
cp /tmp/kebun-jadi/ruang/kebun.bin tabalong/ruang/kebun.bin
cp /tmp/kebun-jadi/ruang/kebun.json tabalong/ruang/kebun.json
cp /tmp/ruang-jadi/ruang/klinik-k.webp tabalong/ruang/klinik-k.webp
cp /tmp/ruang-jadi/ruang/klinik-p.png tabalong/ruang/klinik-p.png
cp /tmp/ruang-jadi/ruang/klinik.bin tabalong/ruang/klinik.bin
cp /tmp/ruang-jadi/ruang/klinik.json tabalong/ruang/klinik.json
cp /tmp/ruang-jadi/ruang/klinik.webp tabalong/ruang/klinik.webp
cp /tmp/ruang-jadi/ruang/makan-k.webp tabalong/ruang/makan-k.webp
cp /tmp/ruang-jadi/ruang/makan-p.png tabalong/ruang/makan-p.png
cp /tmp/ruang-jadi/ruang/makan.bin tabalong/ruang/makan.bin
cp /tmp/ruang-jadi/ruang/makan.json tabalong/ruang/makan.json
cp /tmp/ruang-jadi/ruang/makan.webp tabalong/ruang/makan.webp
cp /tmp/ruang-jadi/ruang/mebel-k.webp tabalong/ruang/mebel-k.webp
cp /tmp/ruang-jadi/ruang/mebel-p.png tabalong/ruang/mebel-p.png
cp /tmp/ruang-jadi/ruang/mebel.bin tabalong/ruang/mebel.bin
cp /tmp/ruang-jadi/ruang/mebel.json tabalong/ruang/mebel.json
cp /tmp/ruang-jadi/ruang/mebel.webp tabalong/ruang/mebel.webp
cp /tmp/ruang-jadi/ruang/mini-k.webp tabalong/ruang/mini-k.webp
cp /tmp/ruang-jadi/ruang/mini-p.png tabalong/ruang/mini-p.png
cp /tmp/ruang-jadi/ruang/mini.bin tabalong/ruang/mini.bin
cp /tmp/ruang-jadi/ruang/mini.json tabalong/ruang/mini.json
cp /tmp/ruang-jadi/ruang/mini.webp tabalong/ruang/mini.webp
cp /tmp/ruang-jadi/ruang/mobil-k.webp tabalong/ruang/mobil-k.webp
cp /tmp/ruang-jadi/ruang/mobil-p.png tabalong/ruang/mobil-p.png
cp /tmp/ruang-jadi/ruang/mobil.bin tabalong/ruang/mobil.bin
cp /tmp/ruang-jadi/ruang/mobil.json tabalong/ruang/mobil.json
cp /tmp/ruang-jadi/ruang/mobil.webp tabalong/ruang/mobil.webp
cp /tmp/ruang-jadi/ruang/motor-k.webp tabalong/ruang/motor-k.webp
cp /tmp/ruang-jadi/ruang/motor-p.png tabalong/ruang/motor-p.png
cp /tmp/ruang-jadi/ruang/motor.bin tabalong/ruang/motor.bin
cp /tmp/ruang-jadi/ruang/motor.json tabalong/ruang/motor.json
cp /tmp/ruang-jadi/ruang/motor.webp tabalong/ruang/motor.webp
cp /tmp/ruang-jadi/ruang/olahraga-k.webp tabalong/ruang/olahraga-k.webp
cp /tmp/ruang-jadi/ruang/olahraga-p.png tabalong/ruang/olahraga-p.png
cp /tmp/ruang-jadi/ruang/olahraga.bin tabalong/ruang/olahraga.bin
cp /tmp/ruang-jadi/ruang/olahraga.json tabalong/ruang/olahraga.json
cp /tmp/ruang-jadi/ruang/olahraga.webp tabalong/ruang/olahraga.webp
cp /tmp/ruang-jadi/ruang/salon-k.webp tabalong/ruang/salon-k.webp
cp /tmp/ruang-jadi/ruang/salon-p.png tabalong/ruang/salon-p.png
cp /tmp/ruang-jadi/ruang/salon.bin tabalong/ruang/salon.bin
cp /tmp/ruang-jadi/ruang/salon.json tabalong/ruang/salon.json
cp /tmp/ruang-jadi/ruang/salon.webp tabalong/ruang/salon.webp
cp /tmp/ruang-jadi/ruang/sepeda-k.webp tabalong/ruang/sepeda-k.webp
cp /tmp/ruang-jadi/ruang/sepeda-p.png tabalong/ruang/sepeda-p.png
cp /tmp/ruang-jadi/ruang/sepeda.bin tabalong/ruang/sepeda.bin
cp /tmp/ruang-jadi/ruang/sepeda.json tabalong/ruang/sepeda.json
cp /tmp/ruang-jadi/ruang/sepeda.webp tabalong/ruang/sepeda.webp
echo '4ab8a595b5c76b065d314d4d1232c3ffc237a1ac7af635e839d95eb182698c11  tabalong/ruang/bangunan-k.webp' | sha256sum -c
echo 'f652841226a15aa11d4f6bccb99d91feee27768e6466254ac8f91b1202eb2a3a  tabalong/ruang/bangunan-p.png' | sha256sum -c
echo 'e869c2420576eab65f6e1faa332c08b5fd66e6a60440709c6454e16edfed5cc8  tabalong/ruang/bangunan.bin' | sha256sum -c
echo '15ea58f7e0441deac0cfe6eec97016f5c538ea949a0d4aaa37c342fed4426056  tabalong/ruang/bangunan.json' | sha256sum -c
echo 'b47c0cc3f0c2e75487621d2f0d721cd250e4998b60c2f0a77e86ff26da6b00b6  tabalong/ruang/bangunan.webp' | sha256sum -c
echo 'db7d77bfcd243a2b2a9d6966c755732b61ae78534b2a184b0ad9f8a7bf74edb0  tabalong/ruang/bengkel-k.webp' | sha256sum -c
echo '66cb5129db31603055ec71f683e7b1d54e4dad3397e1b36504340ba58b3507a5  tabalong/ruang/bengkel-p.png' | sha256sum -c
echo '5d59a5a1e86b3e7d9630780ba52cef15d72c593925b4af3047149c3f692052cc  tabalong/ruang/bengkel.bin' | sha256sum -c
echo 'efe222c25fdd4cb7a2ceadd208add33ee0f32ea0e3c4fd962e5ea632dd67d9a6  tabalong/ruang/bengkel.json' | sha256sum -c
echo '14d7b2dd901c092a884eae58bcb80f150ca3b77ff8222cc55ceed0a3471d923d  tabalong/ruang/bengkel.webp' | sha256sum -c
echo '701fd24912b6fb04c295a4a4fca8d2da014b8e6e944520384797a3f2d22492c7  tabalong/ruang/beton-malam-k.webp' | sha256sum -c
echo 'ded928effa30ae6b4a67f8f95aab310b3736ef7c66f79c8c41711c5b19ffe3fb  tabalong/ruang/beton-malam-p.png' | sha256sum -c
echo '512f1e7802cb5f849642fcefa8ed01160f06bc91759d4b6a0d3ac797b66a2e33  tabalong/ruang/beton-malam.webp' | sha256sum -c
echo 'e4237c2393aae11c1114f8f72867b5475ef0931cd2740cb64dc400db4de2c3bb  tabalong/ruang/beton-siang-k.webp' | sha256sum -c
echo 'fca93076e55ba5a2bdea43d99df80e17f2d5b208e43a86591eb0d13ff625eab6  tabalong/ruang/beton-siang-p.png' | sha256sum -c
echo '0f18d5b522b87394e986c2eeca5e11b1c2e8a98bf253be730d19e5a749b64df8  tabalong/ruang/beton-siang.webp' | sha256sum -c
echo '2d280af8d966ed266a9539cf8564b62b1fb1bd2ebba0a5cfed4dfa1e51be0581  tabalong/ruang/beton.bin' | sha256sum -c
echo '5119854a61010c78f7b9a9e0eefe214625e51af3df7affa4df274a6108ef1d54  tabalong/ruang/beton.json' | sha256sum -c
echo '218ff827e166eab34cd92d59675d8a747d5cdf765ea4132af79ab892318a78a1  tabalong/ruang/bunga-k.webp' | sha256sum -c
echo 'c8f0babb19a5e3c50ddf433dbb8821c4eea17af7154124225655b54df9ef5e72  tabalong/ruang/bunga-p.png' | sha256sum -c
echo '2f4f4d50a5e11b28c4de22d13948d6d74abb71003c81786ad1a646fa8bd0fe89  tabalong/ruang/bunga.bin' | sha256sum -c
echo '4b29bbf63b20108d40a58b83edd5e2d0c5a936f6bd129a90c4ee3e6c521e1725  tabalong/ruang/bunga.json' | sha256sum -c
echo '7338b5d907d328663b69113363ff2b0460e7d86c5dd95b075579079e77400ab3  tabalong/ruang/bunga.webp' | sha256sum -c
echo 'a886db1e4b54b657f0a2eaf2b4af246f8e10fe3beb3901c7d745ac3cb003f0fc  tabalong/ruang/busana-k.webp' | sha256sum -c
echo 'c1cf99d818fd22c3a4a08437d0f41f59be5db1a96d7c65ee3c22692fe4b6f676  tabalong/ruang/busana-p.png' | sha256sum -c
echo '305849267b5c49bc0164baf051cb4d0bedc6d1b4865d6f3e9e74ec4e71ebcbb2  tabalong/ruang/busana.bin' | sha256sum -c
echo '63b22b5e8d2bbcc3732168827bd93d6bc622497e86a648b5cd2782c1105b7728  tabalong/ruang/busana.json' | sha256sum -c
echo 'c2529e917d55271af33bfb2f093a879acbb2a29e6ac0d232b5bd79b2705a463a  tabalong/ruang/busana.webp' | sha256sum -c
echo '664b92407f0bfbee4ad3c233f47adb1a19496c99ced6dff5e4f41ccaf4031a7f  tabalong/ruang/gim-k.webp' | sha256sum -c
echo '4db22b818c1be5fcab01895d7b4ab752bc4c2718861c1533bf0ef9c1ebebc9cb  tabalong/ruang/gim-p.png' | sha256sum -c
echo 'b1676b69cf3eb7d4d9272f830e4359164b5563fe11d7d1b888201af7812c5506  tabalong/ruang/gim.bin' | sha256sum -c
echo 'ec3f846ee7af3de71d550689cb7a34eeba2fd55d2197abc44cb598edd68b7691  tabalong/ruang/gim.json' | sha256sum -c
echo '39c7413e2af1333302ec9dadade4b154a17ce349db284e84a8dd85159934c833  tabalong/ruang/gim.webp' | sha256sum -c
echo '40005305340e0c5b097a4fcaa97df4837b57d7ed4df502d84fba08801b45bfa5  tabalong/ruang/kafe-k.webp' | sha256sum -c
echo '272503abae19f0c865aafddceefd227cbd852e522e466914a535ec05d17d5d0f  tabalong/ruang/kafe-p.png' | sha256sum -c
echo 'd6508561d0971651c32faf1b2c9add3f902b77aeeee1f8307cfb7b1c98f47ed0  tabalong/ruang/kafe.bin' | sha256sum -c
echo 'd67c2586b915667964a2ad3b7c8cc7aebd8c9b1bf0a973b1545d8938b15c6236  tabalong/ruang/kafe.json' | sha256sum -c
echo 'e0e780e8dbe4c70fa97376f8f223f61b3c132f8266ced56ee137c7c9ded4fd28  tabalong/ruang/kafe.webp' | sha256sum -c
echo 'a5c9f2c202e504e36d97cb964c0c6b5bfc13004c6dbaefc6ee93452ef01c215e  tabalong/ruang/kantor-k.webp' | sha256sum -c
echo 'c64e7bb673e33f188c90950109af7d78e43b6409e48dc092ad1ed0d6c19b5762  tabalong/ruang/kantor-p.png' | sha256sum -c
echo '508a3bd428ec4a4f32650cfc495128b21fd010156823f63528b5f46fa67d3483  tabalong/ruang/kantor.bin' | sha256sum -c
echo '0583044f60f5696cb1d899c5613ad2f520323e1d18107d5ae66d67320167d8c1  tabalong/ruang/kantor.json' | sha256sum -c
echo '685066673830e8500ebc97009b11371ab7f246db9c9a4dc95d3645b412fcf9da  tabalong/ruang/kantor.webp' | sha256sum -c
echo '05ab1990be18445da62cf36af1e05d24037cd444e789eff177c2e2fb9f4e51c4  tabalong/ruang/kayu-malam-k.webp' | sha256sum -c
echo 'a08879e513c7a1d2d6faba716f85f55c21a02c3ea278daa8f1a4ac77cb5cd0bc  tabalong/ruang/kayu-malam-p.png' | sha256sum -c
echo '0b4dd8aae37710e1446d19e4ab5e647dd476cb0168aeb0b15db264f4bf0f4a96  tabalong/ruang/kayu-malam.webp' | sha256sum -c
echo 'b5b2426c836f83828fa1da06f46e25c62d5bebc985fcde207a9b77c0a3719048  tabalong/ruang/kayu-siang-k.webp' | sha256sum -c
echo '881e46136aa14a77c43ce6f1645f77a5d16e4bb8afe7f786f78b3eb0a8bbf787  tabalong/ruang/kayu-siang-p.png' | sha256sum -c
echo '12f51e1f1e0714a6591d0f3b235bb24ec9aac1001760935e72f6596b0b3bdbd6  tabalong/ruang/kayu-siang.webp' | sha256sum -c
echo '59c36a6babbbd2da9dfe92aa26c037bd0a2c6e3de279e5c0fdb35dadc0b38adc  tabalong/ruang/kayu.bin' | sha256sum -c
echo '4ef5e9e1e74585493ff420d1f6624f8ea4673e92f837e5da78ec5942e115c681  tabalong/ruang/kayu.json' | sha256sum -c
echo '947f8e5e151d19164a4f6a49140c08471e05a62e6cb42bad89e0d2bc8a69301f  tabalong/ruang/kebun-malam-k.webp' | sha256sum -c
echo 'e7be6a0320171acc3938e5e127c1a95108439ecc03d8c98c4958b8bcd516da95  tabalong/ruang/kebun-malam-p.png' | sha256sum -c
echo '1dfbd2787874f6b231ff836c87c3bf7dafa6db354ac118f4e961cb84ec9e87ab  tabalong/ruang/kebun-malam.webp' | sha256sum -c
echo '41bab22e7ef2e87d5fbd1729a34ee088af5dc667deb93aeb15eada6e5ccfd4dd  tabalong/ruang/kebun-siang-k.webp' | sha256sum -c
echo '118e4bbaac87f226283b937faa10a845ced1b0664b618ad0626ad9419f4f8ed1  tabalong/ruang/kebun-siang-p.png' | sha256sum -c
echo '1daec87aec6eb6b11a01f2801e56d1f62fe1582c2bd72f1350beff339e850b1f  tabalong/ruang/kebun-siang.webp' | sha256sum -c
echo '40651b5738cef5f4fda87e29255056ed9f3a696f01d8d9979c1b5f423fb4d14e  tabalong/ruang/kebun.bin' | sha256sum -c
echo '760e48b15029a91c338c4f824129f7d5f5ae42db1ef54970a3374a4cea389576  tabalong/ruang/kebun.json' | sha256sum -c
echo '52af9fef0cb2bdf9e310dd638c67e17622d072871c52671acadc3062c242c223  tabalong/ruang/klinik-k.webp' | sha256sum -c
echo '9d5039acdb25b1da0e00c8818732b8de32eaef460f7f0880862058ef79cbee31  tabalong/ruang/klinik-p.png' | sha256sum -c
echo 'e4da5fc0c829ba917bf402a48a905cd801eb93fb630a3b6835d6bc01781a8d07  tabalong/ruang/klinik.bin' | sha256sum -c
echo '455c61a7ab983a0b93a76dd9de5a6ee818aaf041dc7577cc045600d618732098  tabalong/ruang/klinik.json' | sha256sum -c
echo '73fe496e7ba65dc207030bb250aa30cec520019651263c68be98270859cd821f  tabalong/ruang/klinik.webp' | sha256sum -c
echo '53841d574f60e871bc8deba1bc9732c537cdb5abcd864fdb18c86136d74b4065  tabalong/ruang/makan-k.webp' | sha256sum -c
echo '4548708411bef9b55269a80f2080e6cdcd83dd116a7540e1a0bcfbf0115cac2b  tabalong/ruang/makan-p.png' | sha256sum -c
echo '8a961727062e87f64f1cd917777d453ef76b0a39eb5eb0adefd7323a7cfb02e6  tabalong/ruang/makan.bin' | sha256sum -c
echo '0b34e5a0650d5523e0e9e6deff1f042b0cb417ce703f5b7717e94b123948e1ff  tabalong/ruang/makan.json' | sha256sum -c
echo 'ea0974c90025d43f112daaf7cf3b20d66003c529274234eaccd74a7554038684  tabalong/ruang/makan.webp' | sha256sum -c
echo 'a6d729b07d07b0e7beceea7af31dd4ecad8f520e14e9e3902c8ccb46614adcf6  tabalong/ruang/mebel-k.webp' | sha256sum -c
echo '74dc54a28bc6ff9c6f3d82c9e5eb8a79bcaf8e42c3609bf033248707bd55b381  tabalong/ruang/mebel-p.png' | sha256sum -c
echo 'a31deeeebdb1234f8ebf47cc52faf03509a92f39fbcc6ff1ce7741b4ee91bba8  tabalong/ruang/mebel.bin' | sha256sum -c
echo 'aeac7b9ad535882fa89f48b83a7f73256279aaa96507f67812c4366deb4c0b4b  tabalong/ruang/mebel.json' | sha256sum -c
echo '365769353395eff44bb00daa3956b02b595f56c10583357bdac8c1770583abdc  tabalong/ruang/mebel.webp' | sha256sum -c
echo '09e5f3a3b326acbb4d106cbed043fc0078e102682b92a3ea83b61ebd8d773d0b  tabalong/ruang/mini-k.webp' | sha256sum -c
echo 'c9bb76e8f132694d4669fa8775ac7e5a806e1ffec84b92fdbb1b320ca9263b5e  tabalong/ruang/mini-p.png' | sha256sum -c
echo '6fb840cdaa3de2f7aba473bb0e707343679e0d2b61f6bd5fbfdd254952a0842f  tabalong/ruang/mini.bin' | sha256sum -c
echo 'c58472cdb020216cebf9872a6dd1a8f463826f941d81a1c914d5e457901a5e0e  tabalong/ruang/mini.json' | sha256sum -c
echo '56b2b3e6952c82a044646d8ba8c7176125f82d8e52f5a09a8b9effeba70fbf96  tabalong/ruang/mini.webp' | sha256sum -c
echo 'ef2d9e8b3fbee04f5f1661ee972f2e3a111da3844e9986695b02662daee7bb3f  tabalong/ruang/mobil-k.webp' | sha256sum -c
echo '337a59227fddf0035704a56ad7f90049c0960a54dcf4e9d611ca4296312c9570  tabalong/ruang/mobil-p.png' | sha256sum -c
echo '2589dbee00061e1ec5b87e7488da9712b29121ce3cc8870dd9523fdec0116e4b  tabalong/ruang/mobil.bin' | sha256sum -c
echo '6a26dd6dc0c639853f6ef96d487197c06d88bd92051441da97b8800dc430da1b  tabalong/ruang/mobil.json' | sha256sum -c
echo 'd069d22a94965a3e2efbf250cce44e764290a05261e9d952aea051ed7b16f363  tabalong/ruang/mobil.webp' | sha256sum -c
echo '98adbb81d33285a5bfff5a0a115aa648b235dce3f7fc20e669e624eb3c565646  tabalong/ruang/motor-k.webp' | sha256sum -c
echo '71632eba7996b9cb0ae1366a485aedbfd5f22e94156f626caad73e44b9782a39  tabalong/ruang/motor-p.png' | sha256sum -c
echo '14ad73559095009198d5dc92ca01b7996af6cbcd4a7fdfbc9eb93241c1d12b31  tabalong/ruang/motor.bin' | sha256sum -c
echo 'b84901bd18107e5986f3df9cdbb14854759c6347b181c7fa8fd9153aad14fae8  tabalong/ruang/motor.json' | sha256sum -c
echo 'f3b68024f88c3704c1559534623c484e53c0696b14fb1e74cefde47b2ab81360  tabalong/ruang/motor.webp' | sha256sum -c
echo 'bbda5d1577c8c374362c0d14a04d8ccb20c8a69af4583a8f06cdc20ce497b6f3  tabalong/ruang/olahraga-k.webp' | sha256sum -c
echo 'd4180eb97cbe69caf32ed4a914cdff98652bac0c23266d379ad2f99482934a1c  tabalong/ruang/olahraga-p.png' | sha256sum -c
echo '6c73365c9574941bcc1ab6d0cbf92e28f32123f6423d96b9ce8ab00e2eb39927  tabalong/ruang/olahraga.bin' | sha256sum -c
echo '4118f4b91482820f47cb97556f8bf7c8d1836ff8ce28d4d05f748cfacb8b19dd  tabalong/ruang/olahraga.json' | sha256sum -c
echo '9126f39e6d70f9e8e70ea63b16fdc115e18d700fa775f1c16acb537ed1283a02  tabalong/ruang/olahraga.webp' | sha256sum -c
echo 'acb488ddb79a14d988b031b4c40f4cda445fe9407a07e5a12d2de55c75f35f7f  tabalong/ruang/salon-k.webp' | sha256sum -c
echo '773afcd5f1bc81a796cac086a584d482047e4f8b644f3f99c700fc175dfea511  tabalong/ruang/salon-p.png' | sha256sum -c
echo '79fa41a2fa9df79db4ee1c96b3a5698ba558dcc5292ec63734061ccbf164985a  tabalong/ruang/salon.bin' | sha256sum -c
echo 'cda37fcb82a9457736a600451b6e3705e2ad11efd820e7b71202880b843fd433  tabalong/ruang/salon.json' | sha256sum -c
echo 'ecfb548d1ede6c9b0b01df87b84b9acc97f541417cd80a8803c93858585315f2  tabalong/ruang/salon.webp' | sha256sum -c
echo '15993294224c9511541d2bcb5892e7aa90fa404d8307d369844ba7794e6f3171  tabalong/ruang/sepeda-k.webp' | sha256sum -c
echo '7e7b9e48eb3c4d2ef624d21c1512d21a2f317ecfb3ad9e818e36ef9b956000c2  tabalong/ruang/sepeda-p.png' | sha256sum -c
echo '4378ee1447313ee7b8ffd8dc6eb5e7cbe52b1934a35235f3829afc5c1d8d680e  tabalong/ruang/sepeda.bin' | sha256sum -c
echo 'fe924820b73485251947ba7cd107c736c96fc7a573d330aec2d1e20edfea89bd  tabalong/ruang/sepeda.json' | sha256sum -c
echo '65453683bc83ba5ec20cdaa5ec0ba324556c2f2d585630c105627901e544ad0f  tabalong/ruang/sepeda.webp' | sha256sum -c
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tabalong: rumah, toko, kebun, sepak bola, keluarga, dan kegiatan warga'
git push
