//@include iceworld.js
// ---- CHOICE SHORT 1: WHICH BRIDGE IS SAFE? (hook in the first half second, loops)
const END=16.4,Z0=800,LN=[3.5,0,-3.5],L0=0,L1=12.6;
const at0=(o,x,y,z)=>{S.add(at(o,x,y,Z0+z));return o};
const riv=new T.Mesh(new T.PlaneGeometry(160,120),wMat('1.0'));riv.rotation.x=-Math.PI/2;at0(riv,10,-4.6,0);
// two islands
for(const[a,b]of[[-14,L0],[L1,30]]){at0(mk(b-a,5.4,15,0x8a5a36,.3),(a+b)/2,-3.0,0);at0(mk(b-a+.1,.55,15.2,0x6fd447,.2),(a+b)/2,-.27,0);for(let i=0;i<12;i++){const x=a+rnd()*(b-a),z=(rnd()-.5)*13;if(LN.some(l=>Math.abs(l-z)<1.4))continue;flower(x,Z0+z,[0xff6fae,0xffffff,0x8f7bff,0xffc83a][i%4])}}
for(const[x,z,s]of[[-6,-6.3,1.4],[-5,6.2,1.5],[-10,-3,1.8],[-11,3,1.9],[-9,0,1.7]])tree(x,Z0+z,s);
const N1=11,bx=i=>L0+(i+.5)*(L1-L0)/N1,BW=(L1-L0)/N1;
// 1 strong looking wood, 2 ice, 3 bubbles
const W1=[],I2=[],B3=[];const br=[0xb9793f,0xa7682f,0xc98a4c];
for(let i=0;i<N1;i++){const g=G(S);g.add(at(mk(BW*.93,.34,2.5,br[i%3],.06),0,-.17,0));for(const s of[-1,1]){g.add(at(mk(.24,1.15,.24,0x7a4a26,.05),0,.45,s*1.2),at(mk(BW,.16,.16,0x7a4a26,.05),0,.95,s*1.2))}g.u=[rnd(),rnd(),rnd()];W1.push(g);
 const q=G(S);q.add(at(mk(BW*.97,.3,2.5,IC[i%3],.07),0,-.15,0));q.u=[rnd(),rnd(),rnd()];I2.push(q);
 const b=new T.Mesh(new T.SphereGeometry(1,30,20),bM);b.renderOrder=5;S.add(b);B3.push(b)}
