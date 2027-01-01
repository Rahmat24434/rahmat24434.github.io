#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '70232a33b5f6c6dbd9bebd696d06e4e50be34335b60591d2a56009096380228e  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
python3 salin.py
rm salin.py salin.txt
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: rumah warga, makan dan angkringan, 22 permainan 3D, kabar kampung, dan kebun binatang'
git push
