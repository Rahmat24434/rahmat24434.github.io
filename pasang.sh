#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '923d85b965261df40da379b4b78c44679e1898d44a9648c6b983f3488585e525  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Game Tabalong: terjemahan Inggris dan Banjar untuk bagian baru, perbaikan kebun dan sungai'
git push
