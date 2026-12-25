import os;os.environ['END']='19.8'
from sfx import *
tt=np.arange(N)/SR
def env(*p):return np.interp(tt,[a for a,_ in p],[b for _,b in p])
MW=[('2-110010-A-5',0,.56),('5-177614-A-5',.33,.72),('5-256452-A-5',0,.8),('2-110011-A-5',0,1.0)]
def meow(t,k=0,g=.5,r=1.12,pan=.15):put(t,clip(*MW[k],g,r),pan)
def cluck(t,a,b,g=.42,r=1,pan=-.25):put(t,clip('4-232495-A-6',a,b,g,r),pan)
def calm(t,g=.4,r=1,a=.05,b=.95,pan=-.25):put(t,clip('4-234879-A-6',a,b,g,r),pan)
def peeps(t0,n,g=.2,f=3100,gap=.17):
    for i in range(n):put(t0+i*gap,peep(f+rng.uniform(-150,350),.1,g),rng.uniform(-.3,.3))
def coo(t,f0=420,f1=620,d=.35,g=.3):
    z=T(d);f=(f0+(f1-f0)*np.sin(np.pi*z/d*.8))*(1+.03*np.sin(2*np.pi*22*z));p=2*np.pi*np.cumsum(f)/SR
    put(t,(np.sin(p)+.45*np.sin(2*p)+.2*np.sin(3*p))*np.sin(np.pi*z/d)**.6*g)
def honk(t,g=.35,d=.28,f=300,pan=.2):
    z=T(d);fr=f*(1+.18*np.sin(np.pi*z/d));p=2*np.pi*np.cumsum(fr)/SR;x=sum(np.sin(k*p)/k**.7 for k in range(1,9))*(1+.6*np.sin(2*np.pi*38*z));x=filt(filt(x,2600),350,'high');put(t,x/abs(x).max()*np.sin(np.pi*z/d)**.5*g,pan)
def flap(t,g=.4,d=.24):z=T(d);x=filt(filt(rng.normal(size=len(z)),750),90,'high')*np.sin(np.pi*z/d)**1.5;put(t,x/abs(x).max()*g)
def sneeze(t,g=.9):
    z=T(.42);n=filt(filt(rng.normal(size=len(z)),6500),700,'high')*np.exp(-z*9);v=np.sin(2*np.pi*np.cumsum(720-900*z)/SR)*np.exp(-z*11);x=n*1.1+v*.7;put(t,x/abs(x).max()*g)
def snore(t,g=.4):z=T(1.0);n=filt(rng.normal(size=len(z)),330)*(.5+.5*np.sin(2*np.pi*27*z))*np.sin(np.pi*z)**1.2;put(t,n/abs(n).max()*g,.2)
f=filt(rng.normal(size=N),1700);f/=abs(f).max();put(0,f*env((0,.8),(1.4,.75),(3.4,.6),(4.7,.55),(4.85,.3),(7,.5),(8,.65),(9.0,.3),(9.15,0))*.7)
w=filt(filt(rng.normal(size=N),1000),200,'high');w/=abs(w).max();put(0,w*env((0,.1),(1.3,.35),(4.6,.35),(4.8,.1),(9,.15),(9.2,.16),(13.3,.14),(13.5,.4),(13.9,.4),(14.1,.08),(16.6,.08),(16.75,0)))
# over the edge, falling
put(0,boom(.5));meow(.12,3,.6,1.2);cluck(.35,2.35,3.3,.5);honk(.6,.35,.4,340);peeps(.8,3,.2,2700,.12);coo(1.0,700,480,.45,.3)
meow(1.7,1,.5,1.3);cluck(2.0,3.45,4.2,.42);honk(2.4,.35,.35,360);meow(2.75,3,.5,1.25);peeps(2.3,4,.16,2700,.13)
for i in range(22):put(1.55+i*.082,whoosh(.07,.13),(-1)**i*.3)
z=T(3.0);put(1.4,np.sin(2*np.pi*np.cumsum(1500-330*z)/SR)*.07)
# peep! then wings
put(3.7,peep(3300,.18,.5));put(3.92,peep(3700,.2,.5))
z=T(.6);r=filt(rng.normal(size=len(z)),2200)*(z/.6)**2;put(4.12,r/abs(r).max()*.35);put(4.2,np.sin(2*np.pi*np.cumsum(200+900*(z/.6)**2)/SR)*(z/.6)*.16)
put(4.72,boom(.6));put(4.72,whoosh(.4,.6))
for i,n in enumerate([72,76,79,84,88]):put(4.74+i*.05,bell(n,.13))
for n in(48,55,60,64,67):put(4.74,pluck(n,1.4,.13))
coo(4.95,600,900,.35,.32);peeps(5.05,2,.16)
# heroic flight music (own simple tune)
mel=[(5.75,72),(5.98,76),(6.2,79),(6.65,79),(6.88,81),(7.1,83),(7.55,84),(8.0,79),(8.23,84),(8.45,88),(9.12,84),(9.55,83),(9.77,81),(10.0,79),(10.45,81),(10.9,76),(11.13,79),(11.35,84)]
for t0,n in mel:put(t0,pluck(n,.5,.13));put(t0,bell(n,.05))
for i,(t0,ch) in enumerate([(5.75,(48,55,64)),(6.65,(53,60,69)),(7.55,(55,62,71)),(8.45,(48,55,64)),(9.12,(53,60,69)),(10.0,(48,55,64)),(10.9,(55,62,71))]):
    for n in ch:put(t0,pluck(n,.9,.1))
    put(t0,boom(.12))
