"""Umumiy ovoz yordamchilari (2-qismdan boshlab)."""
import json,wave,numpy as np
from scipy.signal import butter,sosfilt,resample_poly
SR=44100;END=float(__import__('os').environ.get('END','25.02'));N=int(END*SR);mix=np.zeros((N+SR*3,2));rng=np.random.default_rng(3)
def clip(f,a,b,g=1,rate=1):
    w=wave.open(f'esc/{f}.wav');x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768
    x=x[int(a*SR):int(b*SR)];x=x/ (abs(x).max()+1e-9)
    if rate!=1:x=np.interp(np.arange(0,len(x)-1,rate),np.arange(len(x)),x)
    n=int(.012*SR);m=int(.05*SR);x[:n]*=np.linspace(0,1,n);x[-m:]*=np.linspace(1,0,m);return x*g
def put(t,x,pan=0):
    i=int(t*SR);
    if i<0:return
    x=x[:len(mix)-i];mix[i:i+len(x),0]+=x*min(1,1-pan);mix[i:i+len(x),1]+=x*min(1,1+pan)
def T(d):return np.arange(int(d*SR))/SR
def filt(x,f,k='low'):return sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
def boing(up=1,g=.22):
    t=T(.2);f=260+480*up*t/.2;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*14)*g
def step(g=.18):
    t=T(.09);return (filt(rng.normal(size=len(t)),900)*2+np.sin(2*np.pi*110*t))*np.exp(-t*55)*g
def land(g=.3):
    t=T(.16);return (np.sin(2*np.pi*(150-300*t)*t)+filt(rng.normal(size=len(t)),500))*np.exp(-t*28)*g
def crack(g=.5,n=5):
    x=np.zeros(int(.16*SR))
    for _ in range(n):
        i=int(rng.uniform(0,.08)*SR);t=T(.03);x[i:i+len(t)]+=filt(rng.normal(size=len(t)),1500,'high')*np.exp(-t*180)
    return x/abs(x).max()*g
def boom(g=.9):
    t=T(1.1);return (np.sin(2*np.pi*np.cumsum(34+50*np.exp(-t*9))/SR)*1.1+filt(rng.normal(size=len(t)),160)*2.2)*np.exp(-t*4)*g
def peep(f=3300,d=.11,g=.2):
    t=T(d);fr=f*(1+.22*np.sin(np.pi*t/d));return (np.sin(2*np.pi*np.cumsum(fr)/SR)+.25*np.sin(4*np.pi*np.cumsum(fr)/SR))*np.sin(np.pi*t/d)**.7*g
def whoosh(d=.4,g=.25):
    t=T(d);return filt(filt(rng.normal(size=len(t)),2400),400,'high')*np.sin(np.pi*t/d)**2*g
def pluck(m,d=.35,g=.11):
    f=440*2**((m-69)/12);t=T(d);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(7+5*k))/k**1.3 for k in(1,2,3,4))*g
def bell(m,g=.09):
    f=440*2**((m-69)/12);t=T(1.3);return(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*3.0*f*t)*np.exp(-t*8))*np.exp(-t*3.2)*g

def save(path,fade=.12):
    m=mix[:N].copy();k=int(fade*SR);m[-k:]*=np.linspace(1,0,k)[:,None];m=np.tanh(m*1.25);m/=abs(m).max()/.89
    w=wave.open(path,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype('<i2').tobytes())
