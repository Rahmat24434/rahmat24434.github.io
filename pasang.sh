#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'caa4c491d0d25941a54e84fba4853dc9776addc566b47462252f8f97684577b7  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Nama ukuran layar di halaman Pengunjung'
git push
