"""WHO STOLE THE EGGS? uzun multfilm ovozi. Vaqtlar epmovie1.js dagi sahnalar bilan bir xil."""
import os;os.environ['END']='137.5'
from sfx import *
TT=[0,5.2,8.4,21.5,34,50,65,82,97,117,128,137.5];B=0
def sc(i):
    global B;B=TT[i]
VO=np.zeros_like(mix);LG=[];VG=dict(rac=1.75,chirp=1.7,honk=1.5,snore=1.4,coo=1.15,meow=1.15,calm=1.15,cluck=1.12,crow=1)
def p(t,x,pan=0):  # hayvon ovozlari alohida yo'lda, ular chiqqanda qolgani pasayadi
    c=__import__('sys')._getframe(1).f_code.co_name
    if c not in VG:return put(B+t,x,pan)
    i=int((B+t)*SR);y=x[:max(0,len(mix)-i)]*VG[c]*(1.3 if TT[9]<=B+t<TT[10] else 1);VO[i:i+len(y),0]+=y*min(1,1-pan);VO[i:i+len(y),1]+=y*min(1,1+pan);LG.append((c,B+t,len(y)))
# ---- haqiqiy yozuvlar
MW=[('2-110010-A-5',0,.56),('5-177614-A-5',.33,.72),('5-256452-A-5',0,.8),('2-110011-A-5',0,1.0),('4-120160-A-5',0,.85),('4-120160-A-5',1.45,2.0)]
def meow(t,k=0,g=.5,r=1.12,pan=0):p(t,clip(*MW[k],g,r),pan)
def cluck(t,a,b,g=.42,r=1,pan=0):p(t,clip('4-232495-A-6',a,b,g,r),pan)
def calm(t,g=.35,r=1,a=.05,b=.95,pan=0):p(t,clip('4-234879-A-6',a,b,g,r),pan)
def scream(t,g=.9,pan=0):cluck(t,2.35,3.38,g,1,pan)
CH=[(.52,.82),(1.18,1.5),(4.32,4.62),(3.18,3.4)]
def chirp(t,k=0,g=.3,r=1.25,pan=0):p(t,clip('3-181132-A-14',*CH[k%4],g,r),pan)
def peeps(t0,n,g=.17,f=3100,gap=.17,pan=.2):
    for i in range(n):p(t0+i*gap,peep(f+rng.uniform(-150,350),.1,g),pan)
    chirp(t0,int(rng.integers(4)),g*1.3,1.3,pan)
def trem(x,f=17,d=.85):z=np.arange(len(x))/SR;return x*(1-d+d*(np.sin(2*np.pi*f*z)>-.2))
def rac(t,g=.4,r=1.7,n=.9,pan=0,k=0):  # yenot: chiyillash
    a=[1.5,0.55,.35][k%3];p(t,trem(clip('1-260640-B-2' if k%3<2 else '1-260640-A-2',a if k%3!=1 else 2.0,(a if k%3!=1 else 2.0)+n,g,r)),pan)
def coo(t,f0=420,f1=620,d=.35,g=.28,pan=.2):  # ajdarcha
    z=T(d);f=(f0+(f1-f0)*np.sin(np.pi*z/d*.8))*(1+.03*np.sin(2*np.pi*22*z));q=2*np.pi*np.cumsum(f)/SR
    p(t,(np.sin(q)+.45*np.sin(2*q)+.2*np.sin(3*q))*np.sin(np.pi*z/d)**.6*g,pan);p(t,clip('1-260640-A-2',.62,.62+d*.75,g*.55,.75),pan)
def honk(t,g=.35,r=.78,k=0,pan=0):p(t,clip('4-138344-A-9',*[(.12,.5),(1.35,1.72),(1.98,2.35)][k%3],g,r),pan)  # pingvin
def crow(t,g=.6,r=.85):p(t,clip('5-233160-A-1',.3,1.6,g,r))
def snore(t,g=.3,r=1.1,pan=0):p(t,clip('3-151557-A-28',2.0,3.1,g,r),pan)
def amb(f,t,d,g,r=1,fi=.4,fo=.4,a=0,b=5):
    x=clip(f,a,b,1,r);k=int(.3*SR);o=x
    while len(o)<d*SR:
        y=x.copy();y[:k]*=np.linspace(0,1,k);o=o.copy();o[-k:]*=np.linspace(1,0,k);n=np.zeros(len(o)+len(y)-k);n[:len(o)]=o;n[len(o)-k:]+=y;o=n
    o=o[:int(d*SR)].copy();i=int(fi*SR);j=int(fo*SR);o[:i]*=np.linspace(0,1,i);o[-j:]*=np.linspace(1,0,j);p(t,o*g)
