#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '40c0fff1255ebdabf1fb5856fd79e01f782f6fb41f80b3b111bd09984ce27fa3  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Loker: info lowongan kerja per kota, cek loker palsu, latihan interview, catatan lamaran'
git push
