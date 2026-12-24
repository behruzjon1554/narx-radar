// ---- GAME SHORT 2: FOCUS TEST, 3 LEVELS (teens and adults, loops)
lava.visible=false;embers.forEach(e=>e.visible=false);clouds.forEach(c=>c.visible=false);
const TY=1.12,TZ=1.25;S.fog.color.set(0x120a24);S.fog.near=14;S.fog.far=40;sky.material.uniforms.n.value=1;
const vel=M(0x2a1450,{roughness:.9}),gold=M(0xf2b632,{roughness:.28,metalness:.55,emissive:0x7a4a00,emissiveIntensity:.35}),black=M(0x17131f,{roughness:.32,metalness:.2});
const stage=G(S);stage.add(at(mk(30,.5,24,0x24123f,.05),0,-.25,-4));for(let i=0;i<16;i++)stage.add(at(mk(1.35,9,.5,i%2?0x5a1240:0x74174f,.3),-10.5+i*1.4,4,-4.2+(i%2)*.18));
const bulbs=[];for(let i=0;i<15;i++){const a=i/14*Math.PI;const b=new T.Mesh(new T.SphereGeometry(.16,12,8),new T.MeshBasicMaterial({color:0xffe9a0}));b.position.set(Math.cos(a)*2.75,2.6+Math.sin(a)*3.1,-2.9);S.add(b);bulbs.push(b)}
const tab=G(S,0,0,TZ);tab.add(at(mk(5.4,.22,2.7,vel,.08),0,TY-.11,0),at(mk(5.5,.09,.1,gold,.03),0,TY-.07,1.35),at(mk(5.2,1.2,2.4,0x1b0d36,.08),0,.45,0));
const pA=new T.PointLight(0xff3fb4,26,14,1.7),pB=new T.PointLight(0x35c9ff,26,14,1.7),pC=new T.PointLight(0xffd27a,22,10,1.6);pA.position.set(-4,4,2.4);pB.position.set(4,4,2.4);pC.position.set(0,5.2,3.2);S.add(pA,pB,pC);
const cups=[0,1,2,3,4].map(i=>{const g=G(S);g.add(at(mk(1.06,1.2,1.06,black,.16),0,.6,0),at(mk(1.12,.13,1.12,gold,.05),0,.08,0),at(mk(1.1,.07,1.1,gold,.03),0,.84,0),at(mk(.3,.16,.3,gold,.05),0,1.25,0));return g});
// magician cat: hat, shades, bow tie
const hat=G(cat.head,0,1.06,0);hat.add(at(mk(1.25,.1,1.2,black,.04),0,0,0),at(mk(.82,.78,.8,black,.07),0,.42,0),at(mk(.86,.15,.84,0xe0264a,.04),0,.14,0));
const sh=G(cat.head,0,.56,.56);for(const s of[-1,1]){sh.add(at(mk(.5,.36,.09,black,.08),s*.31,0,0));const g=mk(.2,.05,.02,glow,.01);g.rotation.z=.6;g.castShadow=false;sh.add(at(g,s*.31-.08,.06,.05))}sh.add(at(mk(.18,.07,.07,gold,.02),0,.06,0));
const bow=G(cat.body,0,.74,.36);for(const s of[-1,1]){const w=mk(.26,.24,.1,0xe0264a,.05);w.rotation.z=s*.2;bow.add(at(w,s*.16,0,0))}bow.add(at(mk(.12,.14,.13,gold,.03),0,0,.02));
const conf=[];for(let i=0;i<80;i++){const c=mk(.11,.15,.03,new T.MeshBasicMaterial({color:[0xffd23a,0xff4fb4,0x4fd8ff,0xffffff][i%4]}),.01);c.castShadow=false;c.u=[rnd(),rnd(),rnd()];S.add(c);conf.push(c)}
const sp=[];for(let i=0;i<8;i++){const s=mk(.12,.12,.04,new T.MeshBasicMaterial({color:0xfff6b0}),.02);s.castShadow=false;S.add(s);sp.push(s)}
// levels: steps are lists of disjoint slot pairs
const LV=[{n:3,gap:1.32,sc:1,egg:1,d:.40,st:[[[0,1]],[[1,2]],[[0,1]],[[0,2]],[[1,2]]],guess:1.35},
{n:4,gap:1.03,sc:.8,egg:2,d:.29,st:[[[2,3]],[[0,1]],[[1,3]],[[0,2],[1,3]],[[1,2]],[[0,1]],[[0,3]],[[1,2]],[[2,3]]],guess:1.45},
{n:5,gap:.83,sc:.655,egg:2,d:.215,st:[[[2,4]],[[0,1],[3,4]],[[1,3]],[[1,2]],[[0,2],[3,4]],[[0,1]],[[1,4],[2,3]],[[2,4]],[[0,2],[1,3]],[[0,3]],[[3,4],[1,2]],[[1,4]],[[1,3],[0,2]]],guess:2.6}];
let T0=0;LV.forEach((L,i)=>{L.t=T0;L.cov=T0+(i?1.0:1.15);L.s=L.cov+.42;L.te=L.s+L.st.length*(L.d+.025);L.g=L.te+.12;L.r=L.g+L.guess;L.end=L.r+(i==2?1.45:.95);T0=L.end;const sl=[...Array(L.n).keys()];L.st.forEach(st=>st.forEach(([a,b])=>{const x=sl.indexOf(a),y=sl.indexOf(b);sl[x]=b;sl[y]=a}));L.fin=sl;L.x=k=>(k-(L.n-1)/2)*L.gap});
const END=T0;
function pos(L,t){const sl=[...Array(L.n).keys()],P=sl.map(k=>[L.x(k),0]);let act=null;for(let q=0;q<L.st.length;q++){const s=L.s+q*(L.d+.025);if(t<s)break;const k=ln(t,s,s+L.d);if(k<1){const e=k*k*(3-2*k);L.st[q].forEach(([a,b],w)=>{const x=sl.indexOf(a),y=sl.indexOf(b),d=w?-1:1;P[x]=[lerp(L.x(a),L.x(b),e),d*Math.sin(k*3.14)*.72*L.sc**.5];P[y]=[lerp(L.x(b),L.x(a),e),-d*Math.sin(k*3.14)*.6*L.sc**.5];if(!w)act=[P[x][0],P[y][0]]});break}
 L.st[q].forEach(([a,b])=>{const x=sl.indexOf(a),y=sl.indexOf(b);sl[x]=b;sl[y]=a;P[x]=[L.x(b),0];P[y]=[L.x(a),0]})}return{P,act}}
