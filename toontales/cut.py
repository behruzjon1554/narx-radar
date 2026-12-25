"""Qismni qisqa va tez variantga kesish: python3 cut.py 3 "a-b,c-d,..." chiqish.mp4 (frN/ va aN.wav kerak)"""
import sys,os,wave,shutil,subprocess,numpy as np
ep,segs,out=sys.argv[1:4];S=[tuple(map(float,s.split('-'))) for s in segs.split(',')]
w=wave.open(f'a{ep}.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2).astype(float)
d=f'frcut{ep}';shutil.rmtree(d,ignore_errors=True);os.makedirs(d);n=0;A=[];f=int(.02*sr)
for a,b in S:
    i0,i1=round(a*30),round(b*30)
    for i in range(i0,i1):os.link(f'fr{ep}/{i:04d}.jpg',f'{d}/{n:04d}.jpg');n+=1
    y=x[round(i0/30*sr):round(i1/30*sr)].copy();k=np.linspace(0,1,f)[:,None];y[:f]*=k;y[-f:]*=k[::-1];A.append(y)
y=np.concatenate(A);o=wave.open(f'acut{ep}.wav','wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(sr);o.writeframes(y.astype('<i2').tobytes());o.close()
subprocess.check_call(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',f'{d}/%04d.jpg','-i',f'acut{ep}.wav','-af','loudnorm=I=-15:TP=-3,aresample=44100,alimiter=limit=0.7:level=false','-ar','44100','-c:v','libx264','-crf','18','-preset','fast','-pix_fmt','yuv420p','-color_range','tv','-vf','scale=out_range=tv','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',out])
print(n/30,'s')