# ---- effektlar
def nz(d,lo=None,hi=None):
    x=rng.normal(size=int(d*SR))
    if lo:x=filt(x,lo)
    if hi:x=filt(x,hi,'high')
    return x/abs(x).max()
def splash(t,g=.8,pan=0):
    p(t,clip('3-164593-A-15',.08,.75,g,.9),pan);p(t+.03,clip('3-164594-A-15',.2,.6,g*.6,.8),pan);z=T(.75);p(t,nz(.75,5200,350)*np.exp(-z*6)*np.minimum(1,z/.015)*g*.7,pan);y=T(.25);p(t,np.sin(2*np.pi*np.cumsum(190-420*y)/SR)*np.exp(-y*12)*g*.6,pan)
def snap(t,g=.9):
    p(t,crack(g,10));p(t,land(g*.7))
    for i in range(7):p(t+.05+i*.06+rng.uniform(0,.03),crack(g*.5,4),rng.uniform(-.5,.5));p(t+.08+i*.07,step(.3))
def steps(t,n,gap,g=.2,pan=0,dp=0):
    for i in range(n):p(t+i*gap,step(g),pan+dp*i/n)
def wood(t,n,gap,g=.3):
    for i in range(n):p(t+i*gap,clip('1-223162-A-25',0,.25,g,1+.06*(-1)**i),(-1)**i*.2)
def tone(t,f0,f1,d,g,pw=1):z=T(d);p(t,np.sin(2*np.pi*np.cumsum(f0+(f1-f0)*(z/d)**pw)/SR)*np.sin(np.pi*z/d)**.5*g)
def pop(t,g=.4,f=700):z=T(.08);p(t,np.sin(2*np.pi*np.cumsum(f+1400*z/.08)/SR)*np.exp(-z*40)*g+nz(.08,5000)*np.exp(-z*90)*g*.6)
def riser(t,d,g=.35):z=T(d);p(t,nz(d,2200,200)*(z/d)**2*g)
def gliss(t,ns,gap=.05,g=.12):
    for i,n in enumerate(ns):p(t+i*gap,bell(n,g),-.4+.8*i/len(ns))
def chord(t,ns,d=1.0,g=.1):
    for n in ns:p(t,pluck(n,d,g))
def pad(t,ns,d,g=.05):
    z=T(d);x=sum(np.sin(2*np.pi*440*2**((n-69)/12)*z*(1+k*.0015))+.3*np.sin(4*np.pi*440*2**((n-69)/12)*z) for k,n in enumerate(ns));p(t,x*np.minimum(1,z/.6)*np.minimum(1,(d-z)/.8)*g)
def drum(t,g=.35):z=T(.18);p(t,np.sin(2*np.pi*np.cumsum(55+110*np.exp(-z*40))/SR)*np.exp(-z*16)*g)
def hat_(t,g=.09):z=T(.04);p(t,nz(.04,None,5000)*np.exp(-z*110)*g,.2)
def clap_(t,g=.2):z=T(.12);p(t,nz(.12,3500,700)*np.exp(-z*32)*g)
def seq(t,ns,gap,g=.09,d=.25,fn=pluck):
    for i,n in enumerate(ns):
        if n:p(t+i*gap,fn(n,d,g) if fn is pluck else fn(n,g))
def heart(t,g=.5):drum(t,g);drum(t+.18,g*.7)
def slide(t,d,g=.25):p(t,nz(d,4000,900)*np.sin(np.pi*T(d)/d)**.4*g)

