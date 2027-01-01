#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'cf5a922873e15ee36d203b7d5b341d0d23f97d56f91dcda3fd105f40daced9c0  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
rm -f 'catur/js/analisis-KO7M5L2Y.js'
rm -f 'catur/js/belajar-SWDUWDOA.js'
rm -f 'catur/js/beranda-RBUNVOIQ.js'
rm -f 'catur/js/chunk-4LHK7R2Q.js'
rm -f 'catur/js/chunk-6XLGCKY4.js'
rm -f 'catur/js/chunk-BC3XMLLL.js'
rm -f 'catur/js/chunk-JPVYHJL3.js'
rm -f 'catur/js/chunk-SSPMF36V.js'
rm -f 'catur/js/chunk-TDF4GAAJ.js'
rm -f 'catur/js/komputer-DHMZP44Z.js'
rm -f 'catur/js/meja-6GVWXVQY.js'
rm -f 'catur/js/taktik-6FUY5AES.js'
rm -f 'catur/js/tampilan-Z5O3WRJ2.js'
rm -f 'catur/js/teman-23LW27J7.js'
rm -f 'catur/js/turnamen-Q7ZWHFFW.js'
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Meja Catur: langkah brilian, penanda blunder di bar, dan putar ulang partai'
git push
