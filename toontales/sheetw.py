import glob
from PIL import Image
f=sorted(glob.glob('stw/*.jpg'));C=Image.new('RGB',(5*404,-(-len(f)//5)*229))
for i,x in enumerate(f):C.paste(Image.open(x).resize((400,225)),(i%5*404,i//5*229))
C.save('sheet.jpg')
