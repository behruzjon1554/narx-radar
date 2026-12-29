"""5 LITTLE CHICKS ovozi. Yordamchilar audiomovie1.py dan, vaqtlar epcount1.js bilan bir xil. O'z kuyimiz, 120 bpm."""
exec(open('audiomovie1.py').read().split('# 0 ---- ilgak')[0].replace("'137.5'","'17.0'"))
B=0;TP=(.4,1.4,2.4,3.4,4.4);DN=(10.9,11.4,11.9,12.4,12.9);NOTE=(72,74,76,77,79)
amb('4-223127-A-14',0,17,.06,1,.02,.1)
def beat(a,b,mel,bass,v=1):
    n=int(round((b-a)/.25))
    for i in range(n):
        t=a+i*.25;m=mel[i%len(mel)]
        if m:p(t,pluck(m,.28,.12*v))
        if i%2==0:p(t,pluck(bass[(i//4)%len(bass)]+(0 if i%4==0 else 7),.3,.14*v));hat_(t+.125,.05*v)
        if i%4==0:drum(t,.26*v)
        if i%4==2:clap_(t,.16*v)
beat(.4,4.4,[64,0,67,64,60,0,64,67,65,0,69,65,62,0,65,69],[48,43,41,43])
# 1-4: yoriladi, sakrab chiqadi, raqam ohangi ko'tariladi
for i,t in enumerate(TP):
    for k in range(4):p(max(0,t-.36+k*.09),crack(.32+.08*k,4))
    pop(t,.5,650+70*i);p(t,whoosh(.25,.25))
    if i<4:
        p(t,bell(NOTE[i],.26));p(t,bell(NOTE[i]+12,.13));p(t+.04,boing(1.1,.16),-.4+.2*i);p(t+.1,peep(3000+140*i,.14,.42),-.4+.2*i);chirp(t+.2,i,.42,1.15+.05*i,-.4+.2*i);p(t+.46,land(.28));cluck(t+.52,.28,.76,.22,1)
# 5: bo'sh
for k,(n,d) in enumerate(((67,.0),(66,.2),(65,.4))):p(4.48+d,pluck(n,.35,.17));p(4.48+d,pluck(n-12,.35,.15))
cluck(4.6,3.45,4.2,.6,1.05);tone(4.75,700,330,.45,.12);peeps(4.95,2,.14,2700,.2)
# qidiruv
beat(5.4,9.4,[57,0,60,0,64,63,60,0,57,0,60,0,65,64,60,0],[45,45,41,40],.9)
p(5.25,whoosh(.25,.3),-.4);p(6.38,whoosh(.25,.3),.4);cluck(5.5,.28,.76,.35,1);cluck(6.65,.28,.76,.35,1.1)
for t,q in((5.5,.6),(5.85,.6),(6.65,-.6),(6.98,-.6)):p(t,peep(3700,.1,.3),q);p(t+.12,peep(3950,.09,.25),q)
p(5.47,boing(.8,.14),.5);p(6.62,boing(.8,.14),-.5)
cluck(7.6,3.45,4.2,.35,1);pop(7.72,.45,900);p(7.75,boing(1.4,.24));p(7.92,peep(3800,.12,.35))
for i in range(5):peeps(8.5+i*.17,1,.2,3000+150*i,.1,-.4+.2*i);p(8.5+i*.17,pluck(72+i,.1,.08))
calm(8.65,.35,.95)
p(9.4,peep(3500,.2,.65));chirp(9.42,0,.6,1.25);riser(9.45,.42,.35);p(9.62,pluck(67,.15,.12));p(9.76,pluck(71,.15,.12))
# topildi
p(9.9,bell(79,.3));p(9.9,bell(91,.16));chord(9.9,(48,55,64,67,72),1.2,.13);p(9.9,boom(.45));gliss(9.95,[72,76,79,84,88,91],.05,.11);cluck(9.98,3.45,4.2,.6,1.15);peeps(10.15,5,.22,3300,.11,0)
amb('5-221567-A-22',9.95,1.3,.12,1.1,.05,.6,0,2);p(10.35,whoosh(.5,.3),.3);p(10.9,land(.3),.4)
# birga sanaymiz
beat(10.9,13.4,[72,0,67,72,74,0,67,74,76,72],[48,43,41,43,48],1.05)
for i,t in enumerate(DN):p(t,bell(NOTE[i],.28));p(t,bell(NOTE[i]+12,.14));p(t,boing(1.2,.17),-.4+.2*i);p(t+.03,peep(3000+140*i,.14,.4),-.4+.2*i);chirp(t+.12,i,.36,1.2+.05*i,-.4+.2*i);p(t+.42,land(.25),-.4+.2*i)
chord(12.9,(55,59,62,67),.8,.12)
# 6-tuxum
for i in range(9):p(13.18+i*.085,land(.22-.012*i),.8-.09*i)
p(13.15,nz(.75,700,90)*np.sin(np.pi*T(.75)/.75)*.3,.4);p(13.92,land(.4));p(14.1,pluck(68,.3,.18));p(14.1,pluck(74,.3,.18));cluck(14.2,.28,.76,.3,.9)
for k in range(7):p(14.35+k*.075,crack(.28+.06*k,4))
riser(14.4,.5,.4)
pop(14.9,.7,450);p(14.9,boom(.5));p(14.92,boing(1.5,.32));honk(15.0,.8,.95,0);honk(15.42,.6,1.05,2);cluck(15.1,2.35,3.0,.5,1.1);peeps(15.05,5,.2,3500,.07,-.2);p(14.9,bell(81,.22))
for i,(t,n) in enumerate(((15.9,72),(16.05,76),(16.2,79),(16.4,84))):p(t,bell(n,.2));p(t,pluck(n-12,.4,.16))
chord(16.4,(48,55,60,64,67),.6,.12);drum(16.4,.35);clap_(16.4,.25);calm(16.05,.4,1);p(15.2,boing(1.5,.24));p(15.25,peep(3280,.14,.4));p(15.8,land(.25));peeps(16.1,5,.2,3200,.12,0);honk(16.45,.45,1.1,1)
h=441;e=np.array([abs(VO[i:i+h*8]).max() for i in range(0,len(VO),h)]);e=np.convolve(np.clip(e/.12,0,1),np.hanning(17)/np.hanning(17).sum(),'same');mix*=(1-.42*np.interp(np.arange(len(mix)),np.arange(len(e))*h,e))[:,None]
R=lambda v:20*np.log10(np.sqrt((v**2).mean())+1e-9)
for c,t,n in LG:
    i=int(t*SR);d=R(VO[i:i+n])-R(mix[i:i+n])
    if d<-2:print(f'{t:6.2f} {c:6s} {d:5.1f} dB')
mix+=VO;save('acount1.wav',.08)
