#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '76bc3f1ee6bba19dc5ff9af6b6ca790230f0fcc6178fdf1e1028ab4dd7ab9e56  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Enam game papan dan ketelitian, lima alat pembuat web, dan asisten'
git push