for(const l of LN)for(const x of[L0-.15,L1+.15])for(const s of[-1,1])at0(mk(.4,1.7,.4,0xffffff,.08),x,.8,l+s*1.45);
const signs=LN.map((l,i)=>{const g=G(S,L1+1.0,0,Z0+l);return g});
const HK=G(S,60,0,Z0);const HP=[];for(let i=0;i<9;i++){const g=G(HK,(i-4)*1.1,0,0);g.add(at(mk(1.02,.28,2.4,br[i%3],.06),0,-.14,0));for(const s of[-1,1])g.add(at(mk(.18,1,.18,0x7a4a26,.04),0,.4,s*1.1),at(mk(1.1,.1,.1,0xe9d3a0,.03),0,.86,s*1.1));g.u=[rnd()-.5,rnd()-.5,rnd()];HP.push(g)}
for(const s of[-1,1]){HK.add(at(mk(9,5,12,0x8a5a36,.3),s*9.5,-2.8,0),at(mk(9.1,.5,12.1,0x6fd447,.2),s*9.5,-.25,0));for(let i=0;i<3;i++)tree(60+s*(8+i*2),Z0-4.6+i*.6,1.2+rnd()*.4)}
const conf=[];for(let i=0;i<80;i++){const c=mk(.2,.28,.05,new T.MeshStandardMaterial({color:[0xff4f6d,0xffd23a,0x36b7ff,0x4fd06a,0x9a6bff][i%5]}),.01);c.castShadow=false;c.u=[rnd(),rnd(),rnd()];S.add(c);conf.push(c)}
const drops=[];for(let i=0;i<60;i++){const d=mk(.34,.34,.34,new T.MeshStandardMaterial({color:i%3?0x9fe4ff:0xffffff,roughness:.2,emissive:0x3a8fc0,emissiveIntensity:.3}),.1);d.castShadow=false;S.add(d);drops.push(d)}let dn=0;
function splashAt(t,t0,x,z,s=1){const d=t-t0;if(d<0||d>1)return;for(let k=0;k<18&&dn<60;k++){const p=drops[dn++],a=k*2.4,v=1.2+(k%4)*.7;p.visible=true;p.position.set(x+Math.cos(a)*v*d*s*1.5,-4.4+(7.5+(k%3)*2.6)*d*s-11*d*d*s,z+Math.sin(a)*v*d*s*1.5);p.scale.setScalar(s*(1.25-d));p.rotation.set(d*8,k,d*6)}}
function walk(c,t,sp=15){const s=Math.sin(t*sp);c.legs[0].rotation.x=s*.8;c.legs[1].rotation.x=-s*.8;c.position.y+=Math.abs(s)*.09}
function dunk(c,t,t0,x,z,y0=0){const d=t-t0;if(d<.62){c.position.set(x,y0+1.2*d-13.5*d*d,Z0+z);c.rotation.z=0;c.body.rotation.x=d*2.2;face(c,{open:1.4,pupil:.4,ly:1})}else{c.position.set(x,-5.35+Math.sin(t*4+z)*.12-.9*Math.exp(-(d-.62)*4),Z0+z);c.body.rotation.x=0;face(c,{open:[.65,.65],pupil:.9,lx:Math.sin(t*2)*.5})}}
// timeline
const HB=.32,WD=1.55,G_=4.35,B1=6.35,B2=9.0,GO3=9.75,OK3=13.0,POP=15.75;
function draw(t){
 all.concat(dad).forEach(c=>{reset(c);c.rotation.order='XYZ';c.visible=false;c.legs.forEach(l=>l.visible=true)});drg.wings.forEach((a,i)=>a.rotation.set(0,(i?1:-1)*.35,(i?1:-1)*.2));chick.scale.setScalar(1.15);dad.scale.setScalar(3.1);
 egg.visible=false;[hearts,dust,feathers,zz,puff,crackL,conf,snowP,drops].forEach(a=>a.forEach(h=>h.visible=false));caps.forEach(c=>c.visible=false);mounds.forEach(m=>m.visible=false);[big,fish,hat,carrot,surf,floe,lump,ped,snowman].forEach(o=>o.visible=false);mist.forEach(m=>m.visible=false);pk=dn=0;watU.t.value=t;clouds.forEach((c,i)=>{c.position.set(-70-(i%4)*9,10+(i*5%24),Z0-44+(i*17%88));c.rotation.y=1.57});
 sun.intensity=2.4;hemi.intensity=1.75;const hook=t<WD;HK.visible=hook;let lab=0;
 const sway=(i,k,t)=>Math.sin(t*2.2+i*.6)*.03*k;
 // giant's sag on bridge 3
 const gx=t<GO3?-3.6:t<OK3?lerp(-3.0,L1+1.9,ln(t,GO3,OK3)):L1+1.9,on3=gx>-.6&&gx<L1+.6;const pp=t>=POP;
 W1.forEach((g,i)=>{const d=t-B1-Math.abs(i-6)*.035-g.u[0]*.03;g.position.set(bx(i),-.34*Math.sin((i+.5)/N1*3.14)+sway(i,1,t),Z0+LN[0]);g.rotation.set(0,0,0);if(d>0){g.position.y-=1*d+9.5*d*d;g.rotation.set((g.u[1]-.5)*d*7,0,(g.u[2]-.5)*d*9);if(d>.7)g.visible=false;else g.visible=true}else{g.visible=!hook;const c=t-(B1-.5);if(c>0)g.position.y+=Math.sin(t*80+i)*.035}});
 I2.forEach((g,i)=>{const d=t-B2-Math.abs(i-7)*.03-g.u[0]*.03;g.position.set(bx(i),-.34*Math.sin((i+.5)/N1*3.14)+sway(i,.6,t),Z0+LN[1]);g.rotation.set(0,0,0);g.visible=!hook;if(d>0){g.position.y-=1*d+9.5*d*d;g.rotation.set((g.u[1]-.5)*d*8,(g.u[0]-.5)*d*5,(g.u[2]-.5)*d*9);if(d>.7)g.visible=false}});
 B3.forEach((b,i)=>{const x=bx(i),dx=(x-gx),pr=on3?Math.exp(-dx*dx*.16):0;const jig=t>OK3&&!pp?Math.sin(t*16+i*.8)*.07:0;const r=.86;b.visible=!hook&&!pp;const y=-.55-.35*Math.sin((i+.5)/N1*3.14)-pr*1.05+jig+sway(i,1.3,t);b.position.set(x,y-.25,Z0+LN[2]);b.scale.set(r*(1+pr*.25),r*(1-pr*.32),1.3*(1+pr*.12))});
 if(pp)for(let k=0;k<44;k++){const d=t-POP,p=conf[k];p.visible=d<.45;p.position.set(bx(k%11)+(p.u[0]-.5)*3*(1+d*4),-.5+(p.u[1]-.3)*4*(1+d*3),Z0+LN[2]+(p.u[2]-.5)*4*(1+d*3));p.rotation.set(d*20,k,0)}
 if(hook){ // ---- snap in the first half second
  const d=t-HB;HP.forEach((g,i)=>{const q=d-Math.abs(i-4)*.04;g.position.set((i-4)*1.1,-.3*Math.sin((i+.5)/9*3.14),0);g.rotation.set(0,0,0);if(q>0){g.position.y-=1.5*q+9*q*q;g.position.x+=g.u[0]*q*3;g.rotation.set(g.u[0]*q*9,0,g.u[1]*q*9)}else g.position.y+=Math.sin(t*90+i)*.05});
  hen.visible=true;const hx=60+lerp(-.9,.25,cl(t/HB));if(d<0){hen.position.set(hx,-.28,Z0);hen.rotation.y=1.2;walk(hen,t+.3,22);hen.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*1.2);face(hen,{open:1.3,pupil:.5,ly:-1})}else{const hang=.3;const y=d<hang?.5*Math.sin(d/hang*1.57):.5-13*(d-hang)*(d-hang);hen.position.set(60.25,y-.28,Z0);hen.rotation.y=.9;hen.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1.7+Math.sin(t*60)*.9));hen.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*50+i*3));hen.jaw.rotation.x=.7;face(hen,{open:1.42,pupil:.4,ly:d<hang?0:.8})}
  for(let i=0;i<8;i++){const f=feathers[i];if(d>0){f.visible=true;f.position.set(60.2+(f.u[0]-.5)*3*(1+d),1+d*(1+f.u[1]*2)-d*d*1.4,Z0+1+(f.u[2]-.5)*3);f.rotation.set(t*6,i,t*5)}}
  splashAt(t,HB+.92,60.25,Z0,1.2);look(60+4.6,lerp(1.6,.9,sg(d,.3,1)),Z0+10.2,60.1,lerp(.9,-1.4,sg(d,.35,1.0)),Z0,46);shake(d>0?.16*Math.exp(-d*5):.02,t);light(60,12,70);sun.position.z+=Z0;sun.target.position.z=Z0;
 }else{ // ---- three bridges, seen from the safe side
  // watchers wait on the far side
  const c1=ln(t,G_,B1),c2=ln(t,B1+.75,B2-.25);cat.visible=pen.visible=dad.visible=chick.visible=drg.visible=true;
  // cat on wood
  if(t<B1){cat.position.set(lerp(-1.6,bx(6),c1),c1>0?-.3*Math.sin(cl((lerp(-1.6,bx(6),c1))/L1)*3.14):0,Z0+LN[0]);cat.rotation.y=1.57;if(c1>0&&t<B1-.5){walk(cat,t,14);cat.arms.forEach((a,j)=>a.rotation.set((j?1:-1)*Math.sin(t*14)*.7,0,(j?1:-1)*.12));face(cat,{open:.12});cat.mouth.scale.set(1.2,.4,1)}else if(t>=B1-.5){cat.position.x=bx(6);face(cat,{open:1.4,pupil:.4,ly:-1});cat.arms.forEach((a,j)=>a.rotation.set(-.4,0,(j?1:-1)*1.3))}else face(cat,{open:1.15*blink(t),pupil:1,lx:Math.sin(t*2)*.8})}
  else{dunk(cat,t,B1,bx(6),LN[0],-.3);cat.rotation.y=1.57;cat.arms.forEach((a,i)=>a.rotation.set(-2.7+Math.sin(t*20+i)*.3*(t<B1+.7?1:0),0,(i?1:-1)*.4))}wag(cat,t,7,.3);splashAt(t,B1+.6,bx(6),Z0+LN[0],1.35);
  // penguin on ice
  if(t<B2){const x=lerp(-1.6,bx(7),c2);if(c2>0&&c2<1){pen.rotation.order='YXZ';pen.rotation.set(1.42,1.57,Math.sin(t*8)*.12);pen.position.set(x-.9,.42-.3*Math.sin(cl(x/L1)*3.14),Z0+LN[1]);pen.head.rotation.x=-.85;pen.arms.forEach((a,j)=>a.rotation.z=(j?1:-1)*1.0);face(pen,{open:.85,pupil:1.1,brow:.6})}else{pen.position.set(x,c2>=1?-.12:0,Z0+LN[1]);pen.rotation.y=1.57;face(pen,c2>=1?{open:1.4,pupil:.4,ly:-1}:{open:1.15*blink(t+.7),pupil:1,lx:t>B1&&t<B1+.7?-1:Math.sin(t*2)});if(c2>=1)pen.arms.forEach((a,j)=>a.rotation.z=(j?1:-1)*1.7)}}
  else{dunk(pen,t,B2,bx(7),LN[1],-.12);pen.rotation.y=1.57;pen.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(t<B2+.7?2.2:.7))}splashAt(t,B2+.6,bx(7),Z0+LN[1],1.3);
  // the giant on bubbles
  const sagy=on3?-.55-.35*Math.sin(cl(gx/L1)*3.14)-1.05+.55:0;dad.position.set(gx,sagy,Z0+LN[2]);dad.rotation.y=1.57;const tip=Math.sin(t*7);if(t>=GO3&&t<OK3){dad.legs.forEach((l,i)=>l.rotation.x=(i?1:-1)*tip*.5);dad.position.y+=Math.abs(tip)*.16;dad.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1.25+Math.sin(t*5+i*3)*.25));dad.rotation.x=0;dad.body.rotation.z=Math.sin(t*3.5)*.09;face(dad,{open:t%1.6<.25?.1:1.2,pupil:.6,ly:-1,brow:-.5});dad.head.rotation.x=.2}
  else if(t<GO3){face(dad,{open:1.1*blink(t+.3),pupil:.9,lx:t>B2?1:Math.sin(t*1.6),brow:t>B2?-.5:0})}else{const j=pp?0:Math.abs(Math.sin(t*8));dad.position.y=j*.5;dad.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(2.2+Math.sin(t*16)*.3));face(dad,pp?{open:1.4,pupil:.4,ly:-1}:{open:.12});dad.jaw.rotation.x=.45}
  // chick rides on the giant's head
  dad.updateMatrixWorld(true);chick.position.copy(dad.head.localToWorld(V(0,.86,.3)));chick.rotation.y=1.57;chick.scale.setScalar(1.35);face(chick,t>OK3?{open:.14}:t>GO3?{open:1.3,pupil:.6}:{open:1.15*blink(t+1)});chick.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(t>OK3?1.8+Math.sin(t*22)*.4:.4));
  // dragon host with a flag on the near side
  drg.position.set(L1+2.4,0,Z0+1.0);drg.visible=t>OK3-.2;drg.rotation.y=1.2;drg.position.y=t>OK3?Math.abs(Math.sin(t*9))*.3:0;smile(drg);drg.mouth.scale.set(1.2,.8,1);drg.arms.forEach((a,i)=>a.rotation.set(-2.5,0,(i?1:-1)*.4));wag(drg,t,9,.3);if(pp)face(drg,{open:1.4,pupil:.4});
  if(t>OK3&&t<POP)conf.forEach((c,i)=>{const d=((t-OK3)*.6+c.u[2])%1;c.visible=true;c.position.set(L1-1+c.u[0]*7,9-d*10,Z0+(c.u[1]-.5)*13);c.rotation.set(d*20+i,d*14,i)});
  if(t>9.0&&t<OK3&&t>B2+.7){face(cat,{open:1.35,pupil:.5,ly:.8,lx:-.8});face(pen,{open:1.35,pupil:.5,ly:.8,lx:-.8})}
  // cameras
  const wide=[25.8,9.6,Z0,4.2,-1.0,Z0,46];if(t<G_)look(lerp(31,28.6,sg(t,WD,WD+1)),lerp(12,11,sg(t,WD,WD+1)),Z0,3.6,.2,Z0,46);
  else if(t<B1-.62)look(25.5,9.2,Z0+1.2,5,-.1,Z0+1.0,45);else if(t<B1+.95){look(bx(6)+lerp(8.6,8.0,sg(t,B1,B1+.6)),lerp(4.2,7.2,sg(t,B1,B1+.6)),Z0+LN[0]+1.4,bx(6)-.2,lerp(.9,-2.9,sg(t,B1+.1,B1+.7)),Z0+LN[0],48);shake(.1*Math.exp(-Math.max(0,t-B1)*6)+(t>B1-.5&&t<B1?.03:0),t)}
  else if(t<B2-.3){look(25.2,9.0,Z0+.6,5.4,-.1,Z0,44)}else if(t<GO3+.1){look(bx(7)+8.0,lerp(4.4,7.2,sg(t,B2,B2+.35)),Z0+1.2,bx(7)-.2,lerp(.8,-2.9,sg(t,B2+.05,B2+.45)),Z0,48);shake(.1*Math.exp(-Math.max(0,t-B2)*6),t)}
  else if(t<OK3){const k=ln(t,GO3+.1,OK3);look(gx+lerp(15,13.5,k),lerp(4.6,5.2,k),Z0+LN[2]+lerp(5.5,4.0,k),gx,2.7,Z0+LN[2]+.4,46);shake(.02,t)}
  else{look(L1+19,6.2,Z0+.6,L1-.5,2.6,Z0-1.5,46);shake(pp?.14*Math.exp(-(t-POP)*6):0,t)}
  light(t<OK3?7:11,17,95);sun.position.z+=Z0;sun.target.position.z=Z0;lab=t<G_?1:t<OK3?0:0;
 }
 sky.position.copy(cam.position);R.render(S,cam);cx.drawImage(R.domElement,0,0);
 if(hook){if(t>HB+.25)txt('OOPS!',360,190,1,cl(back(t,HB+.25,HB+.45),.2,1.25))}
 if(lab){txt('WHICH BRIDGE',290,116,1,1);txt('IS SAFE?',405,116,1,1+.04*Math.sin(t*10));LN.forEach((l,i)=>{const v=V(7.4,1.5,Z0+l).project(cam);cx.save();cx.translate((v.x+1)/2*W_-W_/2,0);txt(String(i+1),(1-v.y)/2*H,150,1,cl(back(t,WD+.1+i*.12,WD+.35+i*.12),.05,1.2));cx.restore()});const s=2.35,n=3-Math.floor((t-s)/.65),f=((t-s)%.65)/.65;if(t>s&&n>0)txt(String(n),1560,250,1,lerp(1.4,.95,sg(f,0,.35)))}
 if(t>B1+.1&&t<B1+1.0)txt('1  NOPE!',330,150,1,cl(back(t,B1+.1,B1+.3),.2,1.2));if(t>B2+.1&&t<GO3+.1)txt('2  NOPE!',330,150,1,cl(back(t,B2+.1,B2+.25),.2,1.2));
 if(t>GO3+.1&&t<OK3)txt('NO WAY...',330,130,1,1+.03*Math.sin(t*9));if(t>OK3&&t<POP)txt('3 IS SAFE!',330,150,1,cl(back(t,OK3,OK3+.25),.2,1.2));if(t>POP+.12)txt('...MAYBE',330,140,1,cl(back(t,POP+.12,POP+.3),.2,1.15));
}
const W_=1080;
window.EV={END};window.frame=t=>{draw(t);return out.toDataURL('image/jpeg',.94)};
await document.fonts.load('900 60px Inter');window.ready=1;
