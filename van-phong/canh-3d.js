// Cảnh 3D: tầng thượng toà tháp giữa thành phố lúc chạng vạng.
// Nhận danh sách phòng R, người P và các hàm giao diện từ index.html qua window.VP.
{
const {R,P,$,ui}=window.VP,T=THREE;
let ren;
try{ren=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch(e){}
if(!ren){const d=document.createElement('div');d.id='err';d.textContent='Máy này chưa bật được hình 3D. Danh sách phòng và các bạn vẫn dùng được.';$('stage').append(d);$('tools').style.display='none'}
else{
document.body.classList.add('co3d');
T.ColorManagement.legacyMode=false;
const stage=$('stage'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=Math.min(innerWidth,innerHeight)<600;
ren.setPixelRatio(Math.min(devicePixelRatio,phone?1.5:1.75));ren.outputEncoding=T.sRGBEncoding;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.12;
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;stage.prepend(ren.domElement);
const FOG=0x2b4590,sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,1,900),ctl=new T.OrbitControls(cam,ren.domElement);
sc.fog=new T.Fog(FOG,70,330);
ctl.maxPolarAngle=1.42;ctl.minDistance=11;ctl.maxDistance=230;ctl.enableDamping=!calm;ctl.dampingFactor=.09;

// ---- công cụ vẽ
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const paint=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const sky=paint(8,512,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);[[0,'#081440'],[.28,'#17308a'],[.42,'#4a63b8'],[.475,'#e79a5c'],[.5,'#ffd58a'],[.515,'#2b4590'],[1,'#1a2c66']].forEach(a=>l.addColorStop(...a));g.fillStyle=l;g.fillRect(0,0,w,h)});
{const dome=new T.Mesh(new T.SphereGeometry(700,24,32),new T.MeshBasicMaterial({map:sky,side:T.BackSide,fog:false,toneMapped:false,depthWrite:false}));dome.renderOrder=-1;sc.add(dome);
 const es=new T.Scene(),dome2=paint(8,256,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);[[0,'#b9ccff'],[.35,'#e9efff'],[.5,'#ffe3b0'],[.56,'#8a93c0'],[1,'#5a6cb0']].forEach(a=>l.addColorStop(...a));g.fillStyle=l;g.fillRect(0,0,w,h)});es.add(new T.Mesh(new T.SphereGeometry(50,24,24),new T.MeshBasicMaterial({map:dome2,side:T.BackSide})));
 for(const [x,y,z,s,k] of[[0,30,0,26,3.2],[-30,14,18,14,4],[28,10,-20,12,2]]){const m=new T.Mesh(new T.PlaneGeometry(s,s),new T.MeshBasicMaterial({color:new T.Color(k,k*.95,k*.85),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)}
 const pm=new T.PMREMGenerator(ren);sc.environment=pm.fromScene(es,.03).texture;pm.dispose()}
sc.add(new T.HemisphereLight(0xe6edff,0xb59a6a,.38));
const sun=new T.DirectionalLight(0xffdfae,1.25);sun.position.set(-20,34,20);sun.castShadow=true;sun.shadow.mapSize.set(phone?2048:4096,phone?2048:4096);Object.assign(sun.shadow.camera,{left:-31,right:31,top:27,bottom:-27,far:100});sun.shadow.bias=-.0005;sun.shadow.normalBias=.04;sc.add(sun);

const mats={},std=o=>new T.MeshStandardMaterial({roughness:.6,envMapIntensity:.55,...o});
const M=c=>c.isMaterial?c:mats[c]||(mats[c]=std({color:c}));
const glow=(c,k=1)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k)});
const GOLD=std({color:0xffc22e,metalness:.72,roughness:.26,envMapIntensity:1.15,emissive:0x5a3600,emissiveIntensity:.5}),NAVY=std({color:0x16307c,roughness:.38,metalness:.25,envMapIntensity:.8}),
 GLASS=new T.MeshStandardMaterial({color:0x9fc3ff,transparent:true,opacity:.2,roughness:.04,metalness:.1,envMapIntensity:1.6,depthWrite:false}),
 LED=glow(0xffe08a,1.5),BLUE=glow(0x5aa2ff,1.35),GREEN=new T.MeshBasicMaterial({color:0x19d463,toneMapped:false});
const G={b:new T.BoxGeometry(1,1,1),s:new T.SphereGeometry(1,24,16),h:new T.SphereGeometry(1,24,14,0,6.2832,0,1.75),c:new T.CylinderGeometry(1,1,1,28),t:new T.CylinderGeometry(.62,1,1,24),k:new T.ConeGeometry(1,1,10),p:new T.ConeGeometry(1,1,4)};
const put=(g,c,w,h,d,x,y,z,to)=>{const m=new T.Mesh(G[g],M(c));m.scale.set(w,h,d);m.position.set(x,y,z);const s=!(m.material.transparent||m.material.isMeshBasicMaterial);m.castShadow=s;m.receiveShadow=s;to.add(m);return m};
const round=(w,d,r)=>{const s=new T.Shape(),x=w/2,y=d/2;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,-1.5708,0);s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,1.5708);s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,1.5708,3.1416);s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,3.1416,4.7124);return s};
const slabs={};
// tấm bo góc nằm ngang, mặt trên ở cao độ y
const slab=(c,w,h,d,r,x,y,z,to)=>{const k=[w,h,d,r].join(),g=slabs[k]||(slabs[k]=new T.ExtrudeGeometry(round(w,d,r),{depth:h,bevelEnabled:false,curveSegments:8}).rotateX(-1.5708).translate(0,-h,0));const m=new T.Mesh(g,M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;to.add(m);return m};
const sheet=(tex,w,h,x,y,z,to,k=1)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,color:new T.Color(k,k,k)}));m.position.set(x,y,z);to.add(m);return m};
const spot=paint(128,128,g=>{const l=g.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,'rgba(255,255,255,1)');l.addColorStop(.45,'rgba(255,255,255,.35)');l.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=l;g.fillRect(0,0,128,128)});
const pool=(c,w,d,x,y,z,o,to)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d).rotateX(-1.5708),new T.MeshBasicMaterial({map:spot,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));m.position.set(x,y,z);to.add(m);return m};

