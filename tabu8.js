// Regras dos jogos entre amigos: dama, dominó, duelo de pets e esconde-esconde. O servidor e o celular usam este mesmo arquivo.
(function(R_){'use strict';
const rn=n=>Math.random()*n|0,sh=l=>{for(let i=l.length-1;i>0;i--){const j=rn(i+1);[l[i],l[j]]=[l[j],l[i]]}return l};
// ---------- dama: 8x8, come para trás, dama voa e vale a lei da maioria ----------
const D4=[[-1,-1],[1,-1],[-1,1],[1,1]],dn=(x,y)=>x>=0&&y>=0&&x<8&&y<8,meuD=(p,v)=>p&&(p-1)%2===v;
const Dama={n:'Dama',
 ini(){const b=Array(64).fill(0);for(let y=0;y<8;y++)for(let x=0;x<8;x++)if((x+y)%2){if(y<3)b[y*8+x]=2;if(y>4)b[y*8+x]=1}return{b,v:0,q:0,fim:null,u:null}},
 lances(e){const{b,v}=e,cap=[],sim=[];
  const come=(p,x,y,cam,ja,bb)=>{let foi=0;for(const[dx,dy]of D4){let a=x+dx,c=y+dy;if(p>2)while(dn(a,c)&&!bb[c*8+a]){a+=dx;c+=dy}if(!dn(a,c))continue;const i=c*8+a;if(!bb[i]||meuD(bb[i],v)||ja.includes(i))continue;let s=a+dx,t=c+dy;while(dn(s,t)&&!bb[t*8+s]){foi=1;come(p,s,t,[...cam,t*8+s],[...ja,i],bb);if(p<3)break;s+=dx;t+=dy}}if(!foi&&ja.length)cap.push({c:cam,k:ja})};
  for(let i=0;i<64;i++){const p=b[i];if(!meuD(p,v))continue;const x=i%8,y=i>>3,bb=b.slice();bb[i]=0;come(p,x,y,[i],[],bb);if(!cap.length)for(const[dx,dy]of D4){if(p<3&&dy!==(v?1:-1))continue;let a=x+dx,c=y+dy;while(dn(a,c)&&!b[c*8+a]){sim.push({c:[i,c*8+a],k:[]});if(p<3)break;a+=dx;c+=dy}}}
  if(cap.length){const m=Math.max(...cap.map(l=>l.k.length));return cap.filter(l=>l.k.length===m)}return sim},
 joga(e,l){const b=e.b.slice(),de=l.c[0],pa=l.c[l.c.length-1];let p=b[de];b[de]=0;for(const k of l.k)b[k]=0;if(p<3&&(pa>>3)===(p===1?0:7))p+=2;b[pa]=p;const n={b,v:1-e.v,q:l.k.length||e.b[de]<3?0:e.q+1,fim:null,u:l.c};if(!this.lances(n).length)n.fim={v:e.v};else if(n.q>=40)n.fim={v:-1};return n},
 vale(e){let s=0;for(const p of e.b)if(p)s+=(p>2?3:1)*(meuD(p,0)?1:-1);return s},
 bot(e,n=3){const L=this.lances(e),me=e.v,r=(e,d,a,b)=>{if(e.fim)return e.fim.v===-1?0:e.fim.v===me?50+d:-50-d;if(!d)return this.vale(e)*(me?-1:1);const m=e.v===me;let k=m?-99:99;for(const l of this.lances(e)){const v=r(this.joga(e,l),d-1,a,b);if(m){k=Math.max(k,v);a=Math.max(a,k)}else{k=Math.min(k,v);b=Math.min(b,k)}if(a>=b)break}return k};let mk=-1e9,o=L[0];for(const l of sh(L.slice())){const v=r(this.joga(e,l),n,-99,99)+Math.random()*.3;if(v>mk){mk=v;o=l}}return o},
 acha(e,m){return m&&Array.isArray(m.c)?this.lances(e).find(l=>l.c.join()===m.c.join())||null:null},ve:e=>e};
// ---------- dominó: dois jogadores, sete pedras, compra quando não tem ----------
const Domino={n:'Dominó',
 ini(){const t=[];for(let a=0;a<7;a++)for(let b=a;b<7;b++)t.push([a,b]);sh(t);const m=[t.splice(0,7),t.splice(0,7)],mx=l=>Math.max(...l.map(([a,b])=>a===b?a*10+20:a+b));return{m,p:t,t:[],e:null,v:mx(m[0])>=mx(m[1])?0:1,ps:0,fim:null,u:''}},
 lances(e){const o=[],m=e.m[e.v];if(!e.t.length)return m.map((_,i)=>({i,l:1}));m.forEach(([a,b],i)=>{if(a===e.e[0]||b===e.e[0])o.push({i,l:0});if((a===e.e[1]||b===e.e[1])&&e.e[0]!==e.e[1])o.push({i,l:1});else if((a===e.e[1]||b===e.e[1])&&!o.some(q=>q.i===i))o.push({i,l:1})});return o.length?o:e.p.length?[{k:'compra'}]:[{k:'passa'}]},
 joga(e,l){const n={m:[e.m[0].slice(),e.m[1].slice()],p:e.p.slice(),t:e.t.slice(),e:e.e&&e.e.slice(),v:e.v,ps:e.ps,fim:null,u:l.k||'joga'},m=n.m[n.v];if(l.k==='compra'){m.push(n.p.pop());return n}if(l.k==='passa'){n.ps++;n.v=1-n.v}else{const[a,b]=m.splice(l.i,1)[0];n.ps=0;if(!n.t.length){n.t.push([a,b]);n.e=[a,b]}else if(l.l===0){const q=b===n.e[0]?[a,b]:[b,a];n.t.unshift(q);n.e[0]=q[0]}else{const q=a===n.e[1]?[a,b]:[b,a];n.t.push(q);n.e[1]=q[1]}if(!m.length){n.fim={v:n.v};return n}n.v=1-n.v}
  if(n.ps>=2){const s=n.m.map(l=>l.reduce((x,[a,b])=>x+a+b,0));n.fim={v:s[0]===s[1]?-1:s[0]<s[1]?0:1,s}}return n},
 bot(e){const L=this.lances(e);if(L[0].k)return L[0];const m=e.m[e.v];return L.slice().sort((x,y)=>{const f=l=>{const[a,b]=m[l.i],o=l.l===0?(b===(e.e||[])[0]?a:b):(a===(e.e||[])[1]?b:a);return a+b+(a===b?4:0)+m.filter(q=>q.includes(o)).length*2.2};return f(y)-f(x)})[0]},
 acha(e,m){return m?this.lances(e).find(l=>l.k?l.k===m.k:l.i===m.i&&l.l===m.l)||null:null},
 ve(e,q){return{m:e.m.map((l,i)=>i===q||e.fim?l:l.length),p:e.p.length,t:e.t,e:e.e,v:e.v,ps:e.ps,fim:e.fim,u:e.u}}};
// ---------- duelo de pets: os dois escolhem ao mesmo tempo ----------
// morder vence truque, guardar vence morder, truque vence guardar; três turnos enchem o especial
const pt8=o=>{const n=Math.max(1,Math.min(100,o.nv|0)),r=Math.max(0,Math.min(5,o.r|0));const mx=Math.round(100+n*.2+r*2);return{k:String(o.k||'raposa').slice(0,16),n:String(o.n||'Pet').slice(0,16),nv:n,r,hp:mx,mx,at:20+n*.04+r*.5,ca:0}};
const Pets={n:'Duelo de pets',jt:1,ini(a,b){return{p:[pt8(a),pt8(b)],e:[null,null],t:0,fim:null,l:null}},pode(e,q,m){return['m','g','t'].includes(m)||m==='x'&&e.p[q].ca>=3},
 poe(e,q,m){if(e.fim||e.e[q]||!this.pode(e,q,m))return false;e.e[q]=m;return true},
 vira(e){const[a,b]=e.e,p=e.p,d=[0,0],vc=(x,y)=>x==='x'?y!=='x'&&y!=='g':x==='m'&&y==='t'||x==='g'&&y==='m'||x==='t'&&y==='g';for(const q of[0,1]){const x=q?b:a,y=q?a:b,o=1-q,v=vc(x,y),z=vc(y,x);let k=x==='x'?(y==='g'?.9:2.1):x==='m'?(v?1.35:z?.25:.8):x==='g'?(v?.9:0):(v?1.15:z?.2:.6);d[o]=Math.round(p[q].at*k*(.9+Math.random()*.2));if(x==='x')p[q].ca=0;else p[q].ca=Math.min(3,p[q].ca+(v?2:1))}
  p[0].hp=Math.max(0,p[0].hp-d[0]);p[1].hp=Math.max(0,p[1].hp-d[1]);e.t++;e.l={a,b,d,t:e.t};e.e=[null,null];if(!p[0].hp||!p[1].hp||e.t>=20){const h=p.map(x=>x.hp/x.mx);e.fim={v:Math.abs(h[0]-h[1])<.001?-1:h[0]>h[1]?0:1}}return e},
 bot(e,q){if(e.p[q].ca>=3&&Math.random()<.6)return'x';if(e.p[1-q].ca>=3&&Math.random()<.5)return'g';return['m','g','t'][rn(3)]},ve(e,q){return{p:e.p,t:e.t,fim:e.fim,l:e.l,ja:e.e.map(x=>x?1:0)}}};
// ---------- esconde-esconde na capital ----------
const LUG=[[13.8,3.9],[-12.6,7.4],[9.6,-15.8],[-17.2,-9.4],[18.9,-4.3],[20.6,8.4],[-15.8,17.9],[3.6,20.2],[-5.9,-18.6],[26.2,-17.4],[33.2,2.1],[25.6,21.8],[14.9,23.6],[-11.2,27.4],[-26.4,18.6],[-33.6,-2.4],[-29.4,-21.6],[-16.8,-27.8],[7.2,-26.4],[30.8,14.4],[-6.6,34.2],[21.8,-26.2],[-22.4,4.8],[17.4,14.2]],OBJ=6;
class Esconde{constructor(o){this.ps=new Map();this.f='esconde';this.t=o.te||22;this.tb=o.tb||95;this.ev=[];const L=sh(LUG.slice());let n=0;for(const p of o.ps){const b=p.bot?L[n++]:null;this.ps.set(p.id,{id:p.id,n:p.n,bot:p.bot?1:0,s:p.s?1:0,o:p.o===undefined?rn(OBJ):p.o,x:b?b[0]:0,z:b?b[1]:0,ach:0,w:0,al:null,q:0})}this.L=LUG;for(const p of this.ps.values())if(p.s&&p.bot){p.x=0;p.z=8}}
 poe(id,x,z){const p=this.ps.get(id);if(p&&!p.bot&&isFinite(x)&&isFinite(z)){p.x=x;p.z=z}}
 toca(id,x,z){const s=this.ps.get(id);if(!s||!s.s||this.f!=='busca'||this.tt>0&&s.q>0)return null;if(s.q>0)return null;s.q=.8;for(const p of this.ps.values())if(!p.s&&!p.ach&&Math.hypot(p.x-(x===undefined?s.x:x),p.z-(z===undefined?s.z:z))<2.3){p.ach=1;s.pt=(s.pt||0)+1;this.ev.push({k:'achou',i:p.id,p:s.id});return p.id}this.ev.push({k:'nada',p:s.id});s.q=1.6;return 0}
 tick(dt){if(this.f==='fim')return;this.t-=dt;for(const p of this.ps.values()){if(p.q>0)p.q-=dt;if(!p.bot)continue;if(p.s&&this.f==='busca'){if(!p.al||(p.w-=dt)<0){p.al=LUG[rn(LUG.length)];p.w=9}const dx=p.al[0]-p.x,dz=p.al[1]-p.z,d=Math.hypot(dx,dz);if(d>.6){p.x+=dx/d*4.1*dt;p.z+=dz/d*4.1*dt}else{for(const h of this.ps.values())if(!h.s&&!h.ach&&Math.hypot(h.x-p.x,h.z-p.z)<4.2&&Math.random()<.6){h.ach=1;p.pt=(p.pt||0)+1;this.ev.push({k:'achou',i:h.id,p:p.id});break}p.al=null}}
   else if(!p.s&&!p.ach&&this.f==='busca'&&Math.random()<dt*.02){const q=LUG[rn(LUG.length)];if(Math.hypot(q[0]-p.x,q[1]-p.z)<12){p.x=q[0];p.z=q[1]}}}
  const r=[...this.ps.values()].filter(p=>!p.s&&!p.ach).length;if(this.f==='esconde'&&this.t<=0){this.f='busca';this.t=this.tb}else if(this.f==='busca'&&(this.t<=0||!r)){this.f='fim';const n=[...this.ps.values()].filter(p=>!p.s).length;this.v=r<=n*.4?'s':'h'}}
 est(){const e=this.ev.splice(0);return{f:this.f,t:Math.round(this.t*10)/10,v:this.v||'',e,p:[...this.ps.values()].map(p=>[p.id,p.n,p.s,p.o,Math.round(p.x*10)/10,Math.round(p.z*10)/10,p.ach,p.pt||0])}}}
R_.Tabu8={Dama,Domino,Pets,Esconde,LUG,OBJ};
})(typeof module!=='undefined'?module.exports={}:window);
