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
const sky=new T.Mesh(new T.SphereGeometry(140,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{d:{value:0},n:{value:0}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform float d,n;void main(){float h=clamp(p.y*1.5+.08,0.,1.);vec3 c=mix(vec3(.80,.94,1.),vec3(.22,.62,.98),h);c=mix(c,mix(vec3(1.,.72,.5),vec3(.42,.34,.62),h),d);c=mix(c,mix(vec3(.25,.16,.42),vec3(.03,.04,.16),h),n);gl_FragColor=vec4(c,1.);}'}));S.add(sky);
const clouds=[];for(let i=0;i<26;i++){const c=G(S,rnd()*110-35,10+rnd()*16,-25-rnd()*35);const m=new T.MeshStandardMaterial({color:0xffffff,emissive:0x8899aa,emissiveIntensity:.5,fog:false});for(let k=0;k<3;k++){const b=mk(3+rnd()*3,1.4+rnd()*1.3,2,m,.4);b.castShadow=false;c.add(at(b,k*2.2-2.2,rnd()*.8,rnd()))}clouds.push(c)}
function island(x0,x1,z0,z1,y=0){const g=G(S);const n=Math.round((x1-x0)/1.5),m=Math.round((z1-z0)/1.5);const gm=[M(0x6fd447),M(0x5fc53b)];const geo=new RoundedBoxGeometry(1.5,.5,1.5,2,.05);
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const q=new T.Mesh(geo,gm[(i+j)&1]);q.receiveShadow=true;g.add(at(q,x0+.75+i*1.5,y-.25,z0+.75+j*1.5))}
 const d=mk(x1-x0-.1,3.5,z1-z0-.1,0x9a6238,.2);g.add(at(d,(x0+x1)/2,y-2.2,(z0+z1)/2));return g}
function tree(x,z,s,y=0){const g=G(S,x,y,z);g.scale.setScalar(s);g.add(at(mk(.5,1.6,.5,0x8a5a33),0,.8,0),at(mk(2,1.5,2,0x37b04a,.25),0,2.2,0),at(mk(1.3,1.1,1.3,0x4bc85c,.22),.1,3.3,0));for(let i=0;i<4;i++)g.add(at(mk(.24,.24,.24,0xff3b3b,.1),[-.7,.6,.2,-.3][i],[2.2,2.5,1.8,2.7][i],1.02))}

function flower(x,z,c,y=0){const g=G(S,x,y,z);g.add(at(mk(.06,.3,.06,0x2f9a3a,.02),0,.15,0),at(mk(.24,.1,.24,c,.04),0,.33,0),at(mk(.1,.08,.1,0xffe14a,.03),0,.4,0))}
const hayM=M(0xf0c04a),hayD=M(0xd9a22f);
// ---- farm set (coop, nest, hay bale)
function farm(ox){const F=G(S,ox,0,0);
{const c=G(F,-1.9,0,-4.4);c.add(at(mk(4.2,2.8,2.6,0xd8352f,.1),0,1.4,0),at(mk(1.1,1.7,.2,0x4a2418,.08),0,.85,1.3));for(const s of[-1,1]){const r=mk(2.8,.3,3.2,0xfff4e0,.08);r.rotation.z=-s*.62;c.add(at(r,s*1.1,3.35,0));c.add(at(mk(.7,.7,.12,0xffe9a8,.04),s*1.35,1.7,1.32))}for(let i=0;i<5;i++)c.add(at(mk(.07,2.6,.05,0xb52722,.02),-1.9+i*.95,1.4,1.32))}
const nest=G(F);for(let i=0;i<46;i++){const a=i/46*6.283*3,b=mk(.95,.13,.15,i%3?hayM:hayD,.04);b.position.set(.55+Math.cos(a)*(1.45+rnd()*.25),.1+Math.floor(i/16)*.13,.15+Math.sin(a)*(.98+rnd()*.15));b.rotation.y=-a+1.57+rnd()*.4;b.rotation.z=rnd()*.3-.15;nest.add(b)}nest.add(at(mk(2.6,.2,1.7,hayM,.08),.55,.1,.15));
{const b=G(F,1.25,0,-2.0);b.add(at(mk(2.2,1.25,1.0,hayM,.1),0,.62,0));for(const x of[-.6,.6])b.add(at(mk(.1,1.28,1.03,0xb5552b,.02),x,.62,0))}
return F}
// lava
const lavaU={t:{value:0}};const lava=new T.Mesh(new T.PlaneGeometry(200,120),new T.ShaderMaterial({uniforms:lavaU,vertexShader:'varying vec2 u;varying float d;void main(){u=position.xy;vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}',fragmentShader:`varying vec2 u;varying float d;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=floor(u*2.2)/2.2;float v=n(p*.55+vec2(t*.35,t*.12))*.62+n(p*1.3-vec2(t*.3,-t*.42))*.38;vec3 c=mix(vec3(.86,.13,.03),vec3(1.,.42,.04),smoothstep(.3,.5,v));c=mix(c,vec3(1.,.8,.18),smoothstep(.56,.72,v));gl_FragColor=vec4(mix(c,vec3(1.,.74,.5),smoothstep(25.,75.,d)),1.);}`}));lava.rotation.x=-Math.PI/2;lava.position.set(30,-2.6,0);S.add(lava);
const embers=[];for(let i=0;i<70;i++){const e=mk(.1,.1,.1,new T.MeshBasicMaterial({color:i%2?0xffd23a:0xff7a1a}),.02);e.castShadow=false;e.u=[rnd()*30+7,rnd()*4,rnd()*14-9,rnd()*.9+.6];S.add(e);embers.push(e)}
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
const txt=(s,y,z,a=1,k=1)=>{cx.save();cx.globalAlpha=a;cx.translate(W/2,y);cx.scale(k,k);cx.font=`900 ${z}px Inter`;cx.textAlign='center';cx.lineJoin='round';cx.lineWidth=z*.24;cx.strokeStyle='#1b1030';cx.strokeText(s,0,0);cx.fillStyle='#ffe14a';cx.fillText(s,0,0);cx.restore()};
function light(x,ext=11,far=60){const c=sun.shadow.camera;c.left=c.bottom=-ext;c.right=c.top=ext;c.far=far;c.updateProjectionMatrix();const k=ext/11;sun.target.position.set(x,0,0);sun.position.set(x+7*k,17*k,11*k)}
