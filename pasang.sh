#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '35486d9fdb6b9b718dc96406408d146e9e87760c4c84e56711362546aaa610e3  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Resep, kebun, kuis, oren, jomblo: alamat pendek dan kelompok sorotan Sehari-hari'
git push
