#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '21ef4653c9f1e508c28fa60147f9a1339d3d3754267bcfaf2d333772634a2942  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Sembilan aplikasi catatan baru, Laci mengenalnya'
git push
