#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '2448534613305a4a2a1a73fcf9436a1f1d12cf7d590b492c8c76f0f875dadf17  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tampilkan empat alat baru: mudik, hampers, SPMB, tes kebal tipu'
git push
