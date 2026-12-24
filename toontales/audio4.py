import os;os.environ['END']='27.4'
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
def honk(t,g=.35,d=.28,f=300,pan=.2):                    # penguin: nasal, buzzy call
    z=T(d);fr=f*(1+.18*np.sin(np.pi*z/d));p=2*np.pi*np.cumsum(fr)/SR;x=sum(np.sin(k*p)/k**.7 for k in range(1,9))*(1+.6*np.sin(2*np.pi*38*z));x=filt(filt(x,2600),350,'high');put(t,x/abs(x).max()*np.sin(np.pi*z/d)**.5*g,pan)
def snowhit(t,g=.4):z=T(.3);x=filt(rng.normal(size=len(z)),1500)*np.exp(-z*16);put(t,x/abs(x).max()*g,rng.uniform(-.3,.3));put(t,land(g*.7))
def slide(t,d,g=.2,f=3200):z=T(d);x=filt(filt(rng.normal(size=len(z)),f),900,'high')*(1+.3*np.sin(2*np.pi*5*z));k=int(.12*SR);x[:k]*=np.linspace(0,1,k);x[-k:]*=np.linspace(1,0,k);put(t,x/abs(x).max()*g)
def ice(t,g=.5,n=6):put(t,crack(g,n));z=T(.5);put(t,(np.sin(2*np.pi*1900*z)+.6*np.sin(2*np.pi*2730*z))*np.exp(-z*16)*g*.25)
# wind + water beds
w=filt(filt(rng.normal(size=N),900),200,'high');w/=abs(w).max();put(0,w*env((0,.02),(1.9,.04),(2.0,.42),(3.3,.42),(3.6,.13),(22.4,.12),(23,.1),(27.4,.1))*(1+.4*np.sin(2*np.pi*.35*tt)))
f=filt(rng.normal(size=N),1700);f/=abs(f).max();put(0,f*env((0,0),(10.2,0),(10.7,.1),(15.8,.1),(16.1,0),(22.5,0),(22.8,.3),(24.4,.75),(24.55,.4),(26.1,.5),(26.3,.85),(27.4,1.))*.75)
# giant on the bubble
z=T(1.0);put(0,np.sin(2*np.pi*np.cumsum(1250-900*z)/SR)*.13);meow(.05,1,.4,1.2);cluck(.1,2.35,2.92,.45)
z=T(.6);put(.18,filt(filt(rng.normal(size=len(z)),1300),250,'high')*np.sin(np.pi*z/.6)*.45);put(.2,np.sin(2*np.pi*np.cumsum(120+190*(z/.6)**2)/SR)*np.sin(np.pi*z/.6)*.35)
put(1.02,boom(.7));z=T(.45);put(1.03,np.sin(2*np.pi*np.cumsum(260-330*z)/SR)*np.exp(-z*4)*.35)
z=T(.5);put(1.46,np.sin(2*np.pi*np.cumsum(110+900*z)/SR)*np.exp(-z*5)*.75);put(1.5,whoosh(.6,.5))
put(1.95,clip('5-233160-A-1',.3,1.3,.32,.75),.5);meow(2.0,3,.5,1.15);cluck(2.2,2.35,3.3,.4);peeps(2.5,3,.2,3400);coo(2.45,620,860,.5,.25)
for h,g in((3.42,.5),(3.58,.5),(3.72,.55),(3.86,.28)):snowhit(h,g)
for i in range(4):put(4.12+i*.07,boing(1+.15*i,.2));
for i in range(9):put(4.42+i*.055,step(.09),rng.uniform(-.4,.4))                     # teeth chatter
calm(4.45,.3,1.2,2.68,2.95);peeps(4.6,2,.14)
# fish
for i,n in enumerate([84,88,91,96]):put(5.0+i*.08,bell(n,.09))
meow(5.15,2,.4,1.15)
for i in range(4):put(5.38+i*.19,step(.16))
put(6.28,whoosh(.25,.2));meow(6.55,0,.42,1.1);z=T(1.4);put(6.65,filt(rng.normal(size=len(z)),420)*(.5+.45*np.sign(np.sin(2*np.pi*25*z)))*np.sin(np.pi*z/1.4)**.5*.4)
for i in range(6):put(6.8+i*.21,pluck([45,51,46,52,47,53][i],.3,.13))
honk(7.7,.35,.22,280,-.3);honk(7.92,.3,.16,340,-.3)
slide(8.1,.7,.45);put(8.12,whoosh(.5,.5));put(8.36,boing(1.3,.2));put(8.72,pluck(84,.25,.12));put(8.72,pluck(85,.25,.12));meow(8.95,3,.55,1.1)
# slipping
for i in range(17):put(9.25+i*.058,step(.12),.1)
slide(9.25,1.0,.14,5000);honk(9.4,.28,.3,320,.4);cluck(9.55,0,.76,.4);coo(9.75,620,820,.35,.25)
put(10.25,land(.55));put(10.26,boing(1.4,.28));meow(10.3,1,.5,1.25);cluck(10.45,2.35,2.92,.45)
slide(10.3,5.7,.19)
for i in range(8):
    a=10.25+(8.6+3.4*i-3.4)/5.72
    if a<15.9:ice(a,.26,3);put(a+.02,pluck([72,74,76,79,81,84,86,88][i],.3,.09))
