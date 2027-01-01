//@include iceworld.js
//@include actors.js
// ---- SHORT: WHOSE SHADOW IS THIS? soya teatri (bolalar uchun, 9:16, Blender)
const HX=300,END=17.4,SY=1.15,DK=0x0d0716;
ground(HX-24,HX+24,-24,18,M(0x5fc53b),M(0x6fd447),0x9a6238);
for(const[x,z,s]of[[-6.9,-5,1.7],[7.1,-6,1.8],[-10.5,-3,1.6],[11,-4,1.6],[-9,-13,2.2],[9.4,-14,2.3],[-4,-16,2.2],[4.4,-17,2.2]])tree(HX+x,z,s);
for(let i=0;i<70;i++){const x=(rnd()-.5)*20,z=-6+rnd()*16;if(Math.abs(x)<4.1&&z<5.5)continue;flower(HX+x,z,[0xff6fae,0xffffff,0x8f7bff,0xffc83a][i%4])}
// ---- sahna: yog'och pol, ekran, parda, chiroqlar
const ST=G(S,HX,SY,0);ST.add(at(mk(7.0,SY+.1,2.9,0x8f5427,.05),0,-SY/2,-1.35));{const w=0xb9743c,w2=0xa3622f;for(let i=0;i<8;i++)ST.add(at(mk(.86,.5,3.0,i%2?w:w2,.05),-3.01+i*.86,.25,-1.3));ST.add(at(mk(7.2,.22,.3,0xffc83a,.08),0,.5,.24));
 for(const s of[-1,1]){ST.add(at(mk(.5,7.2,.5,0xd8352f,.12),s*3.25,3.8,-1.6));for(let i=0;i<4;i++)ST.add(at(mk(.34,6.3,.34,i%2?0xc4262f:0xe23c42,.15),s*(2.98-i*.2),3.65,-1.15+(i%2)*.14))}
 ST.add(at(mk(7.3,.95,.7,0xd8352f,.2),0,7.35,-1.5));for(let i=0;i<9;i++)ST.add(at(mk(.74,.8,.4,i%2?0xc4262f:0xe23c42,.2),-2.96+i*.74,6.72,-1.2));ST.add(at(mk(7.5,.25,.85,0xffc83a,.1),0,7.85,-1.5))}
