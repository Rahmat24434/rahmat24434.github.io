#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '1e264fa0ab45883075ef475b19b3cb40e04bfe3fadb6f236a862188a54c74475  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Daftarkan 19 surat baru dan ajarkan ke Laci'
git push
