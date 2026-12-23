// ---- EPISODE 2: GIANT ROOSTER
const A0=-34.5,A1=6,B0=24,B1=34.5,PX=15.3,v=4.85,STEP=.52,END=27.4;
island(A0,A1,-12,9);island(B0,B1,-6,6);const FARM=farm(200);{const g=island(191,209,-7.5,7.5);}
const trees=[];const tr=(x,z,s)=>{const n=S.children.length;tree(x,z,s);trees.push(S.children[n])};
for(let i=0;i<9;i++){tr(-32+i*4.4+rnd()*1.2,-8.2-rnd()*1.8,1.1+rnd()*.6);if(i<3)tr(-30+i*4.4+rnd(),7.2+rnd(),.8+rnd()*.3)}
tree(32.4,-4,1.1);tree(26,-4.6,.9);tree(204.6,-5,1.2);tree(195.4,-5.2,1.3);
for(let i=0;i<70;i++){const x=A0+1+rnd()*39,z=rnd()*17-10;if(Math.abs(z)<2.2)continue;flower(x,z,[0xff6fae,0xffffff,0x8f7bff,0xff5a4a][i%4])}
for(let i=0;i<14;i++){const x=B0+1+rnd()*8.5,z=rnd()*10-5;if(Math.abs(z)<2)continue;flower(x,z,[0xff6fae,0xffffff,0x8f7bff][i%3])}
// bridge
const wood=[M(0xb9793f),M(0xa7682f),M(0xc98a4c)],rope=M(0xe9d3a0);const planks=[];
for(let x=A1+.55,i=0;x<B0;x+=1.0,i++){if(x>PX-1.3&&x<PX+1.3)continue;const g=G(S,x,0,0);g.add(at(mk(.88,.22,3.5,wood[i%3],.05),0,-.12,0));for(const s of[-1,1])g.add(at(mk(.14,.95,.14,wood[1],.03),0,.42,s*1.62),at(mk(1.02,.08,.08,rope,.03),0,.82,s*1.62));g.u=[rnd(),rnd()-.5,rnd()-.5];g.x0=x;g.tf=(x+20)/v+.3+g.u[0]*.1;planks.push(g)}
const rock=[M(0x8d8a99),M(0x77748a)];const pillar=G(S,PX,0,0);pillar.add(at(mk(1.9,.7,1.9,rock[0],.14),0,-.35,0),at(mk(1.55,1.4,1.55,rock[1],.14),0,-1.3,0),at(mk(1.8,1.6,1.8,rock[0],.14),0,-2.6,0));
const ped=planks.concat();
// black egg
const begM=new T.MeshStandardMaterial({color:0x1c1628,roughness:.22,metalness:.35,emissive:0x3a0f66,emissiveIntensity:.35,side:T.DoubleSide});
const beg=G(S,200.75,.86,.35);beg.scale.setScalar(1.3);const bB=eBot.clone(),bT=eTop.clone();bB.material=bT.material=begM;beg.add(bB,bT);
const pur=new T.MeshBasicMaterial({color:0xc65cff});const bC=crackSeg.map(c=>{const q=c.clone();q.material=pur;beg.add(q);return q});
const bIn=new T.Mesh(new T.SphereGeometry(.365,24,16),new T.MeshBasicMaterial({color:0x07030d}));beg.add(at(bIn,0,.09,0));
const bE=[-1,1].map(s=>{const e=G(beg,s*.13,.2,.37);const m=mk(.15,.12,.04,new T.MeshBasicMaterial({color:0xe08bff}),.03),p=mk(.05,.1,.03,blk,.02);m.castShadow=p.castShadow=false;e.add(m,at(p,0,0,.03));m.rotation.z=0;e.rotation.z=s*-.0;return e});
const pl=new T.PointLight(0xb14dff,0,9,1.6);S.add(pl);
const stars=[];for(let i=0;i<90;i++){const s=mk(.22,.22,.05,new T.MeshBasicMaterial({color:0xffffff,fog:false}),.02);s.castShadow=false;s.position.set(150+rnd()*100,8+rnd()*48,-60);s.scale.setScalar(.6+rnd()*1.3);S.add(s);stars.push(s)}
const moon=G(S,214,36,-58);{const m=new T.Mesh(new RoundedBoxGeometry(7,7,1,3,.8),new T.MeshBasicMaterial({color:0xfff3c4,fog:false}));moon.add(m)}
const splash=[];for(let i=0;i<48;i++){const e=mk(.22,.22,.22,new T.MeshBasicMaterial({color:i%2?0xffd23a:0xff7a1a}),.04);e.castShadow=false;S.add(e);splash.push(e)}
// ---- acting
const cxp=t=>t<9.3?-20+v*t:lerp(-20+v*9.3,26.6,1-(1-ln(t,9.3,9.85))**2);
const J0=6.95,J1=7.6;
const dadS=t=>{const p=Math.min(t/STEP,12),n=Math.floor(p),f=p>=12?0:p-n;return{x:-31.5+2.875*(n+sg(f,.1,.95)),hop:Math.sin(f*Math.PI),side:n%2?1:-1,f,run:p<12}};
const stomp=t=>{const p=t/STEP;let s=0;if(p<13)s=Math.exp(-(p-Math.floor(p))*STEP*9);return s};
function panic(c,t,ph=0){const s=Math.sin(t*25+ph);c.legs[0].rotation.x=s*1.05;c.legs[1].rotation.x=-s*1.05;c.body.rotation.x=.2;c.position.y+=Math.abs(s)*.13;c.body.rotation.z=s*.05}
function onHead(dy=0){cat.updateMatrixWorld(true);return cat.head.localToWorld(V(0,1.0+dy,.02))}
function dadRun(t){const d=dadS(t);dad.visible=true;dad.position.set(d.x,d.hop*.75,0);dad.rotation.set(d.side*d.hop*.1,1.57,0);dad.body.rotation.x=.14+d.hop*.06;dad.head.rotation.x=.12-d.hop*.12;dad.legs.forEach((l,i)=>{const sw=(i?1:-1)==d.side;l.rotation.x=d.run?(sw?-.9*d.hop:.5*d.hop):0});dad.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.5+.45*Math.sin(t*12)));dad.jaw.rotation.x=.18+.3*d.hop;face(dad,{open:1.05,pupil:.62,brow:1,ly:-.5});return d}
function dadLean(k,o={}){dad.visible=true;dad.position.set(2.9,-2.3*k,0);dad.rotation.set(0,1.57,0);const L=1.22*k;dad.body.rotation.x=L;dad.head.rotation.x=-L+.3*k+(o.pitch||0);dad.head.rotation.z=o.tilt||0;dad.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.15+.35*k));dad.jaw.rotation.x=o.jaw||0;face(dad,{open:1,pupil:.6,brow:1,ly:-.7,...o.f})}
function heartsAt(t,t0,x,y,z,sx,sy,sc=1,rate=1.4){hearts.forEach((h,i)=>{const d=t-t0-h.u[0]*rate;if(d<0||d>1.6)return;h.visible=true;h.position.set(x,y+d*1.4*sy+h.u[2]*.5*sy,z+(h.u[1]-.5)*sx+Math.sin(d*4+i)*.15);h.scale.setScalar((.22+h.u[2]*.2)*sc*Math.min(1,d*6)*(1-sg(d,1.2,1.6)));h.rotation.y=1.57+Math.sin(d*5+i)*.5})}
function draw(t){
 [cat,hen,chick,dad].forEach(reset);dad.scale.setScalar(7);chick.scale.setScalar(1.12);dad.visible=false;egg.visible=false;[hearts,dust,feathers,zz,splash].forEach(a=>a.forEach(h=>h.visible=false));
 lavaU.t.value=t;const U=sky.material.uniforms;U.d.value=0;U.n.value=0;S.fog.color.set(0xbfe8ff);sun.color.set(0xfff0d0);sun.intensity=2.5;hemi.intensity=1.75;hemi.color.set(0xe8f6ff);pl.intensity=0;const nt=t>=22.6;stars.forEach(s=>s.visible=nt);moon.visible=nt;clouds.forEach(c=>c.visible=!nt);hen.legs.forEach(l=>l.visible=true);dad.legs.forEach(l=>l.visible=true);
 embers.forEach(e=>{const y=(e.u[1]+t*e.u[3])%4.5;e.position.set(e.u[0]+Math.sin(t*2+e.u[1]*9)*.3,-2.5+y,e.u[2]);e.scale.setScalar(1-y/4.6);e.rotation.set(t*3,t*2,0)});
 const st=t<6.4?stomp(t):0;trees.forEach((g,i)=>{g.rotation.z=st*.05*Math.sin(t*60+i);g.position.y=st*.12});
 let sp=0;planks.forEach((g,i)=>{const d=t-g.tf;g.visible=true;g.rotation.set(0,0,0);const wob=Math.sin(t*9+g.x0*1.3)*.05*(t>5?1:.3);g.position.set(g.x0,wob+(d<0&&d>-.3?Math.sin(t*70)*.03:0),0);if(d>0){const y=-1.2*d-8*d*d;g.position.y=y;g.rotation.set(g.u[1]*d*5,g.u[2]*d*3,g.u[1]*d*7);if(y<-3.2)g.visible=false;const q=d-.42;if(q>0&&q<.6&&sp<44)for(let k=0;k<4;k++){const e=splash[sp++],a=k*1.57+i;e.visible=true;e.position.set(g.x0+Math.cos(a)*q*2.2,-2.5+q*6-q*q*11,Math.sin(a)*q*2.2);e.scale.setScalar(1.3-q*2)}}});
 const c=cxp(t);cat.position.set(c,0,.8);hen.position.set(c-.9*(1-sg(t,9.3,9.9)),0,-.95);cat.rotation.y=hen.rotation.y=1.57;
 let chickMode='head';
 if(t<11.9){ // ------- the run
  const stop=sg(t,9.6,9.9);
  if(t<9.75){panic(cat,t);panic(hen,t,1.4);
   cat.arms.forEach((a,i)=>a.rotation.set(-2.7+Math.sin(t*22+i*2)*.35,0,(i?1:-1)*.35));cat.ears.forEach(e=>e.rotation.x=-.5);
   hen.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1.3+Math.sin(t*36)*.9));hen.jaw.rotation.x=.25+.25*Math.sin(t*19);
   const lb=pulse(t,1.15,1.85,.12)+pulse(t,3.6,4.3,.12);cat.head.rotation.y=lb*.9;hen.head.rotation.y=-lb*.7;
   face(cat,{open:1.28,pupil:.6,lx:lb});face(hen,{open:1.25,pupil:.6,lx:-lb});cat.mouth.scale.set(1.3,1.1+.35*Math.sin(t*20),1);tailWag(cat,t,16,.35,.1)}
  if(t>J0&&t<J1){const k=(t-J0)/(J1-J0),q=Math.sin(k*3.14);cat.position.y=q*1.35;cat.legs[0].rotation.x=-1;cat.legs[1].rotation.x=.9;cat.body.rotation.x=lerp(-.2,.3,k);cat.scale.set(1-.07*q,1+.1*q,1-.07*q)}
  const h0=J0+.18,h1=J1+.18;if(t>h0&&t<h1){const k=(t-h0)/(h1-h0);hen.position.y=Math.sin(k*3.14)*1.5}
  const dip=pulse(t,8.42,8.98,.2);hen.position.y-=dip*1.25;hen.body.rotation.x-=dip*.5;
  if(t>1e-6&&t<9.3)feathers.slice(0,10).forEach((f,i)=>{const p=((t*1.3+i/10)%1),b=cxp(Math.max(0,t-p*.75))-1;f.visible=t>.7||p<t;f.position.set(b,1.6-p*1.5+f.u[0]*.6,-.95+(f.u[1]-.5)*1.7);f.rotation.set(p*6,i,p*5)});
  const s0=pulse(t,0,2.4);const cl0=onHead();chick.position.copy(cl0);chick.position.y+=Math.abs(Math.sin(t*25))*.1;chick.rotation.y=1.57+Math.sin(t*3)*.15;chick.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1.1+Math.sin(t*30)*.7));face(chick,{open:1.25,pupil:.7});
  if(t>=7.12){ // chick flies off and lands on the pillar
   const a=V(cxp(7.12),2.9+.9,.8),b=V(PX,.0,.1),k=ln(t,7.12,8.05),q=t-8.05;chick.position.lerpVectors(a,b,k);chick.position.y+=Math.sin(k*3.14)*1.5;chick.rotation.set(k<1?-k*12.56:0,lerp(1.57,.35,k),0);if(q>0){const e=Math.exp(-7*q)*Math.cos(q*22);chick.scale.set(1.12*(1+.3*e),1.12*(1-.35*e),1.12*(1+.3*e));face(chick,{open:1.2*blink(t+.5),pupil:.95,lx:q>.15?1:0});chick.rotation.y=lerp(.35,1.0,sg(q,.12,.3));if(q<.35)for(let i=0;i<8;i++){const d=dust[i],an=i*.785;d.visible=true;d.position.set(PX+Math.cos(an)*(.4+q*2.2),.1+q,.1+Math.sin(an)*(.4+q*2.2));d.scale.setScalar(1-q/.36)}}}
  if(t<8.35){dadRun(t);if(t>6.3){dad.position.y=Math.abs(Math.sin((t-6.3)*9))*.35;dad.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1+.7*Math.sin(t*20)));dad.jaw.rotation.x=.5}}
  else{dadLean(0);dad.position.y=Math.abs(Math.sin(t*3))*.12;dad.head.rotation.x=.25}
  if(t<2.4){const z=sg(t,0,2.4);look(c+lerp(9.0,8.8,z),lerp(1.3,1.5,z),lerp(2.6,1.7,z),c-3,lerp(5.2,5.9,z),0,lerp(60,66,z));light(c-3,17,95);shake(st*.13,t);
   if(t<.4){const k=1-t/.4;cam.position.y+=k*.4}}
  else if(t<5.3){const m=(c+dad.position.x)/2;look(c+13,5.2,20.5,m+1.2,5.6,0,46);light(m,18,95);shake(st*.17,t)}
  else if(t<J0){look(c+7.6,3.3,5.6,c-2.0,2.2,-.1,50);light(c-2,16,90);shake(st*.1+.02,t)}
  else if(t<8.35){const k=sg(t,J0,7.5);look(lerp(16.6,15.9,sg(t,7.6,8.2)),2.7,lerp(12.8,9.0,sg(t,7.5,8.2)),lerp(15.4,15.6,k),lerp(2.2,1.3,sg(t,7.6,8.2)),0,46);light(15.5,12,70)}
  else if(t<9.95){const k=sg(t,8.35,9.8);look(lerp(33.6,34.6,k),2.6,lerp(3.6,.8,k),c-.6,1.2,-.05,44);light(c,12,70)}
  if(t>=9.6){ // relief, then "where is the chick?"
   const pant=Math.sin(t*14)*(1-sg(t,10.5,10.7));for(const q of[cat,hen]){q.body.scale.set(1+pant*.02,1+pant*.045,1)}
   if(t>9.75){cat.mouth.scale.set(1,.75,1);cat.body.rotation.x=.12*(1-sg(t,10.4,10.6));const pat=pulse(t,10.55,11.2,.12);cat.arms[1].rotation.set(-2.85*pat,0,-.55*pat+Math.sin(t*26)*.16*pat);cat.arms[0].rotation.x=-.2;
    const f=sg(t,10.95,11.05),l=sg(t,11.2,11.32),y=sg(t,11.45,11.55);cat.head.rotation.y=-.62*l*(1-y*.6);hen.head.rotation.y=.62*l*(1-y*.6);
    face(cat,{open:lerp(lerp(.6,.95,sg(t,10.5,10.6)),1.38,f),pupil:lerp(.95,.42,f),ly:pulse(t,10.6,11.2),lx:-l*(1-y)});face(hen,{open:lerp(.55*blink(t),1.35,sg(t,11.05,11.15)),pupil:lerp(.9,.42,sg(t,11.05,11.15)),lx:lerp(.0,1,pulse(t,10.7,11.5)),ly:pulse(t,10.8,11.2)});
    cat.mouth.scale.set(1.2+y*.5,lerp(.75,.2,sg(t,10.5,10.6))+f*.4+y*1.3,1);hen.jaw.rotation.x=y*.75+.05;const jm=pulse(t,11.45,11.9,.08);cat.position.y=hen.position.y=Math.abs(Math.sin((t-11.45)*14))*.16*jm;if(y>0){cat.arms.forEach((a,i)=>a.rotation.set(-2.6*y,0,(i?1:-1)*.5));hen.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*1.7*y)}tailWag(cat,t,f>.5?22:5,.2)}
   if(t>=9.95){const k=sg(t,10.9,11.3);look(lerp(35.6,34.7,k),2.2,.0,26.6,lerp(1.5,1.65,k),-.06,44);light(27,11,60)}}
 }else if(t<19.5){ // ------- chick and the giant
  const dk=sg(t,11.9,13.2)*(1-sg(t,17.0,17.8));U.d.value=.75*dk;sun.intensity=lerp(2.5,1.35,dk);hemi.intensity=lerp(1.75,1.4,dk);
  chick.position.set(PX,0,.1);chick.rotation.y=-1.57;const pe=pulse(t,15.5,16.0,.07),fear=1-sg(t,15.3,15.5),calm=sg(t,16.55,16.8);
  chick.position.z+=Math.sin(t*60)*.014*fear;chick.body.scale.set(1+.1*(fear*.6),1-.13*fear+.12*pe,1);chick.head.rotation.x=-.16;chick.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.12+pe*1.9+Math.sin(t*34)*.35*pe));face(chick,{open:lerp(1.32,1.15*blink(t+.9),sg(t,16.3,16.6)),pupil:lerp(1.15,.6,fear),ly:.8});chick.position.y+=pe*.16*Math.abs(Math.sin(t*22));
  cat.position.set(24.9,0,.62);hen.position.set(24.9,0,-.55);cat.rotation.y=-1.75;hen.rotation.y=-1.4;cat.arms.forEach((a,i)=>a.rotation.set(-1.2,0,.4));hen.arms[1].rotation.z=.9;cat.position.y=Math.sin(t*45)*.01;face(cat,{open:1.35,pupil:.45});face(hen,{open:1.35,pupil:.45});
  if(t<13.5){const k=sg(t,12.1,13.35);dadLean(k,{jaw:.08});look(lerp(13,12.6,k),4.6,lerp(29,26,k),lerp(10.2,11.1,k),lerp(6.6,4.0,k),0,46);light(10,17,95);shake(.05*Math.exp(-6*Math.max(0,t-13.35))*(t>13.35?1:0),t)}
  else if(t<15.0){const br=Math.sin((t-13.5)*4.2);dadLean(1,{pitch:br*.03,tilt:.1*sg(t,14.3,14.7),jaw:.05+.05*br,f:{open:lerp(1.05,.75,sg(t,14.2,14.5))}});const k=sg(t,13.5,15);cat.visible=hen.visible=false;look(lerp(25.4,23.8,k),2.0,1.0,10,3.6,0,50);light(11,14,80)}
  else if(t<16.1){const k=sg(t,15,16.1);look(lerp(11.3,11.9,k),1.45,.5,PX,.72,.1,40);light(17,11,60);shake(.02*pe,t)}
  else if(t<18.3){const inh=pulse(t,16.95,17.42,.16),pp=pulse(t,17.48,17.66,.05),lov=sg(t,17.7,17.95);const bl=(Math.abs(t-16.32)<.07||Math.abs(t-16.6)<.07)?.08:1;dadLean(1,{pitch:-.3*inh+.06*pp,tilt:.14*lov,jaw:.95*inh+.16*pp,f:{open:lov>.5?1.12:bl*lerp(1.05,1.15,calm),pupil:lerp(.6,1.3,calm)+.18*lov,brow:calm>.5?-.35:1,ly:-.6}});dad.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.5+.7*inh));cat.visible=hen.visible=false;look(24.2,2.1,.9,10,3.75,0,51);light(11,14,80);shake(.09*inh,t);heartsAt(t,17.7,14.2,1.9,0,7.5,1.5,1.7,.5);
   chick.position.x+=.18*inh}
  else{const l=pulse(t,18.75,19.15,.12),j=sg(t,19.1,19.25);cat.position.set(26.6,0,.8);hen.position.set(26.6,0,-.95);cat.rotation.y=hen.rotation.y=1.57;cat.arms.forEach(a=>a.rotation.set(-.15,0,0));hen.arms.forEach(a=>a.rotation.set(0,0,0));cat.head.rotation.y=-.62*l;hen.head.rotation.y=.62*l;hen.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.15+j*1.5+j*Math.sin(t*30)*.4));cat.arms.forEach((a,i)=>a.rotation.set(-2.6*j,0,(i?1:-1)*.4*j));cat.position.y=hen.position.y=Math.abs(Math.sin((t-19.1)*13))*.28*j;
   const jd=sg(t,18.35,18.5)*(1-j);face(cat,j>.5?{open:.12}:{open:1.38*blink(t+.95),pupil:.5,lx:-l});face(hen,j>.5?{open:.12}:{open:1.35,pupil:.5,lx:l});cat.mouth.scale.set(1.3,.2+jd*1.7+j*.9,1);hen.jaw.rotation.x=jd*.85+j*.3;tailWag(cat,t,6,.25);dadLean(1,{tilt:.12,f:{open:1.1,pupil:1.4,brow:-.35}});look(34.9,2.2,0,26.6,1.65,-.06,44);light(27,11,60);heartsAt(t,19.05,27,2.1,0,3,1,1,.4)}
 }else if(t<22.6){ // ------- family
  const u=t-19.5;U.d.value=.38;sun.color.set(0xffd9a0);sun.intensity=2.3;planks.forEach(p=>p.visible=false);dad.visible=true;const br=Math.sin(u*2.6);dad.position.set(-12,-2.75,0);dad.rotation.set(0,1.57,br*.0);dad.legs.forEach(l=>l.visible=false);dad.body.scale.set(1+br*.008,1+br*.014,1);dad.body.rotation.z=br*.025;dad.head.rotation.x=.2;dad.head.rotation.z=.09*Math.sin(u*1.3);dad.arms.forEach((a,i)=>a.rotation.set(-1.15,0,(i?1:-1)*.12));face(dad,{open:.1,brow:-.3});
  cat.position.set(-4.4,0,1.0);hen.position.set(-4.4,0,-.62);cat.rotation.set(0,1.57,0);hen.rotation.set(0,1.57,0);cat.body.rotation.z=.09+br*.03;hen.body.rotation.z=-.07+br*.03;cat.head.rotation.z=.1;hen.head.rotation.z=-.12;face(cat,{open:.12});face(hen,{open:.12});cat.mouth.scale.set(1.1,.35,1);tailWag(cat,t,4,.3);
  dad.updateMatrixWorld(true);chick.position.copy(dad.head.localToWorld(V(-.0,.84,.36)));chick.position.y+=Math.abs(Math.sin(u*8.5))*.35;chick.scale.setScalar(1.9);chick.rotation.y=1.57;chick.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1+Math.sin(u*24)*.8));face(chick,{open:Math.sin(u*2.4)>.1?.13:1.15,pupil:1.2});
  heartsAt(t,19.5,-5.5,4,0,9,2,2.3,1.6);const k=sg(u,0,3.1);look(lerp(14.5,11.5,k),lerp(3.4,4.2,k),lerp(4.4,1.4,k),-9,lerp(6.3,6.6,k),0,50);light(-8,17,95);
 }else{ // ------- black egg
  const u=t-22.6;U.d.value=.4;U.n.value=1;S.fog.color.set(0x141433);sun.color.set(0x8fa8ff);sun.intensity=.95;hemi.intensity=.75;hemi.color.set(0x7f8fe0);cat.visible=hen.visible=chick.visible=false;
  const w=pulse(u,.85,1.25,.08)+pulse(u,1.55,2.35,.08);beg.rotation.set(0,0,-.1+Math.sin(u*44)*.13*w);beg.position.set(200.75+Math.sin(u*57)*.02*w,.86+.05*Math.abs(Math.sin(u*30))*w,.35);
  const nc=Math.floor(cl((u-1.6)/.7)*4)/4*zig*2;bC.forEach((q,i)=>q.visible=u>1.6&&u<2.47&&Math.abs(((i/(zig*2)*2-.5+1)%2)-1)<nc/(zig*2)+.05);
  const o=back(u,2.45,2.62),oo=u>2.45?cl(o,0,1.15):0;bT.position.y=oo*.3;bT.rotation.z=oo*.1;bIn.visible=oo>0;const ey=sg(u,2.95,3.05)*((u>3.6&&u<3.72)?.08:1);bE.forEach((e,i)=>{e.visible=u>2.9;e.scale.set(1,Math.max(.05,ey),1);e.rotation.z=(i?1:-1)*.32;e.position.x=(i?1:-1)*.13+.03*Math.sin(sg(u,3.8,4.1)*3.14)});
  pl.position.set(200.75,1.25,1.5);pl.intensity=8*sg(u,1.6,2.5)*(1+.15*Math.sin(u*31));begM.emissiveIntensity=.35+.5*sg(u,1.6,2.5);
  feathers.slice(0,12).forEach((f,i)=>{f.visible=true;f.position.set(198+f.u[0]*6,.6+f.u[1]*2.6+Math.sin(u*1.4+i)*.3,-1+f.u[2]*3);f.scale.setScalar(.28)});
  const k=sg(u,0,2.7);look(200.6,lerp(3.0,1.75,k),lerp(9.8,4.7,k),lerp(200.3,200.72,k),lerp(1.7,1.05,k),0,42);light(201,11,60);shake(.02*w+.05*pulse(u,2.45,2.7,.08),t);
 }
 feathers.forEach(f=>{if(t<22.6)f.scale.setScalar(1)});
 sky.position.copy(cam.position);R.render(S,cam);cx.drawImage(R.domElement,0,0);
 if(t<2.2){const k=lerp(.8,1,back(t,0,.3)),a=1-sg(t,2.0,2.2);txt('EGG THIEF',300,132,a,k);txt('EPISODE 2',400,62,a,k)}
 if(t>25.9)txt('TO BE CONTINUED…',330,96,1,lerp(.6,1,back(t,25.9,26.2)));
}
window.EV={END};window.frame=t=>{draw(t);return out.toDataURL('image/jpeg',.94)};
await document.fonts.load('900 60px Inter');window.ready=1;
