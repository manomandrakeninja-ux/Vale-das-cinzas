// Pacote 9, parte 2: camada de movimento por cima das animações. Inclina na curva, freia, anda de lado e de costas, corre enquanto bate,
// reage conforme o lado do golpe, olha para o alvo, escala e nada. Vale para herói, amigos, companheiros e bichos.
const ANG9=a=>Math.atan2(Math.sin(a),Math.cos(a)),qA9=new THREE.Quaternion(),qB9=new THREE.Quaternion(),eA9=new THREE.Euler(),vA9=new THREE.Vector3();
const OSS9={tronco:['Spine','spine','spine_mid','mid_belly','torso'],peito:['Chest','chest','mantle','shoulder_hump','crown_main'],cabeca:['Head','head'],pesc:['Neck','neck'],bE:['UpperArmL'],bD:['UpperArmR'],fE:['ForearmL'],fD:['ForearmR'],cE:['ThighL'],cD:['ThighR']};
// ossos e a orientação do pai de cada um, guardados na pose de descanso
function prep9(o,u){const B={};u.o.traverse(b=>{if(b.isBone&&!B[b.name])B[b.name]=b});const m={o:{},x:o.position.x,z:o.position.z,y:o.position.y,a:o.rotation.y,vx:0,vz:0,w:0,inc:0,ban:0,fre:0,lat:0,olh:0,cai:0,hit:null,v0:0,r0:u.o.quaternion.clone(),p0:u.o.position.y,ph:R()*6,tr:0};o.updateMatrixWorld(true);const gi=o.getWorldQuaternion(new THREE.Quaternion()).invert();for(const k in OSS9){const b=OSS9[k].map(n=>B[n]).find(Boolean);if(b){b.parent.getWorldQuaternion(qA9).premultiply(gi);m.o[k]={b,p:qA9.clone(),i:qA9.clone().invert(),s:new THREE.Quaternion(),md:0}}}
 // pernas correndo por baixo do golpe
 const run=u.ac.Run||u.ac.Move;if(run&&B.ThighL&&u.ac.Attack_01){const c=run.getClip(),t=c.tracks.filter(q=>/^(Thigh|Shin|Foot|Toe|UpperLegTwist)/.test(q.name));if(t.length>3){m.mx=new THREE.AnimationMixer(u.mx.getRoot());m.run=m.mx.clipAction(new THREE.AnimationClip('pernas9',c.duration,t));m.run.play()}}
 return m}
const gira9=(q,x,y,z)=>{if(!q||Math.abs(x)+Math.abs(y)+Math.abs(z)<.004)return;if(!q.md){q.s.copy(q.b.quaternion);q.md=1}qB9.setFromEuler(eA9.set(x,y,z,'YXZ'));q.b.quaternion.premultiply(qA9.copy(q.i).multiply(qB9).multiply(q.p))};
function antes9(o,an,ge,dt,x,u){const m=u.m9;for(const k in m.o){const q=m.o[k];if(q.md){q.b.quaternion.copy(q.s);q.md=0}}let v=0;if(dt>0){let dx=(o.position.x-m.x)/dt,dz=(o.position.z-m.z)/dt;if(dx*dx+dz*dz>420){dx=dz=0}const k=Math.min(1,dt*11);m.vx+=(dx-m.vx)*k;m.vz+=(dz-m.vz)*k;m.w+=(ANG9(o.rotation.y-m.a)/dt-m.w)*Math.min(1,dt*9)}m.x=o.position.x;m.z=o.position.z;m.a=o.rotation.y;v=m.v=Math.hypot(m.vx,m.vz);
 const c=Math.cos(o.rotation.y),s=Math.sin(o.rotation.y);m.fr=m.vx*s+m.vz*c;m.ld=m.vx*c-m.vz*s; // para a frente e para a esquerda do herói
 // ritmo das pernas igual à velocidade
 const ac=u.at,nm=ac&&ac.getClip().name;if(ac&&(nm==='Run'||nm==='Move'||nm==='Walk')){const b=nm==='Run'?5.6:nm==='Walk'?2.1:2.4;ac.timeScale=an&&v>.4?clamp(v/b,.55,1.55)*(m.lat&&m.tras?-1:1):1}
 return v}
