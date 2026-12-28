#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'e6201c773025e862f233ebb9f57055806970b23652bb407ce5444a73f7830237  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Hapus Radio Tabalong dari Laci dan alamat pendek radio'
git push
