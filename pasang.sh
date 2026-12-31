#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '8e75964f6f604968a113d5ff91009f5c79216a384b78476b2ebc9b9c510f6ddb  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Etalase aplikasi usaha: lima aplikasi Android bisa dicoba di browser'
git push
