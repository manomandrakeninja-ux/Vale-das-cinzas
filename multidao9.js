// Muita gente na tela: quem está perto aparece inteiro em 3D; os outros viram figuras prontas, fotografadas do próprio modelo
// em seis lados e três poses. Todas saem em um desenho só, então cinquenta pessoas custam quase o mesmo que uma.
const Mul9=(()=>{
const CW=96,CH=120,NX=21,LADO=6,POSE=3,QP=LADO*POSE,LARG=2.08,ALT=2.6; // célula, colunas, lados, poses
let rt=null,NY=0,cap=0,malhaM=null,somb=null,cenaF=null,camF=null,mat=null,fila=[];const looks=new Map(),gente=new Map();
const vagasM=()=>{const n=Mundo.nq;return n>1?18:n?34:60};
function prepara(){const f=Mundo.fxi;NY=17;cap=Math.floor(NX*NY/QP);rt=new T.WebGLRenderTarget(NX*CW,NY*CH,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false});rt.texture.generateMipmaps=false;
 cenaF=new T.Scene();cenaF.add(new T.HemisphereLight('#fff','#a8967c',.8));const l=new T.DirectionalLight('#fff',.7);l.position.set(-3,6,5);cenaF.add(l);camF=new T.OrthographicCamera(-LARG/2,LARG/2,ALT/2,-ALT/2,.1,30);
 const g=new T.InstancedBufferGeometry(),q=new T.PlaneGeometry(1,1);g.index=q.index;g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);
 g.setAttribute('ip',new T.InstancedBufferAttribute(new Float32Array(80*4),4).setUsage(T.DynamicDrawUsage));g.setAttribute('ic',new T.InstancedBufferAttribute(new Float32Array(80*3),3).setUsage(T.DynamicDrawUsage));g.setAttribute('iu',new T.InstancedBufferAttribute(new Float32Array(80*2),2).setUsage(T.DynamicDrawUsage));
 mat=new T.ShaderMaterial({uniforms:{t:{value:rt.texture},nev:{value:new T.Color('#fff')},fx:{value:new T.Vector2(30,80)},cel:{value:new T.Vector2(1/NX,1/NY)}},
  vertexShader:`attribute vec4 ip;attribute vec2 iu;attribute vec3 ic;varying vec2 vu;varying vec3 vc;varying float vd;uniform vec2 cel;void main(){vu=(iu+uv)*cel;vc=ic;vec4 p=viewMatrix*vec4(ip.xyz,1.);p.xy+=position.xy*vec2(${LARG.toFixed(1)},${ALT.toFixed(1)}*ip.w);vd=-p.z;gl_Position=projectionMatrix*p;}`,
  fragmentShader:`uniform sampler2D t;uniform vec3 nev;uniform vec2 fx;varying vec2 vu;varying vec3 vc;varying float vd;void main(){vec4 c=texture2D(t,vu);if(c.a<.5)discard;gl_FragColor=vec4(mix(c.rgb/max(c.a,.01)*vc,nev,clamp((vd-fx.x)/(fx.y-fx.x),0.,1.)),1.);}`});
 malhaM=new T.Mesh(g,mat);malhaM.frustumCulled=false;malhaM.castShadow=false;f.cena.add(malhaM);
 const cs=new T.CircleGeometry(.42,10).rotateX(-Math.PI/2);somb=new T.InstancedMesh(cs,new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.28,depthWrite:false}),80);somb.frustumCulled=false;f.cena.add(somb);g.instanceCount=0;somb.count=0}
const chaveM=p=>JSON.stringify([p.cls,p.eq,p.ap]);
// pede a figura; enquanto não fica pronta, usa a de alguém da mesma classe
function pede(p,t,n){const k=chaveM(p);let L=looks.get(k);if(L){L.t=t;L.r=n;return L.ok?L:base(p.cls)||null}
 let i=-1;const us=new Set([...looks.values()].map(l=>l.i));for(let q=0;q<cap;q++)if(!us.has(q)){i=q;break}
 if(i<0){let v=null,vk='',mv=0;if(fila.length<3)for(const[kk,l]of looks){const q=t-l.t>4?1e3+t-l.t:l.r>n+4?l.r:0;if(q>mv){mv=q;v=l;vk=kk}}if(!v)return base(p.cls);looks.delete(vk);i=v.i}
 L={i,k,ok:0,t,r:n,cls:p.cls,p:{cls:p.cls,eq:p.eq,ap:p.ap},c:0};looks.set(k,L);fila.push(L);return base(p.cls)}
