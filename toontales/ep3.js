// ---- EPISODE 3: BUBBLE DRAGON
const END=27.4;
function meadow(x0,x1,z0,z1,y=0){const n=Math.round((x1-x0)/1.5),m=Math.round((z1-z0)/1.5),geo=new RoundedBoxGeometry(1.5,.5,1.5,2,.05),q=new T.Object3D();for(const c of[0,1]){const L=[];for(let i=0;i<n;i++)for(let j=0;j<m;j++)if(((i+j)&1)==c)L.push([x0+.75+i*1.5,z0+.75+j*1.5]);const I=new T.InstancedMesh(geo,M(c?0x5fc53b:0x6fd447),L.length);L.forEach(([x,z],k)=>{q.position.set(x,y-.25,z);q.updateMatrix();I.setMatrixAt(k,q.matrix)});I.receiveShadow=true;I.frustumCulled=false;S.add(I)}S.add(at(mk(x1-x0-.1,3.5,z1-z0-.1,0x9a6238,.2),(x0+x1)/2,y-2.2,(z0+z1)/2))}
meadow(-15,30,-33,12);farm(0);lava.visible=false;embers.forEach(e=>e.visible=false);S.fog.near=34;S.fog.far=95;
for(const[x,z,s]of[[-5.2,-5,1.2],[5.2,-6.2,1.2],[-9,-9,1.5],[14.5,-6,1.3],[18.5,-3.5,1.1],[12,-10.5,1.5],[2.5,-9.5,1.4],[21,-9,1.5],[-8,1,1.1]])tree(x,z,s);
for(let i=0;i<90;i++){const x=-12+rnd()*38,z=-9+rnd()*19;if((Math.abs(z-2.6)<1.9&&x>-2)||(Math.abs(x-.6)<3.2&&z>-3.5&&z<2.2))continue;flower(x,z,[0xff6fae,0xffffff,0x8f7bff,0xff5a4a,0xffc83a][i%5])}
for(let i=0;i<20;i++){const x=-8.4+i*1.5;S.add(at(mk(.24,1.2,.2,0xfff6e6,.05),x,.6,-7.6));for(const y of[.45,.85])S.add(at(mk(1.5,.17,.1,0xfff6e6,.03),x+.75,y,-7.6))}
{const b=G(S,-.1,0,-3.05);b.add(at(mk(1.7,.98,1.15,hayM,.1),0,.49,0),at(mk(.1,1.0,1.18,0xb5552b,.02),-.4,.49,0),at(mk(.1,1.0,1.18,0xb5552b,.02),.4,.49,0))}
// dragon
function Dragon(){const g=G(),p=M(0x8a4dff),d=M(0x6a2fe0),b=M(0xe9d5ff),h=M(0xfff0cf),w=M(0xff8fd0);
 g.legs=[-1,1].map(s=>{const l=G(g,s*.27,.36,0);l.add(at(mk(.38,.4,.44,p),0,-.16,0),at(mk(.4,.14,.56,d,.06),0,-.29,.07));return l});
 g.body=G(g,0,.34,0);g.body.add(at(mk(1.0,.86,.8,p,.15),0,.4,0),at(mk(.68,.66,.12,b,.05),0,.37,.38));for(let i=0;i<3;i++)g.body.add(at(mk(.6,.035,.04,0xd1b3f5,.01),0,.2+i*.18,.445));
 g.arms=[-1,1].map(s=>{const a=G(g.body,s*.6,.66,.05);a.add(at(mk(.24,.5,.28,p),0,-.19,0),at(mk(.26,.14,.3,d,.05),0,-.41,0));return a});
 g.head=G(g.body,0,.8,.05);g.head.add(at(mk(1.3,1.0,1.02,p,.18),0,.48,0),at(mk(.78,.42,.34,b,.12),0,.25,.6),at(mk(.09,.1,.05,0x7a4fb8,.02),-.17,.33,.765),at(mk(.09,.1,.05,0x7a4fb8,.02),.17,.33,.765));
 for(const s of[-1,1]){const c=new T.Mesh(new T.ConeGeometry(.14,.44,6),h);c.castShadow=true;c.position.set(s*.36,1.12,-.05);c.rotation.z=-s*.28;g.head.add(c)}
 g.ears=[-1,1].map(s=>{const e=G(g.head,s*.66,.62,-.1);const f=mk(.36,.3,.08,w,.04);f.rotation.z=s*.35;e.add(at(f,s*.16,.05,0));return e});
 for(let i=0;i<3;i++){const c=new T.Mesh(new T.ConeGeometry(.13-.02*i,.3,4),w);c.castShadow=true;g.head.add(at(c,0,1.04-.16*i*i*.5,-.12-.24*i))}
 for(let i=0;i<2;i++){const c=new T.Mesh(new T.ConeGeometry(.13,.28,4),w);c.rotation.x=-1.4;g.body.add(at(c,0,.62-i*.34,-.5))}
 g.wings=[-1,1].map(s=>{const a=G(g.body,s*.36,.72,-.4);const f=mk(.62,.42,.07,w,.03),e=mk(.68,.1,.1,d,.03);a.add(at(f,s*.34,.02,0),at(e,s*.34,.24,0));return a});
 g.eyes=[eye(g.head,-.32,.6,.51,1.15),eye(g.head,.32,.6,.51,1.15)];g.brows=[-1,1].map(s=>{const q=mk(.3,.07,.06,d,.02);g.head.add(at(q,s*.32,.92,.54));return q});
 g.mouth=mk(.26,.2,.05,0x5a1040,.05);g.head.add(at(g.mouth,0,.12,.77));
 g.tail=[];let t=G(g.body,0,.1,-.38);for(let i=0;i<4;i++){const s=G(t,0,i?.24:0,0);s.add(at(mk(.24-.03*i,.28,.24-.03*i,i%2?d:p,.05),0,.12,0));g.tail.push(s);t=s}{const c=new T.Mesh(new T.ConeGeometry(.17,.28,4),w);c.position.y=.36;t.add(c)}
 for(const s of[-1,1]){const c=mk(.17,.1,.03,0xff9ad5,.03);c.castShadow=false;g.head.add(at(c,s*.5,.36,.52))}
 S.add(g);return g}
