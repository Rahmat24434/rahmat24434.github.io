#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '7705df99984251eb96c838940b71c672d1be8cc82949c09a4c95e226aad9cde1  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah alat video dan audio'
git push