const SCR=G(S,HX,SY,0);SCR.add(at(mk(7.4,7.6,.1,new T.MeshBasicMaterial({color:0xffdf9a}),.03),0,3.9,-4.2));const spotM=new T.MeshBasicMaterial({color:0xfff3cf});{const c=new T.Mesh(new T.CylinderGeometry(2.9,2.9,.06,48),spotM);c.rotation.x=Math.PI/2;SCR.add(at(c,0,3.5,-4.1))}
const bulbs=[];for(let i=0;i<11;i++){const b=new T.Mesh(new T.SphereGeometry(.15,14,10),new T.MeshBasicMaterial({color:i%2?0xfff0a8:0xff8fb0}));S.add(at(b,HX-3.3+i*.66,7.86+SY,-.98));b.k=i;bulbs.push(b)}
// ---- soyalar: o'sha qahramonlarning qop-qora, yassi nusxasi
const black=c=>{const m=new T.MeshBasicMaterial({color:DK});c.traverse(o=>{if(o.isMesh)o.material=m});return c};
const shc={sh_cat:black(Cat()),sh_hen:black(Hen()),sh_drg:black(Dragon()),sh_rac:black(Raccoon()),sh_pen:black(Pen()),sh_chick:black(Chick()),sh_dad:black(Hen(true))};
const twig=(m)=>{const g=G(S);g.add(at(mk(.12,1.15,.12,m,.05),0,.55,0));for(const[y,s]of[[.55,1],[.8,-1],[1.0,1]]){const b=mk(.09,.5,.09,m,.04);b.rotation.z=-s*.9;g.add(at(b,s*.2,y+.1,0))}return g};
const shT=[0,1].map(()=>twig(new T.MeshBasicMaterial({color:DK}))),rT=[0,1].map(()=>twig(0x8a5a33));
const conf=[];for(let i=0;i<80;i++){const c=mk(.15,.2,.04,M([0xff4f6d,0xffd23a,0x36b7ff,0x4fd06a,0x9a6bff][i%5]),.01);c.u=[rnd(),rnd(),rnd()];S.add(c);conf.push(c)}
// ---- vaqtlar: [boshi, javob, oxiri]; variantlar va to'g'ri javob
const RD=[[0,2.9,4.15],[4.15,7.05,8.3],[8.3,11.9,14.2]],OPT=[[hen,cat,pen],[drg,rac,chick]],ANS=[1,0],CX=[-1.62,0,1.62],NC=['#ff5f7a','#ffd62e','#4fc3ff'],LAST=14.45;
const flat=(c,x,y,s,ry=0)=>{c.visible=true;c.position.set(x,y+SY,-2.3);c.rotation.set(0,ry,0);c.scale.setScalar(s);return c};
const squash=c=>{c.updateMatrixWorld(true)};
function front(c,i,t,a){P(c,HX+CX[i],0,2.55,0);const k=back(t,a+i*.1,a+.34+i*.1);c.position.y=-2.6*(1-cl(k,0,1.1));return c}
function draw(t){
 const sh=Object.values(shc);all.concat([rac,dad],sh).forEach(c=>{reset(c);c.rotation.order='XYZ';c.visible=false;c.legs.forEach(l=>l.visible=true)});[drg,shc.sh_drg].forEach(d=>d.wings.forEach((a,i)=>a.rotation.set(0,(i?1:-1)*.35,(i?1:-1)*.2)));
 egg.visible=false;[hearts,dust,feathers,zz,puff,crackL,conf,snowP,shT,rT].forEach(a=>a.forEach(h=>h.visible=false));caps.forEach(c=>c.visible=false);mounds.forEach(m=>m.visible=false);[big,fish,hat,carrot,surf,floe,lump,ped,snowman].forEach(o=>o.visible=false);mist.forEach(m=>m.visible=false);pk=0;watU.t.value=t;
 const U=sky.material.uniforms;U.n.value=.1;U.d.value=.8;sun.color.set(0xffd9b0);sun.intensity=1.75;hemi.intensity=1.5;clouds.forEach((c,i)=>c.position.set(HX-50+(i*23%100),18+(i*7%18),-46-(i%5)*7));
 bulbs.forEach(b=>b.scale.setScalar(.8+.45*Math.max(0,Math.sin(t*6.28+b.k*1.57))));const bt=Math.abs(Math.sin(t*6.283));
 const C=[hen,cat,drg,rac,pen];[...C].forEach(c=>c.scale.setScalar(.72));chick.scale.setScalar(1.05);
 // ---- soyalar
 const A=shc.sh_cat,D=shc.sh_drg,R3=shc.sh_rac,Q=shc.sh_pen,K=shc.sh_chick,B=shc.sh_dad;
 const gone=(a,b)=>t<a-.12||t>b;
 if(t<RD[0][1]+.05){flat(A,HX+.25,.56,1.72,1.35);wag(A,t,6,.3);A.tail.forEach((s,i)=>{s.rotation.x=i?.30+.22*Math.sin(t*5-i*.7):-1.25+.12*Math.sin(t*5);s.rotation.z=0});A.arms.forEach((a,i)=>a.rotation.x=(i?-1:1)*.3*Math.sin(t*5));A.head.rotation.x=.08*Math.sin(t*5);A.position.y+=Math.abs(Math.sin(t*5))*.1}
 if(!gone(RD[1][0]+.2,RD[1][1]+.05)){flat(D,HX,.56,1.82,.55+.25*Math.sin(t*1.7));D.wings.forEach((a,i)=>a.rotation.set(0,(i?1:-1)*.2,(i?1:-1)*(.35+.55*Math.sin(t*11))));D.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*.6);D.position.y+=Math.abs(Math.sin(t*5.5))*.13;wag(D,t,7,.4)}
 const tower=(pe,ra,ch,tw,z,s,wob)=>{const x=HX+wob*.1;P(pe,x,.5+SY,z,0);pe.scale.setScalar(s);pe.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1.1+.25*Math.sin(t*9)));pe.updateMatrixWorld(true);const h=pe.head.localToWorld(V(0,.72,-.05));P(ra,h.x+wob*.06,h.y-.12*s,h.z,0);ra.scale.setScalar(s*.92);ra.rotation.z=wob*.06;ra.legs.forEach((l,i)=>l.rotation.z=(i?1:-1)*.35);ra.arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*(1.75+.25*Math.sin(t*9+1))));ra.updateMatrixWorld(true);const q=ra.head.localToWorld(V(0,.92,0));P(ch,q.x+wob*.05,q.y,q.z,0);ch.scale.setScalar(s*1.0);ch.rotation.z=wob*.1;ch.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*1.9);ch.updateMatrixWorld(true);ch.arms.forEach((a,i)=>{const w=a.localToWorld(V(0,-.2,0)),b=tw[i];b.visible=true;b.position.copy(w);b.rotation.set(0,0,(i?-1:1)*.55+wob*.1);b.scale.setScalar(s*.8)})};
 const wob=Math.sin(t*3.1);if(t>RD[2][0]+.15&&t<RD[2][1]+.03){const k=cl(back(t,RD[2][0]+.15,RD[2][0]+.6),0,1.12);tower(Q,R3,K,shT,-2.2,1.02*k,wob)}
 if(t>=RD[2][1]&&t<LAST+.1){tower(pen,rac,chick,rT,-.75,.98,wob*.8);const d=t-RD[2][1];[pen,rac,chick].forEach((c,i)=>{if(d<.55)face(c,{open:1.4,pupil:.5});else if(d<1.1)face(c,{open:1.2*blink(t),pupil:1,lx:i%2?1:-1});else happy(c)})}
 // ---- oldingi qator
 if(t<RD[1][0]+.1)OPT[0].forEach((c,i)=>{if(c==hen&&0)return;front(c,i,t,-9);choose(c,i,t,RD[0],ANS[0])});
 if(t>RD[1][0]-.05&&t<RD[2][0]+.1)OPT[1].forEach((c,i)=>{front(c,i,t,RD[1][0]);choose(c,i,t,RD[1],ANS[1])});
 if(t>RD[2][0]-.02){[hen,cat,drg].forEach((c,i)=>{if(t<RD[2][0]+.1&&c==drg)return;front(c,i,t,RD[2][0]);const q=t-RD[2][1];if(q<0){c.rotation.y=(i-1)*-.35+2.7;c.position.x+=Math.sin(t*50+i)*.02;up(c,.6,.04,t)}else if(t<LAST+.35){c.rotation.y=2.75;if(q>.6){c.position.y=bt*.35;up(c,.95,.2,t)}else up(c,.3,0,t)}else{const k=sg(t,LAST+.35,LAST+.6);c.rotation.y=lerp(2.75,i==1?3.14:3.14+(i-1)*.25,k);up(c,.9,.06,t);c.position.y=Math.sin(ln(t,LAST+.4,LAST+.75)*3.14)*.5;c.position.x+=Math.sin(t*50+i)*.03}})}
 // ---- oxirida: ulkan soya ko'tariladi
 if(t>LAST){const k=sg(t,LAST+.1,LAST+1.5);flat(B,HX-.55+.15*Math.sin(t*1.3),lerp(-6.0,-1.05,k),1.95,1.3);B.head.rotation.x=.12*Math.sin(t*2.4);B.jaw.rotation.x=.35+.35*Math.sin(t*8);B.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*.3)}
 for(const[a,o,e]of RD){burst(t,o,HX,3.2+SY,-1.4,1.3,18,.8);const d=t-o;if(d>0&&d<1.5)conf.forEach((c,i)=>{const q=c.u[0]*6.283,v=1.2+c.u[1]*3,f=d-c.u[2]*.1;if(f<0)return;c.visible=true;c.position.set(HX+Math.cos(q)*v*f,5+(3+c.u[2]*3)*f-3.8*f*f,.3+Math.sin(q)*v*f*.5+f);c.rotation.set(f*9+i,f*7,i)})}
 const zi=pulse(t,RD[2][1],RD[2][2]+.1,.3);look(HX+.14*Math.sin(t*.6),3.5,14.2-1.2*zi-.5*sg(t,LAST+.5,END),HX,3.55+.35*zi,0,46);shake(RD.reduce((m,[a,o])=>m+(t>o?.06*Math.exp(-(t-o)*8):0),0)+(t>LAST+.2&&t<LAST+1.5?.035:0),t);light(HX,12,75);
 sky.position.copy(cam.position);R.render(S,cam);cx.drawImage(R.domElement,0,0);
 const word=(s,t0,c,y=300,q=190,x=W/2)=>{const k=cl(back(t,t0,t0+.2),.05,1.25);cx.save();cx.translate(x,y);cx.scale(k,k);cx.font=`900 ${q}px Inter`;cx.textAlign='center';cx.textBaseline='middle';cx.lineJoin='round';cx.lineWidth=q*.24;cx.strokeStyle='#ffffff';cx.strokeText(s,0,0);cx.lineWidth=q*.13;cx.strokeStyle='#1b1030';cx.strokeText(s,0,0);cx.fillStyle=c;cx.fillText(s,0,0);cx.restore()};
 RD.forEach(([a,o,e],i)=>{if(t>=a+(i?.12:-1)&&t<o){txt('WHOSE SHADOW?',190,104,1,(i?cl(back(t,a+.12,a+.32),.2,1.1):1)*(1+.025*Math.sin(t*10)));const s=o-1.5,n=3-Math.floor((t-s)/.5);if(t>s&&n>0)word(String(n),s+Math.floor((t-s)/.5)*.5,'#ffffff',360,170)}if(t>=o&&t<(i==2?LAST-.1:e-.05))word(['CAT!','DRAGON!','3 FRIENDS!'][i],o+(i==2?.5:0),['#ff9a3c','#b98bff','#7fd0ff'][i],200,[200,180,150][i]);
  if(i<2&&t>=a+(i?.35:0)&&t<e-.05)CX.forEach((x,j)=>{if(t>=o&&j!=ANS[i])return;const v=V(HX+x,2.28,2.55).project(cam);word(String(j+1),i?a+.35+j*.1:-9,NC[j],(1-v.y)/2*H-(t>o?60*bt:0),t>o?150:118,(v.x+1)/2*W)})});
 if(t>LAST+.5)word('WHO IS THIS?!',LAST+.5,'#ff5f7a',195,138)}
const choose=(c,i,t,[a,o,e],ans)=>{const d=t-o,bt=Math.abs(Math.sin(t*6.283));if(d<0){c.rotation.y=.25*Math.sin(t*2.2+i*2);c.position.y+=t>a+.6?Math.abs(Math.sin(t*6.283+i*.9))*.1:0;face(c,{open:1.15*blink(t+i*.8),pupil:1.1,lx:Math.sin(t*2.4+i)*.6,ly:.35});if(t>o-1.5){up(c,.35,.05,t);face(c,{open:1.3,pupil:.9,lx:i?-.5:.5,ly:.8})}}else if(i==ans){happy(c);c.position.y+=bt*.75;up(c,1,.25,t);c.rotation.y=.3*Math.sin(t*9);if(c.mouth)c.mouth.scale.set(1.5,1.5,1)}else{face(c,{open:1.25,pupil:1,lx:i<ans?1:-1});up(c,.5+.3*Math.sin(t*14),0,t)}if(t>e-.3)c.position.y-=3.2*sg(t,e-.3,e-.05)};
window.EV={END,RD};window.frame=t=>{draw(t);return out.toDataURL('image/jpeg',.94)};
await document.fonts.load('900 60px Inter');window.ready=1;
