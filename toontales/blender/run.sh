#!/bin/bash
# To'liq render: blender/run.sh <x24 papkasi> <chiqish>. To'xtab qolsa, qayta ishga tushiring: tayyor kadrlar o'tkazib yuboriladi.
export RES=${RES:-1280} SPP=${SPP:-3} THREADS=3; T=(${SCENES:-0 125 202 516 816 1200 1560 1968 2328 2808 3072 3300})
for ((i=0;i<${#T[@]}-1;i++)); do for k in 0 1; do /root/blenv/bin/python "$(dirname $0)/toon.py" "$1" "$2" ${T[i]} ${T[i+1]} 2 $k 2>&1 | grep -E "Error|error:|Traceback" & done; wait; echo "$(date +%H:%M) sahna $i: $(ls $2 | grep -vc _)"; done
