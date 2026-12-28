#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '528dce8adac58246d7e8f3e16e9bc4bbdfb5bb1800d07021549578b20fc374bc  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Bengkel Sendiri: panduan perbaikan bergambar'
git push
