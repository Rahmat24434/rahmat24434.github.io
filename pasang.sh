#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'c8c0d919b2dbf0e6602d826536f20d3d2df081615c587d104916d944a358c4de  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
rm -f 'catur/js/analisis-RHRCDWJG.js'
rm -f 'catur/js/belajar-OJQVUPWD.js'
rm -f 'catur/js/beranda-M7DWCBHG.js'
rm -f 'catur/js/chunk-4D5AVX2O.js'
rm -f 'catur/js/chunk-56HDC6UJ.js'
rm -f 'catur/js/chunk-7BWUOE74.js'
rm -f 'catur/js/chunk-O6CJYAWV.js'
rm -f 'catur/js/chunk-QMVWY2NW.js'
rm -f 'catur/js/chunk-TL2R4LK5.js'
rm -f 'catur/js/chunk-TWWJI7XZ.js'
rm -f 'catur/js/komputer-5MO3OK75.js'
rm -f 'catur/js/meja-MSGDLYXZ.js'
rm -f 'catur/js/taktik-A3TTSVHZ.js'
rm -f 'catur/js/tampilan-DQQQ5MB6.js'
rm -f 'catur/js/teman-MDOINBX7.js'
rm -f 'catur/js/turnamen-HYL5LD6M.js'
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Meja Catur: video lawan selalu terlihat bersama papan di HP dan laptop'
git push
