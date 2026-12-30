#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '6812a800cc5bc73ade6be275a92aff44239a51000a5583ed9720a34a8bb059c9  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: ojek dan taksi, tugas darurat, balapan, bengkel modifikasi, aturan jalan, dan jalan otomatis yang lebih halus'
git push
