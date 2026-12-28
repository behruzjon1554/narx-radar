"""DON'T WAKE THE GIANT ROOSTER ovozi. Yordamchilar audiomovie1.py dan olinadi, vaqtlar epshort1.js bilan bir xil."""
exec(open('audiomovie1.py').read().split('# 0 ---- ilgak')[0].replace("'137.5'","'16.2'"))
B=0;OP=[(.42,1.95),(3.35,6.0),(7.25,9.6),(10.85,13.35),(14.35,16.2)];BLS=(4.75,8.35,12.35)
amb('4-223127-A-14',0,16.2,.045,1,.02,.1)
# yashirin yurish musiqasi, faqat xo'roz uxlaganda
mel=[57,0,60,57,64,63,60,57,56,0,59,56,64,62,59,56];st=.107;k=0
for a,b in((0,.42),(2.07,3.35),(6.12,7.25),(9.72,10.85)):
    t=a
    while t<b-.04:
        n=mel[k%16]
        if n:p(t,pluck(n+12,.16,.13));p(t,pluck(n-12,.2,.12))
        if k%2==0:p(t,step(.26),(-1)**k*.2);hat_(t,.07)
        k+=1;t+=st
for a,b in((2.05,1.2),(6.1,1.1),(9.7,1.1),(13.45,.9)):snore(a,.5,.62)
# ko'z ochildi: hamma qotdi
for i,(a,b) in enumerate(OP):
    p(a,boom(.55));p(a,pluck(83,.5,.17));p(a,pluck(84,.5,.17));p(a-.03,nz(.1,None,2500)*np.exp(-T(.1)*30)*.35);cluck(a+.12,.28,.76,.5,.5)
    e={0:1.9,1:4.4,2:7.9,3:11.4,4:14.95}[i];d=e-a;z=T(d);p(a+.05,(np.sin(2*np.pi*1318*z)+np.sin(2*np.pi*1396*z)*.8)*np.minimum(1,z/.1)*np.minimum(1,(d-z)/.05)*(1+.5*np.sin(2*np.pi*7*z))*.022)
    for h in np.arange(a+.25,e-.1,.42):heart(h,.5)
meow(1.05,0,.2,1.35,-.4);peeps(1.35,1,.1,2800)
# 1: ajdarcha aksiradi
coo(3.8,380,760,.55,.34,.2);tone(3.8,300,900,.6,.08,2);p(4.42,nz(.4,6500,700)*np.exp(-T(.4)*9)*.8);pop(4.42,.4,600);coo(4.44,760,420,.25,.36);p(4.62,pluck(60,.15,.16));p(4.68,pluck(59,.15,.16))
# 2: tovuq tuxum qo'yadi
cluck(7.42,.28,.76,.45,1.25,.3);tone(7.45,260,620,.48,.1,2);pop(7.95,.7,420);p(7.96,boing(1.4,.32),.3);p(8.37,land(.4),.4);p(8.0,bell(88,.12))
# 3: pat bilan qitiqlash
for i in range(11):p(11.42+i*.085,pluck(84+(i*5%7),.1,.09),-.2);p(11.42+i*.085,nz(.06,None,3500)*np.exp(-T(.06)*45)*.07,-.2)
rac(11.5,.25,2.0,.45,.3);meow(11.62,2,.25,1.5,-.4);meow(11.9,1,.35,1.45,-.4);meow(12.12,0,.45,1.4,-.4);meow(12.33,4,.9,1.2,-.4)
# xo'roz qichqirig'i va parvoz
for i,b in enumerate(BLS):
    crow(b-.02,1.15,[.72,.66,.6][i]);crow(b,.5,.45);p(b,boom(.8));p(b,nz(1.0,1800,150)*np.sin(np.pi*T(1.0))**.5*.4);p(b+.12,whoosh(1.0,.5),[.4,.6,-.6][i]);tone(b+.15,700,2100,1.1,.13)
    for h in np.arange(b+.05,b+.95,.09):p(h,crack(.12,3),rng.uniform(-.5,.5))
    p(b+.27,land(.8));p(b+.27,pluck(45,.5,.22));p(b+.27,pluck(41,.5,.2))
coo(4.95,900,520,.6,.35,.4);peeps(4.95,6,.2,3300,.11,.4);scream(8.5,.8,.5);scream(9.2,.35,.6);meow(12.75,3,.8,1.3,-.5)
# yolg'iz qolgan yenot quvonadi
for i,n in enumerate([72,76,79,84,79,84,88]):p(13.45+i*.115,pluck(n,.25,.17));p(13.45+i*.115,bell(n,.09))
for i in range(4):p(13.45+i*.23,drum_:=pluck(48+[0,5,7,12][i],.3,.2));clap_(13.56+i*.23,.22)
rac(13.5,.5,1.9,.5);rac(14.0,.45,2.0,.35,0,1)
rac(14.6,.3,1.2,.4);tone(14.7,420,210,.25,.12)
for i in range(6):p(14.95+i*.055,crack(.5,5))
pop(15.3,.6,800);p(15.36,peep(3500,.24,.75));p(15.36,peep(2600,.24,.4));chirp(15.36,0,.7,1.2)
p(15.62,boom(1.));p(15.62,land(1.));p(15.62,whoosh(.25,.6));rac(15.68,1.6,2.1,.3)
p(15.84,land(1.1));p(15.84,nz(.14,1500)*np.exp(-T(.14)*28)*.7);tone(15.93,1500,900,.26,.12)
R=lambda v:20*np.log10(np.sqrt((v**2).mean())+1e-9);h=441;e=np.array([abs(VO[i:i+h*8]).max() for i in range(0,len(VO),h)]);e=np.convolve(np.clip(e/.12,0,1),np.hanning(17)/np.hanning(17).sum(),'same');mix*=(1-.42*np.interp(np.arange(len(mix)),np.arange(len(e))*h,e))[:,None]
for c,t,n in LG:
    i=int(t*SR);d=R(VO[i:i+n])-R(mix[i:i+n])
    if d<-1:print(f'{t:6.2f} {c:6s} {d:5.1f} dB')
mix+=VO;save('ashort1.wav',.06)
