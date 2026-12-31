#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '877fb47869f218fb1da31bc1f7a43eec46968b565fe4b7e91d3929cc81843aeb  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Psikotesku di Sorotan, halaman Siap kerja, pengaman halaman koding'
git push
