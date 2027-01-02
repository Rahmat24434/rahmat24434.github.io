#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo 'eae09304aa6556227db00dfb1be354330181a4eee48d94d362e60223641af9da  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: warga mengerti ratusan kalimat sehari-hari dan menjawab menurut keadaannya, wajah warga rinci dari dekat di HP'
git push