for i in range(12):flap(4.95+i*.32,.32)
for i in range(9):flap(9.2+i*.36,.24)
for t0,k in((6.35,1),(6.6,0)):put(t0,boing(1.2,.22))
meow(6.38,1,.45,1.15);cluck(6.62,.28,.76,.4);honk(6.88,.32,.2,330);peeps(7.05,3,.18,2700,.1)
z=T(1.3);sp=filt(filt(rng.normal(size=len(z)),5000),700,'high')*np.sin(np.pi*z/1.3)**.7;put(7.15,sp/abs(sp).max()*.38)
meow(9.5,2,.35,1.0);calm(9.9,.28);honk(10.5,.2,.25,300);peeps(10.8,2,.12,2700);coo(10.2,520,720,.4,.22)
# tickle, sneeze, tiny wings
for i in range(3):put(11.55+i*.14,pluck(81+i,.12,.07))
z=T(.5);r=filt(filt(rng.normal(size=len(z)),2200),300,'high')*(z/.5)**1.4;put(11.85,r/abs(r).max()*.4);coo(11.9,500,780,.42,.3);sneeze(12.36)
z=T(.3);put(12.5,np.sin(2*np.pi*np.cumsum(900-2300*z)/SR)*np.exp(-z*6)*.35);put(12.66,pluck(84,.2,.14));put(13.0,pluck(72,.15,.12));put(13.12,pluck(71,.15,.12))
meow(13.36,3,.6,1.3);cluck(13.4,2.35,2.92,.45);honk(13.45,.3,.3,350)
for h,g in((14.05,.5),(14.2,.45),(14.32,.45),(14.45,.42),(14.52,.25),(14.58,.25),(14.64,.25)):put(h,land(g));put(h,boing(.8,.13),rng.uniform(-.3,.3))
snore(13.95,.5);put(15.0,pluck(60,.2,.12));put(15.02,pluck(61,.2,.12));put(15.15,clip('4-200330-A-6',0,1.0,.4,.45))
for i,n in enumerate([72,76,79,84]):put(15.65+i*.14,bell(n,.11))
for n in(48,55,64):put(15.65,pluck(n,1.0,.11))
peeps(15.85,3,.16,2700);meow(16.0,0,.35,.95);calm(16.1,.28)
# the raccoon
c=np.sin(2*np.pi*4300*tt)*(np.sin(2*np.pi*27*tt)>0)*((tt%.62)<.26);put(0,c*env((16.68,0),(16.75,1),(19.8,1))*(tt>16.7)*.02)
for i,(t0,n) in enumerate([(16.8,45),(17.02,0),(17.25,52),(17.47,51),(17.7,45),(17.92,48),(18.15,52),(18.37,51),(18.6,45)]):
    if n:put(t0,pluck(n,.3,.17))
put(17.25,boing(1.1,.15));put(17.55,step(.3));put(17.68,whoosh(.2,.2));z=T(.12)
for t0 in(16.95,17.1,17.9,18.02):x=filt(rng.normal(size=len(z)),3000)*np.exp(-z*30);put(t0,x/abs(x).max()*.15);put(t0,np.sin(2*np.pi*(700+900*z/.12)*z)*np.exp(-z*22)*.18)
put(18.47,bell(96,.13))
for i in range(7):put(18.97+i*.11,step(.25),.1*i)
put(18.97,whoosh(.6,.3),.4)
save('a5.wav')
