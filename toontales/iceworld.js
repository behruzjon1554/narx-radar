// ---- ICE WORLD: 4-qismdagi dunyo va qahramonlar (keyingi qismlar uchun umumiy)
const GX=-70,FXX=110;
lava.visible=false;embers.forEach(e=>e.visible=false);S.fog.near=36;S.fog.far=100;
const SN=M(0xf4faff,{roughness:.8}),SN2=M(0xe2effa,{roughness:.8}),IC=[M(0x9fe0ff,{roughness:.12,emissive:0x2a7fb0,emissiveIntensity:.18}),M(0x7fcdf5,{roughness:.12,emissive:0x2a7fb0,emissiveIntensity:.18}),M(0xb9ecff,{roughness:.12,emissive:0x2a7fb0,emissiveIntensity:.18})];
function ground(x0,x1,z0,z1,m1,m2,dm,y=0){const n=Math.round((x1-x0)/1.5),m=Math.round((z1-z0)/1.5),geo=new RoundedBoxGeometry(1.5,.5,1.5,2,.05),q=new T.Object3D();for(const c of[0,1]){const L=[];for(let i=0;i<n;i++)for(let j=0;j<m;j++)if(((i+j)&1)==c)L.push([x0+.75+i*1.5,z0+.75+j*1.5]);const I=new T.InstancedMesh(geo,c?m1:m2,L.length);L.forEach(([x,z],k)=>{q.position.set(x,y-.25,z);q.updateMatrix();I.setMatrixAt(k,q.matrix)});I.receiveShadow=true;I.frustumCulled=false;S.add(I)}S.add(at(mk(x1-x0-.1,3.5,z1-z0-.1,dm,.2),(x0+x1)/2,y-2.2,(z0+z1)/2))}
ground(GX-13.5,GX+13.5,-12,9,M(0x5fc53b),M(0x6fd447),0x9a6238);for(const[x,z,s]of[[-9,-7,1.5],[-3,-9,1.6],[5,-8.5,1.5],[10,-6,1.4]])tree(GX+x,z,s);
ground(-13.5,6,-10.5,7.5,SN2,SN,0x9cc7e0);ground(35,53,-10.5,7.5,SN2,SN,0x9cc7e0);
function pine(x,z,s,y=0){const g=G(S,x,y,z);g.scale.setScalar(s);g.add(at(mk(.4,1,.4,0x7a4f33),0,.5,0));for(let i=0;i<3;i++){const c=new T.Mesh(new T.ConeGeometry(1.35-.33*i,1.35,6),M(0x2f8f74)),w=new T.Mesh(new T.ConeGeometry(.95-.25*i,.72,6),SN);c.castShadow=w.castShadow=true;g.add(at(c,0,1.4+.85*i,0),at(w,0,1.74+.85*i,0))}return g}
for(const[x,z,s]of[[-8,-6,1.5],[-4.4,-7.6,1.8],[-.6,-8,1.5],[3.4,-7.4,1.7],[-10,2,1.2],[37.5,-7,1.6],[41.5,-8.4,1.9],[46.5,-7.4,1.6],[50,-4,1.3]])pine(x,z,s);
// water + falls
const watU={t:{value:0}};const watF=(c1,c2,c3)=>`varying vec2 u;varying float d;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`;
const vs='varying vec2 u;varying float d;void main(){u=position.xy;vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}';
const wMat=(sp)=>new T.ShaderMaterial({uniforms:watU,vertexShader:vs,fragmentShader:watF()+`void main(){vec2 p=floor(u*1.8)/1.8;p.x-=t*${sp};float v=n(p*.5+vec2(t*.2,t*.1))*.6+n(p*1.2-vec2(t*.15,-t*.25))*.4;vec3 c=mix(vec3(.05,.42,.72),vec3(.12,.60,.88),smoothstep(.3,.55,v));c=mix(c,vec3(.72,.95,1.),smoothstep(.62,.74,v));gl_FragColor=vec4(mix(c,vec3(.72,.88,.97),smoothstep(30.,85.,d)),1.);}`});
const sea=new T.Mesh(new T.PlaneGeometry(110,120),wMat('0.'));sea.rotation.x=-Math.PI/2;sea.position.set(15,-1.0,0);S.add(sea);
const river=new T.Mesh(new T.PlaneGeometry(50,34),wMat('3.2'));river.rotation.x=-Math.PI/2;river.position.set(FXX-25,-.55,0);S.add(river);
const falls=new T.Mesh(new T.PlaneGeometry(34,60),new T.ShaderMaterial({uniforms:watU,vertexShader:vs,fragmentShader:watF()+`void main(){vec2 p=floor(vec2(u.x*1.6,u.y*.7+t*7.)*1.)/1.;float v=n(vec2(p.x*.9,p.y*.33));vec3 c=mix(vec3(.10,.52,.82),vec3(.45,.82,.97),smoothstep(.3,.6,v));c=mix(c,vec3(.95,1.,1.),smoothstep(.62,.8,v));c=mix(c,vec3(.9,.97,1.),smoothstep(28.5,30.,u.y));c=mix(c,vec3(.93,.98,1.),smoothstep(6.,-14.,u.y));gl_FragColor=vec4(c,1.);}`}));falls.rotation.y=Math.PI/2;falls.position.set(FXX,-30.5,0);S.add(falls);
for(const s of[-1,1]){S.add(at(mk(50,9,8,0xcfe6f5,.6),FXX-25,-2.2,s*20.4),at(mk(8,60,8,0x9fc4dc,.6),FXX-4.2,-31,s*20.4));for(let i=0;i<5;i++)pine(FXX-6-i*8,s*(18.6+rnd()*1.5),1.6+rnd()*.7,2.2)}
const mist=[];for(let i=0;i<26;i++){const m=mk(2.6,2.6,2.6,new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.75,emissive:0x99bbcc,emissiveIntensity:.5}),.7);m.castShadow=false;m.u=[rnd(),rnd(),rnd()];S.add(m);mist.push(m)}
// ice tiles
const tiles=[];for(let i=0;i<8;i++){const g=G(S,8.6+3.4*i,0,.2);g.add(at(mk(2.6,.5,3.4,IC[i%3],.12),0,-.25,0),at(mk(2.2,.5,2.9,IC[1],.15),0,-.7,0));g.x0=8.6+3.4*i;tiles.push(g)}
for(let i=0;i<16;i++){const x=6+rnd()*30,z=(rnd()<.5?-1:1)*(4+rnd()*9);const b=mk(1+rnd()*2.2,.8+rnd()*2.4,1+rnd()*2,IC[i%3],.15);S.add(at(b,x,-.8,z));b.rotation.y=rnd()*3}
// actors
function Pen(baby){const g=G(),n=M(baby?0x8d99ab:0x26324d),w=M(0xffffff),o=M(0xffa01f),r=M(0xe8334a);
 g.legs=[-1,1].map(s=>{const l=G(g,s*.22,.14,0);l.add(at(mk(.34,.13,.5,o,.05),0,-.07,.1));return l});g.body=G(g,0,.12,0);g.body.add(at(mk(.98,1.0,.8,n,.2),0,.5,0),at(mk(.7,.82,.12,w,.05),0,.45,.37));
 g.arms=[-1,1].map(s=>{const a=G(g.body,s*.52,.84,0);a.add(at(mk(.14,.68,.42,n,.06),0,-.3,0));return a});
 g.head=G(g.body,0,.95,0);g.head.add(at(mk(1.0,.8,.82,n,.18),0,.36,0),at(mk(.8,.52,.1,w,.05),0,.34,.38),at(mk(.3,.12,.34,o,.05),0,.24,.52));g.jaw=G(g.head,0,.17,.4);g.jaw.add(at(mk(.24,.07,.26,o,.03),0,0,.1));
 g.eyes=[eye(g.head,-.21,.42,.44,.8),eye(g.head,.21,.42,.44,.8)];g.brows=[-1,1].map(s=>{const b=mk(.28,.07,.06,n,.02);g.head.add(at(b,s*.21,.66,.48));return b});
 if(!baby){g.body.add(at(mk(1.06,.2,.88,r,.08),0,.95,0),at(mk(.22,.5,.1,r,.04),.26,.68,.46))}S.add(g);return g}
