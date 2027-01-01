#!/bin/bash
# semua.sh <px> <spp> <keluar> [ruang...]
cd /home/claude/rumahwarga; px=$1; sp=$2; k=$3; shift 3; for r in ${@:-warga1 warga2 warga3 warga4}; do nice -n 12 /home/claude/ruang/bl/bin/python panggang3.py $r $px $sp $k > $k-$r.log 2>&1; tail -1 $k-$r.log; done; echo SELESAI
