// ---- poyga va ko'prik sahnalari (uzun videolar uchun, alohida nomlar ichida)
const RC=(()=>{const Z0=400,GO=2.0,FIN=64;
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
pod.visible=false;trophy.visible=false;conf.forEach(c=>c.visible=false);return{Z0,HM,crowd,LZ}})();
const BR=(()=>{const Z0=800,LN=[3.5,0,-3.5],L0=0,L1=12.6;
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
HK.visible=false;conf.forEach(c=>c.visible=false);return{Z0,LN,L1,N1,bx,W1,I2,B3,drops,splashAt,dunk,walk,clear(){dn=0;drops.forEach(d=>d.visible=false)}}})();
