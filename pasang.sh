#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '471a72b218d78f081de171520cdbdd3fc1cc0fef7d64e69eebbd280b58293e09  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Meja Catur: main online dengan kamera, lawan komputer, taktik, belajar, turnamen'
git push