function Dragon(){const g=G(),p=M(0x8a4dff),d=M(0x6a2fe0),b=M(0xe9d5ff),h=M(0xfff0cf),w=M(0xff8fd0);
 g.legs=[-1,1].map(s=>{const l=G(g,s*.27,.36,0);l.add(at(mk(.38,.4,.44,p),0,-.16,0),at(mk(.4,.14,.56,d,.06),0,-.29,.07));return l});
 g.body=G(g,0,.34,0);g.body.add(at(mk(1.0,.86,.8,p,.15),0,.4,0),at(mk(.68,.66,.12,b,.05),0,.37,.38));for(let i=0;i<3;i++)g.body.add(at(mk(.6,.035,.04,0xd1b3f5,.01),0,.2+i*.18,.445));
 g.arms=[-1,1].map(s=>{const a=G(g.body,s*.6,.66,.05);a.add(at(mk(.24,.5,.28,p),0,-.19,0),at(mk(.26,.14,.3,d,.05),0,-.41,0));return a});
 g.head=G(g.body,0,.8,.05);g.head.add(at(mk(1.3,1.0,1.02,p,.18),0,.48,0),at(mk(.78,.42,.34,b,.12),0,.25,.6),at(mk(.09,.1,.05,0x7a4fb8,.02),-.17,.33,.765),at(mk(.09,.1,.05,0x7a4fb8,.02),.17,.33,.765));
 for(const s of[-1,1]){const c=new T.Mesh(new T.ConeGeometry(.14,.44,6),h);c.castShadow=true;c.position.set(s*.36,1.12,-.05);c.rotation.z=-s*.28;g.head.add(c)}
 g.ears=[-1,1].map(s=>{const e=G(g.head,s*.66,.62,-.1);const f=mk(.36,.3,.08,w,.04);f.rotation.z=s*.35;e.add(at(f,s*.16,.05,0));return e});
 for(let i=0;i<3;i++){const c=new T.Mesh(new T.ConeGeometry(.13-.02*i,.3,4),w);c.castShadow=true;g.head.add(at(c,0,1.04-.16*i*i*.5,-.12-.24*i))}
 g.wings=[-1,1].map(s=>{const a=G(g.body,s*.36,.72,-.4);const f=mk(.62,.42,.07,w,.03),e=mk(.68,.1,.1,d,.03);a.add(at(f,s*.34,.02,0),at(e,s*.34,.24,0));return a});
 g.eyes=[eye(g.head,-.32,.6,.51,1.15),eye(g.head,.32,.6,.51,1.15)];g.brows=[-1,1].map(s=>{const q=mk(.3,.07,.06,d,.02);g.head.add(at(q,s*.32,.92,.54));return q});
 g.mouth=mk(.26,.2,.05,0x5a1040,.05);g.head.add(at(g.mouth,0,.12,.77));
 g.tail=[];let t=G(g.body,0,.1,-.38);for(let i=0;i<4;i++){const s=G(t,0,i?.24:0,0);s.add(at(mk(.24-.03*i,.28,.24-.03*i,i%2?d:p,.05),0,.12,0));g.tail.push(s);t=s}{const c=new T.Mesh(new T.ConeGeometry(.17,.28,4),w);c.position.y=.36;t.add(c)}
 for(const s of[-1,1]){const c=mk(.17,.1,.03,0xff9ad5,.03);c.castShadow=false;g.head.add(at(c,s*.5,.36,.52))}S.add(g);return g}