function draw(t){
 reset(cat);hen.visible=chick.visible=dad.visible=false;[hearts,dust,feathers,zz,conf,sp].forEach(a=>a.forEach(h=>h.visible=false));egg.visible=false;eTop.visible=true;crackSeg.forEach(c=>c.visible=false);sun.intensity=1.15;sun.color.set(0xfff0d8);hemi.intensity=.75;hemi.color.set(0xb9a4ff);
 let i=LV.findIndex(L=>t<L.end);if(i<0)i=2;const L=LV[i],N=LV[(i+1)%3],{P,act}=pos(L,t),u=t-L.t;
 bulbs.forEach((b,k)=>b.material.color.set((Math.floor(t*(5+i*3))+k)%3?0x7a5a20:0xfff0b0));pA.intensity=24+8*Math.sin(t*5);pB.intensity=24+8*Math.cos(t*5);
 const cov=ln(t,L.cov,L.cov+.3),out=ln(t,L.end-.3,L.end);const ex=t<L.cov+.35?L.x(L.egg):P[L.egg][0];
 cups.forEach((c,k)=>{c.visible=k<L.n;if(!c.visible)return;let y=0,s=L.sc;const inn=back(t,L.t,L.t+.28);if(k==L.egg){if(t<L.cov+.3)y=5.6*(1-cov*cov);else if(t>L.r)y=sg(t,L.r,L.r+.14)*1.25+4.6*sg(t,L.end-.42,L.end-.1)}else if(i>0||t>END-.3)s*=t<L.t+.28?Math.max(.02,inn):1;if(k!=L.egg&&t>L.end-.22)s*=Math.max(.02,1-ln(t,L.end-.22,L.end));const w=t>L.g&&t<L.r?Math.sin(t*34+k*2)*.012:0;c.position.set(P[k][0]+w,TY+y,TZ+P[k][1]);c.scale.setScalar(s);c.rotation.set(0,0,Math.abs(P[k][1])>.02?-.13*Math.sign(P[k][1]):0)});
 const es=.84*L.sc,nx=N.x(N.egg),hop=sg(t,L.end-.34,L.end);if(t<L.cov+.32||t>L.r){egg.visible=true;const e2=lerp(es,.84*N.sc,hop);egg.scale.setScalar(e2);egg.position.set(lerp(ex,nx,t>L.r?hop:0),TY+.44*e2+Math.sin(hop*3.14)*.9+Math.abs(Math.sin(t*7))*.05*(1-hop),TZ);egg.rotation.set(0,0,Math.sin(t*9)*.08-hop*6.283);sp.forEach((s,k)=>{const a=k*.785+t*1.8;s.visible=true;s.position.set(egg.position.x+Math.cos(a)*.78*L.sc,egg.position.y+Math.sin(a)*.72*L.sc,TZ+.4);s.scale.setScalar((.6+.6*Math.sin(t*9+k*2))*L.sc);s.rotation.z=t*3+k})}
 // cat
 cat.position.set(0,.55,-.62);cat.scale.setScalar(1.12);tailWag(cat,t,6,.25);cat.eyes.forEach(e=>e.visible=false);cat.brows.forEach(b=>b.visible=false);const th=t>L.g&&t<L.r,rv=t>L.r;
 if(act){const[l,r]=act[0]<act[1]?act:[act[1],act[0]];cat.arms[0].rotation.set(-1.25,0,cl(-l*.32-.18,-.6,.6));cat.arms[1].rotation.set(-1.25,0,cl(-r*.32+.18,-.6,.6));cat.body.rotation.z=-(l+r)*.04;cat.head.rotation.x=.16;cat.head.rotation.z=Math.sin(t*16)*.05}
 else if(th){cat.arms.forEach((a,k)=>a.rotation.set(-.55,0,(k?1:-1)*.85));cat.head.rotation.z=.13*Math.sin(t*3.4);cat.head.rotation.x=-.05}
 else if(rv){cat.arms.forEach((a,k)=>a.rotation.set(-2.4+Math.sin(t*16+k)*.2,0,(k?1:-1)*.55));cat.head.rotation.x=-.1}
 else cat.arms.forEach((a,k)=>a.rotation.set(-1.35+Math.sin(t*10+k*3.14)*.18,0,(k?1:-1)*.5));
 cat.mouth.scale.set(1.2,rv?.9:th?.2:.35,1);
 if(rv)conf.forEach((c,k)=>{if(k>(i==2?80:34))return;const d=t-L.r-.03-c.u[2]*.08;if(d<0||d>1.3)return;c.visible=true;const a=c.u[0]*6.283,v=1.2+c.u[1]*2.6;c.position.set(P[L.egg][0]+Math.cos(a)*v*d*.8,TY+.5+(4.2+c.u[2]*2.4)*d-3.9*d*d,TZ+Math.sin(a)*v*d*.5);c.rotation.set(d*9+k,d*7,k);c.scale.setScalar(1.2*(1-sg(d,.9,1.3)))});
 const z=sg(t,L.cov,L.s)*(1-sg(t,L.end-.35,L.end));look(0,lerp(3.3,3.8,z),lerp(11.4,10.9,z),0,lerp(2.35,2.1,z),0,44);light(0,9,60);if(rv)shake(.08*Math.exp(-(t-L.r)*7),t);
 sky.position.copy(cam.position);R.render(S,cam);cx.drawImage(R.domElement,0,0);
 const pop=back(t,L.t,L.t+.25),intro=i==0?1:lerp(1.5,1,cl(pop,0,1));
 txt('LEVEL '+(i+1),300,170,1,intro);
 if(t<1.15)txt('CAN YOU PASS LEVEL 3?',412,74);else if(th)txt('WHERE IS THE EGG?',412,78,1,1+.03*Math.sin(t*12));else if(rv)txt(i==2?'DID YOU PASS?':'GOT IT?',412,78,1,cl(back(t,L.r,L.r+.2),.2,1.2));else if(u<1.0&&i>0)txt(['','FASTER!','MAX SPEED!'][i],412,78);
 if(th){for(let k=0;k<L.n;k++){const v=V(L.x(k),TY+.42*L.sc,TZ+.53*L.sc).project(cam);cx.save();cx.translate((v.x+1)/2*W-W/2,0);txt('ABCDE'[k],(1-v.y)/2*H,104*L.sc**.7,1,cl(back(t,L.g+k*.04,L.g+.15+k*.04),.05,1.2));cx.restore()}
  const k=1-(t-L.g)/L.guess;cx.fillStyle='rgba(27,16,48,.85)';cx.beginPath();cx.roundRect(190,1440,700,46,23);cx.fill();cx.fillStyle=k<.35?'#ff4f6d':'#ffe14a';cx.beginPath();cx.roundRect(198,1448,Math.max(30,684*k),30,15);cx.fill()}
}
window.EV={END,LV:LV.map(L=>({t:L.t,cov:L.cov,s:L.s,te:L.te,g:L.g,r:L.r,end:L.end,d:L.d,q:L.st.length,ans:'ABCDE'[L.fin[L.egg]]}))};window.frame=t=>{draw(t);return out.toDataURL('image/jpeg',.94)};
await document.fonts.load('900 60px Inter');window.ready=1;
