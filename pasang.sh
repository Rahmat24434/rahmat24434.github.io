#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '34cdfcb9dc7da5ce98d285acfe17cb4ee80c53ae83e5708060a8748bb0fc07fe  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
rm -f '.github/workflows/ambil3.yml'
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Perbaikan: skrip bantu yang gagal terunduh dimuat ulang, error titipan browser aplikasi tidak dicatat'
git push
