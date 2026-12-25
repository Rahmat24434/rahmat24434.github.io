#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '538fb2009791bdd817ffbee60049e20b2aad1b11c3334ea59e100b07ba9cef9f  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Alatku 211 alat: Word, Excel, PowerPoint ke PDF'
git push
