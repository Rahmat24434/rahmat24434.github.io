#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'a5b805822e7807cc7001cdb46a63e3f35a8dd2dadc5216eb47931cab79c57da2  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Kategori Rumah dan keluarga, kotak suara hujan, iuran warga, dan pemilihan ketua'
git push