honk(11.3,.3,.3,310,.4);peeps(12.5,3,.18,3300,.12);meow(12.9,0,.42,1.2);cluck(13.4,3.45,4.2,.38);coo(13.9,520,780,.3,.25);honk(14.0,.28,.22,350,.4);meow(15.2,3,.6,1.15);cluck(15.4,2.35,2.92,.4)
snowhit(16.05,.95);put(16.05,boom(.5));put(16.42,boing(1.,.22));put(16.75,pluck(79,.2,.1));calm(16.8,.32,1.1,2.68,2.95)
# babies
peeps(17.12,6,.24,2500,.11);honk(17.45,.24,.35,260,-.3);put(17.88,step(.2))
for i in range(12):put(18.1+i*.13,step(.06),rng.uniform(-.3,.3))
for i in range(3):put(18.3+i*.16,step(.2),.3)
meow(18.7,2,.42,.85);honk(19.02,.25,.3,240,-.3);peeps(19.25,3,.16,2500,.15);meow(19.5,0,.32,.95);put(19.75,pluck(72,.2,.08))
for i,n in enumerate([72,76,79,84,81,84,88]):put(19.95+i*.27,bell(n,.09))
for n in(48,55,60,64):put(20.0,pluck(n,1.4,.1))
put(20.36,boing(1.5,.2));peeps(20.8,4,.17,2500,.16);calm(20.9,.3);z=T(1.6);put(20.2,filt(rng.normal(size=len(z)),420)*(.5+.45*np.sign(np.sin(2*np.pi*25*z)))*np.sin(np.pi*z/1.6)**.5*.34);coo(21.2,480,660,.4,.22)
for i in range(6):ice(21.85+i*.075,.32+.06*i,4)
put(22.3,boom(.55));put(22.5,land(.5))
# waterfall
meow(22.9,3,.55,1.15);cluck(23.2,2.35,3.3,.45);honk(23.6,.35,.4,330);peeps(23.9,3,.2,2600);coo(24.7,520,440,.35,.28)
for i in range(4):put(24.55+i*.3,pluck([76,75,74,73][i],.3,.09))
for i in range(9):put(25.12+i*.12,whoosh(.09,.2))
coo(25.35,520,700,.4,.28);meow(25.7,0,.35,1.);put(26.2,boom(.45));meow(26.45,3,.65,1.2);cluck(26.5,2.35,3.2,.45);z=T(.9);put(26.45,np.sin(2*np.pi*np.cumsum(1300-850*z/.9)/SR)*(z/.9)**.5*.1)
# music under the chase
sc=[64,67,71,72,71,67,64,62,60,64,67,69,67,64,62,59]
for i in range(int(5.6/.135)):
    put(10.3+i*.135,pluck(sc[i%16]+(12 if i%4==2 else 0),.16,.075))
    if i%4==0:put(10.3+i*.135,pluck(sc[i%16]-12,.3,.13))
for i in range(12):put(3.95+i*.22,pluck([72,79,76,84][i%4],.16,.035))
save('a4.wav')
