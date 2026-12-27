#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'f0e82922a5166cb480fc8340489ef189602de4cee2fec9c06a2ea8b91ecc9d3b  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Halaman depan dan asisten: alat cetak baru (kop surat, papan tanda, label pengiriman, tegak bersambung)'
git push
