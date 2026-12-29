#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '199d3bc3eef85e7551270e8ceca70103007ece385bd697ade2fb0e683814e372  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
rm -f 'tabalong/gambar/u2-b.webp'
rm -f 'tabalong/gambar/u2-k.webp'
rm -f 'tabalong/gambar/u2-kb.webp'
rm -f 'tabalong/gambar/u2.webp'
rm -f 'tabalong/gambar/u3-b.webp'
rm -f 'tabalong/gambar/u3-k.webp'
rm -f 'tabalong/gambar/u3-kb.webp'
rm -f 'tabalong/gambar/u3.webp'
rm -f 'tabalong/gambar/u4-b.webp'
rm -f 'tabalong/gambar/u4-k.webp'
rm -f 'tabalong/gambar/u4-kb.webp'
rm -f 'tabalong/gambar/u4.webp'
rm -f 'tabalong/gambar/u5-b.webp'
rm -f 'tabalong/gambar/u5-k.webp'
rm -f 'tabalong/gambar/u5-kb.webp'
rm -f 'tabalong/gambar/u5.webp'
rm -f 'tabalong/gambar/u6-b.webp'
rm -f 'tabalong/gambar/u6-k.webp'
rm -f 'tabalong/gambar/u6-kb.webp'
rm -f 'tabalong/gambar/u6.webp'
rm -f 'tabalong/gambar/u7-b.webp'
rm -f 'tabalong/gambar/u7-k.webp'
rm -f 'tabalong/gambar/u7-kb.webp'
rm -f 'tabalong/gambar/u7.webp'
rm -f 'tabalong/gambar/u8-b.webp'
rm -f 'tabalong/gambar/u8-k.webp'
rm -f 'tabalong/gambar/u8-kb.webp'
rm -f 'tabalong/gambar/u8.webp'
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: wajah berbeda, putar 360 derajat, mode kemudi, drone, dan latar hidup'
git push
