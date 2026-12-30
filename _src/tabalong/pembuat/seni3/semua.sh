#!/bin/bash
# semua.sh <folder> <jenis> nama... : satu proses per model, dua sekaligus
K=$1; J=$2; shift 2; printf '%s\n' "$@" | xargs -P 2 -I{} sh -c "/home/claude/tabalong/venv/bin/python /home/claude/tabalong/seni3/ekspor3d.py $K =$J,{} 2>&1 | grep 'segitiga\|GAGAL\|Error' | grep -v CUEW"