const base=c=>{let r=null;for(const l of looks.values())if(l.ok&&(l.cls===c||!r)){r=l;if(l.cls===c)break}return r};
const PSS=[['Idle',.3],['Run',.12],['Run',.5]];
// fotografa duas células por quadro, para não travar
function fotografa(ren){const L=fila[0];if(!L)return;if(looks.get(L.k)!==L){fila.shift();return}
 if(!L.o){const o=GL.heroi(L.p.cls,L.p.eq,L.p.ap||{});if(!o||o.userData.falta.length){L.es=(L.es||0)+1;if(L.es>400&&!o){fila.shift();looks.delete(L.k)}else if(L.es<400||!o){fila.push(fila.shift());return}}L.o=o}
 const c0=ren.getClearAlpha(),c1=ren.getRenderTarget(),au=ren.autoClear,sh=ren.shadowMap.autoUpdate,o=L.o;ren.setClearAlpha(0);ren.autoClear=false;ren.shadowMap.autoUpdate=false;cenaF.add(o);
 const p=pit;camF.position.set(0,1+Math.sin(p)*10,Math.cos(p)*10);camF.lookAt(0,1,0);
 for(let n=0;n<2&&L.c<QP;n++,L.c++){const ps=Math.floor(L.c/LADO),ld=L.c%LADO,u=o.userData,cl=u.ac[PSS[ps][0]]||u.ac.Move||u.ac.Idle;if(u.ps9!==ps){u.ps9=ps;u.mx.stopAllAction();cl.reset().play();u.mx.setTime?u.mx.setTime(0):0;u.mx.update(cl.getClip().duration*PSS[ps][1])}o.rotation.y=ld*6.2832/LADO;
  const q=L.i*QP+L.c,x=q%NX*CW,y=Math.floor(q/NX)*CH;rt.viewport.set(x,y,CW,CH);rt.scissor.set(x,y,CW,CH);rt.scissorTest=true;ren.setRenderTarget(rt);ren.clear();ren.render(cenaF,camF)}
 cenaF.remove(o);ren.setRenderTarget(c1);ren.setClearAlpha(c0);ren.autoClear=au;ren.shadowMap.autoUpdate=sh;if(L.c>=QP){L.ok=1;L.o=null;fila.shift()}}
let pit=.9,tt=0,plT=0;const PL=[];const M4=new T.Matrix4();
return{get n(){return gente.size},looks,gente,vagas:vagasM,get tex(){return rt},
 quadro(dt,x0,l,ren,cam,hemi,sol,fog){if(!l.length&&!gente.size){if(malhaM)malhaM.geometry.instanceCount=0,somb.count=0;return}
  if(!malhaM)prepara();tt+=dt;if((plT-=dt)<=0){plT=1.5;PL.length=0;Mundo.fxi.cena.traverse(o=>{if(o.isPointLight)PL.push(o)})}for(const l of PL){let v=l.visible;for(let q=l.parent;q&&v;q=q.parent)v=q.visible;l.wp=v?l.getWorldPosition(l.wp||new T.Vector3()):undefined}const viu=new Set(),mx=vagasM(),ip=malhaM.geometry.attributes.ip,iu=malhaM.geometry.attributes.iu,ic=malhaM.geometry.attributes.ic,k1=hemi.intensity*.78,k2=sol.intensity*.62,cr=hemi.color.r*k1+sol.color.r*k2,cg=hemi.color.g*k1+sol.color.g*k2,cb=hemi.color.b*k1+sol.color.b*k2,ya=Math.atan2(cam.position.x-(x0+H.x),cam.position.z-H.z);
  const dy=cam.position.y-.4,dh=Math.hypot(cam.position.x-(x0+H.x),cam.position.z-H.z)||1;const a=Math.atan2(dy,dh);if(!fila.length)pit=a>.5?a:.9;let n=0;
  for(const[p,q]of l){if(n>=mx||n>=80)break;if(q.hp<=0)continue;viu.add(p.id);let v=gente.get(p.id);if(!v)gente.set(p.id,v={x:q.x,z:q.z,a:q.a||0,f:R()*9});v.p=p;v.q=q;const dx=q.x-v.x,dz=q.z-v.z,d=Math.hypot(dx,dz);if(d>14){v.x=q.x;v.z=q.z}else{const e=Math.min(1,dt*5);v.x+=dx*e;v.z+=dz*e}
   let da=(q.a||0)-v.a;v.a+=Math.atan2(Math.sin(da),Math.cos(da))*Math.min(1,dt*9);const L=pede(p,tt,n);if(!L)continue;v.f+=dt;const an=q.an||d>.3,ps=an?1+(Math.floor(v.f*5.5)&1):0;let ld=Math.round((v.a-ya)/(6.2832/LADO))%LADO;if(ld<0)ld+=LADO;const c=L.i*QP+ps*LADO+ld;
   ip.setXYZW(n,x0+v.x,1+(an?Math.abs(Math.sin(v.f*17))*.05:0),v.z,an?1:1+Math.sin(v.f*2.1)*.008);iu.setXY(n,c%NX,Math.floor(c/NX));{let r=cr,g=cg,b=cb;for(const l of PL){if(!l.visible||!(l.intensity>.02)||l.wp===undefined)continue;const d=Math.hypot(l.wp.x-x0-v.x,l.wp.y-1,l.wp.z-v.z),q=l.intensity*.6*Math.pow(Math.max(0,1-d/(l.distance||60)),l.decay);r+=l.color.r*q;g+=l.color.g*q;b+=l.color.b*q}ic.setXYZ(n,r,g,b)}somb.setMatrixAt(n,M4.makeTranslation(x0+v.x,.05,v.z));n++}
  for(const id of gente.keys())if(!viu.has(id))gente.delete(id);malhaM.geometry.instanceCount=n;somb.count=n;ip.needsUpdate=iu.needsUpdate=ic.needsUpdate=true;somb.instanceMatrix.needsUpdate=true;
  const u=mat.uniforms;if(fog){u.nev.value.copy(fog.color);u.fx.value.set(fog.near,fog.far)}
  fotografa(ren)},
 limpa(){gente.clear();if(malhaM){malhaM.geometry.instanceCount=0;somb.count=0}}}})();
