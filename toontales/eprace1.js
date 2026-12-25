//@include iceworld.js
// ---- RACE SHORT 1: WHO WINS? (pick 1-5)
const END=15.9,Z0=400,GO=2.0,FIN=64;
const G0=(x,y,z)=>G(S,x,y,Z0+z);
const LZ=[3.0,1.5,0,-1.5,-3.0],R5=[cat,hen,pen,drg,chick],COL=[0xff8a1f,0xf4f4ff,0x3a5bd0,0x9a5bff,0xffd92e];
const hot=new T.Mesh(new T.PlaneGeometry(220,120),lava.material);hot.rotation.x=-Math.PI/2;hot.position.set(32,-3.2,Z0);S.add(hot);
// track: solid blocks with three gaps, coloured lanes
const GAP=[[12,13.8],[16,17.8],[20,21.8]];const segs=[[-9,12],[13.8,16],[17.8,20],[21.8,40],[40,50],[50,78]];
segs.forEach(([a,b],q)=>{const g=G0(0,0,0);const ice=q==4;g.add(at(mk(b-a-.04,.9,7.9,ice?0x8fd8ff:0x5b4b8a,.12),(a+b)/2,-.47,0));LZ.forEach((z,i)=>g.add(at(mk(b-a-.1,.08,1.36,ice?IC[i%3]:M(new T.Color(COL[i]).lerp(new T.Color(0xffffff),.35).getHex()),.03),(a+b)/2,0,z)));for(const s of[-1,1])g.add(at(mk(b-a-.1,.35,.22,q%2?0xffffff:0xff4f6d,.06),(a+b)/2,.14,s*3.95))});
function gate(x,c1,c2,w){const g=G0(x,0,0);for(const s of[-1,1])g.add(at(mk(.5,5.4,.5,c1,.1),0,2.7,s*4.3));const n=12;for(let i=0;i<n;i++)for(let j=0;j<2;j++)g.add(at(mk(.3,.55,8.6/n,(i+j)&1?c1:c2,.03),0,4.7+j*.56,-4.3+(i+.5)*8.6/n));return g}
gate(1.2,0x2aa84a,0xffffff);gate(FIN,0x1b1b22,0xffffff);for(let i=0;i<14;i++)for(let j=0;j<2;j++)G0(FIN-.3+j*.56,.07,-3.65+i*.56).add(mk(.55,.04,.55,(i+j)&1?0x1b1b22:0xffffff,.01));
// crowd: little cubes on stands
const crowd=[];for(const s of[-1,1])for(let r=0;r<3;r++){const st=G0(34,0,s*(7.2+r*1.5));st.add(at(mk(76,.6+r*.9,1.4,r%2?0x4a3f78:0x5d5096,.1),0,-.3+r*.45,0));for(let i=0;i<38;i++){const c=mk(.62,.7,.6,[0xff6f91,0xffc75f,0x67d5ff,0x8be36b,0xc79bff,0xffffff][(i*7+r*3)%6],.14);c.u=rnd()*6;c.y0=.75+r*.9;c.castShadow=false;const e=G(c,0,.1,0);for(const q of[-1,1]){const p=mk(.1,.15,.05,blk,.03);p.castShadow=false;e.add(at(p,q*.13,0,.31))}c.rotation.y=s>0?3.14:0;S.add(at(c,-3+i*2+rnd()*.5,c.y0,Z0+s*(7.2+r*1.5)));crowd.push(c)}}
// hammers
const HM=[28,33].map((x,i)=>{const g=G0(x,7.6,0);g.add(at(mk(.34,6.2,.34,0xd7dbe6,.1),0,-3.0,0));const h=mk(2.0,1.7,2.5,i?0xff4f6d:0x36b7ff,.3);g.add(at(h,0,-6.4,0),at(mk(2.1,.3,2.6,0xffe14a,.1),0,-6.4,0));for(const s of[-1,1])G0(x,0,0).add(at(mk(.5,8.2,.5,0x3a3357,.1),0,3.6,s*5.0));G0(x,7.7,0).add(mk(.6,.6,10.6,0x3a3357,.1));return g});
const trophy=G(S);trophy.add(at(mk(.9,.25,.9,0x3a2a1a,.05),0,.12,0),at(mk(.3,.5,.3,0xffc52b,.05),0,.45,0),at(mk(.95,.7,.95,new T.MeshStandardMaterial({color:0xffc52b,roughness:.25,metalness:.5,emissive:0xff9500,emissiveIntensity:.3}),.16),0,1.0,0));for(const s of[-1,1])trophy.add(at(mk(.16,.45,.16,0xffc52b,.05),s*.6,1.02,0));
const pod=G0(72,0,0);pod.add(at(mk(2.4,1.5,2.2,0xffe14a,.12),0,.75,0),at(mk(2.4,.95,2.2,0xd7dbe6,.12),0,.47,2.3),at(mk(2.4,.65,2.2,0xe0935a,.12),0,.32,-2.3));
const conf=[];for(let i=0;i<90;i++){const c=mk(.16,.22,.04,new T.MeshStandardMaterial({color:[0xff4f6d,0xffd23a,0x36b7ff,0x4fd06a,0x9a6bff][i%5]}),.01);c.castShadow=false;c.u=[rnd(),rnd(),rnd()];S.add(c);conf.push(c)}
// progress keyframes
const KF=[[[2,0],[4,11],[6.4,24.3],[8.2,36],[9.4,42.5],[11.3,46.5],[12.6,55],[14.0,63.2],[15,66]],[[2,0],[4,10],[6.4,23],[7.3,27.9],[8.5,23.5],[10,33],[12,46],[14.3,60.5],[15,64]],[[2,0],[4,8.6],[6.4,20.2],[8.2,32],[9.4,41.5],[10.7,55],[11.5,58.5],[13.3,59.6],[14.1,63.4],[15,66]],[[2,0],[4,9.4],[6.4,22.2],[8.2,34],[9.4,41],[11,47.5],[12.4,55.5],[14.2,62.8],[15,65]],[[2,0],[4,4.6],[6.4,11.6],[8.2,18],[9.4,22.4],[11.2,30.6],[11.9,33],[13.55,FIN+1.6],[15,FIN+1.6]]];
const prog=(i,t)=>{const k=KF[i];if(t<=k[0][0])return 0;for(let q=1;q<k.length;q++)if(t<k[q][0]){const a=k[q-1],b=k[q],u=(t-a[0])/(b[0]-a[0]);return lerp(a[1],b[1],u)}return k[k.length-1][1]};
const HIT1=7.3,HIT2=11.9;const ham=(i,t)=>{const h=i?HIT2:HIT1,w=i?3.35:3.1;return Math.sin((t-h)*w+(i?.5:-.24))*.95};
const jumpY=x=>{for(const[a,b]of GAP){const u=(x-a+.7)/(b-a+1.4);if(u>0&&u<1)return Math.sin(u*3.14)*1.25}return 0};
function draw(t){
 all.concat(dad).forEach(c=>{reset(c);c.rotation.order='XYZ';c.visible=false;c.legs.forEach(l=>l.visible=true)});drg.wings.forEach((a,i)=>a.rotation.set(0,(i?1:-1)*.35,(i?1:-1)*.2));chick.scale.setScalar(1.25);
 egg.visible=false;[hearts,dust,feathers,zz,puff,crackL,conf,snowP].forEach(a=>a.forEach(h=>h.visible=false));caps.forEach(c=>c.visible=false);mounds.forEach(m=>m.visible=false);[big,fish,hat,carrot,surf,floe,lump,ped,snowman].forEach(o=>o.visible=false);mist.forEach(m=>m.visible=false);pk=0;watU.t.value=lavaU.t.value=t;clouds.forEach((c,i)=>{c.position.z=Z0-60-(i%5)*8;c.position.y=14+(i*5%17);c.position.x=-20+(i*13%110)});
 sun.intensity=2.4;hemi.intensity=1.75;const pd=t>14.0;
 HM.forEach((h,i)=>h.rotation.x=ham(i,t));const cheer=t>GO?1:.35;crowd.forEach(c=>c.position.y=c.y0+Math.abs(Math.sin(t*(6+cheer*4)+c.u))*.28*cheer);
 pod.visible=pd;const X=R5.map((c,i)=>prog(i,t));const TS=t*24;trophy.visible=t>13.9;
 R5.forEach((c,i)=>{c.visible=true;const x=X[i],z=Z0+LZ[i];let y=jumpY(x);c.position.set(x,y,z);c.rotation.y=1.57;const s=Math.sin(TS+i*1.3),air=y>.05;
  if(t<GO){const r=t>1.55?.35:0;c.position.y=Math.abs(Math.sin(t*9+i*1.1))*.14*(r?0:1);c.body.rotation.x=r;face(c,{open:1.15*blink(t+i*.5),pupil:1.1,brow:r?.5:0});if(c==cat||c==drg)c.arms.forEach((a,j)=>a.rotation.set(r?-.6:-2.4+Math.sin(t*12+j*3)*.3,0,(j?1:-1)*.3));else c.arms.forEach((a,j)=>a.rotation.z=(j?1:-1)*(r?.3:1.2+Math.sin(t*16+j)*.4));if(c.mouth)c.mouth.scale.set(1,.6,1);return}
  c.legs.forEach((l,j)=>l.rotation.x=air?(j?.8:-.9):(j?-s:s)*1.05);if(!air)c.position.y+=Math.abs(s)*.12;c.body.rotation.x=.18;if(c==cat||c==drg)c.arms.forEach((a,j)=>a.rotation.set((j?s:-s)*1.0-.4,0,(j?1:-1)*.15));else c.arms.forEach((a,j)=>a.rotation.z=(j?1:-1)*(.7+Math.sin(TS*1.3+j)*.5));face(c,{open:1.1,pupil:.95,brow:.5});if(c.mouth)c.mouth.scale.set(1,.7,1);if(c.jaw)c.jaw.rotation.x=.25});
 wag(cat,t,10,.3);wag(drg,t,10,.3);
 if(t>HIT1&&t<8.5){const u=(t-HIT1)/1.2;hen.position.y=Math.sin(u*3.14)*3.2;hen.rotation.set(0,1.57,0);hen.rotation.x=0;hen.body.rotation.x=-u*12.56;face(hen,{open:1.35,pupil:.4});hen.arms.forEach((a,j)=>a.rotation.z=(j?1:-1)*(1.5+Math.sin(t*40)*.8));for(let i=0;i<10;i++){const f=feathers[i];f.visible=true;f.position.set(28-u*3+(f.u[0]-.5)*3,1+u*3*f.u[1]-u*u*2,Z0+LZ[1]+(f.u[2]-.5)*3);f.rotation.set(t*6,i,t*5)}}
 if(X[0]>41&&X[0]<48.5){cat.rotation.y=1.57+Math.sin(t*7)*.5;const s=Math.sin(t*50);cat.legs[0].rotation.x=s*1.4;cat.legs[1].rotation.x=-s*1.4;cat.body.rotation.x=.3*Math.sin(t*9);cat.arms.forEach((a,j)=>a.rotation.set(-1.4+Math.sin(t*22+j*3)*.9,0,(j?1:-1)*.8));face(cat,{open:1.35,pupil:.45})}
 if(X[2]>40.5&&t<11.4){pen.rotation.order='YXZ';pen.rotation.set(1.42,1.57,Math.sin(t*8)*.12);pen.position.set(X[2]-.9,.45,Z0+LZ[2]);pen.head.rotation.x=-.85;face(pen,{open:.8,pupil:1.1,brow:.8});for(let i=0;i<8;i++){const p=puff[pk++],f=((i/8+t*3)%1);p.visible=true;p.position.set(X[2]-1.6-f*2.4,.1+f*.6,Z0+LZ[2]+(i%3-1)*.4);p.scale.setScalar(.5*(1-f))}}
 if(t>11.5&&t<13.3){pen.rotation.y=1.57+Math.sin(t*2.4)*1.0;pen.arms.forEach((a,j)=>a.rotation.z=(j?1:-1)*(2.3+Math.sin(t*13)*.4));pen.legs.forEach(l=>l.rotation.x=0);pen.body.rotation.x=0;smile(pen);pen.position.y=Math.abs(Math.sin(t*7))*.2}
 if(X[3]>41&&X[3]<50){drg.rotation.y=t*11;drg.legs.forEach(l=>l.rotation.x=0);drg.arms.forEach((a,j)=>a.rotation.set(0,0,(j?1:-1)*1.5));face(drg,{open:1.2,pupil:.7,lx:Math.sin(t*18)})}
 if(t>HIT2-.45&&t<HIT2){face(chick,{open:1.4,pupil:.4,lx:-1});chick.body.rotation.x=0;chick.rotation.y=1.57+1.1*sg(t,HIT2-.45,HIT2-.25)}
 if(t>=HIT2&&t<13.55){const u=(t-HIT2)/1.65;chick.position.y=.6+Math.sin(Math.min(1,u)*3.14)*6.2*(1-u*.15);chick.position.z=Z0+lerp(LZ[4],-1.2,u);chick.rotation.set(0,1.57,0);chick.body.rotation.x=1.3+Math.sin(t*9)*.3;chick.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1.6+Math.sin(t*40)*.5));face(chick,{open:1.4,pupil:.5});for(let i=0;i<9;i++){const p=puff[pk++],f=i/9;p.visible=true;const b=Math.max(HIT2,t-f*.35),v=(b-HIT2)/1.65;p.position.set(prog(4,b),.6+Math.sin(v*3.14)*6.2*(1-v*.15),Z0+lerp(LZ[4],-1.2,v));p.scale.setScalar(.55*(1-f))}burst(t,HIT2,33,.8,Z0+LZ[4],1.3,14,.6)}
 if(t>=13.55&&!pd){chick.position.set(FIN+1.6,0,Z0-1.2);const e=Math.exp(-(t-13.55)*8)*Math.cos((t-13.55)*24);chick.scale.set(1.25*(1+.4*e),1.25*(1-.45*e),1.25*(1+.4*e));chick.rotation.set(0,1.57,0);face(chick,{open:1.3,pupil:.8,lx:Math.sin(t*18)});burst(t,13.55,FIN+1.6,.1,Z0-1.2,1.2,12,.5)}
 if(t>12.0&&t<13.9)for(const c of[cat,hen,drg,pen]){face(c,{open:1.35,pupil:.5,ly:1});c.head.rotation.x=-.4}
 if(pd){const pl=[[cat,72,.95,2.3],[pen,72,.65,-2.3],[drg,69.6,0,-3.3],[hen,69.8,0,3.3]];chick.position.set(72,1.5+Math.abs(Math.sin(t*9))*.3,Z0);chick.scale.setScalar(1.6);chick.rotation.set(0,1.57,0);smile(chick,.14);chick.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(2.2+Math.sin(t*22)*.4));chick.legs.forEach(l=>l.rotation.x=0);
  pl.forEach(([c,x,y,z],i)=>{c.rotation.order='XYZ';c.position.set(x,y+Math.abs(Math.sin(t*8+i))*.12,Z0+z);c.rotation.set(0,1.57+(i==2?-.35:i==3?.35:0),0);c.body.rotation.x=0;c.head.rotation.x=0;c.legs.forEach(l=>l.rotation.x=0);const cl_=Math.sin(t*22+i);if(c==cat||c==drg)c.arms.forEach((a,j)=>a.rotation.set(-1.4,0,(j?-1:1)*(.15+.3*Math.abs(cl_))));else c.arms.forEach((a,j)=>a.rotation.z=(j?1:-1)*(1+.6*cl_));face(c,i==0?{open:1.25,pupil:.6,lx:.8}:{open:.13});if(c.jaw)c.jaw.rotation.x=.2});trophy.position.set(72.9,1.5,Z0);
  trophy.position.set(72,3.05+Math.sin(t*5)*.05+1.0,Z0);trophy.scale.setScalar(.62);conf.forEach((c,i)=>{const d=((t-14.0)*.55+c.u[2])%1;c.visible=t>14.05;c.position.set(70+c.u[0]*7,9-d*9,Z0+(c.u[1]-.5)*10);c.rotation.set(d*20+i,d*14,i)})}
 // cameras
 const lead=Math.max(X[0],X[1],X[2],X[3]);if(t<GO)look(16.6,4.6,Z0,0,1.35,Z0,46);else if(t<HIT2-.62){const k=sg(t,GO,GO+.8);const wob=Math.sin(t*.9)*1.2;look(Math.min(lead+lerp(16.6,14.6,k),61.5),lerp(4.6,6.6,k),Z0+wob,lead-lerp(0,3.6,k),lerp(1.35,.4,k),Z0,lerp(46,50,k))}
 else if(t<12.12){look(42.2,2.1,Z0+LZ[4]+2.0,33,1.7,Z0+LZ[4]+.7,46);shake(t>HIT2?.22*Math.exp(-(t-HIT2)*6):0,t)}
 else if(t<13.12){const p=chick.position;look(p.x+9.5,p.y+1.2,Z0-5.2,p.x-1.4,p.y-1.0,p.z+.4,50)}
 else if(!pd){look(FIN+13.5,3.6,Z0+.6,FIN-1,1.5,Z0+.2,48);shake(t>13.55?.12*Math.exp(-(t-13.55)*7):0,t)}
 else{const k=sg(t,14.0,15.6);look(lerp(86.8,85.4,k),lerp(4.0,3.6,k),Z0+lerp(1.6,-.4,k),71.5,2.2,Z0,46)}
 const cxx=t<HIT2-.62?lead-1:t<12.12?34:t<13.12?chick.position.x:pd?71:FIN;light(cxx,14,80);sun.position.z+=Z0;sun.target.position.z=Z0;
 sky.position.copy(cam.position);R.render(S,cam);cx.drawImage(R.domElement,0,0);
 const tag=(i,sc=1)=>{const p=R5[i].position,v=V(p.x,p.y+(i==4?1.75:3.0),p.z).project(cam);if(v.z>1)return;cx.save();cx.translate((v.x+1)/2*W-W/2,0);txt(String(i+1),(1-v.y)/2*H,Math.max(46,92*sc),1);cx.restore()};
 if(t<GO){txt('WHO WINS?',300,140,1,1+.03*Math.sin(t*9));txt('PICK 1, 2, 3, 4 OR 5',410,74);[0,1,2,3,4].forEach(i=>tag(i));if(t>.75){const n=3-Math.floor((t-.75)/.42),f=((t-.75)%.42)/.42;if(n>0)txt(String(n),1500,260,1,lerp(1.4,.95,sg(f,0,.4)))}}
 else if(t<GO+.55)txt('GO!',1000,300,1-sg(t,GO+.4,GO+.55),lerp(.7,1.15,back(t,GO,GO+.25)));
 if(t>=GO&&t<HIT2-.62)[0,1,2,3,4].forEach(i=>{if(X[i]>lead-13)tag(i,.72)});
 if(pd)txt('#5 WINS!',300,150,1,cl(back(t,14.0,14.25),.2,1.2));
}
window.EV={END};window.frame=t=>{draw(t);return out.toDataURL('image/jpeg',.94)};
await document.fonts.load('900 60px Inter');window.ready=1;
