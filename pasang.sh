#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '0310c74d4e4eb32502ee0c9cf4c5f40dac5870ed23d5745206b4ec4e7b6a9a6a  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Main bareng: gerak teman lebih mulus di sinyal lambat'
git push