// ---- thành phố bên dưới
const GY=-72,CELL=19,movers=[];
const facade=(lit,base)=>paint(128,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let y=0;y<16;y++)for(let x=0;x<8;x++){const r=rnd();g.fillStyle=r<lit?['#ffd36b','#ffe9b0','#ffbf45'][x*y%3]:r<lit+.2?'#2b4797':'#1c317a';g.fillRect(x*16+3,y*16+4,10,9)}},true);
{const road=paint(256,256,(g,w)=>{g.fillStyle='#0d1a48';g.fillRect(0,0,w,w);g.fillStyle='#1b2c69';g.fillRect(34,34,w-68,w-68);g.fillStyle='#ffcf6b';for(let i=0;i<8;i++){g.fillRect(i*32+12,26,5,5);g.fillRect(26,i*32+12,5,5)}g.fillStyle='#4b62ab';for(let i=0;i<16;i++){g.fillRect(i*16+4,0,8,2);g.fillRect(0,i*16+4,2,8)}},true);
 road.repeat.set(50,50);const m=new T.Mesh(new T.PlaneGeometry(50*CELL,50*CELL).rotateX(-1.5708),new T.MeshBasicMaterial({map:road}));m.position.y=GY;sc.add(m);
 const kinds=[[12,30,12],[11,42,11],[13,22,13],[9,54,9],[13,36,10],[10,48,12]],spots=[];
 for(let i=-15;i<15;i++)for(let j=-15;j<15;j++){const x=(i+.5)*CELL,z=(j+.5)*CELL;if(Math.abs(x)<28&&Math.abs(z)<22||Math.hypot(x,z)>290||rnd()<.07)continue;spots.push([x,z])}
 const per=kinds.map(()=>[]);spots.forEach(s=>per[rnd()*kinds.length|0].push(s));
 const roof=new T.MeshBasicMaterial({color:0x223a86}),capM=new T.MeshBasicMaterial({color:0x2f4b9e}),o=new T.Object3D(),cc=new T.Color();
 kinds.forEach(([w,h,d],k)=>{const g=new T.BoxGeometry(w,h,d),uv=g.attributes.uv;for(let i=0;i<uv.count;i++){const side=i<8||i>15;if(side)uv.setXY(i,uv.getX(i)*Math.round(w/6),uv.getY(i)*h/26)}
  const tex=facade(.09+k*.02,'#152766'),wall=new T.MeshBasicMaterial({map:tex,color:0x9aa4c8}),im=new T.InstancedMesh(g,[wall,wall,roof,roof,wall,wall],per[k].length),cap=new T.InstancedMesh(G.b,capM,per[k].length);
  per[k].forEach(([x,z],i)=>{const s=.7+rnd()*.42;o.position.set(x,GY+h*s/2,z);o.scale.set(1,s,1);o.updateMatrix();im.setMatrixAt(i,o.matrix);cc.setHSL(.62,.12,.68+rnd()*.3);im.setColorAt(i,cc);o.position.set(x+(rnd()-.5)*3,GY+h*s+1,z+(rnd()-.5)*3);o.scale.set(w*.4,2,d*.4);o.updateMatrix();cap.setMatrixAt(i,o.matrix)});sc.add(im,cap)});
 // xe chạy trên phố
 const n=phone?160:340,pos=new Float32Array(n*3),col=new Float32Array(n*3),car=[];
 for(let i=0;i<n;i++){const dir=rnd()<.5?1:-1;car.push({ax:rnd()<.5,lane:((rnd()*22|0)-11)*CELL+dir*1,p:rnd()*400-200,v:dir*(7+rnd()*9)});cc.set(dir>0?0xfff0c0:0xff7a5c);cc.toArray(col,i*3)}
 const cg=new T.BufferGeometry();cg.setAttribute('position',new T.BufferAttribute(pos,3));cg.setAttribute('color',new T.BufferAttribute(col,3));
 const pts=new T.Points(cg,new T.PointsMaterial({size:2.6,map:spot,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));pts.frustumCulled=false;sc.add(pts);
 const run=dt=>{car.forEach((c,i)=>{c.p+=c.v*dt;if(c.p>200)c.p-=400;if(c.p<-200)c.p+=400;pos[i*3]=c.ax?c.p:c.lane;pos[i*3+1]=GY+.8;pos[i*3+2]=c.ax?c.lane:c.p});cg.attributes.position.needsUpdate=true};run(0);movers.push(run)}

// ---- thân tháp và mặt sàn
const FW=43,FD=33;
{const tex=facade(.3,'#142a6b');tex.repeat.set(7,3);const side=tex.clone();side.repeat.set(5,3);side.needsUpdate=true;
 const f=new T.MeshBasicMaterial({map:tex}),s=new T.MeshBasicMaterial({map:side}),t=new T.Mesh(new T.BoxGeometry(FW-4,70,FD-4),[s,s,NAVY,NAVY,f,f]);t.position.y=-37;sc.add(t);
 for(let i=0;i<8;i++)for(const a of[-1,1])put('b',GOLD,.35,70,.5,-17.5+i*5,-37,a*(FD/2-1.9),sc);
 for(let i=0;i<6;i++)for(const a of[-1,1])put('b',GOLD,.5,70,.35,a*(FW/2-1.9),-37,-12.5+i*5,sc);
 slab(NAVY,FW,1.5,FD,3,0,-.35,0,sc);slab(GOLD,FW+.35,.3,FD+.35,3.1,0,-.5,0,sc);slab(LED,FW+.1,.12,FD+.1,3,0,-1.2,0,sc).castShadow=false;
 const marble=paint(512,512,(g,w)=>{g.fillStyle='#f3f1ec';g.fillRect(0,0,w,w);for(let i=0;i<26;i++){g.strokeStyle=`rgba(120,130,160,${.05+rnd()*.1})`;g.lineWidth=.6+rnd()*2;g.beginPath();let x=rnd()*w,y=rnd()*w;g.moveTo(x,y);for(let j=0;j<5;j++){x+=(rnd()-.3)*110;y+=(rnd()-.4)*90;g.lineTo(x,y)}g.stroke()}g.strokeStyle='#d9b45a';g.lineWidth=3;g.strokeRect(0,0,w,w)},true);
 marble.repeat.set(1/4,1/4);const fl=new T.Mesh(new T.ShapeGeometry(round(FW-.5,FD-.5,2.8),10).rotateX(-1.5708),std({map:marble,color:0xe4e6ee,roughness:.2,envMapIntensity:.45}));fl.receiveShadow=true;sc.add(fl);
 slab(NAVY,FW-.5,.34,FD-.5,2.8,0,-.01,0,sc);
 // lan can kính viền vàng
 const rail=(w,d,x,z)=>{put('b',GLASS,w,1.1,d,x,.6,z,sc);put('b',GOLD,w+.06,.09,d+.06,x,1.18,z,sc)};
 for(const a of[-1,1]){rail(FW-6.4,.08,0,a*(FD/2-.5));rail(.08,FD-6.4,a*(FW/2-.5),0);for(const b of[-1,1]){const c=new T.Mesh(new T.TorusGeometry(2.7,.05,8,16,1.5708),GOLD);c.rotation.x=-1.5708;c.rotation.z=b>0?(a>0?-1.5708:0):0;const px=b*(FW/2-3.2),pz=a*(FD/2-3.2);c.rotation.set(1.5708,0,b>0?(a>0?0:-1.5708):(a>0?1.5708:3.1416));c.position.set(px,1.18,pz);sc.add(c)}}}

// ---- biển tên phía sau toà nhà
const sign=()=>{const t=paint(2048,256,(g,w,h)=>{g.font='800 178px "Be Vietnam Pro",sans-serif';g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ffb52e';g.shadowBlur=36;g.fillStyle='#ffd45e';g.fillText('CÔNG TY MỘT NGƯỜI',w/2,h/2+8,w-90);g.shadowBlur=0;g.fillStyle='#fff3c9';g.fillText('CÔNG TY MỘT NGƯỜI',w/2,h/2+8,w-90)});
 const m=new T.Mesh(new T.PlaneGeometry(28,3.5),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.position.set(0,phone?9.4:8.1,-15.1);sc.add(m);dirty=true};
for(const x of[-12.6,-4.2,4.2,12.6])put('b',GOLD,.16,6.6,.16,x,3.3,-15.4,sc);put('b',GOLD,27,.14,.16,0,6.5,-15.4,sc);put('b',LED,27,.05,.05,0,6.62,-15.28,sc);

// ---- người
const B=0x1e3a8a,Y=0xfacc15,W=0xffffff,D=0x142a68,WD=0xc98f55;
const shirts=[Y,0x5b8bff,W,0x9cc0ff,0xffe08a],hairs=[0x2a2230,0x4a2f27,0x1d1b26,0x6a4030];
let k=0;
const person=(o,x,z,to)=>{const g=new T.Group(),i=k++;g.position.set(x,0,z);to.add(g);o.g=g;o.i=i;g.userData.o=o;
 slab(o.boss?0x3b2418:WD,2.5,.13,1.2,.22,0,1.2,.75,g);slab(GOLD,2.54,.04,1.24,.23,0,1.08,.75,g);
 put('b',o.boss?NAVY:W,2.1,.74,.08,0,.7,1.18,g);o.led=put('b',BLUE,2,.06,.03,0,.42,1.235,g);
 for(const a of[-1,1]){put('b',GOLD,.08,1.05,.08,a*1.08,.54,.32,g);put('b',GOLD,.08,1.05,.08,a*1.08,.54,1.18,g)}
 o.pad=pool(0x2bff7d,5,5,0,.2,.2,.75,g);const ring=new T.Mesh(new T.RingGeometry(1.72,1.86,56).rotateX(-1.5708),GREEN);ring.position.y=.19;o.pad.add(ring);ring.position.set(0,.01,0);o.pad.visible=false;
 const lid=o.lid=new T.Group();lid.position.set(0,1.23,.62);g.add(lid);put('b',D,.84,.52,.05,0,.26,0,lid);put('s',GOLD,.06,.06,.02,0,.28,.03,lid);o.scr=put('b',glow(0x9dffc4,1.1),.74,.42,.02,0,.27,-.035,lid);o.scr.visible=false;lid.rotation.x=-.18;put('b',0xc3d0f2,.84,.04,.52,0,1.23,.38,g);
 const st=o.seat=new T.Group();g.add(st);
 slab(o.boss?0x3b2418:NAVY,1,.16,.95,.25,0,.72,-.3,st);const bk=slab(o.boss?0x3b2418:NAVY,1,.16,1.25,.3,0,1.1,-.72,st);bk.rotation.x=1.5708;bk.position.z=-.8;put('c',GOLD,.07,.5,.07,0,.35,-.3,st);put('c',GOLD,.42,.05,.42,0,.12,-.3,st);
 const b=new T.Group();st.add(b);o.body=b;const ar=o.arms=new T.Group();ar.position.set(0,1.55,-.05);b.add(ar);
 const toy=o.toy=new T.Group();ar.add(toy);put('b',D,.64,.38,.07,0,-.3,.6,toy).rotation.x=-.5;const face=put('b',glow(i%2?0xffd54a:0xff8ac4,1.05),.56,.3,.02,0,-.265,.575,toy);face.rotation.x=-.5;toy.visible=false;
 const cup=o.cup=new T.Group();g.add(cup);put('c',0xf97316,.13,.34,.13,-.85,1.38,.6,cup);put('c',W,.025,.3,.025,-.82,1.64,.6,cup);cup.visible=false;
 const sh=o.boss?D:shirts[i%5],hr=hairs[i%4],sk=i%3?0xf6cfae:0xeebb95;
 put('t',sh,.46,1.05,.4,0,1.2,-.15,b);for(const a of[-1,1]){const m=put('c',sh,.13,.62,.13,a*.46,-.23,.17,ar);m.rotation.x=-1.05;put('s',sh,.15,.15,.15,a*.45,-.06,-.05,ar);put('s',sk,.13,.13,.13,a*.44,-.35,.49,ar)}
 put('s',sk,.5,.5,.48,0,2.12,-.08,b);const hh=put('h',hr,.55,.55,.54,0,2.17,-.13,b);hh.rotation.x=-.42;
 for(const a of[-1,1]){put('s',0x26203a,.055,.075,.04,a*.17,2.1,.39,b);put('s',W,.018,.022,.02,a*.17+.02,2.13,.425,b);put('s',0xf2a08e,.075,.045,.03,a*.29,1.98,.345,b)}
 if(!o.boss){const v=i%4;if(v==0)put('s',hr,.26,.26,.26,0,2.74,-.28,b);if(v==1)put('s',hr,.2,.55,.2,0,1.9,-.68,b);if(v==2)for(const a of[-1,1])put('s',hr,.17,.46,.22,a*.47,1.9,-.2,b);if(v==3)put('s',hr,.52,.62,.24,0,1.8,-.44,b)}
 else put('b',GOLD,.12,.5,.04,0,1.42,.21,b)};
const plant=(x,z,to,s=1)=>{const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);to.add(g);put('t',W,.4,.6,.4,0,.3,0,g);put('c',GOLD,.41,.05,.41,0,.06,0,g);for(let i=0;i<7;i++){const a=i*.9,m=put('s',i%2?0x2f9e5b:0x3dbb6d,.17,.62,.09,Math.cos(a)*.24,1.02+i%3*.12,Math.sin(a)*.24,g);m.rotation.z=-Math.cos(a)*.55;m.rotation.x=Math.sin(a)*.55}};
const tree=(x,z,to)=>{put('c',W,.75,.55,.75,x,.28,z,to);put('c',GOLD,.79,.07,.79,x,.46,z,to);put('c',0x3a2a20,.66,.02,.66,x,.57,z,to);put('c',0x6b4a32,.09,1.5,.09,x,1.2,z,to);[[0,2.3,0,.8],[.45,2,.2,.55],[-.42,2.05,-.2,.58],[.05,2.85,.05,.55]].forEach((a,i)=>put('s',i%2?0x3dbb6d:0x2a9355,a[3],a[3]*.9,a[3],x+a[0],a[1],z+a[2],to));pool(0xffd98a,3.4,3.4,x,.03,z,.3,to)};
const seats={1:[[0,.7]],2:[[-2.1,.7],[2.1,.7]],4:[[-2.4,-1],[2.4,-1],[-2.4,2.15],[2.4,2.15]],5:[[-3.3,-1],[0,-1],[3.3,-1],[-1.8,2.15],[1.8,2.15]]};

// ---- màn hình trong phòng
const panel=(g,w,h)=>{const l=g.createLinearGradient(0,0,w,h);l.addColorStop(0,'#0c1c55');l.addColorStop(1,'#2a56c8');g.fillStyle=l;g.fillRect(0,0,w,h)};
const scrIdea=paint(512,256,(g,w,h)=>{panel(g,w,h);g.fillStyle='#facc15';g.beginPath();g.arc(95,112,44,0,7);g.fill();g.fillRect(77,150,36,30);g.fillStyle='#fff';[300,240,280,190].forEach((l,i)=>g.fillRect(180,60+i*38,l,14))});
const scrPlay=paint(512,256,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#ff9d5c');l.addColorStop(.6,'#ffd58a');l.addColorStop(1,'#3558b8');g.fillStyle=l;g.fillRect(0,0,w,h);g.fillStyle='#1b2f78';g.beginPath();g.moveTo(0,200);[60,150,230,310,400,512].forEach((x,i)=>g.lineTo(x,i%2?178:140));g.lineTo(w,h);g.lineTo(0,h);g.fill();g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(256,118,46,0,7);g.fill();g.fillStyle='#1e3a8a';g.beginPath();g.moveTo(242,92);g.lineTo(284,118);g.lineTo(242,144);g.fill();g.fillStyle='#fff';g.fillRect(30,226,452,8);g.fillStyle='#facc15';g.fillRect(30,226,190,8)});
const scrData=paint(512,256,(g,w,h)=>{panel(g,w,h);[60,95,80,130,150,185].forEach((v,i)=>{g.fillStyle=i==5?'#facc15':'#7fb0ff';g.fillRect(34+i*38,220-v,24,v)});g.strokeStyle='#4ade80';g.lineWidth=8;g.beginPath();[[290,190],[335,160],[375,170],[425,110],[480,60]].forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.stroke();g.fillStyle='#fff';g.fillRect(290,215,190,5)});
const scrPhone=[['#ff8ac4','#7c4dff'],['#ffd54a','#ff8a3c'],['#5ad1ff','#2456d6']].map(c=>paint(128,224,(g,w,h)=>{const l=g.createLinearGradient(0,0,w,h);l.addColorStop(0,c[0]);l.addColorStop(1,c[1]);g.fillStyle=l;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.92)';g.beginPath();g.moveTo(48,84);g.lineTo(88,110);g.lineTo(48,136);g.fill();g.fillRect(12,184,70,8);g.fillRect(12,200,48,8);for(let i=0;i<3;i++){g.beginPath();g.arc(110,130+i*28,8,0,7);g.fill()}}));
const screen=(tex,w,h,x,y,z,g)=>{put('b',D,w+.18,h+.18,.12,x,y,z,g);sheet(tex,w,h,x,y,z+.07,g,1.15)};
let house;
const wallArt=[
 g=>{screen(scrIdea,3.7,1.85,2,2.5,-3.72,g);for(let i=0;i<4;i++){put('b',WD,3.6,.09,.5,-2.9,.55+i*.86,-3.5,g);for(let j=0;j<9;j++)put('b',[Y,0x3f6fe0,W,0xff9b54][(i*2+j)%4],.24,.5+(i+j)%3*.07,.34,-4.4+j*.375,.88+i*.86,-3.5,g)}put('b',GOLD,.08,3.5,.5,-4.72,1.75,-3.5,g);put('b',GOLD,.08,3.5,.5,-1.08,1.75,-3.5,g)},
 g=>{screen(scrPlay,5.4,2.7,0,2.55,-3.72,g);for(const a of[-1,1]){put('b',GOLD,.05,2.6,.05,a*4.1,1.3,-3.3,g);put('b',LED,.8,.6,.12,a*4.1,2.75,-3.25,g)}},
 g=>{scrPhone.forEach((t,i)=>screen(t,1.45,2.6,-2.6+i*2.6,2.45,-3.72,g))},
 g=>{const s=0xf3c21b;slab(s,4,.5,1.5,.35,-2.5,.75,-2.6,g);const b=slab(s,4,.4,1.3,.35,-2.5,1.1,-3.1,g);b.rotation.x=1.5708;b.position.set(-2.5,1.1,-3.25);for(const a of[-1,1])slab(s,.5,.95,1.5,.2,-2.5+a*1.95,1.05,-2.6,g);put('c',GOLD,.7,.06,.7,1.2,.72,-2.5,g);put('c',GOLD,.08,.7,.08,1.2,.36,-2.5,g);put('c',W,.13,.2,.13,1.2,.85,-2.5,g);put('c',NAVY,1,.05,1,1.2,.16,-2.5,g)},
 g=>{put('c',NAVY,1.15,.6,1.15,0,.3,-2.95,g);put('c',GOLD,1.18,.08,1.18,0,.62,-2.95,g);put('c',LED,1.05,.02,1.05,0,.68,-2.95,g);house=new T.Group();house.position.set(0,.7,-2.95);g.add(house);put('b',W,1.1,.6,.8,0,.35,0,house);put('b',W,.6,.5,.7,-.15,.9,0,house);put('b',GOLD,1.25,.07,.95,0,.68,0,house);put('b',GOLD,.75,.07,.85,-.15,1.18,0,house);put('b',LED,.8,.28,.02,.05,.38,.41,house);put('b',LED,.4,.24,.02,-.15,.92,.36,house)},
 g=>{screen(scrData,4.4,2.2,-.6,2.25,-3.72,g);for(let c=0;c<3;c++)for(let i=0;i<3+c*2;i++)put('c',GOLD,.34,.11,.34,2.9+c*.72,.12+i*.125,-3,g)}];

// ---- phòng
const oak=paint(512,512,(g,w)=>{for(let i=0;i<8;i++){g.fillStyle=['#e3c497','#dbb986','#e8cda3','#d6b27d'][i%4];g.fillRect(0,i*64,w,64);g.fillStyle='rgba(110,70,30,.35)';g.fillRect(0,i*64,w,2);g.fillRect((i*197)%w,i*64,2,64);for(let j=0;j<6;j++){g.fillStyle='rgba(120,80,40,.08)';g.fillRect(0,i*64+rnd()*60,w,1.5)}}},true);oak.repeat.set(2.4,1.8);
const OAK=std({map:oak,roughness:.42,envMapIntensity:.4}),RUG=std({color:0x1f3f9c,roughness:.95,envMapIntensity:.15});
const tags=[],tag=(t,c,v,o)=>{const e=document.createElement('div');e.className='tag '+c;e.textContent=t;$('tags').append(e);tags.push({e,v,o});return e};
let halo,tick;
R.forEach((r,i)=>{const g=r.g=new T.Group();sc.add(g);g.position.set(r.x*12.3,0,r.z*9.3);r.c=g.position;
 if(r.mid){[[7.3,3.15,.1,W],[7.05,2.95,.17,GOLD],[6.95,2.85,.2,RUG]].forEach(a=>put('c',a[3],a[0],a[2],a[1],0,a[2]/2,0,g));pool(0xffe2a0,15,8,0,.23,0,.35,g);
  const u=new T.Group();u.position.y=.2;g.add(u);person(r.p[1],-3.2,-.3,u);person(r.p[0],3.2,-.3,u);
  put('t',NAVY,.75,.5,.75,0,.25,-.5,u);put('c',GOLD,.5,.06,.5,0,.52,-.5,u);const cone=new T.Mesh(new T.CylinderGeometry(1.05,.4,2.1,28,1,true),new T.MeshBasicMaterial({color:0xffd76b,transparent:true,opacity:.16,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}));cone.position.set(0,1.6,-.5);u.add(cone);
  halo=new T.Group();halo.position.set(0,3.05,-.5);u.add(halo);for(const [q,a,b]of[[1.2,.07,0],[1.42,.035,.9]]){const m=new T.Mesh(new T.TorusGeometry(q,a,10,56),GOLD);m.rotation.set(1.5708+b,b*.4,0);halo.add(m)}
  tick=new T.Group();tick.position.set(0,3.05,-.5);u.add(tick);const a=put('b',GREEN,.22,.6,.12,-.36,-.12,0,tick),b=put('b',GREEN,.22,1.15,.12,.14,.06,0,tick);a.rotation.z=.75;b.rotation.z=-.62;
  plant(-6,.2,g);plant(6,.2,g)}
 else{const back=r.z<0,h=back?4.3:3.7;slab(OAK,11.2,.1,8.2,.2,0,.1,0,g);slab(GOLD,8.9,.04,5.7,.5,0,.14,.75,g);slab(RUG,8.65,.05,5.45,.42,0,.16,.75,g);pool(0xffe6b4,12,9,0,.18,0,.28,g);
  put('b',NAVY,11.2,h,.22,0,h/2,-4,g);for(let q=0;q<27;q++)put('b',0x2a4fb8,.1,h-.35,.05,-5.2+q*.4,h/2+.1,-3.88,g).castShadow=false;for(let q=0;q<4;q++)for(const a of[-1,1])if(back)put('b',GOLD,.07,h-.3,.06,a*(5.4-q*.22),h/2,-3.87,g);
  put('b',GOLD,11.35,.12,.36,0,h+.05,-4,g);put('b',LED,10.9,.06,.05,0,h-.12,-3.86,g);put('b',LED,10.9,.05,.05,0,.16,-3.86,g);
  for(const a of[-1,1]){put('b',GLASS,.09,2,8,a*5.55,1.05,0,g);put('b',GOLD,.13,.09,8.05,a*5.55,2.08,0,g);put('b',GOLD,.16,2.1,.16,a*5.55,1.05,4,g)}
  seats[r.p.length].forEach((s,j)=>person(r.p[j],s[0],s[1],g));wallArt[i](g);plant(4.85,-3.2,g);if(i!=0&&i!=1)plant(-4.95,3.4,g,.8)}
 r.t=tag(r.s,'room',r.mid?new T.Vector3(9.4,.5,.3):new T.Vector3(r.c.x,r.z<0?5:4.4,r.c.z-4),null)});
P.forEach(o=>{const v=new T.Vector3();o.g.getWorldPosition(v);v.y+=2.98;o.v=v;o.t=tag(o.n,o.boss?'boss':'',v,o)});
for(const a of[-1,1])for(const z of[-12.5,-4.5,4.5,12.5])tree(a*20,z,sc);

// ---- đường đi của một bài
const way=new T.CatmullRomCurve3([[-12.3,-4.35],[-4,-4.3],[4,-4.3],[12.3,-4.35],[18.4,0],[12.3,4.35],[4,4.1],[-4,4.1],[-12.3,4.35],[-18.4,0]].map(a=>new T.Vector3(a[0],.42,a[1])),true,'catmullrom',.5);
{const g=new T.TubeGeometry(way,200,.08,6,true),m=new T.Mesh(g,BLUE);m.position.y=-.38;sc.add(m);const w=new T.Mesh(new T.TubeGeometry(way,200,.42,4,true),new T.MeshBasicMaterial({color:0x3f86ff,transparent:true,opacity:.22,depthWrite:false}));w.scale.y=.02;w.position.y=.02;sc.add(w)}
const boxes=[0,1,2,3,4,5].map(()=>{const g=new T.Group();sc.add(g);slab(Y,.7,.5,.7,.12,0,.28,0,g);put('b',W,.16,.52,.72,0,.03,0,g);pool(0xffd257,2.4,2.4,0,-.36,0,.6,g);g.traverse(m=>m.castShadow=false);return g});
const lay=t=>boxes.forEach((b,i)=>{const u=(t+i/boxes.length)%1;b.position.copy(way.getPointAt(u));const d=way.getTangentAt(u);b.rotation.y=Math.atan2(d.x,d.z)});

// ---- khinh khí cầu bay quanh tháp
{const a=new T.Group();sc.add(a);put('s',W,5.6,1.75,1.75,0,0,0,a);put('s',GOLD,5.62,.5,1.8,0,0,0,a);put('s',NAVY,1.5,1.35,1.35,4.25,0,0,a);put('b',NAVY,2.2,.6,.8,.3,-1.95,0,a);put('b',LED,1.8,.2,.82,.3,-1.9,0,a);for(const s of[-1,1]){put('b',NAVY,1.5,1.4,.14,-4.8,s*1.1,0,a);put('b',NAVY,1.5,.14,1.4,-4.8,0,s*1.1,a)}
 a.traverse(m=>m.castShadow=m.receiveShadow=false);let q=2.45;const run=dt=>{q+=dt*.035;a.position.set(Math.cos(q)*40,-9+Math.sin(q*3)*1.2,Math.sin(q)*36);a.rotation.y=-q-1.5708};run(0);movers.push(run)}

// ---- tư thế và trạng thái
let mode='none',t=.04,amb=0,play=false,fly=null,last=0,tour=null,dirty=true,sel=null;lay(t);
const pose=o=>{const on=mode!='none'&&!o.boss,w=on&&o.st=='lam',c=on&&!w;o.pad.visible=o.scr.visible=w;o.led.material=w?GREEN:BLUE;o.toy.visible=o.cup.visible=c;
 o.lid.rotation.x=c?-1.5:-.18;o.seat.rotation.y=c?(o.i%2?-.75:.75):0;o.seat.position.set(c?(o.i%2?-.35:.35):0,0,c?-.35:0);
 o.body.rotation.x=c?-.13:0;o.arms.rotation.x=c?-.3:0;o.body.position.y=0;o.body.rotation.z=0;o.t.classList.toggle('work',w)};
const move=now=>P.forEach((o,i)=>{if(mode=='none'||o.boss){if(play)o.body.position.y=Math.sin(now/420+i*1.7)*.035}
 else if(o.st=='lam'){o.arms.rotation.x=Math.sin(now/75+i)*.07;o.body.position.y=Math.sin(now/210+i)*.02}
 else{o.body.rotation.z=Math.sin(now/900+i*1.7)*.07;o.arms.rotation.x=-.3+Math.sin(now/600+i)*.04}});
ui.status=m=>{mode=m;P.forEach(pose);ren.shadowMap.needsUpdate=true;dirty=true};

// ---- máy quay
const home=()=>{const d=Math.max(64,22.8/(.268*cam.aspect)+13);return[new T.Vector3(.1,.74,.78).normalize().multiplyScalar(d),new T.Vector3(0,0,cam.aspect<1?0:-1)]};
const to=(p,q)=>{ctl.autoRotate=false;$('spin').setAttribute('aria-pressed','false');q=q.clone();p=p.clone().add(q);if(calm&&!tour){cam.position.copy(p);ctl.target.copy(q);ctl.update();dirty=true}else fly={a:cam.position.clone(),b:p,c:ctl.target.clone(),d:q,t:0,s:tour?1.8:.9}};
const near=(v,d)=>{const s=Math.max(1,1.15/cam.aspect);to(new T.Vector3(.18,.62,.78).normalize().multiplyScalar(d*s),v)};
ui.room=r=>{near(new T.Vector3(r.c.x,1,r.c.z),25)};
ui.sel=(o,go)=>{sel=o;P.forEach(p=>p.t.classList.toggle('on',p==o));dirty=true;if(o&&go)near(new T.Vector3(o.v.x,1.4,o.v.z),15)};
$('all').onclick=()=>{tour=null;ui.pick(null);to(...home())};
const spin=v=>{tour=null;if(v){const h=home(),l=h[0].length();if(cam.position.distanceTo(ctl.target)>l*.8)cam.position.sub(ctl.target).setLength(l*1.2).add(ctl.target)}ctl.autoRotate=v;ctl.autoRotateSpeed=.9;play=v;$('spin').setAttribute('aria-pressed',v);dirty=true};
$('spin').onclick=()=>spin(!ctl.autoRotate);
const film=v=>{document.body.classList.toggle('film',v);$('film').setAttribute('aria-pressed',v);$('film').textContent=v?'Thoát quay':'Quay video';size();if(v){const h=home();cam.position.copy(h[0]).add(h[1]);ctl.target.copy(h[1]);fly=null}spin(v);if(v&&cam.aspect<.9){spin(false);play=true;tour={i:0,t:2.5}}};
$('film').onclick=()=>film(!document.body.classList.contains('film'));
let hide=0;const wake=()=>{document.body.classList.remove('idle');clearTimeout(hide);hide=setTimeout(()=>document.body.classList.add('idle'),2500)};
for(const e of['pointermove','pointerdown','keydown'])addEventListener(e,wake);
addEventListener('keydown',e=>{if(e.key=='Escape'&&document.body.classList.contains('film'))film(false)});
const ray=new T.Raycaster(),pt=new T.Vector2();let dn=null;
ren.domElement.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY];fly=null;tour=null});
ren.domElement.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>6)return;const b=ren.domElement.getBoundingClientRect();pt.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(pt,cam);const h=ray.intersectObjects(P.map(o=>o.g),true).find(h=>h.object.visible&&!h.object.material.transparent);let m=h&&h.object;while(m&&!m.userData.o)m=m.parent;if(m)ui.pick(m.userData.o,false)});
ctl.addEventListener('change',()=>dirty=true);