# 0 ---- ilgak: ko'prik qulayapti
sc(0);amb('5-208810-A-11',0,5.2,.10,1,.01,.3)
snap(0,1.);p(0,boom(.55));scream(.12,.85,.1)
for i in range(11):p((i*1.145+6.8)/5.3-.95 if 0 else .15+i*.22,crack(.5,6),rng.uniform(-.4,.4));p(.2+i*.22,clip('1-223162-A-25',0,.25,.35,.7+.05*(i%3)),rng.uniform(-.4,.4))
steps(.05,17,.157,.22);meow(.75,3,.55,1.25,-.2);rac(1.15,.4,1.7,.8,.2);coo(1.5,700,480,.4,.26);peeps(.5,3,.16,2900,.12);cluck(1.85,3.45,4.2,.5)
b=.1465
for i in range(18):
    p(i*b,pluck([45,45,57,45,48,45,56,45][i%8],.16,.13));
    if i%2==0:drum(i*b,.3)
    if i%2:hat_(i*b,.1)
pop(2.02,.5);p(2.05,boing(1.4,.35));tone(2.1,500,1500,.55,.13)
tone(2.72,900,160,.5,.22);p(2.75,boom(.5));p(2.78,whoosh(.7,.35))
for i in range(4):heart(3.05+i*.52,.5)
tone(3.0,1700,1100,2.1,.05);p(3.2,clip(*MW[3],.4,.62),-.2);riser(4.2,1.0,.45)
# 1 ---- sarlavha, tun
sc(1);p(0,boom(.5));amb('3-129678-A-13',0,16.3,.075,1,.2,.6);gliss(.12,[72,76,79,84],.07,.13);p(.15,land(.5));gliss(.7,[84,88],.08,.09);snore(.9,.22,1.2,-.3);p(1.25,boing(1,.18),.4);snore(2.3,.2,1.2,-.3);p(2.85,boing(-.4,.14),.4)
seq(1.3,[52,0,55,0,57,56,55,0],.2,.11)
# 2 ---- o'g'irlik
sc(2)
sn=[45,0,52,51,45,0,48,49,45,0,52,51,57,56,52,48]
for bar in range(4):
    if bar!=1:seq(.05+bar*3.2,sn,.2,.12)
steps(.1,7,.349,.16,.5,-.5);rac(1.0,.13,1.9,.35,.4)
p(2.62,boing(1.2,.2));calm(2.75,.4,.9,.05,.6);p(2.78,pluck(83,.4,.12));p(2.8,pluck(84,.4,.12));tone(3.0,1250,1290,1.2,.028);p(4.28,pluck(60,.2,.12));snore(4.45,.2,1.2,-.3)
for i in range(4):
    s=4.6+.9*i;p(s,boing(1,.13),.2-.15*i);p(s+.24,whoosh(.25,.22));gliss(s+.27,[79+2*i,84+2*i],.07,.12);p(s+.45,pluck(55-i,.2,.1));p(s+.74,land(.4),.2-.15*i)
