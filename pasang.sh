#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '72c2700fccadd413f8e9917f89d370489e586eeeeffa675a75c1653f2e7b33e4  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Halaman depan: Fotoku, pencarian lebih tepat, Laci mengenal editor foto dan PSD'
git push
