import os;os.environ['END']='13.6'
from sfx import *
ST=[2.15,2.76,3.33,3.86,4.35,4.81,5.24,5.65,6.04,6.41];DU=[.58,.54,.5,.46,.43,.4,.38,.36,.34,.34];G0,R1,R2,R3=7.0,10.0,11.0,12.05
def meow(t,k=0,g=.5,r=1.12,pan=0):
    c=[('2-110010-A-5',0,.56),('5-177614-A-5',.33,.72),('5-256452-A-5',0,.8)][k];put(t,clip(*c,g,r),pan)
b=np.concatenate([clip('4-223127-A-14',0,5,.10)]*3)[:N];put(0,b*.7)
for i,n in enumerate([84,88,91]):put(.05+i*.09,bell(n,.09))
meow(.25,0,.5,1.15);put(.95,whoosh(.45,.35));put(1.4,land(.6));put(1.4,step(.4));put(1.42,boing(1,.12))
for i,(s,d) in enumerate(zip(ST,DU)):
    put(s,whoosh(d,.34),(-1)**i*.35);put(s+d-.02,step(.3),(-1)**i*.3);put(s,pluck(60+i*2,.22,.11))
sc=[57,60,64,60,58,62,65,62]
for i in range(int(4.9/.155)):put(2.0+i*.155,pluck(sc[i%8]+12*(i//8%2),.16,.075))
put(6.9,land(.2))
for k in range(12):put(G0+k*.25,pluck(76 if k%2 else 72,.08,.10 if k%4 else .2))
for k in range(3):put(G0+k,bell([72,72,72][k],.12));put(G0+k,step(.3))
meow(7.6,1,.25,.9)
z=T(.5);roll=filt(rng.normal(size=len(z)),900)*(.5+.5*np.sin(2*np.pi*24*z))*(z/.5)
for t0 in(9.55,10.6,11.55):put(t0,roll/abs(roll).max()*.22)
put(R1,whoosh(.2,.3));put(R1+.05,boing(1.4,.22))
for i in range(5):put(R1+.12+i*.15,peep(3100+rng.uniform(-150,350),.1,.24))
put(R2,whoosh(.2,.3));put(R2+.05,clip('4-232495-A-6',2.35,3.2,.75,1.15),-.4)
put(R3,whoosh(.2,.3))
for i,n in enumerate([72,76,79,84]):put(R3+.06+i*.085,bell(n,.14));put(R3+.06+i*.085,pluck(n-12,.5,.12))
for n in(60,64,67,72):put(R3+.42,pluck(n,1.0,.11))
meow(R3+.35,2,.5,1.15);put(R3+1.0,boing(1.3,.25));put(R3+1.42,land(.25))
save('agame1.wav',.05)