snore(6.4,.18,1.2,-.3)
for i in range(9):p(8.75+i*.19,pluck(86+(i%3),.1,.06));p(8.75+i*.19,nz(.07,None,3000)*np.exp(-T(.07)*40)*.06)
cluck(8.9,.28,.76,.3,1.25);cluck(9.5,.28,.76,.32,1.35);tone(8.65,300,520,.4,.09);p(9.9,whoosh(.35,.25));gliss(9.95,[86,91],.08,.13);tone(10.45,520,260,.3,.1);p(10.68,land(.4));snore(10.85,.2,1.2,-.3)
p(11.05,nz(.38,None,3500)*np.sin(np.pi*T(.38)/.38)*.11);p(11.48,bell(96,.17));rac(11.85,.3,1.9,.5,.2);p(11.9,whoosh(.5,.4),.3);steps(11.95,10,.105,.2,.1,.8);gliss(11.95,[84,88,91,96,100,96,91,88],.12,.07)
# 3 ---- tong
sc(3);amb('4-223127-A-14',0,12.5,.12,1,.2,.4);p(.0,boom(.25));crow(.2,.95,.62);crow(.22,.35,.9)
calm(1.85,.35,1);meow(2.2,0,.25,.95,.3)
seq(1.8,[72,0,76,79,0,76,72,0],.16,.09);p(2.7,boing(.8,.16));cluck(2.75,.28,.76,.3,.95);p(3.1,pluck(64,.2,.13));p(3.28,pluck(63,.25,.13));riser(3.3,.25,.4)
p(3.55,boom(.6));scream(3.55,1.,0);scream(4.35,.8,.05);cluck(3.6,3.45,4.2,.6,1.15);meow(3.72,3,.65,1.3,.4);coo(3.75,800,560,.4,.34,-.4);peeps(3.8,5,.2,3400,.1,-.4);p(3.55,clip('4-200330-A-6',0,1.6,.4,1.1))
for i in range(6):p(3.6+i*.22,whoosh(.16,.18),(-1)**i*.4)
p(4.18,land(.55),.4);p(4.22,land(.5),-.4);p(4.6,land(.6));p(4.62,boing(.6,.2))
tone(5.65,1500,500,.33,.14);p(6.0,land(.4));pop(6.0,.4,500);gliss(6.05,[76,83],.09,.14);meow(6.12,0,.4,1.0)
p(6.32,whoosh(.3,.3));p(6.5,bell(91,.14));tone(6.95,900,1150,.14,.1);tone(7.25,1150,900,.14,.1);cluck(7.3,.28,.76,.25,1,-.3);coo(7.65,460,640,.3,.2,.4)
det=[45,0,48,0,50,51,50,48,45,0,43,45,0,0,45,0]
seq(5.9,det,.17,.15,.3);[hat_(5.9+i*.17,.06) for i in range(1,40,2)]
gliss(8.45,[88,91,95,98,100,103],.11,.09);seq(8.62,det,.17,.15,.3);meow(9.2,1,.5,1.2);p(9.22,bell(88,.16));p(9.32,bell(93,.16))
steps(9.8,18,.15,.2,-.2,.6);cluck(10.3,3.45,4.2,.35);peeps(11.0,4,.15,3100,.14);coo(11.4,520,720,.3,.2,.1);seq(11.34,[57,60,62,63,64,67,69],.1,.13)
# 4 ---- ko'priklar
sc(4);amb('5-208810-A-11',0,16,.12,1,.2,.4)
rac(.05,.42,1.75,.8,0);p(.9,whoosh(.3,.3));steps(.95,9,.17,.2);pop(.62,.3);[p(.9+i*.12+.1,bell(72+4*i,.15)) for i in range(3)]
for i in range(30):p(.6+i*.155,pluck([57,60,64,60,58,62,65,62][i%8],.15,.07))
for i in range(3):p(2.6+i*.8,pluck(72,.25,.2));p(2.6+i*.8,bell(84,.13));p(2.6+i*.8,step(.3))
p(5.0,bell(91,.18));p(5.0,pluck(79,.4,.18));meow(2.0,0,.3,1.05,-.3);cluck(3.0,.28,.76,.25);coo(3.8,460,640,.3,.18,.3)
wood(5.25,8,.18,.35);seq(5.2,[72,74,76,77,79,81,83,84],.18,.12);meow(5.9,0,.35,1.1)
for i in range(5):p(6.7+i*.1,crack(.22+.08*i,2))
p(6.62,pluck(60,.2,.13));meow(6.85,1,.45,.95);snap(7.2,1.);meow(7.28,3,.8,1.25);tone(7.3,1100,300,.5,.13);splash(7.8,.95);seq(7.95,[64,63,62,61],.14,.15)
calm(8.1,.3);slide(8.5,1.5,.28);seq(8.5,[74,76,78,79,81,83,85],.21,.1);cluck(9.0,3.45,4.2,.4)
for i in range(4):p(10.0+i*.09,crack(.25+.1*i,3));y=T(.4);p(10.0+i*.09,np.sin(2*np.pi*(1900+i*240)*y)*np.exp(-y*16)*.1)
snap(10.4,.9);y=T(.7);p(10.4,(np.sin(2*np.pi*2100*y)+.6*np.sin(2*np.pi*2950*y))*np.exp(-y*9)*.2);scream(10.45,.85);splash(11.0,.9);meow(11.05,5,.3,1.2,-.3)
for k in range(3):
    for j,h in enumerate((.32,1.12,1.92,2.72)):
        t0=11.4+h+k*.42;y=T(.2);p(t0,np.sin(2*np.pi*np.cumsum(170+90*k+330*(y/.2)**2)/SR)*np.sin(np.pi*y/.2)*.3,.3-.3*k);p(t0,nz(.05,None,4000)*np.exp(-T(.05)*80)*.08)
