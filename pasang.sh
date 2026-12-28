#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '268e0d567471a015997fc04f052434f6a563464c937afdb709f75fbe7afcef2e  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Bengkel Sendiri: perjelas keselamatan; Laci mengenal buku dan perbaikan'
git push
