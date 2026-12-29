#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '24664671b1903902e6abe46bbbb7b1a2c2af5618bc0bb24218c18a0cf765ca08  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: hewan, radio, kegiatan santai, jam buka, dan delapan tokoh baru'
git push
