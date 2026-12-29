#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '0d5d1fd7b89afc5810ea809e8fd52ebce872ac5716c4247dfd69cf9ae84a6a3f  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: game simulasi warung dan jelajah peta asli Tabalong'
git push