const drg=Dragon();const tear=mk(.09,.14,.05,new T.MeshBasicMaterial({color:0x7fd8ff}),.04);tear.castShadow=false;drg.head.add(tear);
// bubbles
const bubU={t:{value:0}};const bubM=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:bubU,vertexShader:'varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec3 n,v;uniform float t;void main(){vec3 N=normalize(n);float f=1.-abs(dot(N,normalize(v)));vec3 i=.5+.5*cos(6.283*(f*1.1+N.y*.25+t*.12+vec3(0.,.33,.67)));vec3 c=mix(vec3(.72,.93,1.),i,.5);float a=.10+.78*pow(f,2.1);float h=smoothstep(.93,.96,dot(N,normalize(vec3(-.55,.62,.56))))+.7*smoothstep(.975,.985,dot(N,normalize(vec3(.5,-.5,.7))));gl_FragColor=vec4(mix(c,vec3(1.),clamp(h,0.,1.)),clamp(a+h*.85,0.,1.));}'});
const bubG=new T.SphereGeometry(1,40,28);const bubs=[];for(let i=0;i<26;i++){const b=new T.Mesh(bubG,bubM);b.renderOrder=5;b.u=[rnd(),rnd(),rnd()];S.add(b);bubs.push(b)}
function bub(i,x,y,z,r,t){const b=bubs[i];b.visible=true;b.position.set(x,y,z);const w=.045*Math.sin(t*7+i*2);b.scale.set(r*(1+w),r*(1-w),r*(1+w*.5));return b}
const pops=[];for(let i=0;i<36;i++){const p=mk(.13,.13,.13,new T.MeshBasicMaterial({color:[0xbff0ff,0xffc4f0,0xffffff][i%3]}),.04);p.castShadow=false;S.add(p);pops.push(p)}let pn=0;
function pop(t,t0,x,y,z,r){const d=t-t0;if(d<0||d>.3)return;for(let k=0;k<12&&pn<36;k++){const p=pops[pn++],a=k/12*6.283,e=(k%3-1)*.7;p.visible=true;p.position.set(x+Math.cos(a)*r*(1+d*3),y+Math.sin(a)*r*(1+d*3),z+e*r);p.scale.setScalar(r*1.6*(1-d/.3))}}
const smoke=[];for(let i=0;i<40;i++){const s=mk(.7,.7,.7,new T.MeshStandardMaterial({color:i%3?0x6b4a9c:0x8f6cc4,roughness:.9}),.2);s.u=[rnd(),rnd(),rnd()];s.castShadow=false;S.add(s);smoke.push(s)}
const gE=[-1,1].map(s=>{const e=mk(.3,.2,.05,new T.MeshBasicMaterial({color:0xf0a0ff}),.05);e.castShadow=false;S.add(e);return e});
const begM=new T.MeshStandardMaterial({color:0x1c1628,roughness:.22,metalness:.35,emissive:0x3a0f66,emissiveIntensity:.6,side:T.DoubleSide});const beg=G(S,.75,.86,.35);beg.scale.setScalar(1.3);const bB=eBot.clone(),bT=eTop.clone();bB.material=bT.material=begM;beg.add(bB,bT);const bC=crackSeg.map(c=>{const q=c.clone();q.material=new T.MeshBasicMaterial({color:0xc65cff});q.visible=true;beg.add(q);return q});
// ---- acting
const bpos=c=>{};
function runny(c,t,ph=0,sp=22){const s=Math.sin(t*sp+ph);c.legs[0].rotation.x=s;c.legs[1].rotation.x=-s;c.position.y+=Math.abs(s)*.12;c.body.rotation.x=.16;c.body.rotation.z=s*.05}
function chickOn(c,h){c.updateMatrixWorld(true);chick.position.copy(c.head.localToWorld(V(0,h,.02)))}
const DX=9,DZ=2.6;
function bx(t){return lerp(1.95,10.55,ln(t,8.6,12.2))}
function b1(t){if(t<6.62){const k=sg(t,6.08,6.6),r=.08+.8*k;return[.75,1.38+k*.15,1.12+r,r]}if(t<7.95){const k=sg(t,6.62,7.95);return[lerp(.75,1.95,k),lerp(1.53,1.85,k)+Math.sin(k*3.14)*1.75,lerp(2.0,-1.9,k),.88]}if(t<8.6){const k=sg(t,8.05,8.7);return[1.95,1.85+k*1.5,lerp(-1.9,-1.6,k),.88]}
 return[bx(t),3.3+.35*Math.sin((t-8.6)*2.4)+.95*sg(t,10.28,10.6),DZ-.1,.88]}
