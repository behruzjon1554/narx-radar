#!/bin/bash
# keng formatdagi sinov kadrlari: EP=movie1 ./stillsw.sh t1 t2 ...
rm -rf st; a=("$@"); for k in 0 1 2 3; do l=(); for ((i=k;i<${#a[@]};i+=4)); do l+=("${a[i]}"); done; WIDE=1 node render.js still "${l[@]}" 2>&1 | grep -E "ERR|^C |Error" & done; wait
python3 - <<'P'
import glob
from PIL import Image,ImageDraw
f=sorted(glob.glob('st/*.jpg'),key=lambda x:float(x[3:-4]));n=5;C=Image.new('RGB',(n*404,-(-len(f)//n)*229));d=ImageDraw.Draw(C)
for i,x in enumerate(f):C.paste(Image.open(x).resize((400,225)),(i%n*404,i//n*229));d.text((i%n*404+5,i//n*229+4),x[3:-4],fill=(255,0,0))
C.save('sheet.jpg')
P