function camada9(o,an,ge,dt,x){const u=o.userData,m=u.m9;if(!m||u.fim)return;const heroi=!!m.o.cE,k8=Math.min(1,dt*9),luta=u.lock>0,v=m.v;
 // andar de lado e de costas: as pernas seguem o caminho, o tronco continua virado para o alvo
 let f=0;m.tras=0;if(heroi&&v>1.1&&an){f=Math.atan2(m.ld,m.fr);if(Math.abs(f)>1.95){f=ANG9(f-Math.PI);m.tras=1}f=clamp(f,-1.25,1.25);if(Math.abs(f)<.2)f=0}m.lat+=(f-m.lat)*k8;
 // inclinar: para a frente correndo, para dentro na curva, para trás ao frear
 if(m.v0>3.4&&v<m.v0-1.2&&!an&&m.fre<=0&&!luta){m.fre=.34;if(o===Mundo.fxi.heroi()&&Mundo.vista==='luta'&&!H.mt)Mundo.fxi.part(o.position.x+Math.sin(o.rotation.y)*.4,.12+(H.y7||0),o.position.z+Math.cos(o.rotation.y)*.4,'#c8b89a',5,1.6)}m.v0=Math.max(v,m.v0-dt*9);if(m.fre>0)m.fre-=dt;
 const al=heroi?.022:.014,inc=m.fre>0?-.24*Math.sin(m.fre/.34*Math.PI):clamp(m.fr*al,-.1,.17),ban=clamp(-m.w*Math.min(1,v/4)*.055,-.24,.24);m.inc+=(inc-m.inc)*Math.min(1,dt*(m.fre>0?22:8));m.ban+=(ban-m.ban)*Math.min(1,dt*8);
 let px=m.inc,rl=m.ban;const eu=o===Mundo.fxi.heroi(),nada=eu&&H.agua7>0&&v>.6,esc=eu&&H.esca7>0;if(nada)px+=.95;else if(esc)px+=.2;
 if(eu){const y=H.y7||0;if(m.y1>1.2&&y<.15&&!nada)m.cai=.26;m.y1=Math.max(y,(m.y1||0)-dt*14)}if(m.cai>0)m.cai-=dt;
 u.o.quaternion.copy(qB9.setFromEuler(eA9.set(px,m.lat,rl,'YXZ'))).multiply(m.r0);if(!m.fixoY)u.o.position.y=m.p0-(m.cai>0?Math.sin(m.cai/.26*Math.PI)*.16:0)+(m.pulo>0?Math.sin((m.pulo-=dt)/.3*Math.PI)*.32:0);
 // correr enquanto bate
 if(m.mx&&luta&&an&&v>1.1){m.run.timeScale=clamp(v/5.6,.55,1.5)*(m.tras?-1:1);m.mx.update(dt)}
 if(heroi&&Math.abs(m.lat)>.02){gira9(m.o.tronco,0,-m.lat*.55,0);gira9(m.o.peito,0,-m.lat*.45,0)}
 // golpe recebido: o corpo cede para o lado contrário
 if(m.hit){const h=m.hit;h.t-=dt;if(h.t<=0)m.hit=null;else{const q=Math.sin(Math.min(1,(h.d-h.t)/.07)*1.57)*Math.pow(h.t/h.d,1.4)*h.f,a=ANG9(h.a-o.rotation.y),X=Math.cos(a)*q,Z=-Math.sin(a)*q;gira9(m.o.tronco,X*.6,0,Z*.6);gira9(m.o.peito,X*.5,-Z*.35,Z*.45);gira9(m.o.cabeca,-X*.35,0,-Z*.3);if(!m.o.tronco&&!m.o.peito){u.o.quaternion.premultiply(qB9.setFromEuler(eA9.set(X*.5,0,Z*.5)))}}}
 // cabeça acompanha o alvo
 let ol=0;if(m.alvo&&!luta){const a=ANG9(Math.atan2(m.alvo.x-o.position.x,m.alvo.z-o.position.z)-o.rotation.y);ol=Math.abs(a)<1.9?clamp(a,-1,1):0}else if(!m.alvo&&!an&&!luta&&!x.faz){m.ph+=dt*.5;ol=Math.sin(m.ph)*Math.sin(m.ph*.37+1)*.5}m.olh+=(ol-m.olh)*Math.min(1,dt*5);if(Math.abs(m.olh)>.02){gira9(m.o.pesc,0,m.olh*.45,0);gira9(m.o.cabeca,0,m.olh*.45,0)}
 if(nada||esc){m.br=(m.br||0)+dt*(nada?6.5:9);const s=Math.sin(m.br);for(const[b,f,d]of[['bE','fE',1],['bD','fD',-1]]){gira9(m.o[b],-1.7-s*d*.85,0,d*.25);gira9(m.o[f],-.35+s*d*.35,0,0)}if(nada)gira9(m.o.cabeca,-.7,0,0)}}
{const a0=GL.anda;GL.anda=function(o,an,ge,dt,x={}){const u=o.userData;if(!u.o||!u.mx||cfgX().mov9===0)return a0(o,an,ge,dt,x);if(!u.m9)u.m9=prep9(o,u);const v=antes9(o,an,ge,dt,x,u);
  if(!u.fim){if(u.ac.Walk&&(an&&v>.3&&v<2.9&&!(ge>0)||!an&&Math.abs(u.m9.w)>2.6&&!(u.lock>0))&&!x.faz)x={...x,faz:'Walk'};else if(an&&u.ac.Move&&u.ac.Run&&x.corre===undefined&&v<2.7)x={...x,corre:false}}
  // o corpo volta ao lugar antes de a animação escrever por cima
  a0(o,an,ge,dt,x);camada9(o,an,ge,dt,x)}}
