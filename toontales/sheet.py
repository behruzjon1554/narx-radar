import sys,glob
from PIL import Image
f=sorted(glob.glob('st/*.jpg'));C=Image.new('RGB',(7*264,-(-len(f)//7)*474))
for i,x in enumerate(f):C.paste(Image.open(x).resize((260,462)),(i%7*264,i//7*474))
C.save('sheet.jpg')
