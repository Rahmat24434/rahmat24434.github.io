#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '9c617b1f33dffb473760cbd2d6e96d58a87f18f0a90cb12768664e020416d2f5  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Ruang Baca: alamat resmi iPusnas dan catatan target khatam'
git push