const gmp=(t,k)=>pulse(t,k,k+.5,.2);
function hug(t){}
function draw(t){
 [cat,hen,chick,dad,drg].forEach(reset);drg.wings.forEach(w=>w.rotation.set(0,0,0));dad.scale.setScalar(7);chick.scale.setScalar(1.12);dad.visible=drg.visible=false;egg.visible=false;pn=0;tear.visible=false;[hearts,dust,feathers,zz,bubs,pops,smoke,gE].forEach(a=>a.forEach(h=>h.visible=false));feathers.forEach(f=>f.scale.setScalar(1));beg.visible=t<1.36;
 bubU.t.value=t;const U=sky.material.uniforms;U.d.value=U.n.value=0;sun.intensity=2.5;hemi.intensity=1.75;cam.up.set(0,1,0);hearts.forEach(h=>h.rotation.y=0);
 const sleepDad=()=>{dad.visible=true;const br=Math.sin(t*2);dad.position.set(11.5,-2.75,-20);dad.rotation.set(0,-.15,0);dad.legs.forEach(l=>l.visible=false);dad.body.scale.set(1+br*.01,1+br*.018,1);dad.head.rotation.x=.3+br*.03;dad.head.rotation.z=.12;face(dad,{open:.06})};
 dad.legs.forEach(l=>l.visible=true);
 cat.position.set(.3,.95,-3.05);hen.position.set(2.1,.7,-3.0);cat.scale.setScalar(1.08);
 drg.position.set(.75,.22,.35);const dw=(k,sp=30)=>drg.wings.forEach((a,i)=>a.rotation.set(0,(i?1:-1)*(.35+k*.4*Math.sin(t*sp)),(i?1:-1)*(.2+k*.4*Math.sin(t*sp))));dw(.15,6);
 const dtail=(sp,am)=>drg.tail.forEach((s,i)=>{s.rotation.z=Math.sin(t*sp-i*.6)*am;s.rotation.x=i?.28:-1.25});dtail(5,.2);
 if(t<8.6){ // ---- farm: hatch, sneeze, bubble
  sleepDad();drg.visible=t>1.4;
  const w=ln(t,0,1.35);beg.rotation.set(0,0,Math.sin(t*48)*(.05+.17*w));beg.position.set(.75+Math.sin(t*61)*.03*w,.86+Math.abs(Math.sin(t*33))*.12*w,.35);beg.scale.setScalar(1.3*(1+.08*w*Math.sin(t*40)));
  const q=t-1.35;if(q>0&&q<1.6)smoke.forEach((s,i)=>{const a=s.u[0]*6.283,e=Math.min(1,q*7),r=(.25+s.u[1]*1.25)*(.35+.65*e)*(1+q*.35);s.visible=true;s.position.set(.75+Math.cos(a)*r,.75+(s.u[2]-.25)*1.9*e+q*.5,.5+Math.sin(a)*r*.75);const k=1-sg(q,.75+s.u[0]*.35,1.25+s.u[1]*.35);s.scale.setScalar(Math.max(.001,(.7+s.u[2]*.8)*e*k));s.rotation.set(q+i,q*1.5+i,0)});
  const ge=pulse(t,1.62,2.25,.1);gE.forEach((e,i)=>{e.visible=ge>0;e.position.set(.75+(i?1:-1)*.33,1.55,1.95);e.rotation.z=(i?1:-1)*.38;e.scale.set(1.1,ge*1.1*(t>1.95&&t<2.03?.1:1)+.01,1)});
  if(q>0&&q<1)for(let i=0;i<14;i++){const f=dust[i];const a=i*.449;f.visible=true;f.position.set(.75+Math.cos(a)*q*4.5,.9+q*(3+i%4)-q*q*6,.4+Math.sin(a)*q*4);f.rotation.set(q*9,i,q*7);f.scale.setScalar(1.1)}dust.forEach(d=>d.material.color.set(q>0&&q<1&&t<3?0x241a38:0xffffff));
  // trio behind the hay bale
  const duck=Math.max(pulse(t,1.35,1.95,.1)*.55,sg(t,5.55,5.8)*(1-sg(t,6.75,7.05)));cat.position.y-=duck*2.0;hen.position.y-=duck*1.7;const tr=Math.sin(t*50)*.02*(1-sg(t,2.9,3.2));cat.position.x+=tr;hen.position.x-=tr;
  cat.arms.forEach((a,i)=>a.rotation.set(-2.2,0,(i?-1:1)*.1));hen.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*.5);
  const scared=1-sg(t,2.95,3.2),pan=sg(t,4.75,4.95)*(1-sg(t,6.8,7.1));const look3=pulse(t,7.0,8.0);
  face(cat,{open:1.3*(scared<.5&&pan<.5?blink(t+.3):1),pupil:lerp(lerp(1.1,.5,scared),.45,pan),lx:.2,ly:lerp(-.5,.8,look3)});face(hen,{open:1.25,pupil:lerp(lerp(1.05,.5,scared),.45,pan),lx:-.5,ly:lerp(-.5,.8,look3)});cat.mouth.scale.set(1,.2+.9*Math.max(pulse(t,1.35,1.9),pan)+.7*pulse(t,8.1,8.8),1);hen.jaw.rotation.x=.5*Math.max(pulse(t,1.35,1.9),pan);cat.head.rotation.z=.16*pulse(t,3.0,4.6)-.14*look3;hen.head.rotation.z=-.16*pulse(t,3.2,4.6)+.14*look3;
  if(t<6.75){chickOn(cat,1.0);chick.scale.setScalar(1.12)}else{const j=ln(t,6.95,7.3);chickOn(cat,1.0);chick.position.lerp(V(1.95,1.26,-1.9),j);chick.position.y+=Math.sin(j*3.14)*.7}
  face(chick,{open:1.2,pupil:lerp(.65,1.15,sg(t,3,3.3))*(1-.4*pan),ly:look3});chick.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.3+look3*(.5+.5*Math.sin(t*20))));
  // dragon acting
  const wave=pulse(t,3.05,3.75,.12),inh=sg(t,4.55,5.95)*(1-sg(t,6.02,6.08)),ah=inh*(.75+.25*Math.sin(t*9)),sn=Math.exp(-Math.max(0,t-6.05)*5)*(t>6.03?1:0),tw=pulse(t,3.95,4.6,.1);
  drg.legs.forEach((l,i)=>{l.rotation.x=-1.35;l.position.y=.22});drg.head.rotation.z=.2*pulse(t,2.7,3.4,.15)-.14*pulse(t,3.4,3.95);drg.arms[1].rotation.z=2.3*wave+Math.sin(t*22)*.35*wave;drg.arms.forEach((a,i)=>a.rotation.x=-.5-1.2*sn);
  drg.head.rotation.x=-.62*ah+.5*sn+Math.sin(t*46)*.03*tw;drg.body.scale.set(1+.1*ah,1+.13*ah-.12*sn,1+.1*ah);drg.body.rotation.x=-.12*ah+.22*sn;drg.position.y+=.18*Math.abs(Math.sin(cl((t-6.05)/.35)*3.14));
  face(drg,{open:t>6.03&&t<6.4?.08:lerp(1.12*blink(t+.65),.28,inh),pupil:1.25,ly:.2+.6*tw,brow:inh>.3?-.5:0});drg.mouth.scale.set(.9+.5*ah+.4*sn,.18+1.15*ah+1.2*sn+.35*wave,1);if(t>6.6)face(drg,{open:1.2*blink(t+1.1),pupil:1.25,ly:.9*pulse(t,6.7,7.6),lx:.6*sg(t,7.2,7.7)});
  drg.updateMatrixWorld(true);if(t>2.9&&t<6.1){const f=feathers[0],k=ln(t,2.9,3.95),n=drg.head.localToWorld(V(0,.5,.72));f.visible=true;f.scale.setScalar(1.35);f.position.set(lerp(1.6,n.x,k)+Math.sin(t*5)*.45*(1-k),lerp(4.3,n.y,k),lerp(1.2,n.z,k)+.03);f.rotation.set(-1.1*k,0,Math.sin(t*5)*.8*(1-k)+1.4)}else if(t>=6.1&&t<6.9){const d=t-6.1,f=feathers[0];f.visible=true;f.position.set(.75+d*3,1.6+d*3,1.5+d*4);f.rotation.set(d*20,d*10,0)}
  if(t>6.08){const b=b1(t);const r=b[3];if(t>7.95){chick.position.set(b[0],b[1]-.45,b[2]);chick.rotation.z=Math.sin(t*5)*.4*sg(t,8,8.3);chick.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1+Math.sin(t*34)*.8));face(chick,{open:1.3,pupil:.7})}bub(0,b[0],b[1],b[2],r*(1+.16*Math.exp(-Math.max(0,t-7.95)*7)*Math.sin((t-7.95)*30)*(t>7.95?1:0)),t);
   for(let i=1;i<6;i++){const d=t-6.1-i*.05;if(d>0&&d<1.5)bub(i,.75+(bubs[i].u[0]-.5)*d*3,1.5+d*(.6+bubs[i].u[1]),1.6+d*1.6*bubs[i].u[2],.12+.12*bubs[i].u[1],t)}}
  // camera
  if(t<2.75){const z=sg(t,0,1.3),z2=sg(t,1.35,1.5);look(.95,2.7,lerp(lerp(9.8,8.6,z),8.0,z2),1.0,1.75,-.2,42);shake(.02*w*(t<1.35?1:0)+.16*Math.exp(-Math.max(0,q)*6)*(q>0?1:0),t)}
  else if(t<4.6){const k=sg(t,2.75,4.5);look(lerp(1.2,.95,k),2.35,lerp(7.6,6.9,k),.98,1.8,0,42)}
  else if(t<6.95){const k=sg(t,4.6,6.0),b=sg(t,6.05,6.5);look(1.0,lerp(2.0,2.4,b),lerp(lerp(6.9,6.1,k),9.0,b),1.0,lerp(1.65,1.85,b),0,42);shake(.012*inh+.2*sn,t)}
  else{const k=sg(t,7,8.5);look(1.25,lerp(2.3,2.7,k),lerp(9.0,8.4,k),1.3,lerp(1.8,2.3,k),-.6,44)}
  light(1,13,70);
 }else if(t<14.2){ // ---- chase + bubble storm
  sleepDad();drg.visible=true;const storm=t>=12.2,cb=t-13.0,hb=t-13.25;cat.scale.setScalar(1);
  const B=b1(Math.min(t,12.2));let by=B[1]+(storm?(t-12.2)*1.3:0);
  if(!storm){cat.position.set(B[0]-.15,0,DZ);hen.position.set(B[0]-1.7,0,DZ-.95);drg.position.set(B[0]-3.1,0,DZ+.35);[cat,hen,drg].forEach(c=>c.rotation.y=1.57);runny(cat,t);runny(hen,t,1);runny(drg,t,2,26);drg.body.rotation.z*=2.6;
   cat.arms.forEach((a,i)=>a.rotation.set(-2.9+Math.sin(t*18+i*2)*.25,0,(i?1:-1)*.25));for(const j0 of[9.15,10.02,11.2]){const k=ln(t,j0,j0+.55);if(k>0&&k<1){cat.position.y=Math.sin(k*3.14)*1.05;cat.arms.forEach((a,i)=>a.rotation.set(-3.1,0,(i?-1:1)*.12));cat.scale.set(.94,1.09,.94)}}
   hen.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1.3+Math.sin(t*36)*.9));hen.position.y+=.35*Math.abs(Math.sin(t*4));hen.jaw.rotation.x=.3+.25*Math.sin(t*18);cat.head.rotation.x=-.35;hen.head.rotation.x=-.25;drg.arms.forEach((a,i)=>a.rotation.set(-1.5+Math.sin(t*26+i*3)*.4,0,0));drg.mouth.scale.set(1.2,.9,1);dtail(12,.4);dw(1);
   face(cat,{open:1.25,pupil:.8,ly:1});face(hen,{open:1.2,pupil:.7,ly:1});face(drg,{open:1.2,pupil:1.25,ly:.5});cat.mouth.scale.set(1.1,.9,1);tailWag(cat,t,14,.3,.1);
   const m=B[0]-1.0;look(m+2.6,2.9,14.6,m+.1,2.35,DZ,44);light(m,13,70)}
  else{const inh=sg(t,12.2,12.6)*(1-sg(t,12.63,12.68)),sn=t>12.65?Math.exp(-(t-12.65)*2.6)*(.7+.3*Math.sin(t*38)):0;drg.position.set(DX,0,DZ+.5);drg.head.rotation.x=-.6*inh+.35*sn;drg.body.scale.set(1+.1*inh,1+.14*inh-.08*sn,1);drg.position.y=.12*sn*Math.abs(Math.sin(t*30));face(drg,{open:sn>.25?.08:lerp(1.2,.25,inh),pupil:1.2,brow:inh>.4?-.5:0,ly:t>13.4?1:0});drg.mouth.scale.set(1+.4*sn,.2+1.1*inh+1.1*sn,1);drg.arms.forEach((a,i)=>a.rotation.set(-1.1*sn-.3,0,(i?1:-1)*.5*sn));dtail(9,.3);dw(.5+sn);
   const up=d=>d>0?d*1.05+d*d*.9:0;cat.position.set(DX+1.62,up(cb),DZ-.4);hen.position.set(DX-1.62,up(hb),DZ-.5);cat.rotation.y=-.45;hen.rotation.y=.45;
   if(cb>0){cat.rotation.set(Math.sin(t*3)*.35,-.3,sg(cb,0,1)*.7);cat.arms.forEach((a,i)=>a.rotation.set(-2+Math.sin(t*20+i*2)*.8,0,(i?1:-1)*.7));cat.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*20+i*3)*.7)}else cat.arms.forEach((a,i)=>a.rotation.set(-1.6*sg(t,12.4,12.55),0,(i?-1:1)*.4));
   if(hb>0){hen.rotation.set(0,.4,-sg(hb,0,1)*1.1);hen.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1.2+Math.sin(t*36)*.9))}face(cat,{open:1.35,pupil:.45});face(hen,{open:1.3,pupil:.5});cat.mouth.scale.set(1.2,cb>0?1.4:.5,1);hen.jaw.rotation.x=hb>0?.6:.1;
   if(cb>-.25){const k=back(cb,-.25,.05);bub(1,cat.position.x-.1*cb,cat.position.y+1.18,cat.position.z,1.42*Math.max(.05,k),t)}if(hb>-.25){const k=back(hb,-.25,.05);bub(2,hen.position.x,hen.position.y+1.05,hen.position.z,1.32*Math.max(.05,k),t)}
   for(let i=4;i<26;i++){const u=bubs[i].u,d=t-12.66-u[0]*.55;if(d>0){const a=(u[1]-.5)*2.6;bub(i,DX+Math.sin(a)*d*3.4,1.4+d*(1.2+u[2]*1.8),DZ+1.4+Math.cos(a)*d*1.3-d*d*.8,(.16+u[2]*.34)*Math.min(1,d*5),t)}}
   look(DX,2.3,lerp(13.4,14.3,sg(t,12.7,14)),DX,lerp(1.9,2.6,sg(t,13,14.2)),DZ,44);shake(.14*sn*(t<13?1:.3),t);light(DX,13,70)}
  if(!storm||by<9){chick.position.set(storm?B[0]:B[0],by-.45,B[2]);chick.rotation.set(0,1.2,Math.sin(t*4)*.4);chick.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1+Math.sin(t*34)*.8));face(chick,{open:1.3,pupil:.75,ly:-.6});const bo=t>10.28?Math.exp(-(t-10.28)*6)*Math.sin((t-10.28)*28)*.18:0;bub(0,B[0],by,B[2],.88*(1+bo),t);if(storm)chick.position.x=bubs[0].position.x=B[0]}
 }else if(t<17.2){ // ---- in the sky
  const u=t-14.2;const fl=(i,x,y,z,r,o)=>{o.position.set(0,0,0);const c=V(x+Math.sin(u*1.1+i)*.25,y+u*.35+Math.sin(u*1.7+i*2)*.2,z);bub(i,c.x,c.y,c.z,r,t);return c};
  let c=fl(1,DX+1.0,16.4,1,1.42,cat);cat.rotation.set(0,-.35,Math.sin(u*1.3)*.5+.35);cat.position.copy(c).add(V(0,-1.18,0).applyEuler(cat.rotation));cat.scale.setScalar(1);cat.arms.forEach((a,i)=>a.rotation.set(-1.5+Math.sin(t*5+i*3)*.4,0,(i?1:-1)*.6));face(cat,{open:1.3*blink(t),pupil:.6,lx:-.4,ly:-.6});cat.mouth.scale.set(1,.6,1);tailWag(cat,t,4,.3);
  c=fl(2,DX-1.45,13.9,1.4,1.32,hen);hen.rotation.set(0,.3,3.14+Math.sin(u*1.5)*.35);hen.position.copy(c).add(V(0,-1.05,0).applyEuler(hen.rotation));hen.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.8+Math.sin(t*9)*.5));face(hen,{open:1.15,pupil:.7,ly:.4});
  c=fl(0,DX+1.55,13.1,2.4,.88,chick);chick.rotation.set(0,-.4,Math.sin(u*2.2)*.4);chick.position.copy(c).add(V(0,-.45,0).applyEuler(chick.rotation));chick.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1.2+Math.sin(t*20)*.7));face(chick,{open:Math.sin(u*3)>.3?.14:1.2,pupil:1.2});
  for(let i=5;i<20;i++){const q=bubs[i].u;bub(i,DX+(q[0]-.5)*11,9+((q[1]*13+u*(1+q[2]))%13),-4+q[2]*5,.15+q[2]*.35,t)}
  const k=sg(u,.75,2.6);dad.visible=true;const dy=lerp(-13,8.2,k);dad.position.set(DX-.6,dy,-21);dad.rotation.set(.1,.12,Math.sin(u*1.2)*.12);dad.legs.forEach((l,i)=>l.rotation.x=Math.sin(u*2+i)*.2);dad.head.rotation.x=.25;dad.head.rotation.z=.14;dad.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.5+.2*Math.sin(u*2)));face(dad,{open:.06});bub(3,DX-.6,dy+8.1,-21,10.6,t);
  zz.forEach((z,i)=>{const p=((t*.45+i/3)%1);z.visible=true;z.position.set(DX+4.5+p*3,dy+15+p*5,-14);z.scale.setScalar(3+p*4);z.rotation.z=Math.sin(t*3+i)*.3});
  look(DX,15.2,15.5,DX,15.4+u*.2,0,46);light(DX,14,90);sun.position.y+=14;sun.target.position.y=14;
 }else if(t<19.35){ // ---- lonely dragon
  const u=t-17.2;drg.visible=true;cat.visible=hen.visible=chick.visible=false;drg.position.set(DX,0,DZ);const up=sg(u,.1,.35)*(1-sg(u,.95,1.1)),sad=sg(u,.95,1.15)*(1-sg(u,1.55,1.65)),idea=sg(u,1.6,1.72);
  drg.head.rotation.x=-.42*up+.3*sad-.4*idea;drg.head.rotation.y=.35*Math.sin(u*5)*up;drg.ears.forEach((e,i)=>e.rotation.z=(i?-1:1)*(.7*sad+.25*up));drg.arms.forEach((a,i)=>a.rotation.set(-1.15*sad-2.4*idea,0,(i?-1:1)*(.45*sad)));drg.body.scale.set(1,1-.06*sad,1);drg.position.y=.22*Math.abs(Math.sin(idea*3.14));face(drg,{open:lerp(1.15,.8,sad)+.2*idea,pupil:lerp(1.35,1.45,sad)*(1-.55*idea),ly:up-.8*sad+idea,brow:sad>.3?-.6:0});drg.mouth.scale.set(.8,.18+1.1*idea,1);dtail(3,.1);dw(.1,4);
  if(u>1.0&&u<1.65){tear.visible=true;const k=((u-1.0)/.62)%1;tear.position.set(-.34,.42-k*.35,.56);tear.scale.setScalar(1.3)}
  for(let i=5;i<12;i++){const q=bubs[i].u;bub(i,DX+(q[0]-.5)*5,.8+((q[1]*5+u*.8)%5),DZ-2-q[2]*2,.14+q[2]*.2,t)}
  const k=sg(u,0,1.5);look(DX+lerp(.7,.2,k),1.75,lerp(9.2,7.4,k),DX,1.25,DZ,42);light(DX,9,60);
 }else if(t<22.3){ // ---- rescue
  const u=t-19.35;drg.visible=true;drg.position.set(DX-1.75,0,DZ+.1);drg.rotation.y=1.1;const bl=pulse(u,.0,.55,.12);drg.head.rotation.x=.08+.05*Math.sin(t*50)*bl;drg.mouth.scale.set(1.1,1.2*bl+.2,1);drg.body.scale.set(1-.05*bl,1-.05*bl,1);face(drg,{open:bl>.3?.3:1.25,pupil:1.2,brow:bl>.3?-.4:0,ly:.6});drg.arms.forEach((a,i)=>a.rotation.set(-1.2*bl-.2,0,0));dw(.6);dtail(10,.3);
  const CX=DX+.75,CY=1.2,hits=[.85,1.45,1.95],popT=2.55;const gr=back(u,.0,.55);let sq=0;for(const h of hits)if(u>h)sq+=Math.exp(-(u-h)*7)*Math.cos((u-h)*20)*.32;if(u<popT){const r=1.38*Math.max(.05,gr);const b=bub(0,lerp(DX-.75,CX,cl(gr)),CY*cl(gr,.3,1.05),DZ,r,t);b.scale.set(r*(1+sq*.7),r*(1-sq),r*(1+sq*.7));b.position.y=Math.max(r*(1-sq),.2)}pop(t,19.35+popT,CX,CY,DZ,1.4);
  const drop=(o,h,off,tx,tz,land,H,ry)=>{const top=2.62;if(u<h){const d=h-u;o.position.set(CX+off,top+d*12,DZ);o.visible=true;o.rotation.set(0,ry,Math.sin(u*9)*.25)}else{const k=ln(u,h,land);o.position.set(lerp(CX+off,tx,k),lerp(top-.25,0,k)+Math.sin(k*3.14)*H,lerp(DZ,tz,k));o.rotation.set(k<1?-k*6.283:0,ry*(1-k),0);if(k>=1){const e=Math.exp(-(u-land)*9)*Math.cos((u-land)*22);o.scale.multiply(V(1+.2*e,1-.24*e,1+.2*e))}}};
  cat.scale.setScalar(1);drop(cat,1.45,.1,DX+2.0,DZ-.5,2.15,1.5,.3);drop(hen,1.95,0,DX+.75,DZ-1.5,2.6,1.6,-.3);
  if(u<.85){chick.position.set(CX,2.62+(.85-u)*12,DZ);chick.rotation.z=u*8}else{const k=ln(u,.85,1.4);drg.updateMatrixWorld(true);const h=drg.head.localToWorld(V(0,.98,.12));chick.position.lerpVectors(V(CX,2.4,DZ),h,k);chick.position.y+=Math.sin(k*3.14)*1.2;chick.rotation.set(0,1.0*k,(1-k)*6.28)}
  for(const c of[cat,hen,chick]){const a=c==chick?26:20;c.arms.forEach((x,i)=>{if(c==cat)x.rotation.set(-2.7+Math.sin(t*a+i)*.3,0,(i?1:-1)*.5);else x.rotation.z=(i?1:-1)*(1.4+Math.sin(t*a)*.7)})}
  face(cat,u<1.45?{open:1.35,pupil:.5}:{open:1.2,pupil:1.1});face(hen,u<1.95?{open:1.3,pupil:.5}:{open:1.2,pupil:1});face(chick,u<.85?{open:1.3,pupil:.7}:{open:.14});cat.mouth.scale.set(1.2,1.2,1);hen.jaw.rotation.x=.45;
  look(DX+.2,2.9,15.0,DX+.15,2.75,DZ,46);shake(.05*Math.abs(sq),t);light(DX,12,70);
 }else{ // ---- friends... and a very big shadow
  const u=t-22.3,sh=sg(u,2.15,2.75),upk=sg(u,2.4,2.65);drg.visible=true;drg.position.set(DX,0,DZ+.15);cat.scale.setScalar(1);cat.position.set(DX-1.42,0,DZ);hen.position.set(DX+1.45,0,DZ);const jn=sg(u,.1,.4)*(1-upk);const s=Math.sin(u*4.2)*.045*jn;
  cat.rotation.set(0,.25*jn,-.09*jn+s);hen.rotation.set(0,-.25*jn,.09*jn+s);drg.rotation.z=s;cat.arms[1].rotation.set(-.6*jn,0,1.0*jn);hen.arms[0].rotation.z=-1.0*jn;drg.arms.forEach((a,i)=>a.rotation.set(-.4,0,(i?1:-1)*1.0*jn));cat.head.rotation.z=-.1*jn;hen.head.rotation.z=.12*jn;dtail(9,.35);dw(.5,14);tailWag(cat,t,5,.3);chickOn(drg,.98);chick.position.y+=Math.abs(Math.sin(u*9))*.1*(1-upk);chick.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.8+Math.sin(u*24)*.6*(1-upk)));
  if(upk<.5){face(cat,{open:.12});face(hen,{open:.12});face(chick,{open:.13});face(drg,{open:Math.sin(u*2.6+.6)>.0?.12:1.15,pupil:1.35});drg.mouth.scale.set(1.2,.75,1);cat.mouth.scale.set(1.1,.35,1)}
  else{for(const c of[cat,hen,drg]){face(c,{open:1.38,pupil:.42,ly:1});c.head.rotation.x=-.32*upk}face(chick,{open:1.3,pupil:.55,ly:1});cat.mouth.scale.set(1,1,1);drg.mouth.scale.set(1,.9,1);hen.jaw.rotation.x=.4}
  hearts.forEach((h,i)=>{const d=u-.25-h.u[0]*1.2;if(d<0||d>1.5||u>2.5)return;h.visible=true;h.position.set(DX+(h.u[1]-.5)*4.4+Math.sin(d*4+i)*.15,2.1+d*1.3+h.u[2]*.5,DZ+.8);h.scale.setScalar((.2+h.u[2]*.2)*Math.min(1,d*6)*(1-sg(d,1.1,1.5)));h.rotation.y=Math.sin(d*5+i)*.5});
  sun.intensity=lerp(2.5,1.05,sh);hemi.intensity=lerp(1.75,1.25,sh);U.d.value=.35*sh;light(DX,12,70);
  if(u<3.05){const k=sg(u,0,1.8);look(DX+lerp(.6,0,k),2.1,lerp(13.6,12.2,k),DX,1.75,DZ,44)}
  else{const d=u-3.05,P=.55,wk=.95,fl=1.25;let y=19.5+Math.sin(d*2)*.4;const f=d-fl;if(f>0)y-=f*f*12+f*2;dad.visible=true;const aw=sg(d,wk,wk+.07);dad.position.set(DX,y-8,-9);dad.rotation.set(.42+Math.max(0,f)*.15,0,Math.sin(d*3)*.08*(1-aw));dad.head.rotation.x=.25;dad.head.rotation.z=.12*(1-aw);dad.legs.forEach((l,i)=>l.rotation.x=aw?Math.sin(t*22+i*3)*.6:.2);dad.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.5+aw*(.9+Math.sin(t*28)*.7)));face(dad,aw>.5?{open:1.3,pupil:.42,ly:-.8}:{open:.06});dad.jaw.rotation.x=.75*sg(d,fl-.1,fl+.05);
   if(d<P)bub(3,DX,y+.1,-9,10.4,t);{const q=d-P;if(q>0&&q<.3)for(let k=0;k<30;k++){const p=pops[k],a=k/30*6.283;p.visible=true;p.position.set(DX+Math.cos(a)*10.4*(1+q),y+Math.sin(a)*10.4*(1+q),-9);p.scale.setScalar(9*(1-q/.3))}}
   for(const c of[cat,hen,drg,chick])c.rotation.y=3.0;look(DX,.75,11.8,DX,9.0,0,66);shake(f>0?.03+f*.05:0,t);light(DX,16,95)}
 }
 sky.position.copy(cam.position);R.render(S,cam);cx.drawImage(R.domElement,0,0);
 if(t<2.0){const k=lerp(.8,1,back(t,0,.3)),a=1-sg(t,1.8,2.0);txt('EGG THIEF',300,132,a,k);txt('EPISODE 3',400,62,a,k)}
 if(t>26.55)txt('TO BE CONTINUED…',1640,96,1,lerp(.6,1,back(t,26.55,26.8)));
}
window.EV={END};window.frame=t=>{draw(t);return out.toDataURL('image/jpeg',.94)};
await document.fonts.load('900 60px Inter');window.ready=1;
