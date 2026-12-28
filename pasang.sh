#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '8a5c3fad53ffb654b46b6a01c59c9a75ab72108c4d88edd9733bc8adf610b6c3  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Lab IPA, peta bintang, buku audio, dan alat baru di halaman depan'
git push
