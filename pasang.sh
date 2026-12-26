#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '49d119a608ae85b927f6546d4e96e700fa128d911d8e5b21e6554f62109ac0b2  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Halaman depan: bagian CPNS dan 124 alat baru'
git push
