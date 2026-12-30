#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '841fa0ea92a216ef3f66584e4a7f0c0c90a2bbca33b346a7ec04ca29f29a3b4e  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: ojek dan taksi, tugas darurat, balapan, bengkel modifikasi, dan aturan jalan'
git push
