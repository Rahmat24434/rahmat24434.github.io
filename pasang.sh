#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'e351d3723050a716c94eca9058f79ce8d7b08e05acefed5dc39c270ef8141ef6  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Kategori game retro dan masak, video mobil, rapikan terjemahan buku'
git push
