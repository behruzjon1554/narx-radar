import os;os.environ['END']='27.4'
from sfx import *
tt=np.arange(N)/SR
def env(*p):return np.interp(tt,[a for a,_ in p],[b for _,b in p])
MW=[('2-110010-A-5',0,.56),('5-177614-A-5',.33,.72),('5-256452-A-5',0,.8),('2-110011-A-5',0,1.0)]
def meow(t,k=0,g=.5,r=1.12,pan=.15):put(t,clip(*MW[k],g,r),pan)
def cluck(t,a,b,g=.42,r=1,pan=-.25):put(t,clip('4-232495-A-6',a,b,g,r),pan)
def calm(t,g=.4,r=1,a=.05,b=.95,pan=-.25):put(t,clip('4-234879-A-6',a,b,g,r),pan)
def peeps(t0,n,g=.2,f=3100,gap=.17):
    for i in range(n):put(t0+i*gap,peep(f+rng.uniform(-150,350),.1,g),.1)
def coo(t,f0=420,f1=620,d=.35,g=.3):                     # baby dragon voice
    z=T(d);f=(f0+(f1-f0)*np.sin(np.pi*z/d*.8))*(1+.03*np.sin(2*np.pi*22*z));p=2*np.pi*np.cumsum(f)/SR
    put(t,(np.sin(p)+.45*np.sin(2*p)+.2*np.sin(3*p))*np.sin(np.pi*z/d)**.6*g)
def bloop(t,f=320,g=.3,d=.16):z=T(d);put(t,np.sin(2*np.pi*np.cumsum(f+f*2.2*(z/d)**2)/SR)*np.sin(np.pi*z/d)**.8*g,rng.uniform(-.3,.3))
def popx(t,g=.5,big=False):
    z=T(.07 if not big else .3);put(t,(filt(rng.normal(size=len(z)),5000 if not big else 1500)+np.sin(2*np.pi*(900 if not big else 160)*z))*np.exp(-z*(70 if not big else 14))*g)
def sneeze(t,g=.95):
    z=T(.42);n=filt(filt(rng.normal(size=len(z)),6500),700,'high')*np.exp(-z*9);v=np.sin(2*np.pi*np.cumsum(720-900*z)/SR)*np.exp(-z*11);x=n*1.1+v*.7;put(t,x/abs(x).max()*g)
def inhale(t,d,g=.35):z=T(d);put(t,filt(filt(rng.normal(size=len(z)),2200),300,'high')*(z/d)**1.4*g)
def snore(t,g=.4):
    z=T(1.0);n=filt(rng.normal(size=len(z)),330)*(.5+.5*np.sin(2*np.pi*27*z))*np.sin(np.pi*z)**1.2;put(t,n/abs(n).max()*g,.2);z=T(.6);put(t+1.05,np.sin(2*np.pi*np.cumsum(620-250*z)/SR)*np.sin(np.pi*z/.6)*g*.13,.2)
b=np.concatenate([clip('4-223127-A-14',0,5,.10)]*6)[:N];put(0,b*env((0,.8),(14,.8),(14.3,.35),(17.1,.35),(17.3,.8),(24.4,.8),(25,.1),(27.4,0)))
# hatch
k=0
while k<1.32:put(k,step(.16+.1*k));k+=.085
for i in range(5):put(.15+i*.24,crack(.28+.05*i,3))
put(.3,clip('4-133047-A-5',1.05,2.0,.4,.6));peeps(.5,2,.13)
put(1.35,crack(1.,10));put(1.35,boom(.75));put(1.36,whoosh(.7,.35));meow(1.4,0,.45,1.3);cluck(1.42,2.35,2.92,.45)
put(1.68,clip('4-133047-A-5',1.05,2.15,.85,.52))                       # scary growl in the smoke
z=T(1.1);put(1.6,np.sin(2*np.pi*52*z)*np.sin(np.pi*z/1.1)*.35)
coo(2.85,430,680,.3,.34);coo(3.2,520,760,.4,.32);put(2.8,bell(84,.1));put(2.9,bell(88,.1));calm(3.55,.3,1.1,2.68,2.95);meow(3.6,1,.28,1.15)
for i in range(3):put(4.0+i*.17,pluck(81+i,.12,.07))
inhale(4.6,.45,.18);coo(4.65,400,470,.25,.18);inhale(5.1,.4,.25);coo(5.15,450,540,.25,.22);inhale(5.5,.52,.5);coo(5.55,500,760,.45,.3);meow(4.85,0,.35,1.3);cluck(5.0,.28,.76,.35)
sneeze(6.05);z=T(.5);put(6.12,np.sin(2*np.pi*np.cumsum(170+260*(z/.5)**2)/SR)*np.sin(np.pi*z/.5)*.4);bloop(6.55,360)
for i in range(4):bloop(6.3+i*.11,600+80*i,.12,.08)
meow(7.1,1,.3,.95);calm(7.3,.28,1,2.68,2.95);peeps(7.35,2,.2);bloop(7.95,240,.5,.22);peeps(8.15,3,.24,3300,.13);meow(8.3,2,.45,1.1)
# chase
for i in range(int(3.6/.14)):put(8.6+i*.14,step(.1),.2 if i%2 else -.2)
for j in(9.15,10.02,11.2):put(j,boing(1.2,.22),.1);put(j+.55,land(.25),.1)
bloop(10.28,300,.35,.2);meow(9.25,1,.45,1.15);cluck(8.8,3.45,4.2,.4);cluck(10.5,0,.76,.4);peeps(9.8,2,.16);peeps(11.0,2,.16);coo(9.6,500,700,.3,.25);coo(11.4,520,720,.3,.25);meow(11.3,0,.4,1.2)
inhale(12.2,.42,.45);coo(12.22,480,760,.4,.28);sneeze(12.65)
for i in range(22):bloop(12.72+i*.055+rng.uniform(0,.03),380+rng.uniform(0,500),.13,.09)
bloop(12.95,230,.45,.22);bloop(13.2,250,.45,.22);meow(13.05,3,.55,1.1);cluck(13.25,2.35,3.38,.55)
# sky: calm, music-box
for i,n in enumerate([76,79,84,83,79,76,77,81,84,88]):put(14.25+i*.29,bell(n,.085))
for t0,ch in[(14.25,(52,55,60)),(15.7,(53,57,60))]:
    for n in ch:put(t0,pluck(n,1.2,.09))
