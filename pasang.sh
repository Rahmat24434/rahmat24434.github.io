#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '414909e7a092dde94dfc78aa0ef1f8c8084cb5fcd3479aac6be8455c743fa38d  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Halaman depan baru: lemari Laci, sorotan buku dan perbaikan'
git push
