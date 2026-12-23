import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const W=1080,H=1920;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
const out=document.createElement('canvas');out.width=W;out.height=H;document.body.append(out);const cx=out.getContext('2d');
const S=new T.Scene();S.fog=new T.Fog(0xbfe8ff,28,75);
const cam=new T.PerspectiveCamera(42,W/H,.1,300);
const hemi=new T.HemisphereLight(0xe8f6ff,0xb58a5a,1.75);S.add(hemi);
const sun=new T.DirectionalLight(0xfff0d0,2.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;
Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60});S.add(sun,sun.target);
// ---- helpers
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k;
const sg=(t,a,b)=>{const k=cl((t-a)/(b-a));return k*k*(3-2*k)},ln=(t,a,b)=>cl((t-a)/(b-a));
const back=(t,a,b)=>{const k=cl((t-a)/(b-a))-1;return 1+2.7*k*k*k+1.7*k*k};
const pulse=(t,a,b,f=.12)=>sg(t,a,a+f)*(1-sg(t,b-f,b));
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.62,...o});
const mk=(w,h,d,m,r=.09)=>{const g=new T.Mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.1,h/2.1,d/2.1)),m.isMaterial?m:M(m));g.castShadow=g.receiveShadow=true;return g};
const at=(o,x,y,z)=>(o.position.set(x,y,z),o);
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p&&p.add(g);return g};
const blk=new T.MeshStandardMaterial({color:0x15101a,roughness:.25}),wht=new T.MeshStandardMaterial({color:0xffffff,roughness:.35,emissive:0x333333}),glow=new T.MeshBasicMaterial({color:0xffffff});
function eye(p,x,y,z,s){const g=G(p,x,y,z);const w=mk(.3*s,.38*s,.08,wht,.07);const pu=G(g,0,0,.045);const b=mk(.19*s,.27*s,.05,blk,.06);const h=mk(.07*s,.08*s,.03,glow,.02);at(h,.04*s,.07*s,.025);w.castShadow=b.castShadow=h.castShadow=false;pu.add(b,h);g.add(w);g.pu=pu;g.s=s;return g}
function face(c,o={}){const f={open:1,pupil:1,lx:0,ly:0,brow:0,...o};c.eyes.forEach((e,i)=>{const op=Array.isArray(f.open)?f.open[i]:f.open;e.scale.set(1,Math.max(.09,op),1);e.pu.scale.set(f.pupil,f.pupil,1);e.pu.position.set(f.lx*.055*e.s,f.ly*.06*e.s,.045)});
 c.brows.forEach((b,i)=>{b.visible=f.brow!==0;b.rotation.z=(i?1:-1)*f.brow*-.45*-1})}
// ---- cat
function Cat(){const g=G(),o=M(0xff8a1f),dk=M(0xd9600a),cr=M(0xfff0d6),pk=M(0xff8fa3);g.legs=[-1,1].map(s=>{const l=G(g,s*.23,.5,0);l.add(at(mk(.36,.5,.4,o),0,-.25,0),at(mk(.38,.18,.5,cr,.07),0,-.42,.05));return l});
 g.body=G(g,0,.5,0);g.body.add(at(mk(.92,.85,.62,o,.13),0,.42,0),at(mk(.58,.6,.1,cr,.05),0,.38,.3));
 g.arms=[-1,1].map(s=>{const a=G(g.body,s*.57,.75,0);a.add(at(mk(.27,.72,.32,o),0,-.28,0),at(mk(.29,.2,.34,cr),0,-.58,0));return a});
 g.head=G(g.body,0,.85,0);g.head.add(at(mk(1.25,1.02,1.0,o,.17),0,.5,0),at(mk(.62,.34,.12,cr,.06),0,.24,.5),at(mk(.15,.1,.08,pk,.03),0,.35,.57));
 for(const x of[-.26,0,.26])g.head.add(at(mk(.12,.06,.62,dk,.02),x,1.01,.12),at(mk(.12,.2,.05,dk,.02),x,.9,.49));
 g.ears=[-1,1].map(s=>{const e=G(g.head,s*.42,.95,.05);const c=new T.Mesh(new T.ConeGeometry(.27,.42,4),o);c.rotation.y=Math.PI/4;c.position.y=.16;c.castShadow=true;const i=new T.Mesh(new T.ConeGeometry(.16,.27,4),pk);i.rotation.y=Math.PI/4;i.position.set(0,.12,.1);e.add(c,i);return e});
 for(const s of[-1,1])for(const y of[.2,.3]){const w=mk(.4,.025,.025,0xffffff,.01);w.position.set(s*.52,y,.52);w.rotation.z=s*(y-.25)*3;w.castShadow=false;g.head.add(w)}
 g.eyes=[eye(g.head,-.31,.56,.5,1.05),eye(g.head,.31,.56,.5,1.05)];g.brows=[-1,1].map(s=>{const b=mk(.3,.07,.06,dk,.02);g.head.add(at(b,s*.31,.85,.54));return b});
 g.mouth=mk(.2,.2,.05,0x5a1020,.05);g.head.add(at(g.mouth,0,.2,.57));
 g.tail=[];let p=G(g.body,0,.15,-.3);for(let i=0;i<5;i++){const s=G(p,0,i?.27:0,0);s.add(at(mk(.17,.3,.17,i==4?cr:i%2?dk:o,.05),0,.13,0));g.tail.push(s);p=s}
 S.add(g);return g}
