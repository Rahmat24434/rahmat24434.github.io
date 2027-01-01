#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '2281dc47b88949ff810a4951e483945d681d2b99efb1210ce3546588bb319f07  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: mengobrol dengan warga yang menyapu tidak lagi berhenti, kamera kegiatan tetap di dalam rumah, topi dan rambut warga dirapikan'
git push
