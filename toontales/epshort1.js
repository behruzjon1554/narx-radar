//@include iceworld.js
//@include actors.js
// ---- SHORT: DON'T WAKE THE GIANT ROOSTER (9:16, Blender)
const HX=300,END=16.2,RS=4.35,kid=Chick();
ground(HX-24,HX+24,-24,24,M(0x5fc53b),M(0x6fd447),0x9a6238);
for(const[x,z,s]of[[-7.5,-7,1.7],[7.6,-8,1.8],[-10.5,-1,1.5],[10.8,-2,1.5],[-7.2,3,1.1],[7.4,4,1.1],[-12,-13,2],[12,-13,2],[-4.8,-15,2],[5.2,-16,2.1]])tree(HX+x,z,s);
for(let i=0;i<70;i++){const x=(rnd()-.5)*20,z=-6+rnd()*22;if(Math.abs(x)<2.9&&z<14)continue;flower(HX+x,z,[0xff6fae,0xffffff,0x8f7bff,0xffc83a][i%4])}
for(let i=0;i<26;i++){const x=HX-19+i*1.5;S.add(at(mk(.24,1.2,.2,0xfff6e6,.05),x,.6,-10.6));for(const y of[.45,.85])S.add(at(mk(1.5,.17,.1,0xfff6e6,.03),x+.75,y,-10.6))}
const goldM=new T.MeshStandardMaterial({color:0xffc52b,roughness:.28,metalness:.25,emissive:0xff9500,emissiveIntensity:.28});
const gold=G(S);{const a=new T.Mesh(new T.SphereGeometry(.4,26,18),goldM);a.scale.y=1.27;gold.add(a)}const ck=[];for(let i=0;i<9;i++){const c=mk(.19,.045,.045,new T.MeshBasicMaterial({color:0x6b3600}),.01),f=(i-4)*.36;c.position.set(Math.sin(f)*.405,.06+(i%2?.06:-.06),Math.cos(f)*.405);c.rotation.set(0,f,(i%2?1:-1)*.7);gold.add(c);ck.push(c)}
const wEgg=G(S);{const a=new T.Mesh(new T.SphereGeometry(.3,22,16),M(0xfffaf0));a.scale.y=1.25;wEgg.add(a)}
const bouq=[-1,1].map(s=>{const g=G(S);for(const[x,y,c]of[[-.13,.42,0xff6fae],[.13,.5,0xffe14a],[0,.66,0xffffff]]){g.add(at(mk(.05,y,.05,0x2f9a3a,.02),x*.6,y/2,0),at(mk(.27,.13,.27,c,.05),x,y,0),at(mk(.11,.1,.11,0xffa01f,.03),x,y+.07,0))}return g});
const crown=G(S);for(let i=0;i<7;i++){const a=i/7*6.283;crown.add(at(mk(.26,.16,.26,[0xff6fae,0xffe14a,0xffffff][i%3],.06),Math.cos(a)*.44,.05,Math.sin(a)*.4),at(mk(.3,.08,.18,0x3fb556,.03),Math.cos(a+.45)*.46,0,Math.sin(a+.45)*.42))}
const ring=[];for(let k=0;k<4;k++){const L=[];for(let i=0;i<16;i++){const b=mk(.5,.16,.16,new T.MeshBasicMaterial({color:0xffffff}),.05);S.add(b);L.push(b)}ring.push(L)}
const fea=mk(.16,.62,.05,0xffffff,.03);S.add(fea);
const drop=[0,1,2].map(()=>{const d=mk(.13,.2,.13,new T.MeshStandardMaterial({color:0x7fd4ff,roughness:.1}),.05);S.add(d);return d});
// ---- vaqtlar: [ko'z ochilishi, yopilishi]; har safar kimdir uchadi
const OP=[[.42,1.95],[3.35,6.0],[7.25,9.6],[10.85,13.35],[14.35,16.2]],BL=[null,4.75,8.35,12.35,null],FZ=[.6,2.3,4.0,5.7,6.6];
const zOf=t=>{let z=FZ[0]-(.42-Math.min(t,.42))*2.4;for(let i=0;i<4;i++){z=lerp(z,FZ[i+1],ln(t,OP[i][1]+.12,OP[i+1][0]))}return z};
const awake=t=>OP.reduce((m,[a,b])=>Math.max(m,sg(t,a,a+.07)*(1-sg(t,b-.1,b+.12))),0);
const run=t=>t<.42||OP.some(([a,b],i)=>i<4&&t>b+.12&&t<OP[i+1][0]);
const blast=(t,b)=>b?pulse(t,b,b+.95,.08):0;
function fling(c,t,t0,x0,z0,sx,sp){const d=t-t0;if(d<=0)return false;if(d>1.5){c.visible=false;return true}c.position.set(x0+sx*(2.4*d+1.6*d*d),6.8*d+1.2*d*d,z0+4.6*d);c.rotation.order='YXZ';c.rotation.set(d*sp,0,d*sp*.6*sx);shock(c);up(c,1,.5,t);return true}
function draw(t){
 all.concat([rac,kid,dad]).forEach(c=>{reset(c);c.rotation.order='XYZ';c.visible=false;c.legs.forEach(l=>l.visible=true)});drg.wings.forEach((a,i)=>a.rotation.set(0,(i?1:-1)*.35,(i?1:-1)*.2));dad.scale.setScalar(RS);chick.scale.setScalar(1.12);kid.scale.setScalar(.95);
 egg.visible=false;[hearts,dust,feathers,zz,puff,crackL,snowP,ck,drop].forEach(a=>a.forEach(h=>h.visible=false));ring.forEach(L=>L.forEach(b=>b.visible=false));caps.forEach(c=>c.visible=false);mounds.forEach(m=>m.visible=false);[big,fish,hat,carrot,surf,floe,lump,ped,snowman,wEgg,fea,crown,...bouq].forEach(o=>o.visible=false);mist.forEach(m=>m.visible=false);pk=0;watU.t.value=t;
 const U=sky.material.uniforms;U.n.value=0;U.d.value=0;clouds.forEach((c,i)=>c.position.set(HX-50+(i*23%100),15+(i*7%20),-44-(i%5)*7));
 const z=zOf(t),aw=awake(t),rn=run(t),bi=BL.findIndex(b=>b&&t>b&&t<b+1.05),bk=bi>=0?blast(t,BL[bi]):0;
 // ---- ulkan xo'roz
 const near=[0,.12,.2,.3,.42][OP.reduce((m,[a],i)=>t>a?i:m,0)],end=sg(t,14.45,14.9);const br=Math.sin(t*2.6);P(dad,HX,0,-6.9+near*7,0);dad.body.scale.set(1+br*.01*(1-aw),1+br*.02*(1-aw),1);
 dad.body.rotation.x=.12+aw*(.22+near*.4)+bk*.12+end*.12;dad.head.rotation.x=.34*(1-aw)-.12*aw+bk*-.05+aw*near*.3;dad.head.rotation.z=(1-aw)*.12*Math.sin(t*1.3);const scan=Math.sin((t-.4)*3.6);
 face(dad,{open:lerp(.05,1.3,aw),pupil:lerp(1,.62,aw)+bk*-.1,lx:bk>.1?[0,.3,.7,-.7][bi]||0:scan*.95,ly:-.75,brow:aw>.5?.9:0});dad.head.rotation.y=aw*(bk>.1?[0,.05,.16,-.16][bi]||0:scan*.16);if(bk>0){dad.jaw.rotation.x=bk*(.95+.08*Math.sin(t*60));dad.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*bk*(1.3+.15*Math.sin(t*40)))}else dad.jaw.rotation.x=.1+.08*br;
 if(aw<.2){dad.updateMatrixWorld(true);const h=dad.head.localToWorld(V(.75,1.0,.3));zz.forEach((q,i)=>{const k=(t*.6+i/3)%1;q.visible=true;q.position.set(h.x+k*1.6,h.y+k*3,h.z);q.scale.setScalar(1.6+k*2.6);q.rotation.z=Math.sin(t*3+i)*.3})}
 if(bk>0){dad.updateMatrixWorld(true);const h=dad.head.localToWorld(V(0,.25,.8)),u=t-BL[bi],tx=HX+[0,.9,1.55,-1.55][bi];ring.forEach((L,k)=>{const d=((u*2.1+k/4)%1);if(u>.95)return;const c=V(lerp(h.x,tx,d),lerp(h.y,1.2,d),lerp(h.z,z+1,d)),r=.6+d*3.1;L.forEach((b,i)=>{const a=i/16*6.283;b.visible=true;b.position.set(c.x+Math.cos(a)*r,c.y+Math.sin(a)*r*.8,c.z);b.rotation.set(0,0,a+1.57);b.scale.setScalar((.5+d*1.1)*(1-d*d))})})}
 // ---- qochoqlar
 const wob=Math.sin(t*34)*.02*aw,wind=bk*.28;const sh=sg(t,9.8,10.8);const X={rac:lerp(-.35,.62,sh),cat:lerp(-1.55,-1.3,sh),hen:1.55,drg:.9},Z={rac:lerp(.9,.35,sh),cat:lerp(0,.25,sh),hen:-.1,drg:-1.7};
 const base=(c,k,ph)=>{P(c,HX+X[k],0,z+Z[k],0);if(rn){go(c,t+ph,24,1.1);face(c,{open:1.15,pupil:.75,lx:Math.sin(t*9+ph)*.7});if(A2(c)==false)up(c,.6,.3,t)}else{c.body.rotation.x=-wind;c.rotation.z=wob;if(bk>0)face(c,{open:.12});else face(c,{open:1.35,pupil:.5,lx:Math.sin(t*5+ph)*.35})}};
 if(t<BL[1]+1.5){base(drg,'drg',.2);wag(drg,t*(rn?1:.2),12,.3);chick.visible=true;if(!rn&&t<BL[1]){drg.legs[1].rotation.x=-1.0;drg.arms[0].rotation.set(-1.5,0,-.3);drg.arms[1].rotation.set(.9,0,.4);if(t>3.7){const k=sg(t,3.75,4.35);drg.head.rotation.x=-.45*k*(1-sg(t,4.4,4.5))+.35*pulse(t,4.42,4.75,.06);face(drg,{open:t>4.4?.1:lerp(1.3,.5,k),pupil:.7,ly:-1,brow:-.6});drg.mouth.scale.set(1.2,.3+1.3*k,1)}}
  const f=fling(drg,t,BL[1]+.12,HX+X.drg,FZ[1]+Z.drg,.55,9);if(t>4.42&&t<4.95){drg.updateMatrixWorld(true);const m=drg.head.localToWorld(V(0,.2,.95));for(let i=0;i<14;i++){const p=puff[pk++],d=t-4.42;p.visible=true;p.position.set(m.x+((i*37%9)-4)*.18*d*4,m.y+((i*53%7)-3)*.16*d*4,m.z+d*(3+i%4));p.scale.setScalar(.5*(1-d/.55))}}ride(chick,drg,.98,0);chick.visible=drg.visible;if(f)chick.rotation.copy(drg.rotation);shock(chick);if(!rn)chick.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*1.5)}
 if(t<BL[2]+1.5){base(hen,'hen',.4);if(!rn&&t<BL[2]+.1){up(hen,1,0,t);hen.legs[0].rotation.x=-.9;hen.rotation.z=.12+wob;if(t>7.3){const k=sg(t,7.45,7.9);hen.body.scale.set(1+.14*k*(t<7.95?1:0),1-.1*k*(t<7.95?1:0),1);hen.rotation.y=-.75*k;face(hen,{open:t<7.95?1.5:.9,pupil:.4,brow:-.9});hen.jaw.rotation.x=.3*k}}if(t>7.95&&t<10){const d=t-7.95;wEgg.visible=true;wEgg.position.set(HX+X.hen+.75-Math.min(d,.7)*.1,Math.max(.36,.75+1.4*d-6*d*d)+(d>.42?Math.abs(Math.sin((d-.42)*9))*.22*Math.exp(-(d-.42)*4):0),FZ[2]+Z.hen+.35);wEgg.rotation.z=-d*3*Math.exp(-d);if(t>9.6)wEgg.visible=false}fling(hen,t,BL[2]+.12,HX+X.hen,FZ[2]+Z.hen,.6,-10)}
 if(t<BL[3]+1.5){base(cat,'cat',.1);wag(cat,t*(rn?1:.15),12,.3);if(!rn&&t<BL[3]){const g=OP.reduce((m,[a],i)=>t>a?i:m,0);cat.legs[g%2].rotation.x=-1.15;cat.arms[0].rotation.set(g%2?-2.7:0,0,g%2?-.2:-1.5);cat.arms[1].rotation.set(0,0,g%2?1.5:.9);cat.rotation.z=.08*Math.sin(t*7)*(g%2?1:-1);if(t>11.45){const k=sg(t,11.5,12.2);cat.head.rotation.z=Math.sin(t*38)*.05*k;face(cat,{open:lerp(1.3,.35,k),pupil:.8,lx:1});cat.mouth.scale.set(1.2+k*.8,.4+1.2*k,1);cat.body.scale.set(1+.05*k*Math.sin(t*40),1,1)}}if(t>BL[3]&&t<BL[3]+.14){cat.mouth.scale.set(2.2,1.9,1);face(cat,{open:.12})}fling(cat,t,BL[3]+.14,HX+X.cat,FZ[3]+Z.cat,-.6,9)}
 // yenot tuxum bilan
 base(rac,'rac',0);wag(rac,t*(rn?1:.15),12,.25);let hold_=true;if(!rn){const g=OP.reduce((m,[a],i)=>t>a?i:m,0);rac.legs[(g+1)%2].rotation.x=-.95}
 if(t>10.85&&t<13.35){bouq.forEach((b,i)=>{b.visible=true});crown.visible=true;hold_=false;rac.arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*1.75));rac.legs.forEach(l=>l.rotation.x=0);face(rac,{open:1.2,pupil:.6,lx:t>11.3&&t<11.6?-1:0});if(t>11.4&&t<BL[3]){rac.arms[0].rotation.set(-.45,0,-1.25+Math.sin(t*26)*.08);rac.rotation.y=-.18;fea.visible=true;const w=Math.sin(t*26);fea.position.set(HX+X.cat+.82+w*.07,.98+w*.05,FZ[3]+.62);fea.rotation.set(0,0,1.35+w*.3);bouq[0].visible=false;if(t>12)face(rac,{open:[1.1,.1],pupil:.9,brow:.6});rac.mouth.scale.set(1.8,1.2,1)}}
 const alone=t>13.35;if(alone&&t<14.35){hold_=false;const s=Math.sin(t*13);rac.position.set(HX+lerp(X.rac,0,sg(t,13.4,13.7)),Math.abs(s)*.45,lerp(FZ[3],FZ[4],sg(t,13.4,14))+Z.rac);rac.body.rotation.x=0;rac.legs.forEach((l,i)=>l.rotation.x=(i?1:-1)*.4*s);rac.arms.forEach((a,i)=>a.rotation.set(-2.75,0,(i?-1:1)*.12));rac.rotation.z=s*.1;face(rac,{open:.12});rac.mouth.scale.set(1.9,2,1)}
 if(t>=14.35){hold_=true;const tw=pulse(t,14.5,15.0,.12);P(rac,HX,0,FZ[4]+Z.rac,0);rac.head.rotation.y=-tw*.9;face(rac,{open:1.35,pupil:.45,lx:-tw});rac.mouth.scale.set(.8,.8,1);if(t>15.0)face(rac,{open:1.45,pupil:.4,ly:-1})}
 rac.updateMatrixWorld(true);gold.visible=true;gold.scale.setScalar(.95);gold.rotation.set(0,0,0);
 if(hold_){rac.arms.forEach((a,j)=>a.rotation.set(-1.35,0,(j?-1:1)*.25));rac.updateMatrixWorld(true);gold.position.copy(rac.body.localToWorld(V(0,.42,.74)))}else if(alone&&t<14.35){gold.position.copy(rac.head.localToWorld(V(0,1.62,.1)))}else gold.position.set(HX+X.rac+.1,.5,FZ[3]+Z.rac+.85);
 if(t>10.85&&t<13.35){crown.position.copy(rac.head.localToWorld(V(0,.98,0)));crown.rotation.copy(rac.rotation);bouq.forEach((b,i)=>{const h=rac.arms[i].localToWorld(V(0,-.6,0));b.position.set(h.x,h.y+.02,h.z+.1);b.rotation.set(0,0,Math.sin(t*3+i)*.05)})}
 // tuxum yoriladi: jo'ja qichqiradi
 const cr=t-14.95;if(cr>0){gold.position.x+=Math.sin(t*70)*.03*(t<15.35?1:0);ck.forEach((c,i)=>c.visible=i<cr*30)}
 if(t>15.3){const d=t-15.3;kid.visible=true;const e=gold.position;P(kid,e.x,e.y+.05+.35*back(t,15.3,15.45),e.z,0);face(kid,{open:.1});kid.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1.5+.3*Math.sin(t*40)));for(let i=0;i<8;i++){const p=puff[pk++],a=i*.8;if(d<.5){p.visible=true;p.position.set(e.x+Math.cos(a)*d*2.6,e.y+.2+Math.sin(a)*d*2.2,e.z+.2);p.scale.setScalar(.45*(1-d*2))}}}
 if(t>15.62){const d=t-15.62;gold.visible=false;kid.visible=d<.05;rac.rotation.order='YXZ';const k=cl(d/.22);rac.position.set(HX+.40*k,lerp(0,1.75,k),lerp(FZ[4]+Z.rac,camZ(t)-2.55,k*k));rac.rotation.set(-.1*k,0,.16*k-Math.max(0,d-.3)*.25);rac.position.y-=Math.max(0,d-.3)**2*3;rac.arms.forEach((a,i)=>a.rotation.set(-1.2,0,(i?1:-1)*1.6));shock(rac);rac.head.scale.set(1+.14*k,1+.05*k,1-.25*k)}else rac.head.scale.set(1,1,1);
 // ter tomchilari
 if(aw>.8&&!rn&&bk==0&&t<14)drop.forEach((d,i)=>{const c=[rac,cat,hen][i];if(!c.visible||c.position.y>.5)return;c.updateMatrixWorld(true);const k=(t*1.3+i*.37)%1,h=c.head.localToWorld(V(.62,.95-k*.75,.35));d.visible=true;d.position.copy(h);d.scale.setScalar(1.1*(1-k*.4))});
 // kamera
 look(HX+Math.sin(t*.5)*.2,3.3,camZ(t),HX,lerp(3.05,3.35,aw),z-2,54);shake(.17*bk+(t>15.3&&t<15.7?.12:0)+(t>15.84?.15*Math.exp(-(t-15.84)*8):0)+(rn?.012:0),t);light(HX,14,80);sun.position.z+=z;sun.target.position.z=z;
 sky.position.copy(cam.position);R.render(S,cam);cx.drawImage(R.domElement,0,0);
 if(t>.5&&t<1.95)txt("DON'T MOVE!",270,140,1-sg(t,1.8,1.95),cl(back(t,.5,.7),.2,1.15)*(1+.02*Math.sin(t*30)));
 BL.forEach((b,i)=>{if(b&&t>b+.25&&t<b+1.15)txt('OUT!',290,180,1-sg(t,b+1,b+1.15),cl(back(t,b+.25,b+.42),.2,1.2))});
}
const camZ=t=>zOf(Math.min(t,14.35))+9.1;
window.EV={END,OP,BL};window.frame=t=>{draw(t);return out.toDataURL('image/jpeg',.94)};
await document.fonts.load('900 60px Inter');window.ready=1;
