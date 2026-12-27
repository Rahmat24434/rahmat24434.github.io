#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'b25a52a11fe0fc1e4f275a08cfe4ee2111cf96839b262e8db498a70f372ebfde  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Halaman depan dan asisten: kalkulator bangunan, kuis, cerdas cermat, dan game papan'
git push
