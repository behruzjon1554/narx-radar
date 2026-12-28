"""Kadrlar + yozuvlar + ovoz -> mp4:  python blender/compose.py <x24> <kadrlar> <ovoz.wav> <chiqish.mp4> [a b]"""
import sys,json,subprocess,os,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
SRC,FR,WAV,OUT=sys.argv[1:5];FPS=24;F=[]
for l in open(SRC+'/frames.jsonl'):
    i=l.index('"cam"');f=json.loads('{'+l[i:]);F.append((f.get('vign',0),f.get('fade',0),f.get('txt')))
a,b=(int(x) for x in sys.argv[5:7]) if len(sys.argv)>6 else (0,len(F));im=Image.open(f'{FR}/{a:04d}.png');W,H=(1920,1080) if im.width>im.height else (1080,1920)
yy,xx=np.mgrid[0:H,0:W];G=np.clip((np.hypot(xx-W/2,yy-H/2)-H*.42)/(H*.56),0,1)[...,None].astype(np.float32);VG=G*.9
def one(k):
    x=Image.open(f'{FR}/{k:04d}.png').convert('RGB').resize((W,H),Image.LANCZOS);v,fd,t=F[k]
    if v or fd:
        A=np.asarray(x,np.float32)
        if v:A=A*(1-VG)+np.array([222,232,255],np.float32)*VG
        x=Image.fromarray((A*(1-fd)).clip(0,255).astype(np.uint8))
    if t:
        o=Image.open(f'{SRC}/txt/{k:04d}.png').convert('RGBA');x.paste(o,(0,0),o.split()[3].point(lambda q:int(q*(1-fd))))
    return x.tobytes()
ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-ss',str(a/FPS),'-i',WAV,'-t',str((b-a)/FPS),'-vf','unsharp=5:5:0.45:5:5:0','-c:v','libx264','-preset',os.environ.get('PRESET','medium'),'-crf',os.environ.get('CRF','18'),'-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-movflags','+faststart',OUT],stdin=subprocess.PIPE)
with ThreadPoolExecutor(3) as ex:
    for i in range(a,b,48):
        for d in ex.map(one,range(i,min(b,i+48))):ff.stdin.write(d)
ff.stdin.close();print('ffmpeg',ff.wait(),b-a,'kadr')
