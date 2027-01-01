#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '508fb1c966b3429ca3fcfc582dd3d20b5f93bc826dd62e1b80ad2dd058fc4c8d  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: bahasa Inggris dan Banjar untuk semua teks baru, kain sasirangan dan sarung yang tajam, obrolan lebih paham'
git push