put(14.2,whoosh(2.6,.07));meow(14.7,0,.32,.95);peeps(15.2,2,.13);calm(15.5,.3,1.05);snore(15.0,.45);snore(16.15,.55)
# lonely
coo(17.35,560,470,.4,.24);coo(18.2,470,340,.5,.28);put(18.25,bell(74,.08));put(18.55,bell(70,.08));coo(18.95,480,860,.25,.36);put(18.97,pluck(88,.25,.13))
# rescue
z=T(.5);put(19.38,filt(filt(rng.normal(size=len(z)),1300),250,'high')*np.sin(np.pi*z/.5)*.5);put(19.4,np.sin(2*np.pi*np.cumsum(140+200*(z/.5)**2)/SR)*np.sin(np.pi*z/.5)*.35)
for h,g in((.85,.3),(1.45,.45),(1.95,.42)):
    z=T(.32);put(19.35+h,np.sin(2*np.pi*np.cumsum(150+420*(z/.32))/SR)*np.exp(-z*8)*g*1.4);put(19.35+h-.4,whoosh(.4,.18))
peeps(19.55,3,.2,3500,.1);meow(20.35,3,.5,1.25);cluck(20.95,2.35,2.92,.5);put(21.5,land(.35),.2);put(21.95,land(.32));popx(21.9,.55);peeps(20.8,2,.2);coo(21.3,520,800,.3,.3)
# hug
for i,n in enumerate([72,76,79,84,81,84,88]):put(22.35+i*.27,bell(n,.09))
for n in(48,55,60,64):put(22.35,pluck(n,1.3,.1))
z=T(1.9);put(22.5,filt(rng.normal(size=len(z)),420)*(.5+.45*np.sign(np.sin(2*np.pi*25*z)))*np.sin(np.pi*z/1.9)**.5*.36);coo(22.9,520,700,.45,.26);calm(23.3,.3);peeps(23.7,2,.14)
# shadow, snore, POP, fall
z=T(1.2);put(24.45,filt(rng.normal(size=len(z)),130)*np.sin(np.pi*z/1.2)*.55);snore(24.75,.75);meow(24.95,1,.35,.95)
popx(25.9,.95,True);popx(25.9,.6);put(26.3,pluck(84,.25,.14));put(26.3,pluck(85,.25,.14))
put(26.5,clip('5-233160-A-1',.3,1.5,.85,.8));z=T(.85);put(26.55,np.sin(2*np.pi*np.cumsum(1300-950*z/.85)/SR)*(z/.85)**.5*.12);put(26.55,whoosh(1.2,.4))
# light music
sc=[60,64,67,64,60,65,69,65,59,62,67,62,60,64,67,72]
for i in range(int(3.0/.19)):put(2.85+i*.19,pluck(sc[i%16]+12,.16,.045))
for i in range(int(3.5/.14)):
    put(8.62+i*.14,pluck(sc[i%16]+(12 if i%4==2 else 0),.16,.085))
    if i%4==0:put(8.62+i*.14,pluck(sc[i%16]-12,.3,.14))
save('a3.wav')