function Hen(r){const g=G(),w=M(r?0xb5321e:0xffffff),w2=M(r?0x1d5b4a:0xe9e4f2),red=M(0xe5283a),yl=M(0xffa61a);
 g.legs=[-1,1].map(s=>{const l=G(g,s*.28,.42,0);l.add(at(mk(.13,.45,.13,yl,.04),0,-.2,0),at(mk(.36,.1,.44,yl,.04),0,-.37,.1));return l});
 g.body=G(g,0,.42,0);g.body.add(at(mk(1.25,.95,1.2,w,.18),0,.45,0),at(mk(1.0,.4,.3,w2,.1),0,.3,.52));
 for(let i=-1;i<2;i++){const f=mk(.26,.75,.22,w2,.08);f.rotation.x=-.6;f.rotation.z=-i*.3;g.body.add(at(f,i*.3,.95,-.68))}
 g.arms=[-1,1].map(s=>{const a=G(g.body,s*.66,.78,0);a.add(at(mk(.16,.62,.82,w2,.07),0,-.27,0),at(mk(.13,.3,.5,w,.05),s*.03,-.5,-.1));return a});
 g.head=G(g.body,0,.82,.25);g.head.add(at(mk(.92,.86,.8,w,.15),0,.42,0));[.26,.36,.24].forEach((h,i)=>g.head.add(at(mk(.17,h*(r?1.7:1),.24,red,.06),0,.86+h/2-.05,.22-i*.23)));
 g.head.add(at(mk(.36,.15,.36,yl,.05),0,.36,.52));g.jaw=G(g.head,0,.28,.4);g.jaw.add(at(mk(.3,.1,.3,yl,.04),0,-.02,.12),at(mk(.2,.26,.1,red,.05),0,-.2,.05));
 g.eyes=[eye(g.head,-.27,.55,.4,.85),eye(g.head,.27,.55,.4,.85)];g.brows=[-1,1].map(s=>{const b=mk(.3,.08,.07,r?0x3a0d05:0x8f86a0,.02);g.head.add(at(b,s*.27,.79,.44));return b});
 S.add(g);return g}
function Chick(){const g=G(),y=M(0xffdc2e),yl=M(0xff8a1a);g.legs=[];g.body=G(g);g.body.add(at(mk(.5,.48,.46,y,.1),0,.27,0));g.head=G(g.body,0,.48,0);g.head.add(at(mk(.46,.42,.42,y,.09),0,.16,.02),at(mk(.15,.09,.13,yl,.03),0,.12,.26),at(mk(.06,.16,.06,y,.02),0,.42,0));
 g.arms=[-1,1].map(s=>{const a=G(g.body,s*.26,.4,0);a.add(at(mk(.08,.26,.28,0xffc81a,.03),0,-.1,0));return a});
 g.eyes=[eye(g.head,-.12,.22,.22,.42),eye(g.head,.12,.22,.22,.42)];g.brows=[];S.add(g);return g}
