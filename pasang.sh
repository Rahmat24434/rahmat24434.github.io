#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '55af16ab06b69db4399bdf858889cff610ca78ca9481f0870e0f5f818fed0b38  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: bangunan tidak bisa ditembus, catur dan permainan di pandangan 3D, foto, setir HP, lari, petunjuk'
git push
