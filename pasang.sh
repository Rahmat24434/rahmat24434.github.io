#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '25c16093fd4878aef1dbaf603ee89599f9a4f2cddbca82c32426c2f35a873527  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Halaman depan lebih rapi'
git push