const bate9=(o,a,f=.5,d=.34)=>{const m=o&&o.userData.m9;if(m&&(!m.hit||m.hit.t<m.hit.d*.6))m.hit={a,t:d,d,f}};
// quem apanha e de onde veio
{const l0=levaDano;levaDano=function(d,m,...r){const h0=H.hp;l0(d,m,...r);if(m&&m.x!==undefined&&H.hp<h0&&Mundo.vista==='luta')bate9(Mundo.fxi.heroi(),Math.atan2(H.x-m.x,H.z-m.z),.2+Math.min(.34,(h0-H.hp)/H.st.hp*2.4))}}
{const g0=fere;fere=function(m,k,...r){const h=m&&m.hp;const q=g0(m,k,...r);if(m&&m.hp<h&&Mundo.vista==='luta'){const v=Mundo.fxi.vis.get(m.id);if(v&&v.o)bate9(v.o,Math.atan2(m.x-H.x,m.z-H.z),(m.chefe?.1:.34)*(k>1.4?1.35:1),.3)}return q}}
{const a0=acordou;acordou=function(m,...r){a0(m,...r);const v=Mundo.fxi.vis.get(m.id);if(v&&v.o&&v.o.userData.m9&&!m.chefe)v.o.userData.m9.pulo=.3}}
// para onde cada um olha
let olhT9=0;maisQuadro(dt=>{if((olhT9-=dt)>0||Mundo.vista!=='luta')return;olhT9=.18;const f=Mundo.fxi,x0=f.x0(),h=f.heroi(),n=maisPerto();if(h&&h.userData.m9)h.userData.m9.alvo=n&&dist(n,H)<11?{x:x0+n.x,z:n.z}:null;for(const v of f.vis.values()){const m=v.m;if(m&&v.o&&v.o.userData.m9)v.o.userData.m9.alvo=!m.dorme&&dist(m,H)<14?{x:x0+H.x,z:H.z}:null}});
