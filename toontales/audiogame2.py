import os,json;D=json.load(open('ev.json'));os.environ['END']=str(D['END'])
from sfx import *
LV=D['LV']
def meow(t,k=0,g=.5,r=1.12,pan=0):
    c=[('2-110010-A-5',0,.56),('5-177614-A-5',.33,.72),('5-256452-A-5',0,.8)][k];put(t,clip(*c,g,r),pan)
def kick(g=.5):z=T(.22);return np.sin(2*np.pi*np.cumsum(48+110*np.exp(-z*38))/SR)*np.exp(-z*15)*g
def hat(g=.08):z=T(.05);x=filt(rng.normal(size=len(z)),7000,'high')*np.exp(-z*90);return x/abs(x).max()*g
def clap(g=.16):z=T(.12);x=filt(filt(rng.normal(size=len(z)),4000),900,'high')*np.exp(-z*38);return x/abs(x).max()*g
def bass(m,d,g=.2):z=T(d);f=440*2**((m-69)/12);x=filt(np.sign(np.sin(2*np.pi*f*z))*.6+np.sin(2*np.pi*f*z),520);return x/abs(x).max()*np.exp(-z*4)*g
roots=[33,33,36,31]
for i,L in enumerate(LV):
    # groove, faster and higher at each level
    b=[.25,.215,.18][i];t=L['t'];k=0
    while t<L['g']-.02:
        if k%4==0:put(t,kick(.42))
        if k%4==2:put(t,clap(.13))
        put(t,hat(.05+.03*(k%2)),.2 if k%2 else -.2)
        if k%2==0:put(t,bass(roots[(k//8)%4]+i*2,b*1.8,.17))
        if k%8 in(3,6):put(t,pluck(69+i*2+[0,3,7][k%3],.2,.07))
        t+=b;k+=1
    put(L['t'],bell(76+i*3,.13));put(L['t']+.09,bell(83+i*3,.13))
    put(L['cov'],whoosh(.32,.35));put(L['cov']+.3,land(.6));put(L['cov']+.3,step(.35))
    for q in range(L['q']):
        s=L['s']+q*(L['d']+.025);put(s,whoosh(max(L['d'],.16),.32),(-1)**q*.4);put(s+L['d'],step(.26),(-1)**q*.3)
    # heartbeat + ticking while guessing
    n=int((L['r']-L['g'])/.23)
    for q in range(n):put(L['g']+q*.23,pluck(84 if q%2 else 79,.07,.16));
    for q in range(int((L['r']-L['g'])/.46)):put(L['g']+q*.46,kick(.32))
    z=T(.45);r=filt(rng.normal(size=len(z)),1500)*(z/.45)**2;put(L['r']-.45,r/abs(r).max()*.25)
    put(L['r'],whoosh(.18,.3))
    for q,m in enumerate([72,76,79,84] if i<2 else [72,76,79,84,88,91]):put(L['r']+.05+q*.07,bell(m,.13));put(L['r']+.05+q*.07,pluck(m-12,.4,.1))
    put(L['r']+.02,clap(.25));meow(L['r']+.2,[1,0,2][i],.42,[1.15,1.1,1.0][i]);put(L['end']-.34,boing(1.2,.2))
save('agame2.wav',.04)
