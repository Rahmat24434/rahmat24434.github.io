#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '1797d79d18d1e404f7845176ad6e0f2a073a41ca2318dc11435064d71fbeb31a  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: motor yang tertinggal bisa diantar, ban dan kaki menapak di tanjakan'
git push
