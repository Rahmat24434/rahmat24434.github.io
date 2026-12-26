#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'a7df5cafda419934de418835bff87e18386c6def8d357f94f746fd88b52924ca  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Angka SiapCPNS terbaru dan SKB Dokter'
git push
