#!/bin/bash
# usage: EP=2 ./stills.sh t1 t2 ...   (4 parallel processes)
rm -rf st; a=("$@"); for k in 0 1 2 3; do l=(); for ((i=k;i<${#a[@]};i+=4)); do l+=("${a[i]}"); done; node render.js still "${l[@]}" | grep -E "ERR|^C " & done; wait; python3 sheet.py
