import json,wave,numpy as np
from scipy.signal import butter,sosfilt,resample_poly
SR=44100;END=25.02;N=int(END*SR);mix=np.zeros((N+SR*3,2));rng=np.random.default_rng(3)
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
# ambience: real birds; real fire for lava
b=np.concatenate([clip('4-223127-A-14',0,5,.10)]*6)[:N];e=np.ones(N);e[int(21.4*SR):]*=np.exp(-np.arange(N-int(21.4*SR))/SR*3);tt=np.arange(N)/SR;e*=1-.75*((tt>8)&(tt<14.6));put(0,b*e)
f=filt(np.concatenate([clip('4-181563-A-12',0,5,.26)]*2),3500);k=int(7.7*SR);d=int(6.8*SR);env=np.interp(np.arange(d)/SR,[0,.6,6,6.8],[0,1,1,.15]);put(7.7,f[:d]*env)
for i in range(26):
    t=T(.12);put(8.2+rng.uniform(0,5.8),np.sin(2*np.pi*np.cumsum(120+rng.uniform(150,350)*t/.12)/SR)*np.sin(np.pi*t/.12)*.09,rng.uniform(-.6,.6))
# --- farm
put(.05,clip('4-234879-A-6',.05,.95,.2,.8),-.3)
put(.42,boing(1,.16),.2);put(.98,clip('2-110010-A-5',0,.56,.5,1.12),.2)
put(2.0,clip('4-200330-A-6',0,.9,.2,.85),-.3)
for i in range(5):put(2.6+i*.28+.2,step(.13),.4)
put(3.97,clip('4-234879-A-6',2.68,2.95,.45),-.3);put(4.0,pluck(84,.2,.12));put(4.0,pluck(85,.2,.12))
put(5.38,whoosh(.35,.18));put(5.5,clip('5-177614-A-5',.33,.72,.42,1.2),.2)
for i in range(3):put(6.05+i*.2,step(.16),.1)
put(6.57,crack(.85,7));
# --- hen alarm (real)
put(7.03,clip('4-232495-A-6',2.35,3.38,.95),0)
for k in range(5):put(7.05+k*.14,whoosh(.13,.28))
J=[8.15,8.75,9.35,9.95,10.55,11.15,12.15,12.75,13.35,13.97]
for i,j in enumerate(J):
    put(j,land(.2),.2);
    if i<9:put(j+.02,boing(1+.1*(i%3),.17),.2)
    put(j+.62,land(.17),-.3);put(j+.68,whoosh(.2,.12),-.3)
for t,a,b,g in[(8.35,3.45,4.2,.42),(9.5,0,.76,.42),(10.6,1.05,1.46,.42),(11.9,4.2,4.95,.42),(13.1,.28,.76,.42)]:put(t,clip('4-232495-A-6',a,b,g),-.35)
put(9.0,clip('5-177614-A-5',.33,.72,.5,1.05),.3);put(11.25,whoosh(.9,.22));put(11.3,clip('2-110011-A-5',0,1.0,.62,1.15),.3)
for k in range(3):put(14.05+k*.14,step(.15))
# --- island: base u0
u=13.97+.75
for k in range(3):put(u+k*.24,whoosh(.16,.09))
for k in range(4):put(u+.66+k*.15,step(.07))
for k in(.85,1.03,1.22):put(u+k,crack(.45,3))
put(u+1.55,crack(.9,9));put(u+1.55,boing(1.4,.2))
def peeps(t0,n,g=.2):
    for i in range(n):put(t0+i*.17,peep(3100+rng.uniform(-150,350),.1,g),.1)
peeps(u+1.75,2,.24);put(u+2.1,clip('5-256452-A-5',0,.8,.45,1.12));peeps(u+2.45,2);put(u+2.75,boing(1.5,.18));peeps(u+3.05,3,.24)
put(u+3.3,whoosh(.35,.3),-.3);put(u+3.7,land(.4),-.3);put(u+3.45,clip('4-232495-A-6',2.35,2.92,.8),-.3)
put(u+4.15,clip('4-234879-A-6',.05,.95,.45),-.3);peeps(u+4.75,3,.2);put(u+5.0,clip('4-200330-A-6',0,1.2,.35),-.3)
t=T(1.5);pur=filt(rng.normal(size=len(t)),420)*(.5+.5*np.sign(np.sin(2*np.pi*25*t))*.9)*np.sin(np.pi*t/1.5)**.5*.42;put(u+4.7,pur)   # purr
put(u+5.2,clip('2-110010-A-5',0,.56,.4,1.2),.2);peeps(u+5.7,2,.18)
for k in(6.25,6.8,7.35):put(u+k,boom(.75))
put(u+6.95,clip('2-110010-A-5',0,.5,.35,1.45),.2);put(u+7.3,whoosh(.5,.35))
r=clip('5-233160-A-1',.3,1.9,1,.62);r=r+.5*filt(np.interp(np.arange(0,len(r)-1,.5),np.arange(len(r)),r)[:len(r)],500);put(u+8.15,r/abs(r).max()*.85)
# --- music, quiet
bt=.3
for i,n in enumerate([57,0,60,0,64,0,63,60,57,0,60,0,65,64,0,0,57,0,60,0,64,0]):
    if n:put(i*bt+.1,pluck(n,.3,.10))
sc=[57,64,60,64,57,65,62,65,55,62,59,62,57,64,60,64]
for i in range(44):
    put(7.6+i*.15,pluck(sc[i%16]+12*(i//16%2),.18,.10))
    if i%2==0:put(7.6+i*.15,step(.12))
    if i%4==0:put(7.6+i*.15,pluck(sc[i%16]-12-(0),.3,.16))
for i,n in enumerate([72,76,79,84,81,79,76,79,77,81,84,88]):put(u+2.9+i*.27,bell(n,.075))
for i,n in enumerate([60,64,67]):put(u+4.65,bell(n,.08))
for m in(33,39):
    t=T(1.6);put(u+8.9,np.sin(2*np.pi*440*2**((m-69)/12)*2*t)*np.sin(np.pi*t/1.6)*.08)
m=mix[:N];m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None]
m=np.tanh(m*1.25);m/=abs(m).max()/.89
w=wave.open('a.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype('<i2').tobytes())
