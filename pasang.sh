#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '635332ca5942708a7449d6e8325c36756700b8da9415e63302df961f6f0b9f96  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Latihan ujian SIM, rambu lalu lintas, dan kategori Ramadan'
git push
