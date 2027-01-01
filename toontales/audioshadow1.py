"""WHOSE SHADOW IS THIS ovozi. Yordamchilar audiomovie1.py dan, vaqtlar epshadow1.js bilan bir xil. O'z kuyimiz."""
exec(open('audiomovie1.py').read().split('# 0 ---- ilgak')[0].replace("'137.5'","'17.4'"))
B=0;RD=((0,2.9,4.15),(4.15,7.05,8.3),(8.3,11.9,14.2));LAST=14.45
amb('3-129678-A-13',0,17.4,.03,1,.02,.2)
def sneak(a,b,mel,bass,v=1,g=.25):
    n=int((b-a)/g)
    for i in range(n):
        t=a+i*g;m=mel[i%len(mel)]
        if m:p(t,pluck(m,.24,.13*v))
        if i%2==0:p(t,pluck(bass[(i//4)%len(bass)],.32,.15*v));hat_(t+g/2,.045*v)
        if i%4==0:drum(t,.2*v)
        if i%8==6:clap_(t,.10*v)
sneak(0,2.85,[69,0,72,71,69,0,64,0,69,0,72,74,76,0,72,0],[45,45,50,40])
sneak(4.25,7.0,[71,0,74,72,71,0,66,0,71,0,74,76,77,0,74,0],[47,47,52,42])
sneak(8.5,11.85,[69,68,69,0,72,0,71,0,69,68,69,0,76,0,75,0],[33,33,38,32],1.05)
# 1: mushuk
p(0,whoosh(.3,.35));p(0.02,bell(81,.16));meow(.35,0,.55,.95);meow(1.55,2,.45,1.05)
# 2: ajdarcha
p(4.15,whoosh(.35,.35));coo(4.75,420,700,.45,.36,0);coo(5.95,520,820,.4,.34,0)
for i in range(13):p(4.5+i*.19,nz(.13,900,120)*np.sin(np.pi*T(.13)/.13)*.22,(-1)**i*.2)
# 3: sirli maxluq
p(8.35,whoosh(.5,.4));p(8.6,filt(clip('1-260640-A-2',.3,1.5,.7,.42),1100));p(10.2,filt(clip('1-260640-A-2',.5,1.5,.6,.48),1200))
z=T(3.3);p(8.55,(np.sin(2*np.pi*49*z)+.6*np.sin(2*np.pi*52*z))*np.minimum(1,z/.5)*np.minimum(1,(3.3-z)/.1)*.18);[heart(8.9+i*.5,.38) for i in range(6)]
peeps(10.0,2,.10,2700,.2,-.3)
for k,(a,o,e) in enumerate(RD):
    for i in range(3):p(o-1.5+i*.5,pluck(72,.2,.2));p(o-1.5+i*.5,bell(84,.13))
    pop(o,.6,560);p(o,whoosh(.35,.35));gliss(o+.04,[79,84,88,91],.05,.14);chord(o,(48,55,60,64),.9,.11);drum(o,.35);clap_(o,.25)
    amb('5-221567-A-22',o+.05,1.05,.13,1.1,.04,.5,0,1.6)
meow(3.0,3,.75,1.2);p(3.2,boing(1.2,.18));p(3.7,boing(1.2,.16));cluck(3.35,.28,.76,.3,1.05,-.4);honk(3.6,.35,1.05,0,.4)
coo(7.12,650,1000,.4,.42,-.3);coo(7.55,700,1050,.35,.36,-.3);p(7.3,boing(1.2,.18));rac(7.5,.32,1.9,.5);peeps(7.75,3,.16,3200,.12,.4)
# uch do'st ochildi: avval sukut, keyin kulgi
p(12.02,pluck(64,.25,.18));p(12.14,pluck(63,.3,.18));honk(12.3,.6,.9,1);rac(12.62,.6,1.9,.6);p(12.95,peep(3400,.16,.6));chirp(12.98,0,.5,1.25)
for i,(n,d) in enumerate(((72,0),(76,.16),(79,.32),(84,.48),(79,.72),(84,.88))):p(13.1+d,bell(n,.16));p(13.1+d,pluck(n-12,.3,.15))
cluck(13.3,3.45,4.2,.4,1.1,-.4);meow(13.55,0,.4,1.2);coo(13.8,600,900,.3,.28,.4)
# ulkan soya
p(14.45,whoosh(.6,.45));z=T(2.7);p(14.6,(np.sin(2*np.pi*41*z)+.7*np.sin(2*np.pi*43.5*z))*np.minimum(1,z/.6)*np.minimum(1,(2.7-z)/.3)*.3)
for i in range(4):p(14.65+i*.42,boom(.42));p(14.65+i*.42,land(.4))
p(15.25,filt(clip('4-232495-A-6',.28,.76,.95,.42),1700));p(16.05,filt(clip('4-232495-A-6',3.45,4.2,.95,.45),1900))
cluck(15.0,2.35,2.9,.4,1.2,-.4);meow(15.1,5,.45,1.3);coo(15.15,850,600,.35,.3,.4)
p(14.95,pluck(56,.6,.2));p(14.95,pluck(62,.6,.2));p(16.9,bell(81,.16));p(17.05,bell(87,.14));riser(16.5,.85,.35)
h=441;e=np.array([abs(VO[i:i+h*8]).max() for i in range(0,len(VO),h)]);e=np.convolve(np.clip(e/.12,0,1),np.hanning(17)/np.hanning(17).sum(),'same');mix*=(1-.42*np.interp(np.arange(len(mix)),np.arange(len(e))*h,e))[:,None]
R=lambda v:20*np.log10(np.sqrt((v**2).mean())+1e-9)
for c,t,n in LG:
    i=int(t*SR);d=R(VO[i:i+n])-R(mix[i:i+n])
    if d<-3:print(f'{t:6.2f} {c:6s} {d:5.1f} dB')
mix+=VO;save('ashadow1.wav',.06)
