#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '3bf4590961cff8b1dcc35e25946af546cf35316aed42342b1970de0ecacf9c9d  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: mendaki Puncak Karamo di Jaro'
git push
