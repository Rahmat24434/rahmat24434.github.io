#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '2aeb69331e15d4f0f78b38d50b61faed78754da1eede4865f9b0b2a0b7a38ae5  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
rm -f 'robot/js/cetak-ACBGP35F.js'
rm -f 'robot/js/chunk-GKFDSJOO.js'
rm -f 'robot/js/chunk-QHBZGAMV.js'
rm -f 'robot/js/dunia-US54CAZW.js'
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Coret Jadi Robot: lebih ringan di HP dan lebih cepat membuat bagian'
git push
