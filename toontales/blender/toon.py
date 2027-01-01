"""Multfilmni Blender (Cycles) da chizish.
  python blender/toon.py <x24 papkasi> <chiqish> still 12,300,...      # sinov kadrlari
  python blender/toon.py <x24 papkasi> <chiqish> a b [qadam] [surish]  # a..b-1 kadrlar
Muhit: RES=1280 (eni), SPP=16, THREADS=0"""
import bpy,sys,os,json,math,time,numpy as np
from mathutils import Matrix,Vector
SRC,OUT=sys.argv[1:3];RES=int(os.environ.get('RES',1280));SPP=int(os.environ.get('SPP',16));THR=int(os.environ.get('THREADS',0));os.makedirs(OUT,exist_ok=True)
SOFT=bool(os.environ.get('SOFT'));FPS=24;C4=Matrix(((1,0,0,0),(0,0,-1,0),(0,1,0,0),(0,0,0,1)));lin=lambda c:[(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c]
I=json.load(open(SRC+'/scene.json'));ND=I['nodes'];TT=I['TT']
if sys.argv[3]=='still':FR=sorted(int(float(x)*FPS) if '.' in x else int(x) for x in sys.argv[4].split(','))
else:FR=list(range(int(sys.argv[3])+int((sys.argv[6:] or [0])[0]),int(sys.argv[4]),int((sys.argv[5:] or [1])[0])))
FR=[f for f in FR if not os.path.exists(f'{OUT}/{f:04d}.png')]
if not FR:print('hammasi tayyor');sys.exit()
# ---- kadrlar holati
need=set(FR);vis=np.zeros(len(ND),bool);mat=np.zeros((len(ND),12),np.float32);col={};ST={}
with open(SRC+'/frames.jsonl') as fh:
    for k,l in enumerate(fh):
        if k>max(need):break
        f=json.loads(l)
        for d in f.pop('d'):
            vis[d[0]]=d[1]
            if d[1]:
                mat[d[0]]=d[2:14]
                if len(d)>14:col[d[0]]=d[14:17]
        if k in need:f['vis']=vis.copy();f['mat']=mat.copy();f['col']=dict(col);ST[k]=f
# ---- Blender sahnasi
bpy.ops.wm.read_factory_settings(use_empty=True)
import addon_utils;addon_utils.enable('cycles')
sc=bpy.context.scene;sc.render.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.samples=SPP;cy.use_adaptive_sampling=SPP>8;cy.adaptive_threshold=.04;cy.adaptive_min_samples=max(4,SPP//3)
cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.denoising_input_passes='RGB_ALBEDO_NORMAL';cy.denoising_prefilter=os.environ.get('PREF','NONE');cy.denoising_quality=os.environ.get('DQ','FAST');cy.use_light_tree=False
cy.max_bounces=2;cy.diffuse_bounces=1;cy.glossy_bounces=1;cy.transmission_bounces=1;cy.transparent_max_bounces=6;cy.use_fast_gi=True;cy.fast_gi_method='REPLACE';cy.ao_bounces=1;cy.ao_bounces_render=1;cy.caustics_reflective=cy.caustics_refractive=False;cy.sample_clamp_indirect=4
r=sc.render;r.use_persistent_data=True;r.resolution_x=RES;r.resolution_y=RES*16//9 if os.environ.get('TALL') else RES*9//16;r.resolution_percentage=100;r.image_settings.file_format='PNG';r.image_settings.compression=15
if THR:r.threads_mode='FIXED';r.threads=THR
sc.view_settings.view_transform='Khronos PBR Neutral' if 'Khronos PBR Neutral' in [e.identifier for e in sc.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Standard'
cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam'));sc.collection.objects.link(cam);sc.camera=cam;cam.data.sensor_fit='VERTICAL';cam.data.sensor_height=24;cam.data.clip_end=400
sun=bpy.data.objects.new('sun',bpy.data.lights.new('sun','SUN'));sc.collection.objects.link(sun);sun.data.angle=math.radians(4)
PL=[]
for i,c in enumerate([(1,.42,.12),(1,.62,.3),(.12,1,.4)]):
    o=bpy.data.objects.new(f'pl{i}',bpy.data.lights.new(f'pl{i}','POINT'));o.data.color=c;o.data.shadow_soft_size=.35;sc.collection.objects.link(o);PL.append(o)
# ---- osmon
W=bpy.data.worlds.new('w');sc.world=W;W.cycles.sampling_method='NONE';W.light_settings.distance=3;W.light_settings.ao_factor=1;W.use_nodes=True;nt=W.node_tree;nt.nodes.clear();N=nt.nodes.new;L=nt.links.new
def nd(t,**k):
    n=N(t)
    for a,b in k.items():setattr(n,a,b)
    return n
tc=nd('ShaderNodeTexCoord');sp=nd('ShaderNodeSeparateXYZ');L(tc.outputs['Generated'],sp.inputs[0]);mr=nd('ShaderNodeMapRange');mr.inputs['From Min'].default_value=-.053;mr.inputs['From Max'].default_value=.613;L(sp.outputs[2],mr.inputs[0])
skm=nd('ShaderNodeMix',data_type='RGBA');L(mr.outputs[0],skm.inputs[0]);bg=nd('ShaderNodeBackground');bg2=nd('ShaderNodeBackground');lp=nd('ShaderNodeLightPath');mx=nd('ShaderNodeMixShader');wo=nd('ShaderNodeOutputWorld')
L(skm.outputs[2],bg.inputs[0]);L(skm.outputs[2],bg2.inputs[0]);L(lp.outputs['Is Camera Ray'],mx.inputs[0]);L(bg2.outputs[0],mx.inputs[1]);L(bg.outputs[0],mx.inputs[2]);L(mx.outputs[0],wo.inputs[0])
# ---- materiallar
FOG=[];MATS={}
def newmat(name,fog=True):
    m=bpy.data.materials.new(name);m.use_nodes=True;m.cycles.emission_sampling='NONE';t=m.node_tree;t.nodes.clear();o=t.nodes.new('ShaderNodeOutputMaterial')
    if fog and not os.environ.get('NOFOG'):
        cd=t.nodes.new('ShaderNodeCameraData');q=t.nodes.new('ShaderNodeMapRange');q.inputs['From Min'].default_value=36;q.inputs['From Max'].default_value=100;t.links.new(cd.outputs['View Distance'],q.inputs[0])
        l=t.nodes.new('ShaderNodeLightPath');mu=t.nodes.new('ShaderNodeMath');mu.operation='MULTIPLY';t.links.new(q.outputs[0],mu.inputs[0]);t.links.new(l.outputs['Is Camera Ray'],mu.inputs[1])
        e=t.nodes.new('ShaderNodeEmission');FOG.append(e);x=t.nodes.new('ShaderNodeMixShader');t.links.new(mu.outputs[0],x.inputs[0]);t.links.new(e.outputs[0],x.inputs[2]);t.links.new(x.outputs[0],o.inputs[0]);return m,t,x.inputs[1]
    return m,t,o.inputs[0]
def bump(t,p,scale,st,kind='noise',detail=2,stretch=None,dist=.02):
    c=t.nodes.new('ShaderNodeTexCoord');s=c.outputs['Object']
    if stretch:mp=t.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=stretch;t.links.new(s,mp.inputs[0]);s=mp.outputs[0]
    if kind=='noise':n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Detail'].default_value=detail;h=n.outputs[0]
    else:n=t.nodes.new('ShaderNodeTexVoronoi');n.feature='F1';h=n.outputs['Distance']
    n.inputs['Scale'].default_value=scale;t.links.new(s,n.inputs['Vector']);b=t.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=st;b.inputs['Distance'].default_value=dist;t.links.new(h,b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);return n
def pbr(name,c,rough=.6,metal=0,emi=None,alpha=1,coat=0,sheen=0,sss=0,bp=None,vcol=False,fog=True):
    m,t,out=newmat(name,fog);p=t.nodes.new('ShaderNodeBsdfPrincipled');t.links.new(p.outputs[0],out);p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
    if emi and max(emi)>0:p.inputs['Emission Color'].default_value=(*emi,1);p.inputs['Emission Strength'].default_value=1
    p.inputs['Alpha'].default_value=alpha;p.inputs['Coat Weight'].default_value=coat;p.inputs['Coat Roughness'].default_value=.08;p.inputs['Sheen Weight'].default_value=sheen;p.inputs['Sheen Roughness'].default_value=.4
    if vcol:
        a=t.nodes.new('ShaderNodeVertexColor');a.layer_name='Col';t.links.new(a.outputs[0],p.inputs['Base Color']);
        if sheen:t.links.new(a.outputs[0],p.inputs['Sheen Tint'])
        if SOFT and not bp:  # yupqa tola va barglarning orqa tomoni ham yuzadek yoritiladi
            ge=t.nodes.new('ShaderNodeNewGeometry');mu=t.nodes.new('ShaderNodeMath');mu.operation='MULTIPLY_ADD';mu.inputs[1].default_value=-2;mu.inputs[2].default_value=1;t.links.new(ge.outputs['Backfacing'],mu.inputs[0]);vm=t.nodes.new('ShaderNodeVectorMath');vm.operation='SCALE';t.links.new(ge.outputs['Normal'],vm.inputs[0]);t.links.new(mu.outputs[0],vm.inputs['Scale']);t.links.new(vm.outputs[0],p.inputs['Normal'])
    if bp and not os.environ.get('NOBUMP'):bump(t,p,**bp)
    return m
def emis(name,c,s=1,fog=False):
    m,t,out=newmat(name,fog);e=t.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=(*c,1);e.inputs[1].default_value=s;t.links.new(e.outputs[0],out);return m
def see(t,c,o,a):
    tr=t.nodes.new('ShaderNodeBsdfTransparent');tr.inputs[0].default_value=(a,a,a,1);em=t.nodes.new('ShaderNodeEmission');ad=t.nodes.new('ShaderNodeAddShader')
    if hasattr(c,'is_linked') or not isinstance(c,(list,tuple)):t.links.new(c,em.inputs[0])
    else:em.inputs[0].default_value=(*c,1)
    t.links.new(tr.outputs[0],ad.inputs[0]);t.links.new(em.outputs[0],ad.inputs[1]);t.links.new(ad.outputs[0],o)
def nodemat(n):
    a={'r':.6,'m':0,'e':None,'c':None,'o':1,**{x:y for x,y in n['mat'].items() if y is not None}};k=a['id']
    if k in MATS:return MATS[k]
    c=a['c'] or [1,1,1]
    if c[1]>c[0]*1.3 and c[1]>c[2]*1.3:c=[c[0]*1.15+.015,c[1]*.88,c[2]*.8+.005]
    if a['o']<.7:m,t,o=newmat(k,False);see(t,[x*a['o'] for x in c],o,1-a['o'])
    elif a['t']=='MeshBasicMaterial':
        m=emis(k,c,1.0) if a['o']==1 else pbr(k,c,.3,emi=[x*.6 for x in c],alpha=a['o'])
    else:
        e=a['e'];lum=sum(c)/3;green=c[1]>c[0]*1.3 and c[1]>c[2]*1.3;ice=a['r']<.2
        bp=None
        if green:bp=dict(scale=9,st=.5,detail=3,dist=.04)
        elif ice:bp=dict(scale=3,st=.25,detail=3,dist=.05)
        elif c[0]>c[2]*1.8 and lum<.45 and a['r']>.5:bp=dict(scale=5,st=.35,detail=4,stretch=(1,1,6),dist=.02)
        elif lum>.8 and a['r']>.7:bp=dict(scale=14,st=.25,detail=3,dist=.02)
        m=pbr(k,c,rough=max(.12,a['r'] or .6)*(.9 if not green else 1.2),metal=a['m'] or 0,emi=[x*(.35 if max(e)<2 else 1) for x in e] if e else None,alpha=a['o'],coat=.25 if (not green and not bp and a['o']==1) else (.6 if ice else 0),bp=bp)
    MATS[k]=m;return m
# ---- geometriya
def mesh(name,v,f,normals=None,colr=None):
    m=bpy.data.meshes.new(name);v=np.asarray(v,np.float32);f=np.asarray(f,np.int32);n=f.shape[1];m.vertices.add(len(v));m.vertices.foreach_set('co',v.ravel());m.loops.add(f.size);m.loops.foreach_set('vertex_index',f.ravel());m.polygons.add(len(f));m.polygons.foreach_set('loop_start',np.arange(0,f.size,n,dtype=np.int32))
    m.update(calc_edges=True);m.polygons.foreach_set('use_smooth',np.ones(len(f),bool))
    if normals is not None:m.normals_split_custom_set_from_vertices(np.asarray(normals,np.float32).reshape(-1,3).tolist())
    if colr is not None:a=m.color_attributes.new('Col','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.c_[colr,np.ones(len(colr))].astype(np.float32).ravel())
    return m
RB={}
def rbox(w,h,d,r_,seg=3):
    key=(round(w,3),round(h,3),round(d,3),round(r_,3),seg)
    if key in RB:return RB[key]
    r_=min(r_,w/2.05,h/2.05,d/2.05);b=np.array([w,h,d])/2;a=np.tan(np.linspace(-1,0,seg+1)*math.pi/4);V=[];F=[];Nn=[];o=0
    for ax in range(3):
        for s in(-1,1):
            u,vv=[(1,2),(2,0),(0,1)][ax];gu=np.r_[-b[u]+r_+a*r_*1.0,b[u]-r_-a[::-1]*r_];gv=np.r_[-b[vv]+r_+a*r_,b[vv]-r_-a[::-1]*r_];A,B=np.meshgrid(gu,gv,indexing='ij');P=np.zeros((*A.shape,3));P[...,u]=A;P[...,vv]=B;P[...,ax]=s*b[ax]
            q=np.clip(P,-(b-r_),b-r_);n=P-q;n/=np.linalg.norm(n,axis=-1,keepdims=True)+1e-12;V.append((q+n*r_).reshape(-1,3));Nn.append(n.reshape(-1,3));m=len(gu);i=np.arange(m*m).reshape(m,m);g=np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4)+o;F.append(g if s>0 else g[:,::-1]);o+=m*m
    RB[key]=(np.concatenate(V),np.concatenate(F),np.concatenate(Nn));return RB[key]
MS={}
SM={}
def softmesh(n):
    if not SOFT:return None
    if 'box' not in n:
        g=I['geos'].get(n.get('geo'),{});c=n['mat'].get('c') or [0,0,0]
        if g.get('t')=='ConeGeometry' and 'own' not in n:
            v=np.array(g['p']).reshape(-1,3);q,h=float(np.abs(v[:,0]).max()),float(np.ptp(v[:,1]))
            if c[1]>c[0]*2 and q>.5:
                k=f'fir{q:.2f}'
                if k not in SM:
                    a=np.linspace(0,6.283,11)[:-1];parts=[(0,-h/2+h*(j+.5)/6,0,max(.12,(q*.86)*(1-(j+.35)/6))) for j in range(6)]+[(q*.70*math.cos(x),-h/2+.10*h,q*.70*math.sin(x),q*.24) for x in a]+[(q*.46*math.cos(x+.3),-h/2+.33*h,q*.46*math.sin(x+.3),q*.2) for x in a[::2]];parts=[(x,max(y,-h/2+min(R,.25*h)),z,min(R,h*.3+.05)) for x,y,z,R in parts]
                    m=leafy(blob(7,parts,q*.055,.02),int(9000*min(1.6,q/1.6)),.20*min(1.4,q/1.3),.022,5,(.012,.10,.05),(.07,.34,.13));m.materials.append(SM.setdefault('leafm',pbr('nina',(1,1,1),.6,vcol=True)));SM[k]=m
                return SM[k]
            if min(c)>.75 and q>.3:
                k=f'qk{q:.2f}'
                if k not in SM:SM[k]=blob(9,[(0,-h/2+h*(j+.5)/5,0,max(.08,q*.9*(1-(j+.4)/5))) for j in range(5)]+[(q*.62*math.cos(x),-h/2+.12*h,q*.62*math.sin(x),q*.27) for x in np.linspace(0,6.283,10)[:-1]],q*.07,.02);SM[k].materials.append(SM.setdefault('qorm',pbr('qorm',(.90,.95,1),.7,bp=dict(scale=9,st=.3,detail=3,dist=.03))))
                return SM[k]
        return None
    b=[round(x,2) for x in n['box'][:3]];c=n['mat'].get('c') or [0,0,0];cl=(n['mat'].get('e') or [0])[0]>.05 and b[2]==2 and b[0]>=3
    if b in([2,1.5,2],[1.3,1.1,1.3]):
        k='t'+str(b[0])+str(n['id']%3)
        if k not in SM:
            g=np.random.default_rng(n['id']%3+int(b[0]*7));R=b[0]*.5;parts=[(0,0,0,R*.92)]+[(R*.72*math.cos(a+.3),R*g.uniform(-.35,.42),R*.72*math.sin(a+.3),R*g.uniform(.5,.62)) for a in np.linspace(0,6.283,7)[:-1]]+[(0,R*.62,0,R*.62)];m=leafy(blob(n['id'],parts,R*.055,.03),5200 if b[0]>1.5 else 3000,.17,.05,3,(.04,.20,.03),(.22,.55,.07));m.materials.append(pbr('leaf',(1,1,1),.6,vcol=True) if 'leaf' not in SM else SM['leaf']);SM['leaf']=m.materials[0];SM[k]=m
        return SM[k]
    if b==[.5,1.6,.5]:
        if 'trunk' not in SM:
            q=[(0,y,0,.34-.10*min(1,(y+.8)/1.1)+(.10 if y<-.7 else 0)) for y in np.linspace(-.85,.9,9)];SM['trunk']=blob(5,q,.045,.018);SM['trunk'].materials.append(pbr('bark',(.20,.085,.035),.85,bp=dict(scale=7,st=.6,detail=3,stretch=(1,.25,1),dist=.05)))
        return SM['trunk']
    if b==[.24,.24,.24]:
        if 'apple' not in SM:SM['apple']=ell('apple',(.17,.155,.17),(0,0,0),pbr('apple',(.72,.02,.02),.25,coat=.8),18)
        return SM['apple']
    if cl:
        k='cl'+str(n['id'])
        if k not in SM:
            g=np.random.default_rng(n['id']);w,h=b[0]/2,b[1]/2;SM[k]=blob(n['id'],[(x*w*.8,g.uniform(-.1,.25)*h,g.uniform(-.3,.3),h*g.uniform(.75,1.15)*(1-.35*abs(x))) for x in(-1,-.5,0,.5,1)],.16,.05);SM[k].materials.append(MATS.setdefault('cloud',pbr('cloud',(.95,.97,1),.9,emi=(.30,.34,.40),fog=False)))
        return SM[k]
    return None
def nodemesh(n):
    q=softmesh(n)
    if q:return q
    if 'box' in n:
        w,h,d,q=n['box'];k=('b',*[round(x,3) for x in n['box']],n['mat']['id'])
        if k not in MS:MS[k]=mesh('b',*rbox(w,h,d,q,4 if max(w,h,d)>1 else 2));MS[k].materials.append(nodemat(n))
        return MS[k]
    k=(n['geo'],n['mat']['id'])
    if k not in MS:
        g=I['geos'][n['geo']];v=np.array(g['p']).reshape(-1,3);f=np.array(g['i'] if g['i'] else range(len(v))).reshape(-1,3);m=mesh('g',v,f);flat=g['t'] in('ConeGeometry','PlaneGeometry')
        if flat:m.polygons.foreach_set('use_smooth',np.zeros(len(f),bool))
        m.materials.append(nodemat(n));MS[k]=m
    return MS[k]
# ---- personajlar: har bir bo'g'in uchun yumshoq haykal (SDF -> marching cubes)
from skimage.measure import marching_cubes
def sd_box(p,b,q):
    a=np.abs(p)-(b-q);return np.linalg.norm(np.maximum(a,0),axis=-1)+np.minimum(a.max(-1),0)-q
def sd_ell(p,q):
    q=np.asarray(q);k0=np.linalg.norm(p/q,axis=-1);k1=np.linalg.norm(p/(q*q),axis=-1);return k0*(k0-1)/(k1+1e-9)
def sd_cone(p,q,h):  # uchi yumaloq konus, markazi o'rtada
    y=p[...,1]+h/2;x=np.hypot(p[...,0],p[...,2]);rr=.16*q;k=np.clip(y/h,0,1);R=(q-rr)*(1-k)+rr*.4;s=q/h;return np.maximum((x-R)/math.sqrt(1+s*s),np.maximum(-y,y-h))-rr*.5
def build(prims,vox,k=.05,name='j'):
    """prims: (tur, o'lcham, teskari matritsa 4x4, rang, ustuvorlik)"""
    lo=np.full(3,1e9);hi=-lo
    for t,s,iM,c,pr in prims:
        M=np.linalg.inv(iM);e=np.array(s[:3]) if t!='cone' else np.array([s[0],s[1]/2,s[0]]);e=e+.03;cs=np.array([[x,y,z,1] for x in(-1,1) for y in(-1,1) for z in(-1,1)])*np.r_[e,1];w=(cs@M.T)[:,:3];lo=np.minimum(lo,w.min(0));hi=np.maximum(hi,w.max(0))
    lo-=vox*3;hi+=vox*3;ax=[np.arange(a,b+vox,vox) for a,b in zip(lo,hi)];P=np.stack(np.meshgrid(*ax,indexing='ij'),-1)
    def ev(P,pm):
        t,s,iM,c,pr=pm;q=P@iM[:3,:3].T+iM[:3,3];return sd_box(q,np.array(s[:3]),s[3]) if t=='box' else sd_ell(q,s[:3]) if t=='ell' else sd_cone(q,*s[:2])
    D=None
    for pm in prims:
        d=ev(P,pm)
        if D is None:D=d
        else:h=np.clip(.5+.5*(D-d)/k,0,1);D=D*(1-h)+d*h-k*h*(1-h)
    v,f,nn,_=marching_cubes(D,0,spacing=(vox,)*3);v=v+lo
    ds=np.stack([ev(v,pm)-pm[4] for pm in prims],-1);w=np.exp(-(ds-ds.min(-1,keepdims=True))/.006);w/=w.sum(-1,keepdims=True);co=w@np.array([pm[3] for pm in prims]);return mesh(name,v,f,None,co)
FUR={'chick':(.095,.021,5600,.45),'hen':(.13,.042,5200,.75),'dad':(.13,.042,5200,.75),'bab':(.06,.018,5200,.5),'pen':(.06,.018,5200,.5),'cat':(.085,.018,8000,.6),'rac':(.10,.020,8000,.6)}
EYP={'chick':(.12,.22,.22,.105),'hen':(.27,.55,.4,.2),'dad':(.27,.55,.4,.2),'pen':(.21,.42,.44,.18),'bab':(.21,.42,.44,.18),'cat':(.31,.56,.5,.22),'rac':(.3,.55,.48,.2)}
def furry(me,base,part,seed=1):
    q=FUR.get(base)
    if not q:return None
    L,w,n,down=q;g=np.random.default_rng(seed);v=np.zeros(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',v);v=v.reshape(-1,3);nn=np.zeros(len(v)*3,np.float32);me.vertices.foreach_get('normal',nn);nn=nn.reshape(-1,3);c=np.zeros(len(v)*4,np.float32);me.color_attributes['Col'].data.foreach_get('color',c);c=c.reshape(-1,4)[:,:3];f=np.zeros(len(me.polygons)*3,np.int32);me.loops.foreach_get('vertex_index',f);f=f.reshape(-1,3)
    a=np.linalg.norm(np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]),axis=1);A=a.sum()/2;n=int(min(n*2,n*max(.12,A/2.2)));t=g.choice(len(f),n,p=a/a.sum());u=g.random((n,2));u=np.where(u.sum(1,keepdims=True)>1,1-u,u);W_=np.c_[1-u.sum(1),u][:,:,None];P=(v[f[t]]*W_).sum(1);N_=(nn[f[t]]*W_).sum(1);N_/=np.linalg.norm(N_,axis=1,keepdims=True)+1e-9;C=(c[f[t]]*W_).sum(1)
    ok=~((C[:,0]>.55)&(C[:,1]<.42)&(C[:,1]>.08)&(C[:,2]<.06)) if base in('chick','hen','dad','bab','pen') else np.ones(n,bool)   # tumshuq va oyoqda pat yo'q
    if base in('hen',):ok&=~((C[:,0]>.5)&(C[:,1]<.1))
    if part=='head' and base in EYP:
        x,y,z,R=EYP[base];
        for sgn in(-1,1):ok&=np.linalg.norm((P-[sgn*x,y,z+.03])*[1,.85,.8],axis=1)>R
    if base=='dad':ok&=~((C[:,0]>.6)&(C[:,1]<.1))
    if part=='head' and base in('cat','rac'):ok&=np.linalg.norm(P-{'cat':[0,.375,.64],'rac':[0,.37,.73]}[base],axis=1)>{'cat':.10,'rac':.15}[base]
    P,N_,C=P[ok],N_[ok],C[ok];n=len(P);dn=np.array([0,-1.,0])-N_*(-N_[:,1:2]);dn+=g.normal(size=(n,3))*.42;D=N_*.42+dn*down*1.1+g.normal(size=(n,3))*.10;D/=np.linalg.norm(D,axis=1,keepdims=True);face=(N_[:,2]>.6)&(part=='head');ln=L*g.uniform(.65,1.25,n)*np.where(face,.55,1);S_=np.cross(D,N_);S_/=np.linalg.norm(S_,axis=1,keepdims=True)+1e-9;S_*=np.sign((np.cross(S_,D)*N_).sum(1))[:,None]
    b=P-N_*.012;V=np.stack([b-S_*w/2,b+S_*w/2,b+D*ln[:,None]*.55+S_*w*.36,b+D*ln[:,None]*.55-S_*w*.36,b+D*ln[:,None]+np.array([0,-.12,0])*ln[:,None]],1).reshape(-1,3);i=np.arange(n)[:,None]*5;F=np.concatenate([i+[0,1,2],i+[0,2,3],i+[3,2,4]]);sh=g.uniform(.90,1.08,n)[:,None];CC=np.repeat((C*sh)[:,None],5,1);CC[:,4]*=1.10;CC[:,:2]*=.93;NN=np.repeat((N_*.9+D*.25)[:,None],5,1).reshape(-1,3);NN/=np.linalg.norm(NN,axis=1,keepdims=True)
    return mesh('FUR',V,F,NN,CC.reshape(-1,3).clip(0,1))
def blob(seed,parts,vox,amp=.07,name='blob'):
    """yumaloq shox-shabba yoki bulut: sharlar birlashmasi + mayda g'adir"""
    g=np.random.default_rng(seed);parts=np.array(parts,float);lo=(parts[:,:3]-parts[:,3:]).min(0)-.2;hi=(parts[:,:3]+parts[:,3:]).max(0)+.2;ax=[np.arange(a,b+vox,vox) for a,b in zip(lo,hi)];P=np.stack(np.meshgrid(*ax,indexing='ij'),-1);D=None
    for x,y,z,R in parts:
        d=np.linalg.norm(P-[x,y,z],axis=-1)-R
        if D is None:D=d
        else:h=np.clip(.5+.5*(D-d)/.12,0,1);D=D*(1-h)+d*h-.12*h*(1-h)
    for k in(5,11):
        a=g.uniform(0,6,3);D=D+amp*(5/k)*np.sin(P[...,0]*k+a[0])*np.sin(P[...,1]*k+a[1])*np.sin(P[...,2]*k+a[2])
    v,f,_,_=marching_cubes(D,0,spacing=(vox,)*3);return mesh(name,v+lo,f)
def leafy(me,n,L,w,seed,cA,cB):
    """barglar yoki maysa: yuzaga sochilgan yaproqchalar"""
    g=np.random.default_rng(seed);v=np.zeros(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',v);v=v.reshape(-1,3);nn=np.zeros_like(v).ravel();me.vertices.foreach_get('normal',nn);nn=nn.reshape(-1,3);i=g.integers(0,len(v),n);P=v[i]+g.normal(size=(n,3))*.02;N_=nn[i];D=N_*.5+g.normal(size=(n,3))*.55;D/=np.linalg.norm(D,axis=1,keepdims=True);S_=np.cross(D,N_+g.normal(size=(n,3))*.3);S_/=np.linalg.norm(S_,axis=1,keepdims=True)+1e-9;ln=L*g.uniform(.6,1.3,n)[:,None];V=np.stack([P,P+D*ln*.5+S_*w,P+D*ln,P+D*ln*.5-S_*w],1).reshape(-1,3);j=np.arange(n)[:,None]*4;F=np.concatenate([j+[0,1,2],j+[0,2,3]]);t=g.random(n)[:,None]*.75+.25*np.clip(N_[:,1:2]*.5+.5,0,1);CC=np.repeat((np.array(cA)*(1-t)+np.array(cB)*t)[:,None],4,1).reshape(-1,3);NN=np.repeat((N_*.85+D*.3)[:,None],4,1).reshape(-1,3);NN/=np.linalg.norm(NN,axis=1,keepdims=True)
    f=np.zeros(len(me.polygons)*3,np.int32);me.loops.foreach_get('vertex_index',f);f=f.reshape(-1,3);k=len(v);return mesh(me.name+'l',np.concatenate([v,V]),np.concatenate([f,F+k]),np.concatenate([nn,NN]),np.concatenate([np.tile(np.array(cA)*.8,(k,1)),CC]))
KIND={'cat':'fur','rac':'fur','hen':'feather','dad':'feather','chick':'feather','drg':'scale','pen':'feather'}
kind=lambda c:'chick_'+c[4:] if c.startswith('kidc') else 'bab' if c.startswith('bab') else 'chick' if c.startswith('kid') else c
BP={'fur':dict(scale=26,st=.55,detail=3,stretch=(1,.22,1),dist=.03),'feather':dict(scale=9,st=.35,stretch=(1,.6,1),dist=.03),'scale':dict(scale=11,st=.3,dist=.025)}
IRIS={'cat':(.10,.55,.16),'rac':(.55,.25,.06),'hen':(.35,.13,.04),'dad':(.9,.35,.02),'chick':(.10,.04,.02),'drg':(.02,.5,.75),'pen':(.08,.3,.8),'bab':(.08,.3,.8)}
CM={}
def charmat(kd):
    if kd.startswith('sh_'):
        if 'sil' not in CM:CM['sil']=emis('sil',(.0035,.002,.007))
        return CM['sil']
    if kd not in CM:s=KIND.get(kd.split('_')[0],'feather');CM[kd]=pbr('ch_'+kd,(1,1,1),rough={'fur':.75,'feather':.65,'scale':.38}[s],sheen={'fur':.6,'feather':.35,'scale':.0}[s],coat=.25 if s=='scale' else 0,bp=None if SOFT and s!='scale' else BP[s],vcol=True)
    return CM[kd]
eyeW=pbr('eyeW',(.93,.94,.96),.12,coat=1,emi=(.05,.05,.05));eyeB=pbr('eyeB',(.006,.005,.008),.08,coat=1);eyeH=emis('eyeH',(1,1,1),2.2);lidM=pbr('lid',(.02,.012,.02),.5)
def ell(name,q,off,m,seg=24):
    u=np.linspace(0,2*math.pi,seg+1)[:-1];w=np.linspace(0,math.pi,seg//2+1);v=[];
    for a in w:
        for b in u:v.append([off[0]+q[0]*math.sin(a)*math.cos(b),off[1]+q[1]*math.cos(a),off[2]+q[2]*math.sin(a)*math.sin(b)])
    f=[[i*seg+j,i*seg+(j+1)%seg,(i+1)*seg+(j+1)%seg,(i+1)*seg+j] for i in range(seg//2) for j in range(seg)];M_=mesh(name,v,f);M_.materials.append(m);return M_
def tube(name,pts,q,m):
    v=[];f=[];s=8;pts=np.array(pts,float)
    for i,p in enumerate(pts):
        d=pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)];d/=np.linalg.norm(d);a=np.cross(d,[0,0,1.]);a/=np.linalg.norm(a)+1e-9;b=np.cross(d,a);w=q*(1 if 0<i<len(pts)-1 else .4)
        for j in range(s):t=j/s*6.283;v.append(p+w*(a*math.cos(t)+b*math.sin(t)))
    for i in range(len(pts)-1):
        for j in range(s):f.append([i*s+j,i*s+(j+1)%s,(i+1)*s+(j+1)%s,(i+1)*s+j])
    M_=mesh(name,v,f);M_.materials.append(m);return M_
T3=lambda x,y,z:np.linalg.inv(np.array([[1,0,0,x],[0,1,0,y],[0,0,1,z],[0,0,0,1.]]))
def extra(kd,part,P):
    """qo'lda qo'shilgan shakllar: lunj, burun, panja, taqim"""
    c=lambda h:lin([(h>>16&255)/255,(h>>8&255)/255,(h&255)/255]);A=[]
    e=lambda q,x,y,z,h,pr=.0:A.append(('ell',q,T3(x,y,z),c(h),pr))
    if kd=='cat':
        if part=='head':
            for s in(-1,1):e((.20,.15,.13),s*.15,.25,.53,0xfff0d6,.02);e((.2,.2,.14),s*.5,.3,.3,0xff8a1f);e((.055,.035,.03),s*.52,.33,.49,0xffb08a,.012)
            e((.085,.06,.06),0,.375,.64,0xff7f98,.03)
        if part.startswith('legs'):
            for x in(-.11,0,.11):e((.07,.07,.09),x,-.44,.27,0xfff0d6,.01)
        if part.startswith('arms'):e((.17,.15,.18),0,-.6,.02,0xfff0d6,.01)
        if part=='body':e((.34,.36,.16),0,.4,.24,0xfff0d6,.0)
    if kd=='rac':
        if part=='head':
            for s in(-1,1):e((.24,.2,.16),s*.5,.28,.28,0xf1f3f7,.0);e((.19,.17,.09),s*.3,.56,.44,0x2b2d38,.03)
            e((.10,.075,.07),0,.37,.72,0x15151c,.03);e((.26,.17,.2),0,.23,.55,0xf1f3f7,.015)
        if part.startswith('arms'):
            for x in(-.07,0,.07):e((.05,.09,.06),x,-.67,.05,0x2b2d38,.01)
        if part=='body':e((.33,.34,.16),0,.38,.25,0xf1f3f7,.0)
    if kd in('hen','dad'):
        w=0xb5321e if kd=='dad' else 0xffffff
        if part=='body':e((.66,.5,.62),0,.42,.05,w);e((.42,.34,.3),0,.4,.42,0xffffff if kd=='hen' else 0xc9452e)
        if part=='head':e((.2,.12,.12),-.26,.3,.34,w);e((.2,.12,.12),.26,.3,.34,w)
    if kd.split('_')[0]=='chick':
        if part=='body':A.append(('ell',(.27,.27,.26),T3(0,.27,0),P[0][3],0))
        if part=='head':e((.07,.04,.03),-.17,.12,.2,0xffa24a,.01);e((.07,.04,.03),.17,.12,.2,0xffa24a,.01)
    if kd=='drg':
        if part=='head':
            for s in(-1,1):e((.2,.18,.18),s*.22,.27,.66,0xe9d5ff,.0);e((.08,.05,.03),s*.52,.36,.5,0xff9ad5,.012)
        if part=='body':e((.5,.42,.42),0,.36,.05,0x8a4dff);e((.36,.36,.14),0,.36,.33,0xe9d5ff,.0)
        if part.startswith('legs'):
            for x in(-.12,0,.12):e((.05,.05,.06),x,-.31,.35,0xfff0cf,.015)
    if kd in('pen','bab'):
        if part=='body':e((.5,.52,.44),0,.48,0,0x26324d if kd=='pen' else 0x8d99ab);e((.38,.42,.12),0,.44,.34,0xffffff,.0)
    return A
JM={}
iscap=lambda n:'own' in n and [round(x,2) for x in n.get('box',[0])[:3]]==[.95,.26,.85]
def charparts():
    """bo'g'in nomi -> [mesh]; oq/qora ko'z, mo'ylov alohida"""
    by={}
    for n in ND:
        if 'own' in n and not iscap(n):by.setdefault(n['own'],[]).append(n)
    return by
OWN=charparts();OBJ=[]  # (object, node id, maxsus)
def link(name,me,nid,sp=None):
    o=bpy.data.objects.new(name,me);sc.collection.objects.link(o);OBJ.append([o,nid,sp])
    if me.name.startswith(('FUR','maysa')):o.visible_shadow=o.visible_diffuse=o.visible_glossy=False
    return o
def addchar(j):
    ow=j['joint'];ch,part=ow.split('/');kd=kind(ch);ns=OWN.get(ow,[]);key=(kd,part)
    if kd.startswith('sh_') and part.startswith(('eyes','pu')):return
    if part.startswith('eyes'):
        s=ns[0]['box'][0]/.3
        if key not in JM:
            JM[key]=[(ell('w',(.172*s,.215*s,.085*s),(0,0,0),eyeW),'open'),(tube('lid',[(x*.17*s,-.05*s*(1-(x)**2)+.01*s,.075*s*(1-.5*x*x)) for x in np.linspace(-1,1,9)],.022*s,lidM),'closed')]
        for m,sp_ in JM[key]:link(ow,m,j['id'],sp_)
        return
    if part.startswith('pu'):
        s=ns[0]['box'][0]/.19
        if key not in JM:JM[key]=[ell('ir',(.128*s,.165*s,.052*s),(0,0,0),pbr('iris_'+kd,IRIS[kd.split('_')[0]],.2,coat=1,emi=[x*.25 for x in IRIS[kd.split('_')[0]]])),ell('pp',(.092*s,.125*s,.05*s),(0,0,.0085*s),eyeB),ell('hl',(.034*s,.042*s,.014*s),(.045*s,.07*s,.05*s),eyeH,12),ell('h2',(.016*s,.018*s,.01*s),(-.04*s,-.055*s,.052*s),eyeH,10)]
        for m in JM[key]:link(ow,m,j['id'],'pu')
        return
    if not ns:return
    if key not in JM:
        ms=[];pr=[]
        for n in ns:
            iM=np.linalg.inv(np.array(n['loc']).reshape(4,4).T);c=n['mat']['c']
            if 'box' in n:
                w,h,d,q=n['box']
                if min(w,h,d)<.03 and kd=='cat':  # mo'ylov
                    M=np.linalg.inv(iM);sg_=1 if M[0,3]>0 else -1;p=M[:3,3];ms.append(tube('wh',[(p[0]-sg_*.14+sg_*.5*k,p[1]+.02+(.06 if p[1]>.25 else -.05)*k-.10*k*k,p[2]+.06-.10*k*k) for k in np.linspace(0,1,7)],.0085,eyeW));continue
                md=min(w,h,d);b=[w/2,h/2,d/2];q2=min(max(q*1.9,.3*md),md*.495,.3)
                if max(w,h,d)<.45 or md<.2:q2=md*.49
                pr.append(('box',(*b,q2),iM,c,.012 if w*h*d<.12 else 0))
            else:
                g=np.array(I['geos'][n['geo']]['p']).reshape(-1,3);pr.append(('cone',(float(np.abs(g[:,0]).max()),float(np.ptp(g[:,1]))),iM,c,.01 if len(ns)>1 and np.abs(g[:,0]).max()<.2 and part.startswith('ears') else 0))
        ex=extra(kd,part,pr);pr+=ex
        if pr:
            big=part in('body','head');m=build(pr,.021 if big else .015 if part!='mouth' else .012,k=.055 if big else .03,name=ow);fu=furry(m,kd.split('_')[0],part,len(JM)) if SOFT and part!='mouth' and part!='jaw' and not part.startswith(('legs','brows')) else None
            if fu:fu.materials.append(charmat(kd));ms.append(fu)
            m.materials.append(charmat(kd) if part!='mouth' or kd.startswith('sh_') else pbr('mouth',(.12,.008,.02),.35,coat=.5));ms.append(m)
        JM[key]=ms
    for m in JM[key]:link(ow,m,j['id'])
# ---- qaysi narsalar kerak
seen=np.zeros(len(ND),bool)
for f in ST.values():
    cp=np.array(f['cam'])[12:15];p=f['mat'][:,[3,7,11]];seen|=f['vis']&((np.linalg.norm(p-cp,axis=1)<130)|np.array(['inst' in n for n in ND]))
t0=time.time();SEA=None;GRASS=None;st0=next(iter(ST.values()))
def simple(name,make,nid):
    m=make();link(name,m,nid)
for n in ND:
    i=n['id']
    if not seen[i]:continue
    s=n.get('sp')
    if n.get('mat',{}).get('t')=='ShaderMaterial' and not s:s='lava' if I['geos'][n['geo']]['t']=='PlaneGeometry' and any(f['vis'][i] and abs(f['mat'][i][11]-400)<60 for f in ST.values()) else 'sea' if I['geos'][n['geo']]['t']=='PlaneGeometry' else 'bubble'
    if s in('sky','lava','skip'):continue
    if 'joint' in n:addchar(n)
    if 'geo' not in n or 'own' in n:continue
    if s=='sea':
        m,t,o=newmat('sea');SEA=t.nodes.new('ShaderNodeValue');g=t.nodes.new('ShaderNodeNewGeometry');b=t.nodes.new('ShaderNodeBsdfPrincipled');b.inputs['Roughness'].default_value=.22;b.inputs['Specular IOR Level'].default_value=.35
        def flow(sx,sy,sc_,kind):
            cb=t.nodes.new('ShaderNodeCombineXYZ')
            for q,k in((0,sx),(1,sy)):mu=t.nodes.new('ShaderNodeMath');mu.operation='MULTIPLY';mu.inputs[1].default_value=k;t.links.new(SEA.outputs[0],mu.inputs[0]);t.links.new(mu.outputs[0],cb.inputs[q])
            ad=t.nodes.new('ShaderNodeVectorMath');t.links.new(g.outputs['Position'],ad.inputs[0]);t.links.new(cb.outputs[0],ad.inputs[1])
            if kind:w=t.nodes.new('ShaderNodeTexVoronoi');w.voronoi_dimensions='2D';w.feature='F1';h=w.outputs['Distance']
            else:w=t.nodes.new('ShaderNodeTexNoise');w.noise_dimensions='2D';w.inputs['Detail'].default_value=1;h=w.outputs[0]
            w.inputs['Scale'].default_value=sc_;t.links.new(ad.outputs[0],w.inputs['Vector']);return h
        a,b2=flow(2.2,.8,.5,1),flow(-1.6,1.9,.33,0)
        mm=t.nodes.new('ShaderNodeMath');mm.operation='MULTIPLY';t.links.new(a,mm.inputs[0]);t.links.new(b2,mm.inputs[1])
        cr=t.nodes.new('ShaderNodeValToRGB');e=cr.color_ramp.elements;e[0].position=.10;e[0].color=(.0,.10,.33,1);e[1].position=.36;e[1].color=(.01,.36,.66,1);q=e.new(.52);q.color=(.35,.80,.95,1)
        t.links.new(mm.outputs[0],cr.inputs[0]);t.links.new(cr.outputs[0],b.inputs['Base Color']);t.links.new(b.outputs[0],o)
        me=nodemesh(n).copy();me.materials.clear();me.materials.append(m);link('sea',me,i);continue
    if s=='bubble':
        if 'bub' not in MATS:
            m,t,o=newmat('bub',False);lw=t.nodes.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.4;cr=t.nodes.new('ShaderNodeValToRGB');e=cr.color_ramp.elements;e[0].position=.05;e[0].color=(.02,.05,.07,1);e[1].position=1;e[1].color=(.95,.55,.85,1)
            for q,cc in((.45,(.10,.22,.30,1)),(.65,(.25,.65,.75,1)),(.82,(.75,.8,.4,1))):e.new(q).color=cc
            t.links.new(lw.outputs['Facing'],cr.inputs[0]);see(t,cr.outputs[0],o,.85);MATS['bub']=m
        me=nodemesh(n).copy();me.materials.clear();me.materials.append(MATS['bub']);link('bub',me,i);continue
    if SOFT and 'inst' in n:
        M=np.array(n['inst']).reshape(-1,4,4)[:,3,:3]
        cx_=np.mean([f['cam'][12] for f in ST.values()]);cz_=np.mean([f['cam'][14] for f in ST.values()]);wx=st0['mat'][i][3];wz=st0['mat'][i][11]
        if GRASS is None and n['mat']['c'][1]>n['mat']['c'][0]*1.3 and M[:,0].min()+wx<cx_<M[:,0].max()+wx and M[:,2].min()+wz-14<cz_<M[:,2].max()+wz+14:
            GRASS=1;w0=st0['mat'][i][[3,7,11]];x0,z0=M[:,0].min()-.75,M[:,2].min()-.75;x1,z1=M[:,0].max()+.75,M[:,2].max()+.75;tx=np.array([f['cam'][12] for f in ST.values()]).mean()-w0[0]
            m2=mesh('yer',[[x0,0,z0],[x0,0,z1],[x1,0,z1],[x1,0,z0]],[[0,1,2,3]]);m2.materials.append(pbr('yer',(.075,.24,.03),.9,bp=dict(scale=2.2,st=.5,detail=3,dist=.1)));link('yer',m2,i)
            g=np.random.default_rng(4);k=95000;zz=z1-(z1-z0)*g.random(k)**.75;xx=tx+(g.random(k)-.5)*(9+ (z1-zz)*1.05);ok=(xx>x0)&(xx<x1);xx,zz=xx[ok],zz[ok];k=len(xx);far=(z1-zz)/(z1-z0);h=g.uniform(.10,.21,k)*(1+.5*far);w=.017*(1+1.6*far);an=g.uniform(-1,1,k);d=np.c_[np.cos(an),np.sin(an)];ln=g.normal(size=(k,2))*.06
            V=np.stack([np.c_[xx-d[:,0]*w,np.zeros(k)-.01,zz-d[:,1]*w],np.c_[xx+d[:,0]*w,np.zeros(k)-.01,zz+d[:,1]*w],np.c_[xx+ln[:,0],h,zz+ln[:,1]]],1).reshape(-1,3);F=np.arange(3*k).reshape(-1,3);pt=.5+.5*np.sin(xx*1.1+2*np.sin(zz*.7))*np.sin(zz*.9);t=(g.random(k)*.6+.4*pt)[:,None];cc=np.array([.06,.27,.03])*(1-t)+np.array([.26,.58,.07])*t;CC=np.stack([cc*.55,cc*.55,cc*1.25],1).reshape(-1,3);NN=np.tile([0,1,0],(3*k,1))+np.repeat(g.normal(size=(k,3))*.18,3,0);NN/=np.linalg.norm(NN,axis=1,keepdims=True);m3=mesh('maysa',V,F,NN,CC);m3.materials.append(pbr('maysa',(1,1,1),.55,vcol=True));link('maysa',m3,i)
        elif GRASS is None and min(n['mat']['c'])>.7 and M[:,0].min()+wx<cx_<M[:,0].max()+wx and M[:,2].min()+wz-14<cz_<M[:,2].max()+wz+14:
            GRASS=2;x0,x1,z0,z1=M[:,0].min(),M[:,0].max(),M[:,2].min(),M[:,2].max();gx,gz=np.meshgrid(np.linspace(x0,x1,150),np.linspace(z0,z1,130),indexing='ij');gy=.05*np.sin(gx*.9+1.3*np.sin(gz*.6))*np.sin(gz*.8)+.03*np.sin(gx*2.3+gz*1.7)+.55*np.clip((np.abs(gx-(cx_-wx))-4.5)/6,0,1)**2*(.6+.4*np.sin(gz*.9+gx*.4))
            j=np.arange(gx.size).reshape(gx.shape);F=np.stack([j[:-1,:-1],j[:-1,1:],j[1:,1:],j[1:,:-1]],-1).reshape(-1,4);m2=mesh('qor',np.c_[gx.ravel(),gy.ravel()-.04,gz.ravel()],F);m2.materials.append(pbr('qor',(.80,.88,.98),.75,bp=dict(scale=6,st=.35,detail=4,dist=.05)));link('qor',m2,i)
        continue
    me=nodemesh(n)
    if 'inst' in n:
        v=np.zeros(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',v);v=v.reshape(-1,3);f=np.array([p.vertices[:] for p in me.polygons]);M=np.array(n['inst']).reshape(-1,4,4)[:,3,:3];V=(v[None]+M[:,None]).reshape(-1,3);F=(f[None]+(np.arange(len(M))*len(v))[:,None,None]).reshape(-1,f.shape[1]);m2=mesh('gr',V,F);m2.materials.append(nodemat(n));link('gr',m2,i);continue
    link('n',me,i,'col' if any(i in f['col'] for f in ST.values()) else None)
# lava (poyga)
if any(abs(f['cam'][14]-400)<60 for f in ST.values()):
    m,t,o=newmat('lava');SEA=t.nodes.new('ShaderNodeValue');g=t.nodes.new('ShaderNodeNewGeometry');n1=t.nodes.new('ShaderNodeTexNoise');n1.noise_dimensions='3D';n1.inputs['Scale'].default_value=.35;n1.inputs['Detail'].default_value=2;n1.inputs['Distortion'].default_value=1.2;ad=t.nodes.new('ShaderNodeVectorMath');cb=t.nodes.new('ShaderNodeCombineXYZ');t.links.new(SEA.outputs[0],cb.inputs[2]);t.links.new(SEA.outputs[0],cb.inputs[0]);t.links.new(g.outputs['Position'],ad.inputs[0]);t.links.new(cb.outputs[0],ad.inputs[1]);t.links.new(ad.outputs[0],n1.inputs['Vector']);cr=t.nodes.new('ShaderNodeValToRGB');e=cr.color_ramp.elements;e[0].position=.36;e[0].color=(.35,.01,.0,1);e[1].position=.52;e[1].color=(1,.13,.005,1);q=e.new(.66);q.color=(1,.55,.05,1);t.links.new(n1.outputs[0],cr.inputs[0]);em=t.nodes.new('ShaderNodeEmission');em.inputs[1].default_value=1.4;t.links.new(cr.outputs[0],em.inputs[0]);t.links.new(em.outputs[0],o)
    me=mesh('lava',[[-100,-60,0],[100,-60,0],[100,60,0],[-100,60,0]],[[0,1,2,3]]);me.materials.append(m);o=bpy.data.objects.new('lava',me);o.location=(32,-400,-3.2);sc.collection.objects.link(o)
print('sahna',len(OBJ),'narsa',round(time.time()-t0,1),'s',flush=True)
HIDE=Matrix.Translation((0,0,-5000))@Matrix.Scale(.0001,4)
def setup(f):
    cam.matrix_world=C4@Matrix(np.array(f['cam']).reshape(4,4).T.tolist());cam.data.angle_y=math.radians(f['fov']);cam.data.lens=12/math.tan(math.radians(f['fov'])/2)
    s=np.array(f['sun']);d=C4.to_3x3()@Vector(s[3:]-s[:3]);sun.matrix_world=d.to_track_quat('-Z','Y').to_matrix().to_4x4();n=f['n'];ins=abs(f['cam'][12]+400)<30
    sun.data.color=f['sc'];sun.data.energy=f['si']*(1.55 if n<.5 else 1.3)*(.5 if ins else 1)
    sc.view_settings.exposure=.4 if n>.5 and not ins else .15 if ins else 0
    dd=f['dd'];lo=np.array([.80,.94,1.]);hi=np.array([.22,.62,.98]);lo=lo*(1-dd)+np.array([1.,.72,.5])*dd;hi=hi*(1-dd)+np.array([.42,.34,.62])*dd;lo=lo*(1-n)+np.array([.25,.16,.42])*n;hi=hi*(1-n)+np.array([.03,.04,.16])*n
    ws=(*lin(lo),*lin(hi),(1.0 if n<.5 else 6.0)*(1.15 if ins else 1))
    global LW
    if LW is None or max(abs(a-b) for a,b in zip(ws,LW))>.004:LW=ws;skm.inputs[6].default_value=(*ws[:3],1);skm.inputs[7].default_value=(*ws[3:6],1);bg.inputs[1].default_value=1;bg2.inputs[1].default_value=ws[6]
    global LFOG
    if LFOG!=f['fog']:
        LFOG=f['fog']
        for e in FOG:e.inputs[0].default_value=(*f['fog'],1)
    for o,p in zip(PL,f['pl']):o.location=C4@Vector(p[:3]);o.data.energy=p[3]*34;o.hide_render=p[3]<.01
    if SEA:SEA.outputs[0].default_value=f['t']*.35
    M=f['mat'];v=f['vis']
    for o,i,s in OBJ:
        if not v[i]:o.matrix_world=HIDE;continue
        m=M[i]
        if s in('open','closed','pu'):
            sy=math.sqrt(m[1]**2+m[5]**2+m[9]**2)/max(1e-6,math.sqrt(m[2]**2+m[6]**2+m[10]**2));shut=EYE.get(i,sy)<.2 if s=='pu' else sy<.2
            if (s=='closed')!=shut:o.matrix_world=HIDE;continue
            if s=='closed':m=m.copy();m[[1,5,9]]/=sy
        o.matrix_world=C4@Matrix(((*m[0:4],),(*m[4:8],),(*m[8:12],),(0,0,0,1)))
        if s=='col' and i in f['col'] and LC.get(i)!=f['col'][i]:
            LC[i]=f['col'][i]
            for q in o.data.materials[0].node_tree.nodes:
                if q.type=='BSDF_PRINCIPLED':q.inputs['Base Color'].default_value=(*f['col'][i],1)
                if q.type=='EMISSION' and q not in FOG:q.inputs[0].default_value=(*f['col'][i],1)
EYE={};LFOG=LW=None;LC={}
sy=lambda m:math.sqrt(m[1]**2+m[5]**2+m[9]**2)/max(1e-6,math.sqrt(m[2]**2+m[6]**2+m[10]**2))
eyej={n['joint'].replace('/eyes','/pu'):n['id'] for n in ND if '/eyes' in n.get('joint','')};pu2eye={n['id']:eyej[n['joint']] for n in ND if '/pu' in n.get('joint','')}
for k in FR:
    f=ST[k];EYE={p:sy(f['mat'][e]) for p,e in pu2eye.items()};t1=time.time();setup(f);r.filepath=f'{OUT}/_{k:04d}.png';bpy.ops.render.render(write_still=True);os.rename(r.filepath,f'{OUT}/{k:04d}.png');print(k,round(time.time()-t1,2),'s',flush=True)
