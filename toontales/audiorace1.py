import os;os.environ['END']='15.9'
from sfx import *
tt=np.arange(N)/SR
def env(*p):return np.interp(tt,[a for a,_ in p],[b for _,b in p])
MW=[('2-110010-A-5',0,.56),('5-177614-A-5',.33,.72),('5-256452-A-5',0,.8),('2-110011-A-5',0,1.0)]
def meow(t,k=0,g=.5,r=1.12,pan=-.3):put(t,clip(*MW[k],g,r),pan)
def cluck(t,a,b,g=.42,r=1,pan=-.15):put(t,clip('4-232495-A-6',a,b,g,r),pan)
def peeps(t0,n,g=.2,f=3100,gap=.17):
    for i in range(n):put(t0+i*gap,peep(f+rng.uniform(-150,350),.1,g),.2)
def coo(t,f0=420,f1=620,d=.35,g=.3):
    z=T(d);f=(f0+(f1-f0)*np.sin(np.pi*z/d*.8))*(1+.03*np.sin(2*np.pi*22*z));p=2*np.pi*np.cumsum(f)/SR
    put(t,(np.sin(p)+.45*np.sin(2*p)+.2*np.sin(3*p))*np.sin(np.pi*z/d)**.6*g,.2)
def honk(t,g=.35,d=.28,f=300,pan=0):
    z=T(d);fr=f*(1+.18*np.sin(np.pi*z/d));p=2*np.pi*np.cumsum(fr)/SR;x=sum(np.sin(k*p)/k**.7 for k in range(1,9))*(1+.6*np.sin(2*np.pi*38*z));x=filt(filt(x,2600),350,'high');put(t,x/abs(x).max()*np.sin(np.pi*z/d)**.5*g,pan)
def beep(t,f,d,g=.25):z=T(d);put(t,(np.sin(2*np.pi*f*z)+.3*np.sin(6*np.pi*f*z))*np.minimum(1,(d-z)/.03)*g)
# crowd murmur/cheer: shaped noise, swells at key moments
n=filt(filt(rng.normal(size=N),1700),350,'high')*(1+.35*np.sin(2*np.pi*3.1*tt)*np.sin(2*np.pi*.7*tt));n/=abs(n).max()
put(0,n*env((0,.12),(1.9,.12),(2.1,.42),(3.2,.2),(7.2,.2),(7.4,.45),(8.2,.2),(11.2,.22),(11.8,.08),(12,.5),(13.4,.4),(13.6,.75),(15,.6),(15.9,.15)))
for i in range(4):put(.1+i*.42,pluck(60 if i%2 else 57,.2,.12))
for i in range(3):beep(.75+i*.42,660,.14)
beep(2.0,1320,.4,.3);put(2.0,whoosh(.5,.4));peeps(.4,2,.16);meow(.2,1,.3,1.1);honk(1.2,.2,.2,320)
for i in range(int(9.3/.105)):
    t0=2.05+i*.105;put(t0,step(.08),(-1)**i*.3)
for x in(4.35,4.75,5.35,5.75,6.1):put(x,boing(1.2,.15),rng.uniform(-.3,.3));put(x+.42,land(.2))
for t0 in np.arange(5.6,11.6,1.0):put(t0,whoosh(.45,.22),(-1)**int(t0)*.5)
put(7.3,land(.9));put(7.3,boom(.35));put(7.32,boing(1.5,.3));cluck(7.35,2.35,3.38,.75)
z=T(1.1);put(7.4,np.sin(2*np.pi*np.cumsum(1400-700*z)/SR)*.06)
z=T(1.4);sl=filt(filt(rng.normal(size=len(z)),4000),900,'high')*np.sin(np.pi*z/1.4)**.4;put(9.5,sl/abs(sl).max()*.25)
meow(9.9,3,.5,1.2);honk(10.4,.3,.3,340);coo(9.8,560,820,.4,.28)
put(11.45,pluck(84,.2,.13));peeps(11.5,2,.3,3500,.12)
put(11.9,land(1.));put(11.9,boom(.55));put(11.92,crack(.5,5))
z=T(1.6);put(11.95,np.sin(2*np.pi*np.cumsum(700+1500*np.sin(np.pi*z/1.6))/SR)*np.sin(np.pi*z/1.6)**.5*.13);put(11.95,whoosh(1.4,.4));peeps(12.1,6,.26,3500,.14)
meow(12.5,2,.35,1.1);honk(12.8,.25,.25,300)
put(13.55,land(.7));put(13.55,boing(.8,.3));put(13.56,whoosh(.2,.3))
for i,nn in enumerate([72,72,72,76,79,84]):put(14.0+[0,.12,.24,.36,.5,.66][i],bell(nn,.15));put(14.0+[0,.12,.24,.36,.5,.66][i],pluck(nn-12,.5,.16))
for nn in(48,55,60,64):put(14.66,pluck(nn,1.1,.13))
peeps(14.3,5,.24,3300,.15);meow(15.0,0,.35,.9)
for i in range(14):z=T(.03);x=filt(rng.normal(size=len(z)),1200,'high')*np.exp(-z*150);put(14.1+i*.12+rng.uniform(0,.03),x/abs(x).max()*.14,rng.uniform(-.6,.6))
# music: fast major loop
sc=[60,64,67,72,71,67,64,67,65,69,72,77,76,72,69,72];b=.128
for i in range(int(9.4/b)):
    put(2.05+i*b,pluck(sc[i%16]+(12 if (i//16)%2 else 0),.16,.075))
    if i%4==0:put(2.05+i*b,pluck([36,41,43,36][(i//16)%4]+12,.3,.17))
    if i%8==4:z=T(.1);x=filt(rng.normal(size=len(z)),2500)*np.exp(-z*45);put(2.05+i*b,x/abs(x).max()*.12)
save('arace1.wav',.05)
