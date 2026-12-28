#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'dfde1789f0e771437ca615f0e4ad05ca5cb582f1dbd607f867fae215497dd933  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Riwayat terakhir dibuka mencakup semua bagian'
git push