coo(11.45,520,760,.4,.28);meow(12.3,0,.4,1.15);cluck(13.0,.28,.76,.35,1.1);peeps(12.0,4,.17,3200,.15);peeps(14.2,4,.17,3300,.13)
seq(11.4,[60,64,67,72,71,67,64,67,65,69,72,77,76,72,79,84]*2,.143,.11);[drum(11.4+i*.286,.25) for i in range(16)];gliss(15.0,[79,84,88,91],.07,.12)
# 5 ---- bolg'alar
sc(5);amb('5-221567-A-22',0,15,.10,.9,.1,.4,0,2.0)
lp=[60,64,67,72,71,67,64,67,65,69,72,77,76,72,69,72];b=.1335
steps(0,15,.157,.22);rac(.5,.35,1.8,.6)
for i in range(int(2.3/b)):p(i*b,pluck(lp[i%16]-3,.16,.08))
p(2.4,boing(1,.16));rac(2.55,.32,1.6,.7,.1);riser(2.75,.35,.3);p(3.2,clip('1-223162-A-25',0,.25,.8,.8));p(3.22,land(.7));p(3.24,bell(60,.2));tone(3.3,120,520,.8,.2,2);p(3.72,bell(96,.16))
for i in range(int(10.9/b)):
    t0=4.05+i*b;p(t0,pluck(lp[i%16]+(12 if (i//16)%2 else 0),.16,.075))
    if i%4==0:p(t0,pluck([36,41,43,36][(i//16)%4]+12,.3,.17));drum(t0,.28)
    if i%4==2:clap_(t0,.12)
    if i%2:hat_(t0,.07)
for k in range(1,17):p(3.4+k*.683-.22,whoosh(.44,.32 if k<9 else .12),(-1)**k*.5)
steps(4.1,60,.165,.13);meow(4.6,0,.35,1.15,-.2);cluck(5.2,3.45,4.2,.4);coo(5.7,560,760,.3,.22)
slide(6.4,.9,.3);meow(6.45,5,.45,1.2);p(7.0,land(1.));p(7.0,boom(.65));p(7.02,crack(.5,5));p(7.04,boing(1.5,.32));scream(7.08,1.,.1);tone(7.15,700,1700,.8,.12);tone(7.9,1700,500,.75,.12);p(7.1,whoosh(1.4,.35));pop(6.76,.3,600)
p(8.7,land(1.));p(8.7,boing(.8,.32));p(8.7,boom(.3));cluck(8.95,3.45,4.2,.6);cluck(9.75,2.35,3.2,.5,.95)
for i in range(16):p(8.45+i*.125,nz(.09,3500,900)*np.exp(-T(.09)*30)*.2,(-1)**i*.2)
rac(8.55,.45,1.9,.9,.1);rac(9.5,.4,1.8,.8,.1,2)
for i in range(6):p(9.25+i*.36,whoosh(.3,.16),(-1)**i*.6)
coo(9.4,520,860,.6,.26,-.3);slide(10.45,3.6,.26);p(10.4,whoosh(.4,.4));p(10.9,boing(1.1,.25));cluck(10.95,2.35,2.95,.5,1.15);p(11.68,land(.5));meow(12.6,0,.35,1.1);cluck(13.2,3.45,4.2,.35);peeps(13.6,4,.15)
amb('5-221567-A-22',6.95,2.2,.3,1,.05,.8,0,2.4);amb('5-221567-A-22',10.8,2.4,.25,1,.1,1.,0,2.4)
# 6 ---- muzlik
sc(6);amb('3-117504-A-16',0,17,.13,1,.3,.5);amb('5-208810-A-11',0,9.5,.07,1,.2,1.2)
il=[69,72,76,81,80,76,72,76,74,77,81,86,84,81,77,74]
for i in range(int(7.7/.13)):
    p(i*.13,pluck(il[i%16],.16,.075))
    if i%4==0:p(i*.13,pluck([45,50,52,45][(i//16)%4],.3,.16));drum(i*.13,.24)
    if i%4==2:p(i*.13,bell(il[i%16]+12,.05));hat_(i*.13,.07)
slide(0,7.9,.2);honk(.5,.4,.78,0,.4);honk(1.5,.35,.85,1,.4);honk(2.4,.4,.8,2,.3);peeps(1.8,3,.13,2700,.13,.4)
for i in range(8):p(.45+i*.97,land(.3));p(.47+i*.97,splash_:=nz(.3,5000,800)*np.exp(-T(.3)*12)*.18,.2)
rac(.9,.35,1.8,.6,.2);cluck(1.2,3.45,4.2,.35);coo(2.9,500,820,.5,.24)
pop(4.0,.4);p(4.02,boing(1.2,.26));rac(4.1,.45,2.0,.7,.3,1);meow(4.3,1,.5,1.25)
for h in(4.63,4.95):p(h,pluck(88,.2,.14));p(h,boing(1,.12))
p(5.1,boing(1.5,.3));gliss(5.12,[76,81,88],.06,.14);meow(5.35,2,.45,1.15)
for i in range(10):tone(5.4+i*.25,620+80*(-1)**i,700-80*(-1)**i,.2,.07)
p(7.88,boing(1.8,.35));riser(7.5,.4,.3);tone(8.0,700,1500,.65,.13);tone(8.65,1500,800,.65,.12);p(8.0,whoosh(1.3,.3));scream(8.05,.5,-.3);meow(8.3,3,.5,1.2,-.3)
[heart(8.25+i*.42,.35) for i in range(3)]
p(9.33,land(.3));p(9.33,pluck(60,.6,.16));gliss(9.4,[72,79,84],.1,.12)
pad(9.7,[57,60,64,69],4.0,.022);pad(13.0,[53,57,60,65],4.0,.022)
for t0,n in((10.1,76),(10.6,79),(11.1,84),(11.9,83),(12.4,79),(12.9,76)):p(t0,bell(n,.12));p(t0,pluck(n-12,.8,.08))
rac(11.0,.22,1.35,.7,.1);rac(12.65,.2,1.25,.7,.1)
p(13.5,pluck(64,.2,.16));p(13.62,pluck(71,.3,.16));meow(13.55,2,.4,1.25,-.3);cluck(14.2,.28,.76,.25,.9,-.4);chirp(14.6,1,.25)
for i in range(11):p(15.35+i*.14,nz(.1,2600,500)*np.exp(-T(.1)*26)*.28,.1+.05*i)
# 7 ---- daraxt uy, yomg'ir, xotira
sc(7);amb('1-29561-A-10',0,15,.2,1,.4,.5);p(.15,clip('4-156993-A-19',.85,3.0,.6,.9))
steps(0,11,.16,.2,.6,-.6);p(.95,clip('1-51805-A-33',.85,1.5,.5,1.1));p(2.28,land(.6));p(2.28,clip('1-223162-A-25',0,.25,.7,.8));p(2.45,pluck(79,.2,.12));p(2.47,bell(88,.08))
seq(2.5,[45,0,48,0,50,51,50,0,45,0,48,0],.2,.12);steps(2.5,9,.27,.14,.6,-.4);meow(5.35,0,.22,.95,-.2);peeps(5.8,2,.1,2900);gliss(6.25,[60,64,67,72,76,79,84,88],.05,.09)
seq(6.8,[76,79,84,83,79,76,74,76,72,74,76,79,77,76,74,72,71,72],.34,.13,fn=bell);pad(6.7,[48,55,60,64],3.2,.02);pad(9.6,[45,52,57,60],3.6,.02)
for i in range(26):p(6.7+i*.115,pluck(92+(i%2),.06,.03),(-1)**i*.3)
peeps(7.2,2,.1,2500,.25);peeps(8.6,2,.1,2500,.25);rac(8.0,.2,1.3,.6,.2);steps(7.0,4,.3,.14,.4);p(9.05,whoosh(.4,.25))
for i in range(12):p(9.6+i*.09,pop_:=np.sin(2*np.pi*(900+300*(i%3))*T(.05))*np.exp(-T(.05)*70)*.14,rng.uniform(-.3,.3))
p(10.55,clip('3-117504-A-16',0,1.6,.45,1.5));p(10.6,whoosh(.7,.4),.4);[p(11.2+i*.25,boing(.7,.1)) for i in range(4)];rac(12.0,.2,1.25,.7,.2)
pad(12.8,[53,57,60,65],2.4,.024);cluck(13.4,.28,.76,.25,.8);meow(14.0,2,.25,.95,-.3);p(13.1,pluck(69,1.,.12));p(13.6,pluck(67,1.,.12));p(14.1,pluck(65,1.2,.12))
# 8 ---- uy ichi: allalash, jo'jalar
sc(8);amb('4-181563-A-12',0,20,.13,1,.4,.6);amb('1-29561-A-10',0,20,.035,1,.4,.6)
for i in range(5):p(.45+i*.5,nz(.3,1800,200)*np.sin(np.pi*T(.3)/.3)*.13,-.3+.1*i);p(.7+i*.5,land(.13))
lull=[(0.3,67),(.9,64),(1.5,67),(2.1,64),(2.7,69),(3.3,67),(3.9,64),(4.5,60)]
for t0,n in lull:p(t0,bell(n+12,.11));p(t0,pluck(n,.7,.07))
pad(.2,[48,52,55],2.6,.022);pad(2.8,[53,57,60],2.6,.022)
for t0,f0 in((1.0,340),(2.2,390),(3.4,350)):z=T(.8);p(t0,np.sin(2*np.pi*f0*z+4*np.sin(2*np.pi*5*z)*.3)*np.sin(np.pi*z/.8)*.08);
rac(1.1,.14,1.15,.8,.2);rac(3.6,.14,1.1,.8,.2)
p(5.4,clip('1-223162-A-25',0,.25,1.,.7));p(5.42,land(.9));p(5.42,boom(.4));p(5.45,clip('1-51805-A-33',.85,1.4,.4,1.4),.5);scream(5.65,.8,.4);rac(5.75,.45,1.9,.7,.1,1);meow(6.4,1,.4,1.0,.5);cluck(6.75,3.45,4.2,.5,.95,.4);cluck(7.6,2.35,3.2,.45,.9,.4);steps(7.0,8,.22,.2,.6,-.3)
[heart(6.0+i*.62,.35) for i in range(5)];rac(7.9,.3,1.5,.7,.1)
for i in range(9):p(8.9+i*.1,crack(.2+.05*i,3),rng.uniform(-.3,0))
for i in range(5):
    h=9.8+.42*i;p(h,crack(.5,6),-.3+.08*i);pop(h,.4,800+60*i);p(h+.05,bell([72,76,79,84,88][i],.16));p(h+.12,peep(3000+130*i,.13,.32),-.3+.08*i);chirp(h+.28,i,.3,1.2+.04*i,-.3+.08*i)
gliss(12.0,[84,88,91,96],.07,.11);cluck(10.7,.28,.76,.3,.85,.3);meow(11.6,2,.35,1.1,.5)
for i in range(9):p(12.3+i*.33+rng.uniform(0,.1),peep(2950+rng.uniform(0,500),.1,.14),rng.uniform(-.4,.2))
peeps(12.4,2,.16,3100,.17,-.2)
for i in range(5):p(13.0+i*.22,boing(1.1,.13),-.2+.1*i);p(13.72+i*.22,land(.2))
rac(14.5,.2,1.2,.7,.1);p(12.6,whoosh(.3,.15),.5)
for t0,ch in((12.9,(48,55,60,64)),(14.4,(45,52,57,60)),(15.9,(53,57,60,65)),(17.4,(55,59,62,67)),(18.8,(48,55,60,64))):pad(t0-.1,ch,1.9,.024);chord(t0,ch,1.4,.07)
for t0,n in((12.9,79),(13.4,76),(13.9,79),(14.4,84),(15.1,83),(15.9,81),(16.4,79),(16.9,77),(17.4,79),(18.0,83),(18.8,84)):p(t0,bell(n,.12))
calm(15.5,.35,.95,pan=.2);rac(16.3,.18,1.15,.8);meow(17.0,0,.3,.95,.5);coo(17.7,480,640,.4,.18,.6);peeps(18.0,4,.14,3000,.17)
for i in range(6):p(15.9+i*.4,pluck(88+[0,3,7,12,7,3][i],.3,.05))
# 9 ---- bayram
sc(9);b=np.pi/7.33;o=b*np.ceil(117/b)-117;amb('4-223127-A-14',0,11,.06)
tune=[72,72,79,76,72,76,79,84,77,77,81,84,83,79,74,79];bs=[36,43,41,43]
for i in range(int((11-o)/b)):
    t0=o+i*b;drum(t0,.42);
    if i%2:clap_(t0,.25)
    hat_(t0+b/2,.12);p(t0,pluck(tune[i%16],.3,.17));p(t0+b/2,pluck(tune[i%16]+(4 if i%2 else 7)-12,.2,.09));p(t0,pluck(bs[(i//4)%4]+12,.35,.2));p(t0+b/2,pluck(bs[(i//4)%4]+19,.2,.1))
    if (i//8)%2:p(t0,bell(tune[i%16]+12,.07))
p(0,whoosh(.4,.3));gliss(0,[72,76,79,84,88],.05,.15)
for t0,f in((o+b*2,lambda t:meow(t,0,.45,1.15,-.4)),(o+b*4,lambda t:cluck(t,.28,.76,.4,1.1,-.2)),(o+b*6,lambda t:rac(t,.35,1.8,.5,.1)),(o+b*8,lambda t:coo(t,520,760,.3,.28,.3)),(o+b*10,lambda t:honk(t,.45,.85,0,.5)),(o+b*12,lambda t:crow(t,.6,.62)),(o+b*16,lambda t:meow(t,4,.4,1.15,-.4)),(o+b*18,lambda t:cluck(t,3.45,4.2,.4,1.1,-.2)),(o+b*20,lambda t:rac(t,.35,1.9,.5,.1,2)),(o+b*21,lambda t:honk(t,.4,.9,1,.5)),(o+b*23,lambda t:meow(t,0,.4,1.2,-.4))):f(t0)
for i in range(6):peeps(o+b*(3+3.5*i),3,.15,3100,b/2,rng.uniform(-.5,.5))
amb('5-221567-A-22',.2,3,.16,1.05,.1,1.,0,2.6)
# 10 --- yashil tuxum
sc(10);amb('4-223127-A-14',0,2.6,.1,1,.1,1.2);meow(.1,0,.4,1.1,-.2);[p(.1+i*.31,step(.25)) for i in range(3)];rac(.25,.3,1.7,.5,.2)
tone(1.0,1500,1500,.02,.01);p(1.02,pluck(64,.2,.14));p(1.0,boom(.35));rac(1.35,.35,1.9,.7,.2,1);p(1.9,boom(.4))
z=T(7.2);p(2.3,(np.sin(2*np.pi*41*z)+.7*np.sin(2*np.pi*43.6*z)+.4*np.sin(2*np.pi*82*z))*np.minimum(1,z/2)*np.minimum(1,(7.2-z)/.7)*.22);pad(2.6,[45,46,52],6.6,.018)
p(2.45,whoosh(.8,.25));[heart(2.9+i*.7,.3+.05*i) for i in range(4)]
for a,n in((3.4,8),(4.8,11)):
    for i in range(n):p(a+i*.1,land(.45),(-1)**i*.3)
    p(a,boom(.5))
for i in range(16):p(3.5+i*.15,crack(.25+.03*i,4),rng.uniform(-.3,.3))
meow(4.25,2,.3,1.25,-.3);cluck(4.4,.28,.76,.3,1.1);peeps(4.35,3,.14,3300,.1);riser(5.1,.9,.5)
p(6.0,boom(.9));p(6.0,crack(.9,12));p(6.02,clip('4-156993-A-19',.85,2.6,.55,.8));scream(6.1,.5,.1);meow(6.12,3,.5,1.35,-.2);coo(6.2,850,600,.35,.25,.3);peeps(6.15,5,.17,3500,.08)
p(6.6,clip('1-260640-A-2',.3,1.7,.75,.33));p(6.6,filt(clip('5-233160-A-1',.3,1.6,.6,.3),500))
p(7.1,boom(.7));[p(7.1,pluck(n,1.6,.16)) for n in(33,45,48,52)];p(7.1,land(.6));p(7.5,pluck(84,.1,.08));p(8.3,clip('1-260640-A-2',.3,.9,.4,.3))
h=441;e=np.array([abs(VO[i:i+h*8]).max() for i in range(0,len(VO),h)]);e=np.convolve(np.clip(e/.12,0,1),np.hanning(17)/np.hanning(17).sum(),'same')
mix*=(1-.42*np.interp(np.arange(len(mix)),np.arange(len(e))*h,e))[:,None]
if os.environ.get('CHECK'):
    R=lambda v:20*np.log10(np.sqrt((v**2).mean())+1e-9)
    for c,t,n in LG:
        i=int(t*SR);d=R(VO[i:i+n])-R(mix[i:i+n])
        if d<-1:print(f'{t:6.2f} {c:6s} {d:5.1f} dB')
    print(len(LG),'ovoz')
mix+=VO;save('amovie1.wav',.4)
