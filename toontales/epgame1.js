// ---- GAME SHORT 1: FOLLOW THE GOLDEN EGG (loops)
const END=13.6,TY=1.12,TZ=1.25,SX=[-1.32,0,1.32];
ground0();farm(-1.2);lava.visible=false;embers.forEach(e=>e.visible=false);
function ground0(){const geo=new RoundedBoxGeometry(1.5,.5,1.5,2,.05),q=new T.Object3D();for(const c of[0,1]){const L=[];for(let i=0;i<26;i++)for(let j=0;j<20;j++)if(((i+j)&1)==c)L.push([-19.5+i*1.5,-20+j*1.5]);const I=new T.InstancedMesh(geo,M(c?0x5fc53b:0x6fd447),L.length);L.forEach(([x,z],k)=>{q.position.set(x,-.25,z);q.updateMatrix();I.setMatrixAt(k,q.matrix)});I.receiveShadow=true;I.frustumCulled=false;S.add(I)}}
for(const[x,z,s]of[[-6,-6,1.4],[3.4,-6,1.3],[6.5,-7,1.6],[-9,-4,1.3]])tree(x,z,s);
const tab=G(S,0,0,TZ);tab.add(at(mk(4.9,.24,2.7,0xc98a4c,.08),0,TY-.12,0),at(mk(4.7,.1,.12,0xa7682f,.03),0,TY-.28,1.25));for(const x of[-2.2,2.2])for(const z of[-1.1,1.1])tab.add(at(mk(.28,1.0,.28,0xa7682f,.05),x,.5,z));
const cups=[0,1,2].map(i=>{const g=G(S),r=M(0xe8334a,{roughness:.4}),y=M(0xffd23a,{roughness:.4});g.add(at(mk(1.06,1.16,1.06,r,.16),0,.58,0),at(mk(1.12,.17,1.12,y,.06),0,.1,0),at(mk(1.1,.12,1.1,y,.05),0,.78,0),at(mk(.34,.16,.34,y,.05),0,1.2,0));return g});
const conf=[];for(let i=0;i<70;i++){const c=mk(.12,.16,.03,new T.MeshStandardMaterial({color:[0xff4f6d,0xffd23a,0x36b7ff,0x4fd06a,0x9a6bff][i%5],side:T.DoubleSide}),.01);c.castShadow=false;c.u=[rnd(),rnd(),rnd()];S.add(c);conf.push(c)}
const sp=[];for(let i=0;i<8;i++){const s=mk(.13,.13,.04,new T.MeshBasicMaterial({color:0xfff6b0}),.02);s.castShadow=false;S.add(s);sp.push(s)}
const SW=[[0,1],[1,2],[0,2],[0,1],[1,2],[0,1],[0,2],[1,2],[0,1],[0,2]],DU=[.58,.54,.5,.46,.43,.4,.38,.36,.34,.34],T0=2.15;const ST=[];{let t=T0;DU.forEach(d=>{ST.push(t);t+=d+.03})}const TE=ST[9]+DU[9];
function cupPos(t){const sl=[0,1,2];const P=SX.map(x=>[x,0]);let act=null;for(let k=0;k<SW.length;k++){if(t<ST[k])break;const[a,b]=SW[k],k1=ln(t,ST[k],ST[k]+DU[k]);const ia=sl.indexOf(a),ib=sl.indexOf(b);if(k1<1){const e=k1*k1*(3-2*k1);P[ia]=[lerp(SX[a],SX[b],e),Math.sin(k1*3.14)*.72];P[ib]=[lerp(SX[b],SX[a],e),-Math.sin(k1*3.14)*.62];act=[P[ia][0],P[ib][0]];break}sl[ia]=b;sl[ib]=a;P[ia]=[SX[b],0];P[ib]=[SX[a],0]}return{P,sl,act}}
const FIN=cupPos(99).sl,GOOD=1,W1=0,W2=2; // the egg is always really under cup 1
const G0=TE+.25,R1=G0+3.0,R2=R1+1.0,R3=R2+1.05;
function draw(t){
 [cat,hen,chick].forEach(reset);dad.visible=false;hen.visible=chick.visible=false;[hearts,dust,feathers,zz,conf,sp].forEach(a=>a.forEach(h=>h.visible=false));egg.visible=true;egg.rotation.set(0,0,0);eTop.visible=true;crackSeg.forEach(c=>c.visible=false);sun.intensity=2.5;hemi.intensity=1.75;
 const{P,act}=cupPos(t);const lift=[0,0,0];
 // cups
 const fallT=ln(t,.95,1.4);
 if(t<1.4)lift[1]=5.8*(1-fallT*fallT);else if(t<1.7)lift[1]=.16*Math.sin(ln(t,1.4,1.62)*3.14);
 const up=(a,b)=>sg(t,a,a+.18)*(1-sg(t,b,b+.18));lift[W1]=up(R1,R2-.12)*1.35;lift[W2]=up(R2,R3-.1)*1.45;if(t>R3)lift[GOOD]=sg(t,R3,R3+.18)*1.75+4.05*sg(t,R3+.75,R3+1.15);const hop=ln(t,R3+1.0,R3+1.42);if(hop>0){P[0][0]=lerp(SX[FIN[0]],SX[2],hop*hop*(3-2*hop));P[1][0]=lerp(SX[2],0,sg(t,R3+1.15,R3+1.5))}
 cups.forEach((c,i)=>{const w=t>G0&&t<R1?Math.sin(t*26+i*2)*.02:0;c.position.set(P[i][0]+w,TY+lift[i],TZ+P[i][1]);c.rotation.set(-lift[i]*.16*(i==1&&(t<1.7||t>R3)?0:1),0,act&&Math.abs(P[i][1])>.02?-.12*Math.sign(P[i][1]):0)});
 // cat behind the table
 cat.position.set(0,.55,-.55);cat.scale.setScalar(1.12);tailWag(cat,t,6,.3);
 const show=t<1.4||t>R3?1:0,hj=ln(t,R3+1.0,R3+1.42);const ex=t<3?0:t>R3?lerp(SX[2],0,hj):0;egg.position.set(ex,TY+.37+Math.sin(hj*3.14)*1.75+(show?Math.abs(Math.sin(t*6.93))*.09:0),TZ);egg.scale.setScalar(.84);egg.rotation.set(0,0,Math.sin(t*9.24)*.1-hj*6.283);egg.visible=t<1.45||t>=R3;
 if(show)cat.arms.forEach((a,i)=>a.rotation.set(-1.5+Math.sin(t*13.86+i*3.14)*.35,0,(i?1:-1)*.75));else if(act){const[l,r]=act[0]<act[1]?act:[act[1],act[0]];cat.arms[0].rotation.set(-1.25,0,cl(-l*.32-.18,-.6,.6)*1);cat.arms[1].rotation.set(-1.25,0,cl(-r*.32+.18,-.6,.6));cat.body.rotation.z=-(l+r)*.03;cat.head.rotation.z=Math.sin(t*14)*.05}else cat.arms.forEach((a,i)=>a.rotation.set(-1.0,0,(i?-1:1)*.1));
 const th=t>G0&&t<R1;if(act)face(cat,{open:.8,pupil:1,lx:cl((act[0]+act[1])*.5,-1,1),ly:-.9,brow:.7});else if(th){face(cat,{open:[1.1,1.1],pupil:1.1,lx:Math.sin(t*3.2),ly:-.2});cat.head.rotation.z=.12*Math.sin(t*3);cat.arms.forEach((a,i)=>a.rotation.set(-.6,0,(i?1:-1)*.75))}else if(t>=R3)face(cat,{open:t>R3+.15&&t<R3+.95?.12:1.15,pupil:1.25,ly:-.75});else if(t>R1)face(cat,{open:1.25,pupil:.9,lx:cl(P[t<R2?W1:W2][0],-1,1),ly:-.8});else face(cat,{open:1.2*blink(t+1),pupil:1.25,ly:show?-.75:-.7});
 cat.mouth.scale.set(1.1,t>=R3||show>.5?.8:th?.25:.4,1);
 // surprises
 if(t>R1&&t<R2+.05){chick.visible=true;chick.scale.setScalar(1.05);const h=Math.abs(Math.sin((t-R1)*11))*.16;chick.position.set(P[W1][0],TY+h,TZ);chick.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1.2+Math.sin(t*30)*.6));face(chick,{open:.14})}
 if(t>R2&&t<R3+.08){hen.visible=true;hen.scale.setScalar(.5);hen.position.set(P[W2][0],TY,TZ);hen.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1.2+Math.sin(t*38)*.7));hen.jaw.rotation.x=.35+.3*Math.sin(t*22);face(hen,{open:1.2,pupil:.6,brow:1});hen.position.y+=Math.abs(Math.sin(t*19))*.08}
 if(t>R3)conf.forEach((c,i)=>{const d=t-R3-.05-c.u[2]*.12;if(d<0||d>1.9)return;c.visible=true;const a=c.u[0]*6.283,v=1.2+c.u[1]*2.6;c.position.set(P[1][0]*(1-sg(d,0,.5)*.5)+Math.cos(a)*v*d*.8,TY+.6+(4.6+c.u[2]*2.6)*d-3.9*d*d,TZ+Math.sin(a)*v*d*.6);c.rotation.set(d*9+i,d*7,i);c.scale.setScalar(1.25*(1-sg(d,1.5,1.9)))});
 if(show>.5||t>R3)sp.forEach((s,i)=>{const a=i*.785+t*1.6;s.visible=true;s.position.set(egg.position.x+Math.cos(a)*.85,egg.position.y+Math.sin(a)*.8,egg.position.z+.35);s.scale.setScalar(.7+.6*Math.sin(t*9+i*2));s.rotation.z=t*3+i});
 const z=sg(t,1.6,2.4)*(1-sg(t,R3+.9,R3+1.5));look(0,lerp(3.3,3.9,z),lerp(11.4,10.9,z),0,lerp(2.35,2.0,z),0,44);light(0,9,60);if(t>R3)shake(.07*Math.exp(-(t-R3)*6),t);
 sky.position.copy(cam.position);R.render(S,cam);cx.drawImage(R.domElement,0,0);
 const pr=i=>{const v=V(P[i][0],TY+1.95,TZ).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H]};
 if(t<TE)txt('FOLLOW THE EGG!',330,98,1,1+.03*Math.sin(t*8));
 if(th){txt('WHERE IS IT?',330,128,1,1+.04*Math.sin(t*10));const n=3-Math.floor(t-G0),f=(t-G0)%1;txt(String(Math.max(1,n)),1500,300,1,lerp(1.35,.95,sg(f,0,.25)));SX.forEach((x,i)=>{const v=V(x,TY+.36,TZ+.53).project(cam);cx.save();cx.translate((v.x+1)/2*W-W/2,0);txt('ABC'[i],(1-v.y)/2*H,104,1,back(t,G0+i*.08,G0+.2+i*.08));cx.restore()})}
 if(t>R3+.1&&t<R3+1.5)txt('DID YOU GET IT?',330,112,1,back(t,R3+.1,R3+.35));
}
window.EV={END,ST,TE,G0,R1,R2,R3,FIN};window.frame=t=>{draw(t);return out.toDataURL('image/jpeg',.94)};
await document.fonts.load('900 60px Inter');window.ready=1;
