#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '0ea16012eed4b5dbe157ebf7b7009923ad30e1771c25172a3d3a134b77ba7f60  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: ojek dan taksi, tugas darurat, balapan, bengkel modifikasi, aturan jalan, dan jalan otomatis yang lebih halus'
git push