const cat=Cat(),hen=Hen(),chick=Chick(),dad=Hen(true);dad.scale.setScalar(7);
// ---- egg
const eggM=new T.MeshStandardMaterial({color:0xffc52b,roughness:.28,metalness:.25,emissive:0xff9500,emissiveIntensity:.28,side:T.DoubleSide});
const egg=G(S);const zig=20,prof=a=>{const s=Math.sin(a);return[s*.4*(1+.1*-Math.cos(a)*-1*-1),-Math.cos(a)*(a>Math.PI/2?.56:.44)]};
function shell(top){const v=[],ix=[],n=zig*2,m=14;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const cut=1.72+(i%2?.13:-.13);const a=top?lerp(cut,Math.PI,j/m):lerp(0,cut,j/m);const[r,y]=prof(a),f=i/n*Math.PI*2;v.push(Math.cos(f)*r,y,Math.sin(f)*r)}
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;ix.push(a,b,a+1,b,b+1,a+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();{const P=g.attributes.position,Nn=g.attributes.normal;for(let i=0;i<P.count;i++){const y=P.getY(i),ry=y>0?.56:.44,q=new T.Vector3(P.getX(i)/.16,y/(ry*ry),P.getZ(i)/.16).normalize();Nn.setXYZ(i,q.x,q.y,q.z)}}const q=new T.Mesh(g,eggM);q.castShadow=true;return q}
const eBot=shell(false),eTop=shell(true);egg.add(eBot,eTop);
const crackSeg=[];for(let i=0;i<zig*2;i++){const p=k=>{const[r,y]=prof(1.72+(k%2?.13:-.13)),f=k/(zig*2)*Math.PI*2;return new T.Vector3(Math.cos(f)*r*1.012,y,Math.sin(f)*r*1.012)};const c=new T.Mesh(new T.TubeGeometry(new T.LineCurve3(p(i),p(i+1)),1,.016,5),new T.MeshBasicMaterial({color:0x5a2a00}));egg.add(c);crackSeg.push(c)}
// ---- world
const sky=new T.Mesh(new T.SphereGeometry(140,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{d:{value:0}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform float d;void main(){float h=clamp(p.y*1.5+.08,0.,1.);vec3 c=mix(vec3(.80,.94,1.),vec3(.22,.62,.98),h);c=mix(c,mix(vec3(1.,.72,.5),vec3(.42,.34,.62),h),d);gl_FragColor=vec4(c,1.);}'}));S.add(sky);
const clouds=[];for(let i=0;i<26;i++){const c=G(S,rnd()*110-35,10+rnd()*16,-25-rnd()*35);const m=new T.MeshStandardMaterial({color:0xffffff,emissive:0x8899aa,emissiveIntensity:.5,fog:false});for(let k=0;k<3;k++){const b=mk(3+rnd()*3,1.4+rnd()*1.3,2,m,.4);b.castShadow=false;c.add(at(b,k*2.2-2.2,rnd()*.8,rnd()))}clouds.push(c)}
function island(x0,x1,z0,z1,y=0){const g=G(S);const n=Math.round((x1-x0)/1.5),m=Math.round((z1-z0)/1.5);const gm=[M(0x6fd447),M(0x5fc53b)];const geo=new RoundedBoxGeometry(1.5,.5,1.5,2,.05);
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const q=new T.Mesh(geo,gm[(i+j)&1]);q.receiveShadow=true;g.add(at(q,x0+.75+i*1.5,y-.25,z0+.75+j*1.5))}
 const d=mk(x1-x0-.1,3.5,z1-z0-.1,0x9a6238,.2);g.add(at(d,(x0+x1)/2,y-2.2,(z0+z1)/2));return g}
island(-9,7.5,-7.5,6);
function tree(x,z,s,y=0){const g=G(S,x,y,z);g.scale.setScalar(s);g.add(at(mk(.5,1.6,.5,0x8a5a33),0,.8,0),at(mk(2,1.5,2,0x37b04a,.25),0,2.2,0),at(mk(1.3,1.1,1.3,0x4bc85c,.22),.1,3.3,0));for(let i=0;i<4;i++)g.add(at(mk(.24,.24,.24,0xff3b3b,.1),[-.7,.6,.2,-.3][i],[2.2,2.5,1.8,2.7][i],1.02))}
tree(-5,-5,1.2);tree(5.4,-5.4,1.1);tree(-2.4,-6.6,1.5);tree(3.0,-6.8,1.3);
function flower(x,z,c,y=0){const g=G(S,x,y,z);g.add(at(mk(.06,.3,.06,0x2f9a3a,.02),0,.15,0),at(mk(.24,.1,.24,c,.04),0,.33,0),at(mk(.1,.08,.1,0xffe14a,.03),0,.4,0))}
for(let i=0;i<34;i++){const x=rnd()*15-8,z=rnd()*12-6.6;if(Math.abs(z-.6)<1.9&&x>-2)continue;flower(x,z,[0xff6fae,0xffffff,0x8f7bff,0xff5a4a][i%4])}
{const c=G(S,-1.9,0,-4.4);c.add(at(mk(4.2,2.8,2.6,0xd8352f,.1),0,1.4,0),at(mk(1.1,1.7,.2,0x4a2418,.08),0,.85,1.3));for(const s of[-1,1]){const r=mk(2.8,.3,3.2,0xfff4e0,.08);r.rotation.z=-s*.62;c.add(at(r,s*1.1,3.35,0));c.add(at(mk(.7,.7,.12,0xffe9a8,.04),s*1.35,1.7,1.32))}for(let i=0;i<5;i++)c.add(at(mk(.07,2.6,.05,0xb52722,.02),-1.9+i*.95,1.4,1.32))}
for(let i=0;i<11;i++){const x=-8.4+i*1.5;S.add(at(mk(.24,1.2,.2,0xfff6e6,.05),x,.6,-6.9));if(i<10)for(const y of[.45,.85])S.add(at(mk(1.5,.17,.1,0xfff6e6,.03),x+.75,y,-6.9))}
const hayM=M(0xf0c04a),hayD=M(0xd9a22f);const nest=G(S);for(let i=0;i<46;i++){const a=i/46*6.283*3,b=mk(.95,.13,.15,i%3?hayM:hayD,.04);b.position.set(.55+Math.cos(a)*(1.45+rnd()*.25),.1+Math.floor(i/16)*.13,.15+Math.sin(a)*(.98+rnd()*.15));b.rotation.y=-a+1.57+rnd()*.4;b.rotation.z=rnd()*.3-.15;nest.add(b)}nest.add(at(mk(2.6,.2,1.7,hayM,.08),.55,.1,.15));
{const b=G(S,1.25,0,-2.0);b.add(at(mk(2.2,1.25,1.0,hayM,.1),0,.62,0));for(const x of[-.6,.6])b.add(at(mk(.1,1.28,1.03,0xb5552b,.02),x,.62,0))}
const twig=G(S,4.05,.07,1.05);const tw=[-1,1].map(s=>{const p=G(twig);p.add(at(mk(.5,.1,.1,0x7a4a26,.03),s*.25,0,0));p.rotation.y=.9;return p});
// lava
const lavaU={t:{value:0}};const lava=new T.Mesh(new T.PlaneGeometry(200,120),new T.ShaderMaterial({uniforms:lavaU,vertexShader:'varying vec2 u;varying float d;void main(){u=position.xy;vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}',fragmentShader:`varying vec2 u;varying float d;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=floor(u*2.2)/2.2;float v=n(p*.55+vec2(t*.35,t*.12))*.62+n(p*1.3-vec2(t*.3,-t*.42))*.38;vec3 c=mix(vec3(.86,.13,.03),vec3(1.,.42,.04),smoothstep(.3,.5,v));c=mix(c,vec3(1.,.8,.18),smoothstep(.56,.72,v));gl_FragColor=vec4(mix(c,vec3(1.,.74,.5),smoothstep(25.,75.,d)),1.);}`}));lava.rotation.x=-Math.PI/2;lava.position.set(30,-2.6,0);S.add(lava);
const embers=[];for(let i=0;i<70;i++){const e=mk(.1,.1,.1,new T.MeshBasicMaterial({color:i%2?0xffd23a:0xff7a1a}),.02);e.castShadow=false;e.u=[rnd()*30+7,rnd()*4,rnd()*14-9,rnd()*.9+.6];S.add(e);embers.push(e)}
// ---- obby path
const J=[{t:8.15,x:6.7,y:0,z:1}];const ys=[.3,.8,.35,1.0,1.5,.9,1.3,.7],zs=[.4,1.5,.5,-.3,.7,1.2,.2,1];const cols=[0xff4f6d,0xffb52e,0x4fd06a,0x36b7ff,0x9a6bff,0xff6fc4,0xffe14a,0x35d6c4];
{let t=8.15,x=6.7;ys.forEach((y,i)=>{const L=i==5;t+=L?1.0:.6;x+=L?4.0:2.75;J.push({t,x,y,z:zs[i],L})});t+=.62;J.push({t,x:x+2.9,y:.6,z:.8})}
const E=J[J.length-1],XE=E.x+2.2,YE=.6;
const plats=J.slice(1,-1).map((p,i)=>{const g=G(S,p.x,p.y,p.z);g.add(at(mk(1.75,.45,1.75,cols[i],.12),0,-.225,0));const s=M(cols[i]);for(const a of[-.45,.45])for(const b of[-.45,.45]){const q=new T.Mesh(new T.CylinderGeometry(.2,.2,.1,16),s);q.receiveShadow=true;g.add(at(q,a,.03,b))}g.p=p;return g});
island(E.x-1.2,E.x+8.8,-5.5,5,YE);{const y=YE;for(let i=0;i<22;i++){const x=E.x+rnd()*8-.4,z=rnd()*9-4.8;if(Math.abs(x-XE)<2.2&&z>-1)continue;flower(x,z,[0xff6fae,0xffffff,0x8f7bff][i%3],y)}tree(E.x+6.8,-3.6,1.1,y);tree(E.x+.4,-4.2,.95,y);
 const f=G(S,XE-1.9,y,-2.6);window.flag=f;f.add(at(mk(.14,3.4,.14,0xffffff,.04),0,1.7,0));for(let i=0;i<4;i++)for(let j=0;j<3;j++)f.add(at(mk(.36,.36,.06,(i+j)&1?0x222222:0xffffff,.01),.25+i*.36,3.2-j*.36,0))}
function run(t){if(t<J[0].t)return{x:lerp(4.1,6.7,cl((t-7.5)/.65)),y:0,z:1,air:0,dir:0};for(let i=1;i<J.length;i++){const a=J[i-1],b=J[i];if(t<b.t){const k=(t-a.t)/(b.t-a.t),h=b.L?2.1:1.15;return{x:lerp(a.x,b.x,k),y:lerp(a.y,b.y,k)+h*4*k*(1-k),z:lerp(a.z,b.z,k),air:1,k,i,L:b.L,dir:-Math.atan2(b.z-a.z,b.x-a.x)}}}
 const k=cl((t-E.t)/.55);return{x:lerp(E.x,XE,1-(1-k)*(1-k)),y:YE,z:lerp(E.z,.8,k),air:0,done:k>=1,dir:0}}
// ---- hearts, fx
const hs=new T.Shape();hs.moveTo(0,-.5);hs.bezierCurveTo(-.9,.1,-.55,.75,0,.3);hs.bezierCurveTo(.55,.75,.9,.1,0,-.5);const hg=new T.ExtrudeGeometry(hs,{depth:.16,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2});
const hearts=[];for(let i=0;i<16;i++){const h=new T.Mesh(hg,new T.MeshStandardMaterial({color:0xff3d6e,roughness:.3,emissive:0xff1744,emissiveIntensity:.35}));h.u=[rnd(),rnd(),rnd()];S.add(h);hearts.push(h)}
const dust=[];for(let i=0;i<24;i++){const d=mk(.24,.24,.24,new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.85}),.08);d.castShadow=false;S.add(d);dust.push(d)}
const feathers=[];for(let i=0;i<22;i++){const f=mk(.12,.3,.04,wht,.02);f.u=[rnd(),rnd(),rnd()];S.add(f);feathers.push(f)}
const zz=[0,1,2].map(()=>{const g=G(S);const m=new T.MeshBasicMaterial({color:0xffffff});g.add(at(mk(.3,.07,.05,m,.01),0,.15,0),at(mk(.3,.07,.05,m,.01),0,-.15,0));const d=mk(.36,.07,.05,m,.01);d.rotation.z=.8;g.add(d);return g});
function tailWag(c,t,sp,am,b=.35){c.tail.forEach((s,i)=>{s.rotation.z=Math.sin(t*sp-i*.6)*am;s.rotation.x=i?b*(i<3?1:-.6):-.9})}
function reset(c){c.visible=true;c.rotation.set(0,0,0);c.scale.set(1,1,1);c.body.rotation.set(0,0,0);c.body.scale.set(1,1,1);c.head.rotation.set(0,0,0);c.arms.forEach(a=>a.rotation.set(0,0,0));c.legs.forEach(a=>a.rotation.set(0,0,0));if(c.jaw)c.jaw.rotation.x=0;if(c.mouth)c.mouth.scale.set(.6,.15,1);if(c.ears)c.ears.forEach(e=>e.rotation.set(0,0,0))}
const V=(x,y,z)=>new T.Vector3(x,y,z);
const hold=()=>{cat.arms.forEach((a,i)=>a.rotation.set(-1.15,0,(i?-1:1)*.22))};
function eggAt(v){egg.position.copy(cat.body.localToWorld(v||V(0,.46,.78)));cat.getWorldQuaternion(egg.quaternion)}
function look(px,py,pz,tx,ty,tz,f=42){cam.position.set(px,py,pz);cam.fov=f;cam.updateProjectionMatrix();cam.lookAt(tx,ty,tz)}
function shake(a,t){cam.position.x+=Math.sin(t*71)*a;cam.position.y+=Math.sin(t*93+1)*a;cam.rotation.z+=Math.sin(t*57)*a*.06}
const blink=t=>{const p=t%2.3;return p<.13?Math.abs(p-.065)/.065:1};
function draw(t){
 [cat,hen,chick].forEach(reset);dad.visible=false;chick.visible=false;window.flag.visible=true;egg.visible=true;egg.scale.setScalar(.88);egg.rotation.set(0,0,0);eTop.position.set(0,0,0);eTop.rotation.set(0,0,0);eTop.visible=true;crackSeg.forEach(c=>c.visible=false);
 hearts.forEach(h=>h.visible=false);dust.forEach(h=>h.visible=false);feathers.forEach(h=>h.visible=false);zz.forEach(z=>z.visible=false);
 lavaU.t.value=t;sky.material.uniforms.d.value=0;sun.intensity=2.5;hemi.intensity=1.75;clouds.forEach((c,i)=>c.position.x+=0);
 embers.forEach(e=>{const y=(e.u[1]+t*e.u[3])%4.5;e.position.set(e.u[0]+Math.sin(t*2+e.u[1]*9)*.3,-2.5+y,e.u[2]);e.scale.setScalar(1-y/4.6);e.rotation.set(t*3,t*2,0)});
 const snap=sg(t,6.55,6.6);tw[0].rotation.z=-snap*.5;tw[1].rotation.z=snap*.5;
 plats.forEach((g,i)=>{const d=t-g.p.t,d2=d-.62;let y=0;for(const q of[d,d2])if(q>0)y-=.3*Math.exp(-5*q)*Math.sin(Math.min(q*14,3.14*3));g.position.y=g.p.y+y+Math.sin(t*2+i)*.02});
 let fx=2;
 if(t<6.8){ // farm
  hen.position.set(-.15,-.12,0);hen.legs.forEach(l=>l.visible=false);const br=Math.sin(t*2.6);hen.body.scale.set(1+br*.02,1+br*.035,1);const wake=pulse(t,3.95,4.95,.14);hen.head.rotation.x=lerp(.22+br*.05,0,wake);hen.head.rotation.z=.12*(1-wake);hen.head.rotation.y=wake*.5;
  face(hen,{open:[.02,wake*.75],pupil:.8,lx:wake*1});
  zz.forEach((z,i)=>{const k=((t*.55+i/3)%1);z.visible=wake<.05&&t<6.55;z.position.set(-.55-k*.7,2.2+k*1.3,.6);z.scale.setScalar(.35+k*.8);z.rotation.z=Math.sin(t*3+i)*.3});
  egg.position.set(1.3,.72,.35);egg.rotation.z=-.12;
  if(t<2.55){const up=back(t,.35,.75);cat.position.set(1.35,lerp(-2.1,.05,up),-3.05);cat.scale.setScalar(1.12);const sh=sg(t,1.65,1.85);cat.arms.forEach((a,i)=>a.rotation.set(-2.2,0,(i?-1:1)*.1));cat.head.rotation.z=Math.sin(t*5)*.06*(1-sh)+sh*.1;cat.head.rotation.x=.12*(1-sh);cat.ears.forEach((e,i)=>e.rotation.z=(i?1:-1)*Math.sin(t*22)*.13*pulse(t,.9,1.5));
   const w=sg(t,.95,1.15);face(cat,{open:lerp(1.05*blink(t+.4),1.15,w),pupil:lerp(.8,1.28,w)*(1-.2*sh),ly:lerp(-1,.1,sh),lx:-.3*(1-sh)});cat.mouth.scale.set(.9,lerp(.15,.8,pulse(t,1.0,1.55)),1);
   const z=sg(t,0,2.4);look(lerp(.5,.5,z),lerp(2.4,2.2,z),lerp(9.6,8.0,z),.42,1.5,0)}
  else if(t<5.95){const wk=ln(t,2.55,3.95),stp=Math.floor(wk*5)/5+sg(wk*5%1,0,.6)/5;const x=lerp(4.3,2.75,stp);cat.position.set(x,Math.abs(Math.sin(wk*5*Math.PI))*.16,1.0);cat.rotation.y=-1.25;const fr=pulse(t,3.95,5.0,.06);
   if(wk<1){cat.legs[0].rotation.x=Math.sin(wk*5*Math.PI)*.9;cat.legs[1].rotation.x=-Math.sin(wk*5*Math.PI)*.9;cat.body.rotation.x=.18;cat.arms.forEach((a,i)=>a.rotation.set(-1.0+Math.sin(wk*15.7+i*3)*.2,0,0));}
   if(fr>0){cat.rotation.y=lerp(-1.25,-.15,fr);cat.arms[0].rotation.set(0,0,-2.5*fr);cat.arms[1].rotation.set(0,0,1.3*fr);cat.legs[1].rotation.x=-.8*fr;cat.body.rotation.z=.07*Math.sin(t*38)*fr;}
   face(cat,{open:fr>.1?1.2:1*blink(t),pupil:fr>.1?.5:1.1,lx:fr>.1?-1:0,ly:-.3});
   const g=sg(t,5.05,5.35),l=sg(t,5.4,5.7);if(t>5){cat.position.x=lerp(2.75,2.2,g);cat.rotation.y=lerp(-1.25,-1.3,g)+l*.9;hold();cat.body.rotation.x=.55*g*(1-l);cat.mouth.scale.set(1.1,.7*l+.15,1);face(cat,{open:1.15,pupil:1.25});}
   cat.updateMatrixWorld(true);if(t>5.38){const a=egg.position.clone();eggAt();egg.position.lerpVectors(a,egg.position.clone(),l)}
   const k=sg(t,2.55,5.95);look(lerp(1.75,1.35,k),2.3,lerp(11.2,9.6,k),lerp(1.65,1.2,k),1.45,.3)}
  else{const wk=ln(t,5.95,6.55),s=Math.sin(wk*3*Math.PI);cat.position.set(lerp(2.6,3.75,wk),Math.abs(s)*.13,1.0);cat.rotation.y=1.0;cat.legs[0].rotation.x=s*.8;cat.legs[1].rotation.x=-s*.8;hold();const f=sg(t,6.55,6.6);cat.head.rotation.x=f*.25;cat.scale.set(1+f*.06,1-f*.08,1+f*.06);cat.ears.forEach((e,i)=>e.rotation.x=-f*.7);tailWag(cat,t,9,.25);face(cat,{open:lerp(.75,1.35,f),pupil:lerp(1.1,.45,f),ly:-f*.6});
   cat.updateMatrixWorld(true);eggAt();const k=sg(t,5.95,6.7);look(5.3,1.8,lerp(8.2,6.9,k),3.85,1.2,1);if(t>6.55)shake(.03*(1-ln(t,6.55,6.8)),t)}
  tailWag(cat,t,t>3.95&&t<5?0:4,.22);
 }else if(t<7.5){ // hen face
  hen.position.set(-.15,-.12,0);hen.legs.forEach(l=>l.visible=false);cat.visible=false;egg.visible=false;const o=back(t,6.92,7.04),b=sg(t,7.05,7.12);const o1=cl(o,0,1.3);hen.head.rotation.x=.2*(1-o1);face(hen,{open:Math.max(.02,o1*1.3),pupil:lerp(1,.5,b),brow:b,lx:.4});hen.jaw.rotation.x=b*(.5+.18*Math.sin(t*50));hen.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*b*(1.5+Math.sin(t*45)*.5));hen.position.y+=b*.12*Math.abs(Math.sin(t*24));
  feathers.forEach((f,i)=>{const d=t-7.05;if(d<0)return;f.visible=true;const a=f.u[0]*6.28;f.position.set(-.15+Math.cos(a)*(.8+d*3.4*f.u[1]),1.4+d*(1+2.8*f.u[2])-d*d*3,.5+Math.sin(a)*(.6+d*2));f.rotation.set(d*7*f.u[1],a,d*9*f.u[2])});
  const z=sg(t,7.02,7.12);look(.15,1.75,lerp(4.6,3.5,z),-.1,1.55,.4,lerp(42,46,z));shake(.05*b*(1-ln(t,7.1,7.6)),t);fx=0;
 }else if(t<E.t+.75){ // chase
  const c=run(t),h=run(t-.62),step=Math.sin(t*26);hen.legs.forEach(l=>l.visible=true);
  cat.position.set(c.x,c.y+(c.air?0:Math.abs(step)*.12),c.z);cat.rotation.y=1.57+c.dir;hold();const sp=c.air?0:step;cat.legs[0].rotation.x=c.air?-.9:sp;cat.legs[1].rotation.x=c.air?.8:-sp;cat.body.rotation.x=c.air?lerp(-.12,.25,c.k):.2;cat.ears.forEach(e=>e.rotation.x=-.45);tailWag(cat,t,14,.3,.1);if(c.air){const q=Math.sin(c.k*3.14);cat.scale.set(1-.06*q,1+.09*q,1-.06*q);if(c.k<.12)cat.scale.set(1.12,.84,1.12)}
  face(cat,{open:1.15,pupil:.85,lx:Math.sin(t*3)>.3?1:0});cat.mouth.scale.set(1.1,.8+.4*Math.sin(t*20),1);cat.updateMatrixWorld(true);eggAt();
  if(c.L){const u=sg(c.k,.08,.2)*(1-sg(c.k,.85,.97));egg.position.y+=Math.sin(cl((c.k-.1)/.85)*3.14)*1.75;egg.rotation.z=c.k*12.5;cat.arms.forEach((a,i)=>a.rotation.set(-1.35-u*1.5,0,(i?1:-1)*u*.25+(i?-1:1)*.22));cat.head.rotation.x=-.45*u;face(cat,{open:1.35,pupil:.5,ly:1})}
  hen.position.set(h.x,h.y+(h.air?.25:Math.abs(step)*.1),h.z);if(t-.62<7.5)hen.position.x=lerp(1.2,4.1,ln(t,7.5,8.12));hen.rotation.y=1.57+h.dir;hen.body.rotation.x=.18;hen.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1.2+Math.sin(t*34)*.95));hen.legs[0].rotation.x=h.air?.7:step*1.1;hen.legs[1].rotation.x=h.air?.4:-step*1.1;hen.jaw.rotation.x=.25+.25*Math.sin(t*19);face(hen,{open:1.1,pupil:.65,brow:1});
  feathers.slice(0,9).forEach((f,i)=>{const p=((t*1.3+i/9)%1),b=run(t-.62-p*.7);f.visible=t>8.2;f.position.set(b.x-.5,b.y+1.5-p*1.4+f.u[0]*.6,b.z+(f.u[1]-.5)*1.8);f.rotation.set(p*6,i,p*5)});
  const mx=(c.x*1.15+h.x*.85)/2,my=lerp(c.y,h.y,.5);const by=.9+.35*my;
  if(t<10.45)look(c.x+6.6,by+2.4,c.z+6.6,mx+.55,by+.35,.6,44);else if(t<12.62)look(mx+1.6,by+1.6,12.6,mx+.35,by+.75,.4,44);else look(c.x+6.0,by+4.2,6.6,mx+.7,by+.2,.7,45);
  cam.position.y+=Math.sin(t*9)*.035;
  if(t>7.5&&t<8.1)shake(.03,t);
 }else{ // end island
  const u=t-(E.t+.75),X=XE,Y=YE; // u=0 at ~15.1
  hen.legs.forEach(l=>l.visible=true);
  const A={hatch:1.55,hug:2.75,henIn:3.35,soft:4.1,join:4.65,boom:6.25,dad:7.3};
  // cat
  cat.position.set(X,Y,.8);cat.rotation.y=lerp(1.57,.0,sg(u,-.05,.25));hold();const pant=Math.sin(u*13)*(1-sg(u,.7,1.0));cat.body.scale.set(1+pant*.02,1+pant*.04,1);cat.mouth.scale.set(1,.7*(1-sg(u,.7,1)),1);cat.head.rotation.x=.28*sg(u,.6,.85)*(1-sg(u,A.hug,A.hug+.2));
  let cf={open:lerp(.55,1.25,sg(u,.6,.85)),pupil:lerp(.9,.65,sg(u,.6,.8)),ly:-sg(u,.6,.8)*.9};
  if(u>A.hatch){cf={open:1.3,pupil:lerp(.5,1.3,sg(u,A.hatch+.4,A.hatch+.8)),ly:-.8*(1-sg(u,A.hug,A.hug+.2))}}
  const sq=pulse(u,A.hug+.15,A.boom,.25);cf.open=lerp(cf.open,.12,sq*(u<A.henIn?1:0));if(u>A.henIn&&u<A.soft)cf={open:1.35,pupil:.45,lx:-1};if(u>A.soft&&u<A.join)cf={open:1.1,pupil:1.1,lx:-.8};if(u>A.join&&u<A.boom)cf={open:.12};
  if(u>A.henIn&&u<A.join)cat.head.rotation.y=-.45*pulse(u,A.henIn,A.join);
  tailWag(cat,u,6,.3);
  // egg
  cat.updateMatrixWorld(true);eggAt();const wob=pulse(u,.65,A.hatch,.1);egg.rotation.set(0,0,Math.sin(u*42)*.13*wob);egg.position.x+=Math.sin(u*55)*.02*wob;const nc=Math.floor(cl((u-.85)/.55)*3)/3*zig*2;crackSeg.forEach((c,i)=>{const j=(i+zig*2-zig/2+ 0)%(zig*2);c.visible=u>.85&&u<A.hatch&&Math.abs(((i/(zig*2)*2-.5+1)%2)-1)<nc/(zig*2)+.05});
  const po=u-A.hatch;if(po>0){eTop.position.set(po*2.6,po*4.4-po*po*8.5,po*.9);eTop.rotation.set(po*3,0,-po*8);eTop.visible=po<1.0}
  if(u>A.hug+.1){egg.position.lerp(V(X+1.35,Y+.32,1.5),sg(u,A.hug+.1,A.hug+.35));egg.rotation.set(1.25*sg(u,A.hug+.1,A.hug+.35),0,.3)}
  // chick
  if(po>-.02){chick.visible=true;const up=back(po,0,.25);const e=cat.body.localToWorld(V(0,.46,.78));let p=V(e.x,e.y-.45+up*.33,e.z);chick.rotation.y=lerp(0,3.14,sg(po,.55,.75));const j=ln(u,A.hug,A.hug+.28);const q=cat.head.localToWorld(V(0,1.0,.02));if(j>0){p.lerp(q,j);p.y+=Math.sin(j*3.14)*.55;chick.rotation.y=lerp(3.14,0,j)}
   const bo=j>=1?Math.abs(Math.sin(u*9))*.07:0;chick.position.copy(p);chick.position.y+=bo;chick.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.3+(.5+.5*Math.sin(u*24))*(po<1.2||j>=1?1:.2)));face(chick,{open:j>=1&&u<A.boom?(Math.sin(u*2.6)>.2?.14:1.1):1.15*blink(u+1.4),pupil:1.15});chick.scale.setScalar(1.12)}
  // hen
  const hi=ln(u,A.henIn,A.henIn+.35);hen.visible=u>A.henIn-.02;const jo=sg(u,A.join,A.join+.3);hen.position.set(lerp(lerp(X-4,X-1.95,hi),X-1.3,jo),Y+Math.sin(hi*3.14)*1.0,lerp(.8,.85,jo));hen.rotation.y=lerp(1.3,.12,jo);const so=sg(u,A.soft,A.soft+.25);
  hen.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(hi<1?1.4+Math.sin(u*40)*.8:lerp(.9+Math.sin(u*30)*.25,.1,so)+jo*(i?1.2:.4)));hen.jaw.rotation.x=(1-so)*(.3+.2*Math.sin(u*25))+.2*pulse(u,A.soft,A.soft+.4);hen.head.rotation.x=-.18*so*(1-jo);hen.head.rotation.z=-.2*jo;
  face(hen,so<.5?{open:1.1,pupil:.6,brow:1}:{open:jo>.5&&u<A.boom?.12:1.3,pupil:1.25,ly:.6,lx:.6});
  cat.body.rotation.z=.08*jo;if(jo>0&&u<A.boom){const s=Math.sin(u*4.2)*.05;cat.rotation.z=s;hen.rotation.z=s;chick.position.x-=s*2.1}
  hearts.forEach((h,i)=>{const st=(i<5?A.hug+.2:A.join)+h.u[0]*1.3,d=u-st;if(d<0||d>1.5||u>A.boom+.3)return;h.visible=true;h.position.set(X-.5+(h.u[1]-.5)*3.2+Math.sin(d*4+i)*.15,Y+2.0+d*1.3+h.u[2]*.5,1.1);h.scale.setScalar((.22+h.u[2]*.2)*Math.min(1,d*6)*(1-sg(d,1.1,1.5)));h.rotation.y=Math.sin(d*5+i)*.5});
  // cameras
  if(u<A.henIn-.05){const k=sg(u,.2,1.4),q=sg(u,A.hug-.12,A.hug+.3);look(X+lerp(1.2,.35,k),Y+lerp(2.0,1.95,k)+q*.35,lerp(7.4,5.3,k)+q*2.6,X,Y+lerp(1.4,1.5,k)+q*.35,.8);if(po>0)shake(.03*Math.max(0,1-po*5),t)}
  else if(u<A.dad){const k=sg(u,A.henIn,A.join+.4);look(X-.55,Y+2.1,lerp(8.8,7.7,k),X-.66,Y+1.6,.8)}
  // boom & dad
  const B=[A.boom,A.boom+.55,A.dad+.05];if(u>A.boom){const d=sg(u,A.boom,A.boom+.9);sky.material.uniforms.d.value=d*.75;sun.intensity=lerp(2.5,1.15,d);hemi.intensity=lerp(1.75,1.35,d);
   cat.rotation.z=hen.rotation.z=0;let hop=0;for(const b of B){const q=u-b;if(q>0&&q<.3)hop=Math.sin(q/.3*3.14)*.22}for(const c of[cat,hen,chick])c.position.y+=hop;egg.position.y+=hop*.7;
   const l=sg(u,A.boom+.6,A.boom+.95);cf={open:1.38,pupil:.42,ly:l,lx:0};face(hen,{open:1.38,pupil:.42,ly:l});face(chick,{open:1.3,pupil:.6,ly:l});cat.head.rotation.x=-.28*l;hen.head.rotation.x=-.28*l;cat.mouth.scale.set(.9,.8*l+.1,1);cat.ears.forEach(e=>e.rotation.x=-.6*l);cat.arms.forEach((a,i)=>a.rotation.set(-1.9*l-1.35*(1-l),0,(i?-1:1)*.35));
   let s=0;for(const b of B){const q=u-b;if(q>0)s=Math.max(s,.13*Math.exp(-6*q))}
   if(u>A.dad){const k=u-A.dad;const r=back(k,.0,.45);dad.visible=true;dad.position.set(X-.3,lerp(-20,-1.2,cl(r,0,1.1)),-15);window.flag.visible=false;hearts.forEach(h=>h.visible=false);dad.body.rotation.x=.16;dad.head.rotation.x=lerp(0,.34,sg(k,.4,.75));dad.head.rotation.z=.16*sg(k,1.7,1.95);dad.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.2+1.1*pulse(k,.85,1.75,.15)));const cr=pulse(k,.9,1.75,.1);dad.jaw.rotation.x=cr*(.5+.06*Math.sin(k*45));if(cr>.02)dad.head.rotation.x=lerp(.34,-.12,cr);face(dad,{open:lerp(1.05,.35,cr)*(k>2.0&&k<2.13?.1:1),pupil:.72,ly:-1,brow:.8});
    for(const c of[cat,hen,chick])c.rotation.y=2.5;hen.rotation.y=2.75;cat.rotation.y=-2.6;cat.head.rotation.x=hen.head.rotation.x=-.5;look(X-.45,Y+1.1,11.6,X-.4,Y+lerp(4.9,5.4,sg(k,0,2.6)),0,58);if(cr>.1)s=Math.max(s,.035)}
   shake(s,t)}
  face(cat,cf);
 }
 // landing dust
 if(t>8&&t<E.t+.7){let n=0;for(const off of[0,.62])for(const p of J.slice(0)){const d=t-off-p.t;if(d>0&&d<.35&&n<20)for(let i=0;i<5;i++){const q=dust[n++];if(!q)break;const a=i/5*6.28+p.x;q.visible=true;q.position.set(p.x+Math.cos(a)*(.4+d*2.4),p.y+.1+d*.9,p.z+Math.sin(a)*(.4+d*2.4));q.scale.setScalar(1-d/.36)}}}
 const f=cam.position.clone().add(cam.getWorldDirection(V(0,0,0)).multiplyScalar(8));sun.target.position.set(f.x,0,0);sun.position.set(f.x+7,17,11);sky.position.copy(cam.position);
 R.render(S,cam);cx.drawImage(R.domElement,0,0);
 const txt=(s,y,z,a,k=1)=>{cx.save();cx.globalAlpha=a;cx.translate(W/2,y);cx.scale(k,k);cx.font=`900 ${z}px Inter`;cx.textAlign='center';cx.lineJoin='round';cx.lineWidth=z*.24;cx.strokeStyle='#1b1030';cx.strokeText(s,0,0);cx.fillStyle='#ffe14a';cx.fillText(s,0,0);cx.restore()};
 if(t<2.3){const k=back(t,0,.3);txt('EGG THIEF',330,132,1-sg(t,2.1,2.3),lerp(.8,1,k));cx.save();txt('EPISODE 1',430,62,1-sg(t,2.1,2.3),lerp(.8,1,k));cx.restore()}
 const te=E.t+.75+7.3+1.95;if(t>te)txt('TO BE CONTINUED…',300,96,1,lerp(.6,1,back(t,te,te+.3)));
}
window.EV={J,E:E.t,END:E.t+.75+7.3+3.0};
window.frame=t=>{draw(t);return out.toDataURL('image/jpeg',.94)};
await document.fonts.load('900 60px Inter');window.ready=1;