// Nhãn: phòng trước, rồi bạn đang chọn, rồi người gần nhất; nhãn nào bị đè nhiều thì ẩn
const v=new T.Vector3();
const label=()=>{const w=stage.clientWidth,h=stage.clientHeight,d=cam.position.distanceTo(ctl.target),short=w/d<17,tiny=w/d<5.2,shown=[];
 for(const g of tags){v.copy(g.v).project(cam);g.x=(v.x+1)/2*w;g.y=(1-v.y)/2*h;g.z=v.z;const s=g.o&&short?g.o.s:g.o?g.o.n:null;
  if(s&&g.e.textContent!=s){g.e.textContent=s;g.w=0}if(!g.w){g.w=g.e.offsetWidth;g.h=g.e.offsetHeight}}
 const rank=g=>!g.o?0:g.o==sel?1:2;
 for(const g of[...tags].sort((a,b)=>rank(a)-rank(b)||a.z-b.z)){
  let ok=g.z<1&&g.x>-60&&g.x<w+60&&g.y>-10&&g.y<h+40&&!(tiny&&g.o&&g.o!=sel);
  if(ok)for(const q of shown){const ox=Math.min(g.x+g.w/2,q.x+q.w/2)-Math.max(g.x-g.w/2,q.x-q.w/2),oy=Math.min(g.y,q.y)-Math.max(g.y-g.h,q.y-q.h);if(ox>Math.min(g.w,q.w)*.22&&oy>g.h*.3){ok=false;break}}
  if(ok)shown.push(g);g.e.style.visibility=ok?'visible':'hidden';g.e.style.zIndex=Math.round((1-g.z)*1e5);
  g.e.style.transform=`translate(${g.x.toFixed(1)}px,${g.y.toFixed(1)}px) translate(-50%,-100%)`}};
