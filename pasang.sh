#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '6a5eb2a852a10953e315b36034ab9032423b71a95e5215b32d2c5cd5fc62183a  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: bangunan umum dan rumah menghadap jalan di 3D, Tugu Obor di tengah bundaran, rumah tidak bertumpuk di perbatasan ubin'
git push
