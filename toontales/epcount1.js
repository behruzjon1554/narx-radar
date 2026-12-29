//@include iceworld.js
//@include actors.js
// ---- SHORT: 5 LITTLE CHICKS, where is number 5? (9:16, Blender)
const HX=300,END=17,HS=1.85,COL=[0xff4d5e,0xffd62e,0x4fd06a,0x3fa8ff,0xa56bff],COD=[0xd9303f,0xffb81a,0x35b052,0x2385dd,0x8347e0];
ground(HX-24,HX+24,-24,18,M(0x5fc53b),M(0x6fd447),0x9a6238);
for(const[x,z,s]of[[-6.6,-6,1.6],[6.8,-7,1.7],[-10,-3,1.5],[10.5,-4,1.5],[-8.5,-13,2],[9,-14,2.1],[-3.8,-15,1.9],[4.6,-16,2]])tree(HX+x,z,s);
for(let i=0;i<90;i++){const x=(rnd()-.5)*20,z=-7+rnd()*17;if(Math.abs(x)<3.3&&z>-2.6&&z<5.2)continue;flower(HX+x,z,[0xff6fae,0xffffff,0x8f7bff,0xffc83a][i%4])}
for(let i=0;i<26;i++){const x=HX-19+i*1.5;S.add(at(mk(.24,1.2,.2,0xfff6e6,.05),x,.6,-9.6));for(const y of[.45,.85])S.add(at(mk(1.5,.17,.1,0xfff6e6,.03),x+.75,y,-9.6))}
COL.forEach((c,i)=>{const r=new T.Mesh(new T.TorusGeometry(12.6-i*.95,.5,10,60,Math.PI),M(c,{roughness:.5}));r.position.set(HX,-1.5,-21);S.add(r)}); // kamalak
const ckids=COL.map((c,i)=>{const k=Chick();k.traverse(o=>{if(!o.isMesh||!o.material.color)return;const h=o.material.color.getHex();if(h==0xffdc2e)o.material=M(c);else if(h==0xffc81a)o.material=M(COD[i])});return k});
function Egg(c,spots){const g=G(S),m=M(c,{roughness:.32}),b=eBot.clone(),t=eTop.clone();b.material=t.material=m;const T0=G(g);T0.add(t);g.add(b);g.top=T0;g.cr=crackSeg.map(s=>{const q=s.clone();q.material=new T.MeshBasicMaterial({color:0x4a2a3a});g.add(q);return q});if(spots)for(let i=0;i<9;i++){const a=i*2.4,y=-.22+.07*i,q=mk(.13,.13,.04,M(spots),.05),r=.4*Math.sqrt(Math.max(.05,1-(y/(y>0?.56:.44))**2));q.position.set(Math.cos(a)*r,y,Math.sin(a)*r);q.lookAt(new T.Vector3(Math.cos(a)*3,y*2,Math.sin(a)*3).add(g.position));(y>.06?T0:g).add(q)}return g}
const eg=COL.map(c=>Egg(c)),six=Egg(0xf4f1ff,0x7fc4ff);
const conf=[];for(let i=0;i<70;i++){const c=mk(.15,.2,.04,M(COL[i%5]),.01);c.u=[rnd(),rnd(),rnd()];S.add(c);conf.push(c)}
const EX=[-1.96,-.98,0,.98,1.96],TP=[.4,1.4,2.4,3.4,4.4],ES=1.06,ZE=.4,ZK=1.8,FOUND=9.9,DN=[10.9,11.4,11.9,12.4,12.9],ROLL=13.5,HAT=14.9;
const kidAt=(i,t)=>[HX+EX[i],0,ZK+(i%2?-.12:.12)];
function shellPop(e,i,t,t0,x,z){const s=ES,sh=pulse(t,t0-.4,t0+.02,.1);e.visible=true;e.scale.setScalar(s);e.position.set(x+Math.sin(t*62)*.045*sh,.44*s+Math.abs(Math.sin(t*31))*.06*sh,z);e.rotation.set(0,.2*(i-2),Math.sin(t*50)*.07*sh);const d=t-t0;e.top.position.set(0,0,0);e.top.rotation.set(0,0,0);e.top.visible=true;e.cr.forEach((c,k)=>c.visible=d<0&&k/40<ln(t,t0-.42,t0-.05));if(d>0){e.top.position.set(d*(i%2?.9:-.9),5.2*d-6.4*d*d,-d*1.6);e.top.rotation.set(-d*7,0,d*5*(i%2?-1:1));e.top.visible=d<1.05}}
function draw(t){
 all.concat([rac,dad],ckids).forEach(c=>{reset(c);c.rotation.order='XYZ';c.visible=false;c.legs.forEach(l=>l.visible=true)});ckids.forEach(k=>k.scale.setScalar(1.12));hen.scale.setScalar(HS);bab.forEach(b=>b.scale.setScalar(.72));
 egg.visible=false;[hearts,dust,feathers,zz,puff,crackL,snowP,conf].forEach(a=>a.forEach(h=>h.visible=false));caps.forEach(c=>c.visible=false);mounds.forEach(m=>m.visible=false);[big,fish,hat,carrot,surf,floe,lump,ped,snowman,six].forEach(o=>o.visible=false);mist.forEach(m=>m.visible=false);pk=0;watU.t.value=t;
 const U=sky.material.uniforms;U.n.value=0;U.d.value=0;clouds.forEach((c,i)=>c.position.set(HX-50+(i*23%100),17+(i*7%18),-46-(i%5)*7));
 const bt=t*Math.PI/.5,beat=Math.abs(Math.sin(bt/2+.6));
 // ---- ona tovuq
 const lk=t<5.2?0:t<6.35?-1:t<7.45?1:0,nw=OPN(t);P(hen,HX,0,-1.15,0);let hy=0,hp={open:1.15*blink(t+.4),pupil:1.1,lx:nw>=0?(nw-2)*.45:0,ly:-.7};hen.head.rotation.y=nw>=0?(nw-2)*.16:0;hen.head.rotation.x=.12;
 if(t<4.4){const i=TP.findIndex(a=>t>a&&t<a+.5);if(i>=0){hy=Math.sin(ln(t,TP[i],TP[i]+.42)*3.14)*.35;up(hen,.9*(1-ln(t,TP[i]+.2,TP[i]+.5)),.1,t);hp={open:.14}}}
 else if(t<5.3){hen.jaw.rotation.x=.5;hp={open:1.45,pupil:.45,lx:.9,ly:-.8};up(hen,.7,.05,t);hen.head.rotation.z=Math.sin(t*44)*.03}
 else if(t<7.45){const k=sg(t,lk<0?5.2:6.35,lk<0?5.45:6.6);hen.head.rotation.y=lerp(lk<0?0:-.85,lk*.85,k);hen.rotation.y=lk*.3*k;hp={open:1.25,pupil:.8,lx:lk,ly:-.3,brow:-.5};up(hen,.35,.05,t)}
 else if(t<8.5){const k=pulse(t,7.5,8.45,.15);hen.head.rotation.x=.62*k;hen.body.rotation.x=.22*k;hp={open:1.2,pupil:.8,lx:Math.sin(t*9),ly:-1,brow:-.5};up(hen,.6*k,.04,t);hy=Math.sin(ln(t,7.6,7.95)*3.14)*.4}
 else if(t<9.35){hp={open:1.2*blink(t),pupil:.9,lx:Math.sin(t*8)*.9,ly:0,brow:-.6};hen.head.rotation.z=.12*Math.sin(t*5);up(hen,.5+.35*Math.sin(t*5),0,t)}
 else if(t<FOUND){hp={open:1.4,pupil:.55,ly:1};hen.head.rotation.x=-.12;up(hen,.25,0,t)}
 else if(t<ROLL){hy=beat*.28;hen.rotation.z=Math.sin(bt/2)*.05;up(hen,.75,.12,t);hp={open:.13};hen.jaw.rotation.x=.25}
 else if(t<HAT){hp={open:1.35,pupil:.7,ly:-1};hen.head.rotation.x=.25;up(hen,.3,.02,t)}
 else if(t<16.0){hp={open:1.5,pupil:.42,ly:-1};hen.jaw.rotation.x=.75;up(hen,1,.15,t);hy=Math.sin(ln(t,HAT,HAT+.35)*3.14)*.4}
 else{hp={open:.13};up(hen,.85,.1,t);hy=beat*.25;hen.jaw.rotation.x=.25}
 hen.position.y=hy;face(hen,hp);
 // ---- tuxumlar va jo'jalar
 eg.forEach((e,i)=>shellPop(e,i,t,TP[i],HX+EX[i],ZE));
 ckids.forEach((k,i)=>{if(i==4&&t<FOUND)return;const[x,y,z]=kidAt(i,t),d=t-TP[i];if(d<0)return;const j=ln(t,TP[i],TP[i]+.46);P(k,x,Math.sin(j*3.14)*1.35+.25*(1-j),lerp(ZE,z,j),j<1?0:0);if(j<1)k.rotation.y=j*6.283;const happyT=d<.95;k.arms.forEach((a,q)=>a.rotation.z=(q?1:-1)*(happyT?1.7+Math.sin(t*32)*.35:.25));face(k,happyT?{open:.13}:{open:1.15*blink(t+i*.7),pupil:1.15,lx:nw>i?.8:0});
  if(t>4.4&&t<FOUND){k.arms.forEach((a,q)=>a.rotation.z=(q?1:-1)*.4);if(t<5.3){face(k,{open:1.4,pupil:.5,lx:1,ly:.2});k.rotation.y=.6*sg(t,4.45,4.65);k.position.y=Math.sin(ln(t,4.5,4.8)*3.14)*.35}else if(t<7.45){const q=sg(t,lk<0?5.2:6.35,lk<0?5.45:6.6);k.rotation.y=lerp(lk<0?.6:-.8,lk*.8,q);k.position.y=Math.abs(Math.sin(t*9+i))*.1;face(k,{open:1.2,pupil:.8,lx:lk})}else if(t<8.5){k.rotation.y=2.6;k.head.rotation.x=.3;k.position.y=Math.abs(Math.sin(t*10+i*1.3))*.14}else{k.rotation.y=2.75-i*.12;k.head.rotation.x=-.5;k.position.y=Math.abs(Math.sin(t*13+i*.9))*.5;k.arms[i%2].rotation.z=(i%2?1:-1)*2.7}}});
 const p5=ckids[4];if(t>5.25&&t<FOUND){p5.visible=true;hen.updateMatrixWorld(true);if(t<6.4){const k=pulse(t,5.45,6.2,.14);P(p5,HX+lerp(.7,1.98,k),1.5,-1.5,0);p5.rotation.z=-.35*k;p5.arms[1].rotation.z=2.3+Math.sin(t*26)*.5}else if(t<7.5){const k=pulse(t,6.6,7.32,.14);P(p5,HX-lerp(.7,1.98,k),1.5,-1.5,0);p5.rotation.z=.35*k;p5.arms[0].rotation.z=-2.3-Math.sin(t*26)*.5}else{const k=back(t,7.7,7.95),h=hen.head.localToWorld(V(0,1.0,-.02));P(p5,h.x,h.y+lerp(-1.6,0,cl(k,0,1.1)),h.z,0);p5.visible=t>7.7;p5.rotation.z=hen.head.rotation.z+Math.sin(t*7)*.12;p5.arms.forEach((a,q)=>a.rotation.z=(q?1:-1)*(.7+.5*Math.sin(t*14)));if(t>9.35)p5.arms.forEach((a,q)=>a.rotation.z=(q?1:-1)*(1.9+.3*Math.sin(t*40)))}smile(p5,.13);if(t<7.5)face(p5,{open:1.2,pupil:1.2})}
 if(t>=FOUND){const[x,y,z]=kidAt(4,t),j=ln(t,FOUND+.45,FOUND+1.0);hen.updateMatrixWorld(true);const h=hen.head.localToWorld(V(0,1.0,-.02));P(p5,lerp(h.x,x,j),lerp(h.y,0,j)+Math.sin(j*3.14)*1.5,lerp(h.z,z,j),j*6.283);smile(p5,.13);p5.arms.forEach((a,q)=>a.rotation.z=(q?1:-1)*(1.7+.35*Math.sin(t*30)))}
 if(t>=FOUND+.4)ckids.forEach((k,i)=>{const w=DN[i],own=t>w&&t<w+.5,jm=Math.sin(ln(t,w,w+.42)*3.14);if(t<ROLL&&(i<4||t>FOUND+1.02)){k.position.y=own?jm*1.15:t>12.95+.45?beat*.45:Math.abs(Math.sin(bt/2+.6))*.16;k.rotation.set(0,own?jm*.0:0,own?0:Math.sin(bt/2)*.13);smile(k,.13);k.arms.forEach((a,q)=>a.rotation.z=(q?1:-1)*(own?2.2:.8+.5*Math.sin(bt/2)))}
  if(t>=ROLL){k.position.y=0;const dx=HX+0-k.position.x;k.rotation.set(0,Math.atan2(dx,1.7)*sg(t,ROLL+.15,ROLL+.4),0);if(t<HAT){face(k,{open:1.3,pupil:.8,ly:-.5});k.arms.forEach((a,q)=>a.rotation.z=(q?1:-1)*.35)}else if(t<16){face(k,{open:1.45,pupil:.45});k.position.y=Math.sin(ln(t,HAT+.03*i,HAT+.38+.03*i)*3.14)*.5;k.arms.forEach((a,q)=>a.rotation.z=(q?1:-1)*1.7)}else{smile(k,.13);k.position.y=beat*.4;k.arms.forEach((a,q)=>a.rotation.z=(q?1:-1)*(1.5+.5*Math.sin(t*20+i)))}}});
 if(t>15.2){const k=ckids[2],j=ln(t,15.2,15.8);hen.updateMatrixWorld(true);const h=hen.head.localToWorld(V(0,1.0,-.02));k.position.set(lerp(HX+EX[2],h.x,j)+Math.sin(j*3.14)*1.5,lerp(0,h.y,j)+Math.sin(j*3.14)*1.3,lerp(ZK,h.z,j));k.rotation.set(0,j*6.283,0);smile(k,.13);k.arms.forEach((a,q)=>a.rotation.z=(q?1:-1)*(1.6+.4*Math.sin(t*26)))}
 // ---- 6-tuxum
 if(t>ROLL-.35){const k=ln(t,ROLL-.35,ROLL+.4),x=HX+lerp(5.2,0,1-(1-k)**2),z=3.35;shellPop(six,2,t<ROLL+.4?0:t,HAT,x,z);six.scale.setScalar(1.45);six.position.y=.44*1.45+(t>ROLL+.4&&t<HAT?Math.abs(Math.sin(t*20))*.09*pulse(t,14.15,15.0,.1):0);if(k<1)six.rotation.set(0,0,-(x-HX)/.6);if(t>HAT){const d=t-HAT,b=bab[0],r=back(t,HAT,HAT+.25);b.scale.setScalar(.86);P(b,x,.12+.62*cl(r,0,1.15),z+.02,0);b.position.y+=t>16?beat*.18:0;up(b,.9,.4,t);face(b,{open:1.3*blink(t+.9),pupil:1.15,lx:t<16?Math.sin(t*5):0});b.jaw.rotation.x=.4*Math.abs(Math.sin(t*12))*(t<15.8?1:0);b.updateMatrixWorld(true);const h=b.head.localToWorld(V(0,.80,0));six.updateMatrixWorld(true);six.top.visible=true;const lp=six.worldToLocal(h.clone());six.top.position.copy(lp).add(V(0,-.12,0));six.top.rotation.set(0,0,.14+Math.sin(t*6)*.06);six.top.scale.setScalar(.8)}}else six.visible=false;
 for(const[t0,x,z]of[...TP.slice(0,4).map((a,i)=>[a,HX+EX[i],ZE]),[HAT,HX,3.35]])burst(t,t0,x,.8,z+.3,.75,9,.6);
 {const d=t-FOUND;if(d>0&&d<2.2)conf.forEach((c,i)=>{const a=c.u[0]*6.283,v=1+c.u[1]*2.6,e=d-c.u[2]*.1;if(e<0)return;c.visible=true;c.position.set(HX+Math.cos(a)*v*e*1.1,4.6+(3.4+c.u[2]*3)*e-3.6*e*e,-.6+Math.sin(a)*v*e*.6+e);c.rotation.set(e*9+i,e*7,i)})}
 if(t>16)hearts.forEach((h,i)=>{const d=t-16-h.u[0]*.6;if(d<0)return;h.visible=true;h.position.set(HX+(h.u[1]-.5)*4.6,1.4+d*2.2+h.u[2],2.2);h.scale.setScalar((.24+h.u[2]*.2)*Math.min(1,d*7))});
 // ---- kamera: hech qachon to'xtamaydi, sanoqda biroz yaqin
 const fz=sg(t,4.5,4.9)*(1-sg(t,5.2,5.6)),cz=lerp(12.9,12.4,sg(t,0,4.2))-.5*fz+.4*sg(t,5.2,6)-.5*pulse(t,9.3,10.5,.25)-.4*sg(t,14.2,15);look(HX+.18*Math.sin(t*.7)+.35*fz,lerp(3.1,3.5,sg(t,5.2,6)),cz,HX+.35*fz,lerp(2.6,2.8,sg(t,5.2,6))-.3*sg(t,13.4,14),0,46);shake((t>FOUND&&t<FOUND+.3?.06:0)+(t>HAT&&t<HAT+.25?.06:0),t);light(HX,11,70);
 sky.position.copy(cam.position);R.render(S,cam);cx.drawImage(R.domElement,0,0);
 const dig=(s,t0,c,y=330,z=330)=>{const k=cl(back(t,t0,t0+.2),.05,1.25);cx.save();cx.translate(W/2,y);cx.scale(k,k);cx.rotate(.05*Math.sin(t*9));cx.font=`900 ${z}px Inter`;cx.textAlign='center';cx.textBaseline='middle';cx.lineJoin='round';cx.lineWidth=z*.2;cx.strokeStyle='#ffffff';cx.strokeText(s,0,0);cx.lineWidth=z*.1;cx.strokeStyle='#1b1030';cx.strokeText(s,0,0);cx.fillStyle='#'+c.toString(16).padStart(6,'0');cx.fillText(s,0,0);cx.restore()};
 if(t<4.4){const i=TP.findLastIndex(a=>t>a);if(i>=0)dig(String(i+1),TP[i],COL[i])}else if(t<5.25)dig('5?',TP[4],COL[4]);
 else if(t<9.35)txt('WHERE IS 5?',270,138,1,cl(back(t,5.25,5.45),.2,1.1)*(1+.025*Math.sin(t*10)));
 else if(t>=FOUND&&t<10.75)dig('5!',FOUND,COL[4],235,290);else if(t>=10.9&&t<13.35)ckids.forEach((k,i)=>{if(t<DN[i])return;const v=V(HX+EX[i],2.35,ZK).project(cam),z=t<DN[i]+.4?1.35:1;cx.save();cx.translate((v.x+1)/2*W-W/2,0);dig(String(i+1),DN[i],COL[i],(1-v.y)/2*H-60*Math.sin(ln(t,DN[i],DN[i]+.42)*3.14),150*z);cx.restore()});
 else if(t>14.1)dig(t<HAT?'6?!':'6!',t<HAT?14.1:HAT,0x7fc4ff)}
const OPN=t=>{for(let i=4;i>=0;i--)if(t>TP[i]-.45&&t<TP[i]+.55&&t<4.4)return i;return -1};
window.EV={END,TP,DN};window.frame=t=>{draw(t);return out.toDataURL('image/jpeg',.94)};
await document.fonts.load('900 60px Inter');window.ready=1;
