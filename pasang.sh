#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'd461227a600c241ce1c53a889aa8f7b64f4cd9c9f826a9f510ed5b72289950b2  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Halaman depan: bagian unggulan dengan editor video dan alat yang paling sering dipakai'
git push
