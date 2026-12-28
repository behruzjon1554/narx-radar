// ---- yenot va aktyorlik yordamchilari (epmovie1.js dagi bilan bir xil)
const A2=c=>c==cat||c==drg||c==rac;
function Raccoon(){const g=G(),a=M(0x8b93a3),d=M(0x2b2d38),w=M(0xf1f3f7);g.legs=[-1,1].map(s=>{const l=G(g,s*.22,.46,0);l.add(at(mk(.33,.46,.36,a),0,-.23,0),at(mk(.36,.17,.46,d,.06),0,-.39,.05));return l});
 g.body=G(g,0,.46,0);g.body.add(at(mk(.92,.82,.66,a,.14),0,.4,0),at(mk(.58,.58,.1,w,.05),0,.36,.31));g.arms=[-1,1].map(s=>{const m=G(g.body,s*.55,.72,0);m.add(at(mk(.25,.66,.3,a),0,-.26,0),at(mk(.27,.2,.32,d,.05),0,-.55,0));return m});
 g.head=G(g.body,0,.8,0);g.head.add(at(mk(1.25,.95,.95,a,.17),0,.47,0),at(mk(1.27,.36,.2,d,.08),0,.55,.4),at(mk(.5,.32,.3,w,.09),0,.24,.52),at(mk(.17,.12,.1,d,.03),0,.35,.68));
 g.ears=[-1,1].map(s=>{const e=G(g.head,s*.44,.95,0);e.add(at(mk(.34,.32,.18,a,.09),0,.05,0),at(mk(.2,.2,.06,w,.05),0,.05,.09));return e});g.eyes=[eye(g.head,-.3,.55,.48,.9),eye(g.head,.3,.55,.48,.9)];g.brows=[-1,1].map(s=>{const b=mk(.3,.08,.06,w,.02);g.head.add(at(b,s*.3,.85,.48));return b});
 g.mouth=mk(.2,.09,.05,d,.03);g.head.add(at(g.mouth,0,.16,.67));g.tail=[];let p=G(g.body,0,.1,-.34);for(let i=0;i<6;i++){const s=G(p,0,i?.24:0,0);s.add(at(mk(.34,.26,.34,i%2?d:a,.09),0,.12,0));g.tail.push(s);p=s}
 const sack=G(g.body,.1,.55,-.62);sack.add(mk(.95,1.0,.7,0xb98a52,.28),at(mk(.3,.25,.3,0xa0723c,.08),0,.58,0));S.add(g);return g}
const rac=Raccoon();
const P=(c,x,y,z,ry=0)=>{c.visible=true;c.position.set(x,y,z);c.rotation.set(0,ry,0);return c};
function go(c,t,sp=14,am=1){const s=Math.sin(t*sp);c.legs[0].rotation.x=s*.9*am;c.legs[1].rotation.x=-s*.9*am;c.position.y+=Math.abs(s)*.11*am;c.body.rotation.x=.1*am;if(A2(c))c.arms.forEach((a,j)=>a.rotation.set((j?s:-s)*.8*am,0,(j?1:-1)*.12))}
const up=(c,k=1,w=0,t=0)=>{if(A2(c))c.arms.forEach((a,j)=>a.rotation.set(-2.6*k+Math.sin(t*20+j*3)*w,0,(j?1:-1)*.4*k));else c.arms.forEach((a,j)=>a.rotation.z=(j?1:-1)*(1.7*k+Math.sin(t*30)*w))};
const happy=c=>{smile(c,.13);if(c.mouth)c.mouth.scale.set(1.1,.7,1)};const shock=c=>{face(c,{open:1.4,pupil:.45});if(c.mouth)c.mouth.scale.set(1.2,1.2,1);if(c.jaw)c.jaw.rotation.x=.55};
const onH=(c,h=1.0,z=.02)=>{c.updateMatrixWorld(true);return c.head.localToWorld(V(0,h,z))};
const ride=(k,c,h,ry)=>{k.visible=true;k.position.copy(onH(c,h,.08));k.rotation.set(0,ry,0)};
