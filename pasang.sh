#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '22122cdcf257becca3fa32e4e7f51a2ac358485515df88d1b87540d4dad69c3c  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
rm -f 'catur/js/analisis-4H442V7Y.js'
rm -f 'catur/js/belajar-6W5ERKEQ.js'
rm -f 'catur/js/beranda-XCSTKKQW.js'
rm -f 'catur/js/chunk-C3AHG35Z.js'
rm -f 'catur/js/chunk-DAD2IJXQ.js'
rm -f 'catur/js/chunk-KVH5P3X5.js'
rm -f 'catur/js/chunk-MMA2DM7X.js'
rm -f 'catur/js/chunk-WFRTXGRF.js'
rm -f 'catur/js/komputer-BEVPSAT3.js'
rm -f 'catur/js/meja-4IYL73HU.js'
rm -f 'catur/js/taktik-7PPD65EG.js'
rm -f 'catur/js/teman-J3UOKBQM.js'
rm -f 'catur/js/turnamen-A4YMEMRF.js'
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Meja Catur: pilihan tampilan, tanda hasil di papan, dan keterangan langkah'
git push
