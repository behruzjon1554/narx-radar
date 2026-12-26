import os;os.environ['END']='16.4'
from sfx import *
tt=np.arange(N)/SR
def env(*p):return np.interp(tt,[a for a,_ in p],[b for _,b in p])
MW=[('2-110010-A-5',0,.56),('5-177614-A-5',.33,.72),('5-256452-A-5',0,.8),('2-110011-A-5',0,1.0)]
def meow(t,k=0,g=.5,r=1.12,pan=-.2):put(t,clip(*MW[k],g,r),pan)
def cluck(t,a,b,g=.42,r=1,pan=0):put(t,clip('4-232495-A-6',a,b,g,r),pan)
def peeps(t0,n,g=.2,f=3100,gap=.17):
    for i in range(n):put(t0+i*gap,peep(f+rng.uniform(-150,350),.1,g),.2)
def coo(t,f0=420,f1=620,d=.35,g=.3):
    z=T(d);f=(f0+(f1-f0)*np.sin(np.pi*z/d*.8))*(1+.03*np.sin(2*np.pi*22*z));p=2*np.pi*np.cumsum(f)/SR
    put(t,(np.sin(p)+.45*np.sin(2*p)+.2*np.sin(3*p))*np.sin(np.pi*z/d)**.6*g,-.2)
def honk(t,g=.35,d=.28,f=300,pan=0):
    z=T(d);fr=f*(1+.18*np.sin(np.pi*z/d));p=2*np.pi*np.cumsum(fr)/SR;x=sum(np.sin(k*p)/k**.7 for k in range(1,9))*(1+.6*np.sin(2*np.pi*38*z));x=filt(filt(x,2600),350,'high');put(t,x/abs(x).max()*np.sin(np.pi*z/d)**.5*g,pan)
def splash(t,g=.8):
    z=T(.75);x=filt(filt(rng.normal(size=len(z)),5200),350,'high')*np.exp(-z*6)*np.minimum(1,z/.015);put(t,x/abs(x).max()*g);y=T(.25);put(t,np.sin(2*np.pi*np.cumsum(190-420*y)/SR)*np.exp(-y*12)*g*.7)
    for i in range(6):y=T(.08);put(t+.25+i*.07+rng.uniform(0,.03),np.sin(2*np.pi*np.cumsum(500+rng.uniform(100,900)*y/.08)/SR)*np.sin(np.pi*y/.08)*.1,rng.uniform(-.4,.4))
def snap(t,g=.9):
    put(t,crack(g,10));put(t,land(g*.7))
    for i in range(7):put(t+.05+i*.06+rng.uniform(0,.03),crack(g*.5,4),rng.uniform(-.5,.5));put(t+.08+i*.07,step(.3))
f=filt(rng.normal(size=N),900);f/=abs(f).max();put(0,f*.12)
b=np.concatenate([clip('4-223127-A-14',0,5,.10)]*4)[:N];put(0,b*.7)
# hook
for i in range(4):put(i*.075,step(.25))
snap(.32,1.);put(.32,boom(.35));cluck(.4,2.35,3.38,.9);z=T(.8);put(.5,np.sin(2*np.pi*np.cumsum(1500-900*z)/SR)*.12);splash(1.24,.95)
# choose
for i in range(3):put(1.65+i*.12,bell(72+4*i,.12))
for i in range(3):put(2.35+i*.65,pluck([72,72,72][i],.25,.2));put(2.35+i*.65,bell([84,84,84][i],.1));put(2.35+i*.65,step(.25))
for i in range(int(2.6/.16)):put(1.7+i*.16,pluck([57,60,64,60,58,62,65,62][i%8],.15,.075))
meow(1.9,0,.25,1.05);honk(2.7,.2,.2,310)
# 1: cat
for i in range(9):put(4.4+i*.16,step(.24),-.2)
for i,n in enumerate([72,74,76,77,79,81,83]):put(4.4+i*.2,pluck(n,.2,.11))
for i in range(5):put(5.85+i*.1,crack(.22+.08*i,2))
meow(5.95,1,.4,.95);snap(6.35,1.);meow(6.42,3,.7,1.25);splash(6.97,.9)
for i,n in enumerate([64,63,62,61]):put(6.5+i*.13,pluck(n-12,.25,.14))
# 2: penguin
z=T(1.6);sl=filt(filt(rng.normal(size=len(z)),4000),900,'high')*np.sin(np.pi*z/1.6)**.4;put(7.15,sl/abs(sl).max()*.3);honk(7.3,.3,.3,340)
for i,n in enumerate([74,76,78,79,81,83,85]):put(7.15+i*.21,pluck(n,.2,.1))
for i in range(4):put(8.68+i*.08,crack(.25+.1*i,3));y=T(.4);put(8.7+i*.08,np.sin(2*np.pi*(1900+i*240)*y)*np.exp(-y*16)*.1)
snap(9.0,.9);y=T(.7);put(9.0,(np.sin(2*np.pi*2100*y)+.6*np.sin(2*np.pi*2950*y))*np.exp(-y*9)*.2);honk(9.05,.5,.4,380);splash(9.62,.9)
# 3: the giant on bubbles
for i in range(16):
    t0=9.85+i*.2;put(t0,pluck([45,51,46,52,47,53,48,54][i%8],.25,.13));y=T(.16);put(t0+.02,np.sin(2*np.pi*np.cumsum(170+260*(y/.16)**2)/SR)*np.sin(np.pi*y/.16)*.3)
put(10.3,clip('4-200330-A-6',0,1.0,.4,.5));put(11.6,clip('4-200330-A-6',.9,1.9,.35,.5));peeps(10.9,2,.15);peeps(12.2,3,.18,3400,.13)
y=T(.6);r=filt(rng.normal(size=len(y)),1500)*(y/.6)**2;put(12.4,r/abs(r).max()*.3)
# safe!
for i,n in enumerate([72,76,79,84,88]):put(13.0+i*.08,bell(n,.15));put(13.0+i*.08,pluck(n-12,.5,.13))
for n in(48,55,60,64):put(13.4,pluck(n,1.2,.12))
put(13.1,clip('5-233160-A-1',.3,1.6,.6,.85));peeps(13.5,5,.2,3300,.15);coo(13.7,520,760,.4,.26)
for i in range(7):put(13.05+i*.392,land(.45))
for i in range(16):y=T(.03);x=filt(rng.normal(size=len(y)),1200,'high')*np.exp(-y*150);put(13.1+i*.15,x/abs(x).max()*.13,rng.uniform(-.6,.6))
# pop
for i in range(11):y=T(.06);put(15.75+i*.018,(filt(rng.normal(size=len(y)),5000)+np.sin(2*np.pi*(700+i*60)*y))*np.exp(-y*70)*.4,rng.uniform(-.5,.5))
put(15.95,pluck(84,.2,.15));put(15.95,pluck(85,.2,.15))
save('abridge1.wav',.05)
