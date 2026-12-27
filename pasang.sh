#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '78a697bec387fa88ba2780f51248303762d903be5c481295fdaaef70f7b04027  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tampilkan 41 alat baru: kamus bahasa daerah, proposal, tulisan Arab, PPh final UMKM, negara, angklung'
git push
