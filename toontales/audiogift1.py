"""GUESS WHO IS IN THE GIFT ovozi. Yordamchilar audiomovie1.py dan, vaqtlar epgift1.js bilan bir xil. O'z kuyimiz."""
exec(open('audiomovie1.py').read().split('# 0 ---- ilgak')[0].replace("'137.5'","'17.0'"))
B=0;RD=((0,2.55,3.75),(3.75,6.15,7.3),(7.3,9.55,10.6));DROP,OPEN,PEEP,HNY=10.75,12.5,13.35,14.15
amb('3-117504-A-16',0,17,.045,1,.02,.2)
def jing(t,g=.05):p(t,nz(.09,None,6500)*np.exp(-T(.09)*38)*g+np.sin(2*np.pi*5200*T(.09))*np.exp(-T(.09)*45)*g*.5,.15)
def groove(a,b,mel,bass,v=1,step_=.25):
    n=int((b-a)/step_)
    for i in range(n):
        t=a+i*step_;m=mel[i%len(mel)]
        if m:p(t,bell(m,.085*v));p(t,pluck(m-12,.25,.09*v))
        jing(t,.055*v if i%2==0 else .035*v)
        if i%2==0:p(t,pluck(bass[(i//4)%len(bass)]+(7 if i%4 else 0),.3,.13*v))
        if i%4==0:drum(t,.2*v)
ml=[76,0,79,76,74,0,72,0,74,76,77,0,76,74,72,0];ml2=[77,0,81,77,76,0,74,0,76,77,79,0,77,76,74,0];ml3=[79,0,83,79,77,0,76,0,77,79,81,0,79,77,76,0]
groove(0,2.5,ml,[48,43]);groove(3.75,6.1,ml2,[53,48]);groove(7.35,9.5,ml3,[43,50])
# ishora ovozlari
for t in(.12,.62,1.55,2.1):p(t,whoosh(.22,.16),.4)
p(0.0,boing(1.1,.22));meow(.35,0,.42,1.05,.3);p(.95,nz(.35,1400,200)*np.sin(np.pi*T(.35)/.35)*.2);meow(1.75,2,.3,1.1,.3)
p(3.6,whoosh(.4,.35),.5);p(4.0,land(.4));rac(4.2,.4,1.8,.7,.3);p(4.95,nz(.3,1800,300)*np.sin(np.pi*T(.3)/.3)*.2,.3);rac(5.35,.35,1.6,.5,.3,2)
for i in range(17):p(7.2+i*.095,step(.3),.5-.05*i)
honk(8.0,.4,.95,0);honk(8.55,.35,1.05,2);p(8.95,nz(.12,2500)*np.exp(-T(.12)*25)*.3)
for a,o,e in RD:
    for k in range(3):p(o-1.5+k*.5,pluck(72,.2,.2));p(o-1.5+k*.5,bell(84,.12))
    for k in range(5):p(o-.45+k*.09,land(.16+.05*k))
    pop(o,.7,520);p(o,whoosh(.35,.4));p(o+.02,boing(1.5,.26));p(o,pluck(79,.4,.18));p(o+.08,pluck(84,.5,.18));gliss(o+.05,[84,88,91,96],.05,.12);p(e-.42,boing(1.3,.18));p(e+.04,land(.35))
meow(2.68,3,.8,1.2);rac(6.25,.75,1.9,.8);honk(9.62,.85,.9,1);honk(9.98,.6,1.0,0)
# ulkan quti
tone(10.3,1500,260,.45,.2);p(DROP,boom(1.));p(DROP,land(1.1));p(DROP,crack(.4,6));meow(10.85,5,.45,1.3,-.4);honk(10.95,.4,1.15,2);rac(11.0,.4,2.1,.4,.4,1)
z=T(1.75);p(10.85,(np.sin(2*np.pi*43*z)+.6*np.sin(2*np.pi*46*z))*np.minimum(1,z/.4)*np.minimum(1,(1.75-z)/.1)*.3)
p(11.2,filt(clip('1-260640-A-2',.3,1.5,.6,.35),900));[heart(11.1+i*.45,.45) for i in range(3)]
for i in range(12):p(11.35+i*.095,land(.22+.03*i),(-1)**i*.2)
riser(11.7,.8,.5)
p(OPEN,boom(1.));p(OPEN,nz(.5,3500,200)*np.exp(-T(.5)*7)*.7);p(OPEN+.05,whoosh(.8,.5));scream(OPEN+.03,.35,0);meow(OPEN+.1,3,.45,1.35,-.4)
pop(12.92,.4,1000);p(PEEP,peep(3300,.24,.85));chirp(PEEP,0,.7,1.25)
for i,(d,n) in enumerate(((.42,60),(.54,61))):p(PEEP+d,pluck(n,.25,.2))
# yangi yil
for n in(48,55,60,64,67,72):p(HNY,pluck(n,1.2,.15))
gliss(HNY,[72,76,79,84,88,91,96],.045,.14);amb('5-221567-A-22',HNY,2.8,.22,1.05,.05,.5,0,2.8)
groove(HNY,17,[84,0,83,84,86,0,84,0,88,86,84,0],[48,53,55,48],1.25)
for i in range(6):clap_(HNY+.25+i*.5,.25)
for t in(HNY,HNY+.7,HNY+1.4,HNY+2.1):tone(max(0,t-.3),500,1600,.3,.06);p(t,boom(.45));p(t+.03,nz(.8,7000,1500)*np.exp(-T(.8)*4)*(rng.random(int(.8*SR))>.6)*.35,rng.uniform(-.5,.5))
meow(14.5,0,.45,1.15,-.4);rac(14.9,.4,1.9,.5,.4);honk(15.25,.5,.95,0);peeps(15.6,4,.24,3200,.12,0);meow(16.0,4,.35,1.2,-.4);honk(16.4,.45,1.05,1)
h=441;e=np.array([abs(VO[i:i+h*8]).max() for i in range(0,len(VO),h)]);e=np.convolve(np.clip(e/.12,0,1),np.hanning(17)/np.hanning(17).sum(),'same');mix*=(1-.42*np.interp(np.arange(len(mix)),np.arange(len(e))*h,e))[:,None]
R=lambda v:20*np.log10(np.sqrt((v**2).mean())+1e-9)
for c,t,n in LG:
    i=int(t*SR);d=R(VO[i:i+n])-R(mix[i:i+n])
    if d<-3:print(f'{t:6.2f} {c:6s} {d:5.1f} dB')
mix+=VO;save('agift1.wav',.08)
