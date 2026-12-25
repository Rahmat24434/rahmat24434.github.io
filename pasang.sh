#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '9931f276e35f120626d03b079463b6a3cb08dbb4044a37c4bc7cceafc3bc6676  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Halaman depan: Edit PPT di Desainku, angka alat terbaru'
git push
