import os;os.environ['END']='27.4'
from sfx import *
tt=np.arange(N)/SR
def env(*p):return np.interp(tt,[a for a,_ in p],[b for _,b in p])
def meow(t,k=0,g=.5,r=1.12,pan=.15):
    c=[('2-110010-A-5',0,.56),('5-177614-A-5',.33,.72),('5-256452-A-5',0,.8),('2-110011-A-5',0,1.0)][k];put(t,clip(*c,g,r),pan)
def cluck(t,a,b,g=.42,r=1,pan=-.25):put(t,clip('4-232495-A-6',a,b,g,r),pan)
def calm(t,g=.4,r=1,a=.05,b=.95,pan=-.25):put(t,clip('4-234879-A-6',a,b,g,r),pan)
def peeps(t0,n,g=.2,f=3100,gap=.17):
    for i in range(n):put(t0+i*gap,peep(f+rng.uniform(-150,350),.1,g),.1)
# ambience (real birds / real fire)
b=np.concatenate([clip('4-223127-A-14',0,5,.10)]*6)[:N];put(0,b*env((0,.4),(5,.4),(5.5,.15),(9,.3),(11.9,.3),(13,.0),(17.6,0),(18.4,.8),(19.5,1),(22.5,1),(22.62,0)))
f=filt(np.concatenate([clip('4-181563-A-12',0,5,.26)]*6)[:N],3500);put(0,f*env((0,0),(5,0),(5.6,1),(9.4,1),(10,.35),(13,.5),(17,.4),(19.4,.2),(19.6,0)))
for i in range(26):
    t=T(.12);put(5.8+rng.uniform(0,9),np.sin(2*np.pi*np.cumsum(120+rng.uniform(150,350)*t/.12)/SR)*np.sin(np.pi*t/.12)*.08,rng.uniform(-.6,.6))
# giant steps
for k in range(13):put(k*.52+.01,boom(.62 if k<11 else .75))
r=clip('5-233160-A-1',.3,1.9,1,.6);put(.12,r*.62)                        # giant crow
for k in range(int(9.7/.126)):put(k*.126,step(.07),.2 if k%2 else -.2)
meow(.55,3,.5,1.25);cluck(1.3,2.35,2.92,.5);peeps(1.9,3,.2);cluck(2.5,3.45,4.2);meow(3.3,1,.5,1.2);peeps(3.9,2,.2);cluck(4.3,0,.76);meow(5.2,0,.5,1.3)
cluck(5.7,1.05,1.46);cluck(6.2,4.2,4.95)
# bridge collapse: exact plank times
x=6.55;i=0
while x<24:
    if not(14.0<x<16.6):
        d=(x+20)/4.85+.33
        if i%2==0 or x>18:put(d,crack(.34,5),rng.uniform(-.4,.4))
        q=T(.2);put(d,filt(rng.normal(size=len(q)),420)*np.exp(-q*22)*.35);
        if i%3==0:z=T(.35);put(d+.5,filt(rng.normal(size=len(z)),1200)*np.sin(np.pi*z/.35)**2*.22)
    x+=1;i+=1
put(6.95,boing(1.3,.25));put(7.13,boing(1.2,.18),-.3);put(7.15,whoosh(.8,.2));peeps(7.25,4,.24,3400,.14)
z=T(.85);put(7.15,np.sin(2*np.pi*np.cumsum(1500-900*z/.85)/SR)*np.sin(np.pi*z/.85)*.06)    # falling whistle
put(8.05,land(.4));put(8.07,boing(.6,.15));peeps(8.2,1,.24)
cluck(8.42,2.35,3.38,.75);[put(8.45+k*.09,whoosh(.1,.25),-.3) for k in range(6)]
put(9.62,whoosh(.25,.2))
# relief / where is the chick
for k in range(5):put(9.85+k*.22,whoosh(.17,.08))
for k in range(3):put(10.62+k*.18,step(.12),.2)
put(10.97,pluck(84,.25,.13));put(10.97,pluck(85,.25,.13));calm(11.2,.45,1.1,2.68,2.95);meow(11.45,2,.7,1.05);cluck(11.5,2.35,2.92,.55)
# the giant leans in: silence, breath
z=T(1.2);put(12.1,filt(rng.normal(size=len(z)),130)*np.sin(np.pi*z/1.2)*.6);put(13.35,boom(.45))
for t0 in(13.55,14.35):z=T(.7);put(t0,filt(filt(rng.normal(size=len(z)),700),120,'high')*np.sin(np.pi*z/.7)**1.5*.32)
put(13.7,clip('4-200330-A-6',0,1.0,.45,.42))                             # deep cluck
for k in range(10):put(13.6+k*.19,pluck(33 if k%2 else 32,.25,.12))
for t0 in(15.05,15.25):put(t0,peep(2700,.07,.07))
put(15.5,peep(3300,.2,.5));put(15.74,peep(3700,.22,.5))                  # the brave PEEP
put(16.25,pluck(88,.15,.08));put(16.53,pluck(91,.15,.08))
z=T(.45);put(16.96,filt(filt(rng.normal(size=len(z)),1500),200,'high')*(z/.45)**1.5*.5)  # huge inhale...
put(17.48,peep(2500,.15,.38))                                            # ...tiny peep
for i,n in enumerate([72,76,79,84]):put(17.75+i*.09,bell(n,.09))
calm(18.35,.4);meow(18.55,1,.4,1.0);put(19.1,boing(1.3,.18));meow(19.12,0,.5,1.25);cluck(19.2,.28,.76,.4);peeps(18.9,2,.12)
# family
for i,n in enumerate([72,79,76,84,81,79,77,81,84,83,79,84]):put(19.55+i*.25,bell(n,.08))
for t0,ch in[(19.55,(48,55,60)),(20.55,(53,57,60)),(21.55,(48,55,64))]:
    for n in ch:put(t0,pluck(n,1.0,.1))
z=T(2.8);put(19.6,filt(rng.normal(size=len(z)),420)*(.5+.45*np.sign(np.sin(2*np.pi*25*z)))*np.sin(np.pi*z/2.8)**.5*.36)
put(19.9,clip('4-200330-A-6',0,1.9,.4,.6));calm(21.0,.35);peeps(20.5,3,.14);peeps(21.7,2,.14)
# night: crickets, egg, growl
e=env((22.6,0),(22.75,1),(25,1),(25.1,.25),(27.4,.25))*(tt>22.6);cr=np.sin(2*np.pi*4300*tt)*(np.sin(2*np.pi*27*tt)>0)*((tt%.62)<.26);put(0,cr*e*.028)
for a,b in((23.45,23.85),(24.15,24.95)):
    k=a
    while k<b:put(k,step(.2));k+=.075
for k in range(4):put(24.2+k*.18,crack(.4,3))
put(25.05,crack(.9,9));put(25.05,boom(.5))
z=T(2.4);put(25.0,(np.sin(2*np.pi*55*z)+.6*np.sin(2*np.pi*58.3*z)+.4*np.sin(2*np.pi*77.8*z))*np.sin(np.pi*z/2.4)*.2)
put(25.55,clip('4-133047-A-5',1.05,2.15,.7,.55));put(26.2,pluck(45,.8,.18));put(26.2,pluck(51,.8,.18))
# chase music
sc=[57,64,60,64,57,65,62,65,55,62,59,62,57,64,60,64]
for i in range(int(9.6/.13)):
    if 7.15<i*.13<8.1:continue
    put(i*.13,pluck(sc[i%16]+12*(i//16%2),.16,.085))
    if i%4==0:put(i*.13,pluck(sc[i%16]-12,.3,.15))
save('a2.wav')