let first=true;
const size=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;ren.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();if(first||(!sel&&!tour&&!ctl.autoRotate&&!fly&&cam.position.distanceTo(ctl.target)>45)){const a=home();cam.position.copy(a[0]).add(a[1]);ctl.target.copy(a[1]);ctl.update();first=false}dirty=true};
new ResizeObserver(size).observe(stage);size();ren.shadowMap.needsUpdate=true;

// Máy yếu thì tự giảm độ nét để vẫn mượt
let slow=0,seen=0,low=false;
const loop=now=>{requestAnimationFrame(loop);const raw=now-last,dt=Math.min(.05,raw/1000||0);last=now;
 if(!low&&++seen>60&&raw<400){slow+=raw>45?1:slow>0?-1:0;if(slow>40){low=true;ren.setPixelRatio(1);size()}}
 if(fly){fly.t=Math.min(1,fly.t+dt/fly.s);const e=1-(1-fly.t)**3;cam.position.lerpVectors(fly.a,fly.b,e);ctl.target.lerpVectors(fly.c,fly.d,e);if(fly.t==1)fly=null;dirty=true}
 if(tour&&(tour.t-=dt)<0){const r=R[[6,0,1,2,3,4,5][tour.i%8]];if(r)near(new T.Vector3(r.c.x,1,r.c.z),r.mid?27:24);else to(...home());tour.i++;tour.t=5}
 const gap=play||fly||dirty?0:40;
 if(!calm&&(play||now-amb>gap)){const s=Math.min(.1,(now-amb)/1000);amb=now;t=(t+s/(play?40:70))%1;lay(t);move(now);movers.forEach(f=>f(s));halo.rotation.y+=s*.8;tick.rotation.y=Math.sin(now/1400)*.6;if(house)house.rotation.y+=s*.4;dirty=true}
 ctl.update();if(dirty){dirty=false;ren.render(sc,cam);label()}};
requestAnimationFrame(loop);
const f=document.fonts;(f?Promise.all([f.load('800 100px "Be Vietnam Pro"','CÔNG TY'),f.ready]):Promise.resolve()).catch(()=>{}).then(()=>{sign();tags.forEach(g=>g.w=0);dirty=true});
}
window.VP.start();
}