const drg=Dragon(),pen=Pen(),bab=[Pen(1),Pen(1),Pen(1)];
const fish=G(S);{const o=M(0xff9d2e,{roughness:.3,emissive:0xff7a00,emissiveIntensity:.22}),y=M(0xffd84a);fish.add(mk(1.0,.52,.3,o,.14),at(mk(.3,.3,.34,y,.08),.3,0,0));const t=mk(.34,.56,.12,y,.05);fish.add(at(t,-.62,0,0),at(mk(.36,.2,.1,y,.04),0,.32,0));for(const s of[-1,1]){const e=mk(.13,.15,.04,blk,.03);fish.add(at(e,.32,.08,s*.18))}}
const ped=G(S,4.2,0,.2);ped.add(at(mk(1.3,.55,1.3,IC[1],.12),0,.27,0),at(mk(1.0,.3,1.0,IC[2],.1),0,.68,0));
const lump=G(S,2.0,0,-2.1);const lm=mk(1.7,1.5,1.4,SN,.45);lump.add(at(lm,0,.6,0));const lE=[-1,1].map(s=>eye(lump,s*.26,.85,.7,.85));
const mounds=[[-1.7,0],[0,0],[1.75,0],[.85,1.7]].map(([x,z],i)=>{const g=G(S,x,0,z);const s=i==3?.6:1;g.add(at(mk(1.9*s,.7*s,1.6*s,SN,.3),0,.15*s,0),at(mk(1.2*s,.5*s,1.8*s,SN2,.24),.2*s,.12*s,0));return g});
const cap=c=>{const m=mk(.95,.26,.85,SN,.12);c.head.add(m);return m};const caps=[at(cap(hen),0,.93,-.05),at(cap(cat),0,1.12,0),at(cap(drg),0,1.1,-.05),cap(chick)];caps[3].scale.setScalar(.42);caps[3].position.set(0,.4,0);
const igloo=G(S,43.6,0,-3.4);{const d=new T.Mesh(new T.SphereGeometry(2.4,18,10,0,6.284,0,1.571),SN);d.castShadow=d.receiveShadow=true;igloo.add(d);for(let r=0;r<4;r++)for(let i=0;i<14;i++){const a=i/14*6.283+r*.22,e=r*.36+.16;const b=mk(.95-.17*r,.62,.2,(i+r)%2?SN:SN2,.07);b.position.set(Math.cos(a)*Math.cos(e)*2.38,Math.sin(e)*2.38,Math.sin(a)*Math.cos(e)*2.38);b.lookAt(0,0,0);igloo.add(b)}igloo.add(at(mk(1.7,1.6,1.2,SN2,.4),0,.6,2.3),at(mk(1.0,1.1,.2,0x24415e,.3),0,.45,2.86))}
const snowman=G(S,37.3,0,.4);{const b=[[.85,.7],[.62,1.75],[.46,2.55]].map(([r,y])=>{const q=mk(r*2,r*1.75,r*2,SN,.35);snowman.add(at(q,0,y,0));return q});for(const s of[-1,1])snowman.add(at(mk(.1,.12,.08,blk,.02),-.44,2.66,s*.17));const h=G(snowman,0,2.98,0);h.add(at(mk(1.05,.1,1.05,0x2b2f3a,.03),0,0,0),at(mk(.7,.55,.7,0x2b2f3a,.06),0,.3,0),at(mk(.74,.13,.74,0xe8334a,.04),0,.12,0))}
const carrot=new T.Mesh(new T.ConeGeometry(.11,.62,7),M(0xff7a1a));carrot.castShadow=true;S.add(carrot);const hat=G(S);hat.add(at(mk(1.05,.1,1.05,0x2b2f3a,.03),0,0,0),at(mk(.7,.55,.7,0x2b2f3a,.06),0,.3,0),at(mk(.74,.13,.74,0xe8334a,.04),0,.12,0));
const surf=mk(1.0,.14,.7,IC[2],.06);S.add(surf);
const snowP=[];for(let i=0;i<110;i++){const s=mk(.11,.11,.11,new T.MeshBasicMaterial({color:0xffffff}),.03);s.castShadow=false;s.u=[rnd(),rnd(),rnd(),.6+rnd()*.8];S.add(s);snowP.push(s)}
const puff=[];for(let i=0;i<64;i++){const p=mk(.42,.42,.42,SN,.13);p.castShadow=false;S.add(p);puff.push(p)}let pk=0;
function burst(t,t0,x,y,z,s=1,n=14,dur=.7){const d=t-t0;if(d<0||d>dur)return;for(let k=0;k<n&&pk<64;k++){const p=puff[pk++],a=k*2.4,v=1.6+(k%4)*.9;p.visible=true;p.position.set(x+Math.cos(a)*v*d*s,y+(2.6+(k%3)*1.6)*d*s-6.5*d*d*s,z+Math.sin(a)*v*d*s);p.scale.setScalar(s*(1-d/dur));p.rotation.set(d*8,k,d*6)}}
// bubble for the opening
const bM=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:watU,vertexShader:'varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec3 n,v;uniform float t;void main(){vec3 N=normalize(n);float f=1.-abs(dot(N,normalize(v)));vec3 i=.5+.5*cos(6.283*(f*1.1+N.y*.25+t*.12+vec3(0.,.33,.67)));vec3 c=mix(vec3(.72,.93,1.),i,.5);float a=.12+.8*pow(f,2.);float h=smoothstep(.93,.96,dot(N,normalize(vec3(-.55,.62,.56))));gl_FragColor=vec4(mix(c,vec3(1.),h),clamp(a+h*.85,0.,1.));}'});const big=new T.Mesh(new T.SphereGeometry(1,40,28),bM);big.renderOrder=5;S.add(big);
// floe
const floe=G(S);floe.add(at(mk(6.2,.7,4.6,IC[2],.16),0,-.35,0),at(mk(5.4,.6,3.9,IC[1],.2),0,-.9,0),at(mk(5.9,.12,4.3,SN,.05),0,0,0));
const crackL=[];for(let i=0;i<9;i++){const c=mk(.95,.05,.12,new T.MeshBasicMaterial({color:0x1c5f8f}),.02);c.castShadow=false;S.add(c);crackL.push(c)}
// ---- helpers
const all=[cat,hen,chick,drg,pen,...bab];
const airY=x=>{if(x<6||x>35)return 0;const p=(x-6.6)/3.4,f=p-Math.floor(p),g=(f>.62?(f-.62)/.6:f<.22?(f+.38)/.6:-1);return x<6.6&&x>6?.25:g>=0&&g<=1?Math.sin(g*3.14)*.42:0};
function belly(c,x,t,z=0){c.rotation.order='YXZ';c.rotation.set(1.42,1.57,Math.sin(t*9+z)*.16);c.position.set(x-.9,.42+airY(x),z);c.head.rotation.x=-.85}
function wag(c,t,sp,am){if(c.tail)c.tail.forEach((s,i)=>{s.rotation.z=Math.sin(t*sp-i*.6)*am;s.rotation.x=c==cat?(i?.3:-.9):(i?.28:-1.25)})}
const smile=(c,o=.12)=>face(c,{open:o});
