#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '503a577a23a9d432a720fc5b630645d3b1d4fdc2082ac186495b91b18c5370b3  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
python3 salin.py
rm salin.py salin.txt
tar xJf apk.tar.xz
rm apk.tar.xz
echo '196550fe980209ab13d3d2cc3c59ad29654a933fd34e0694cf3a7834498deb77  etalase/unduh/Adatira-Demo.apk' | sha256sum -c --quiet
echo '9fd6b1d0e23b83dd2459a238a6a0d365a82cc897e0711d24f1939134d08d75eb  etalase/unduh/Ademira-Demo.apk' | sha256sum -c --quiet
echo '0ae4414a680133f3f4ac405b9cc1bf3c19c7463858d13dea7511800a5a608257  etalase/unduh/Amanira-Demo.apk' | sha256sum -c --quiet
echo 'eb47cd4ebd21713fcbb8c4a796c88ba1940a2650ebeb42899621990b154e069b  etalase/unduh/Apotira-Demo.apk' | sha256sum -c --quiet
echo 'c995941ee615ba14e7f4e0ebf0ccf2b1ddeba4af64490848e76b6f43ab18d7cd  etalase/unduh/Arenira-Demo.apk' | sha256sum -c --quiet
echo '4b80580cf164857f53221c86b050afcece99c9ded599c6235bc24d6269c80ba8  etalase/unduh/Arisira-Demo.apk' | sha256sum -c --quiet
echo 'af1cb07258a6f06b6f1b943d14ab26cd3af620430c2cd3bcf83563cbbd4ad0a8  etalase/unduh/Bangunira-Demo.apk' | sha256sum -c --quiet
echo '60abcb4be9eb349437b981320d8a97a1f66dde686dc28590abcbf53f1d96bb50  etalase/unduh/Belajira-Demo.apk' | sha256sum -c --quiet
echo '07edd2459403e954cbef28822713b98c6db2d473f484e840b03381622970a1f2  etalase/unduh/Bugarira-Demo.apk' | sha256sum -c --quiet
echo '5c4e569688233cd4b5fe46845380ce263517781268c2c6f630e2d9181c27ba9f  etalase/unduh/Catatira-Demo.apk' | sha256sum -c --quiet
echo '7dd3b55568aa9821b351dda55e99e2a76f4c4a7eb2d7f2d3dd2e16155acde872  etalase/unduh/Cetakira-Demo.apk' | sha256sum -c --quiet
echo '0bd85c3c9adb6f4f64e3620702052990d57ab2ca188a1bcb8841d2e4c2b1e402  etalase/unduh/Cicilira-Demo.apk' | sha256sum -c --quiet
echo '631990845e42cf29b5fa21b7dead25c700bb800a7153dbe3c95df442752da20c  etalase/unduh/Cukira-Demo.apk' | sha256sum -c --quiet
echo '94d36eb09ff7b833e43abce37b0ae3ffc92b3b0f9f5d012cf2817bc2cc83df7d  etalase/unduh/Fotira-Demo.apk' | sha256sum -c --quiet
echo '7b702aca1e69c98611f0d55a503e2c702e9f325d0eb435212c205c47d57971d3  etalase/unduh/Frozira-Demo.apk' | sha256sum -c --quiet
echo '1cd638e7a623a15e944a2d3d99350b5f84df4ab804bc62cde66b7637123bce4d  etalase/unduh/Gajira-Demo.apk' | sha256sum -c --quiet
echo 'e12740a9bfcedf8c2ed53b42f9fdb1c584fb74539bd9f5affe647ef54bdf9e77  etalase/unduh/Gamira-Demo.apk' | sha256sum -c --quiet
echo '330c310ebbcbfc658f21c015ead41d1f266821cd01a78b0a9066f90883d9e8c0  etalase/unduh/Gasira-Demo.apk' | sha256sum -c --quiet
echo 'dcd3bbd68df553f412a238922b8b92507336f05ac9e74e7981aeb833c8a8737c  etalase/unduh/Grosira-Demo.apk' | sha256sum -c --quiet
echo 'af1a29df6afd44889d4389de1321b0b4c86739be34e2a3863ccb031063e3d445  etalase/unduh/Inapira-Demo.apk' | sha256sum -c --quiet
echo 'df5debc4f7e8039da3624f0dd273525998e84ac0519e39999e6369af3cb8e382  etalase/unduh/Jahitira-Demo.apk' | sha256sum -c --quiet
echo 'dfd2b96037ca4b5b847ef247fa85f436d232714ede1c68f652c4a7fb4f912678  etalase/unduh/Katerira-Demo.apk' | sha256sum -c --quiet
echo '75eeae9e270e79becea59b0dcf5a4ebca08032376f081f842a108c53433c1708  etalase/unduh/Kemahira-Demo.apk' | sha256sum -c --quiet
echo '4852cc00a78f9d1e9f44314585a3c4fea03401f5edfa62e5c9d4365630581e34  etalase/unduh/Kilapira-Demo.apk' | sha256sum -c --quiet
echo 'd59cea9e4b6fdb61d26ce0002e30b76d5da53e66232c19f52580a937285b28b3  etalase/unduh/Kopira-Demo.apk' | sha256sum -c --quiet
echo '5b94a1c4959d25993d1e054c03882250f7f3b6ac051a63b0fcdbc8969c7c4820  etalase/unduh/Lunasira-Demo.apk' | sha256sum -c --quiet
echo '2800b25030be7dd7247ceaea32200609e08036e7bf1ca7278961fd40de914c4f  etalase/unduh/Mebelira-Demo.apk' | sha256sum -c --quiet
echo '069b73cbda56c4f90efe212200282af0f73db88557a5a4089146f06f2dc9f1ca  etalase/unduh/Modalira-Demo.apk' | sha256sum -c --quiet
echo '4a46b1c048c5a305301d02512206b201bada46963c49ef9993ef0291414b2f52  etalase/unduh/Modira-Demo.apk' | sha256sum -c --quiet
echo 'ab323d5c0797e88d98ae731095268bf0fde65f1a014d82a03b3b8530900c1802  etalase/unduh/Otomira-Demo.apk' | sha256sum -c --quiet
echo '63c658466e5b864d88d2c99a22cef06b025b125279f29d22264209711c8dd6ad  etalase/unduh/Partira-Demo.apk' | sha256sum -c --quiet
echo '56c6b47892144b423ce5b1b9009e6e8f4bea322ebe08744174517be78251ef06  etalase/unduh/Pomira-Demo.apk' | sha256sum -c --quiet
echo '317293dbda6c956e407df81594223a86388daa2c27979fe0b0e10fed57fd0e8a  etalase/unduh/Pulsira-Demo.apk' | sha256sum -c --quiet
echo 'd370a469b69bde14ded25c4cc4509f499d0e5d7b3b0306ff8d68a8bf5a6fe502  etalase/unduh/Rasira-Demo.apk' | sha256sum -c --quiet
echo '1bd994de80e764cb0b0359b2e66cb1bb8d438851b6077056a6e721f6818a3247  etalase/unduh/Rentira-Demo.apk' | sha256sum -c --quiet
echo '3ac35ac851ff9e867b27d01097ea242544a3da0e95d038f56e6bf518eb6e9688  etalase/unduh/Rotira-Demo.apk' | sha256sum -c --quiet
echo '9b33e4080dc4047bb3185ce37c8bbfd78c8ec9d5a526b58e2d864fb35b470b96  etalase/unduh/Salonira-Demo.apk' | sha256sum -c --quiet
echo 'dcbcbec9cdc0e41d4323b0b1f99da09bbcf6b05171decda6aa869b43105a9b84  etalase/unduh/Satwira-Demo.apk' | sha256sum -c --quiet
echo '9ecc1e9bd688be04ff4b3675895ba4bc8325a8d41c4eb073440b7346a0f3e56c  etalase/unduh/Tendira-Demo.apk' | sha256sum -c --quiet
echo '5063d46f6c0bf137b3b271fff42abc34ea4c4e0ec661e196404ade89aace2192  etalase/unduh/Ternakira-Demo.apk' | sha256sum -c --quiet
echo 'ee2c83075e68946de83b46b25b821ef8eaabab9fe5c35b003d21efa93c2121d8  etalase/unduh/Tunasira-Demo.apk' | sha256sum -c --quiet
echo '6f5814c4b02fe4e0a592b72b9f36d5cbe79ffe64a2bfa117b5296f178535bdd9  etalase/unduh/Wargira-Demo.apk' | sha256sum -c --quiet
python3 turun.py
rm turun.py turun.txt
rm -f 'etalase/cucira/app/fonts/noto-sans.woff2'
rm -f 'etalase/cucira/app/zxing_reader.wasm'
rm -f 'etalase/kasira/app/fonts/noto-sans.woff2'
rm -f 'etalase/kasira/app/zxing_reader.wasm'
rm -f 'etalase/kosira/app/fonts/noto-sans.woff2'
rm -f 'etalase/kosira/app/zxing_reader.wasm'
rm -f 'etalase/montira/app/fonts/noto-sans.woff2'
rm -f 'etalase/montira/app/zxing_reader.wasm'
rm -f 'etalase/servira/app/fonts/noto-sans.woff2'
rm -f 'etalase/servira/app/zxing_reader.wasm'
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Etalase 47 aplikasi: coba di browser, harga, pencarian'
git push
