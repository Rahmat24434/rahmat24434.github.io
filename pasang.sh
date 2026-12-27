#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'c6ef48962e56579cb58301220a0c47f0ad4ded4a2ed4e5fff94bb85383086b58  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tiga belas alat baru di kategori sekolah dan teks, Laci mengenali namanya'
git push
