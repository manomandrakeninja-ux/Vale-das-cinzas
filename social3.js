// Herói emprestado, pedidos entre amigos, gincana de clã, pontos da semana com campeão e placar do mundo da temporada.
'use strict';
module.exports=(X,SOC,D,F,G,aj)=>{const{contas,on,guarda,texto,nu,chave,le,fala,todos,limite,semana,teste}=X,{cx,man,clDe,manC}=aj,M=SOC.M;
D.pedidos=le(F('pedidos'),{i:1,l:[]});D.ginc=le(F('ginc'),{s:semana(),c:{},ult:null});D.camp=le(F('camp'),{s:semana(),at:null,h:[]});D.tempo=le(F('tempo'),{s:-1,h:[]});
const de=(o,k)=>Object.prototype.hasOwnProperty.call(o,k)?o[k]:undefined; // nomes de conta como "constructor" não confundem os objetos
const nome=id=>(contas.get(id)||{nome:'?'}).nome,perto=id=>{const c=contas.get(id),q=clDe(id);return[...new Set([...((c&&c.ami)||[]),...(q?q.m:[])])].filter(x=>x!==id&&contas.has(x)&&!contas.get(x).ban)};
const amz=(ct,n)=>{ct.amz=Math.min(9999,(ct.amz||0)+n);guarda(ct);man(ct.id,{t:'az',n:ct.amz})};
// ---------- herói emprestado ----------
const H1=teste?5e3:36e5,podeEmp=ct=>ct&&ct.pf&&ct.pf.st&&ct.pf.lvl>1;
const estHe=j=>({t:'heL',r:3-((j.ct.lim&&j.ct.lim.d===X.dia()&&j.ct.lim.hemp)||0),l:perto(j.id).map(id=>contas.get(id)).filter(podeEmp).map(c=>({id:c.id,n:c.nome,cls:c.pf.cls,lvl:c.pf.lvl,poder:c.pf.poder,on:on.has(c.id)?1:0})).sort((a,b)=>b.poder-a.poder).slice(0,40)});
Object.assign(M,{heL:(c,j)=>c.manda(estHe(j)),
 heP(c,j,m){const x=contas.get(String(m.id));if(!podeEmp(x)||!perto(j.id).includes(x.id))return c.manda({t:'aviso',m:'Esse herói não está disponível.'});if(!limite(j.ct,'hemp',3))return c.manda({t:'aviso',m:'Você já chamou três heróis hoje.'});const p=x.pf;c.manda({t:'he',id:x.id,n:x.nome,cls:p.cls,lvl:p.lvl,eq:p.eq,ap:p.ap||{},st:p.st,fim:Date.now()+H1});
  if(limite(x,'hemd:'+j.id,1)&&limite(x,'hemt',8)){amz(x,3);cx(x.id,{k:'premio',r:{po:25},x:`${j.nome} levou o seu herói para lutar`})}c.manda(estHe(j))}});
// ---------- pedidos ----------
// fazenda: nome do produto; vila: r_ e o recurso. A quantidade máxima sobe com o nível de quem pede
const RECS={madeira:40,erva:40,minerio:30,cristal:24,pele:20,gelo:16,raiz:14,veneno:12,obsidiana:10,enxofre:10,pluma:8,estrela:8},ITF=/^[a-z]{2,16}$/,PEDH=teste?1500:3*36e5;
const limpaP=()=>{const a=Date.now(),v=D.pedidos.l.filter(p=>a-p.h>24*36e5||p.t>=p.q&&a-p.f>6e5);if(v.length){D.pedidos.l=D.pedidos.l.filter(p=>!v.includes(p));G('pedidos')}};
const estPd=id=>{limpaP();const l=perto(id);return{t:'pdL',az:(contas.get(id)||{}).amz||0,prox:((contas.get(id)||{}).pdH||0)+PEDH,l:D.pedidos.l.filter(p=>p.de===id||l.includes(p.de)).map(p=>({...p,n:nome(p.de),eu:de(p.d,id)||0,d:undefined,dn:Object.keys(p.d).map(nome).slice(0,5)}))}};
const manP=p=>{for(const id of[p.de,...perto(p.de)])if(on.has(id))man(id,estPd(id))};
Object.assign(M,{pdL:(c,j)=>c.manda(estPd(j.id)),
 pdN(c,j,m,a){const k=String(m.k||''),r=k.startsWith('r_')?k.slice(2):'';if(r?!Object.hasOwn(RECS,r):!ITF.test(k))return;if(a-(j.ct.pdH||0)<PEDH)return c.manda({t:'aviso',m:'Dá para fazer um pedido a cada três horas.'});if(D.pedidos.l.some(p=>p.de===j.id&&p.t<p.q))return c.manda({t:'aviso',m:'Você já tem um pedido aberto.'});
  const q=r?RECS[r]:nu(m.q,1,12)|0;j.ct.pdH=a;guarda(j.ct);const p={i:D.pedidos.i++,de:j.id,k,q,t:0,d:{},h:a,f:0};D.pedidos.l.push(p);G('pedidos');manP(p)},
 pdD(c,j,m,a){const p=D.pedidos.l.find(p=>p.i===m.i),q=nu(m.q,1,99)|0,volta=n=>n>0&&cx(j.id,{k:p&&p.k.startsWith('r_')||String(m.k||'').startsWith('r_')?'rec':'faz',i:p?p.k:String(m.k||'trigo').slice(0,20),q:n,x:'A sobra voltou para você'});
  if(!p||p.de===j.id||!perto(p.de).includes(j.id))return volta(q);const mx=Math.max(1,Math.ceil(p.q/2)),v=Math.min(q,p.q-p.t,mx-(de(p.d,j.id)||0));if(v<=0||!limite(j.ct,'doap',20))return volta(q);p.t+=v;p.d[j.id]=(de(p.d,j.id)||0)+v;if(p.t>=p.q)p.f=a;G('pedidos');volta(q-v);
  cx(p.de,{k:p.k.startsWith('r_')?'rec':'faz',i:p.k,q:v,x:j.nome+' ajudou no seu pedido'});amz(j.ct,1+Math.round(v/p.q*4));const cl=clDe(j.id);if(cl){cl.xp+=4;G('clas')}ponto(j.ct,3);manP(p)},
 azG(c,j,m){const P0={chave:[12,{chave:1}],runa:[30,{runa:1}],item:[45,{item:3}],po:[10,{po:80}],lend:[160,{item:4}]},q0=de(P0,String(m.k));const P=q0;if(!P||(j.ct.amz||0)<P[0])return;amz(j.ct,-P[0]);cx(j.id,{k:'premio',r:P[1],x:'Trocado por corações'})}});
// ---------- gincana de clã ----------
// cada tarefa vale de 80 a 200; oito por pessoa na semana
const GMAX=8,DEG=[.6,1.3,2.2,3.2,4.4];const gC=q=>{const g=D.ginc;return g.c[q.id]=g.c[q.id]||{p:0,q:{}}},metaG=q=>Math.round(220*Math.max(1.2,Math.min(10,q.m.length)*.8+.4)),estG=id=>{const q=clDe(id);if(!q)return{t:'gi',eu:null};const g=gC(q),mt=metaG(q);return{t:'gi',s:D.ginc.s,eu:{p:g.p,me:DEG.map(d=>Math.round(mt*d)),n:(de(g.q,id)||{}).n||0,mx:GMAX,q:Object.entries(g.q).map(([i,v])=>[nome(i),v.p,v.n]).sort((a,b)=>b[1]-a[1])},l:Object.entries(D.ginc.c).filter(([i,v])=>D.clas.l[i]&&v.p>0).map(([i,v])=>[D.clas.l[i].n,v.p,i===q.id?1:0]).sort((a,b)=>b[1]-a[1]).slice(0,10),ult:D.ginc.ult}},manG=q=>{for(const id of q.m)if(on.has(id))man(id,estG(id))};
Object.assign(M,{gi:(c,j)=>c.manda(estG(j.id)),
 giF(c,j,m,a){const q=clDe(j.id);if(!q||m.s!==D.ginc.s)return c.manda(estG(j.id));const g=gC(q),e=g.q[j.id]=de(g.q,j.id)||{p:0,n:0,h:0};if(e.n>=GMAX||a-e.h<(teste?0:12e4))return c.manda(estG(j.id));const v=nu(m.v,40,200)|0;e.n++;e.p+=v;e.h=a;g.p+=v;q.xp+=v*.2;q.pts=(q.pts||0)+v*.15;G('ginc');G('clas');ponto(j.ct,Math.round(v/8));manG(q);if(e.n===GMAX)fala('Vale',`${j.nome} completou todas as tarefas da gincana pelo clã ${q.n}.`,1)}});
// ---------- pontos da semana, campeão e estátua ----------
function ponto(ct,v){const s=semana();if(!ct.wk||ct.wk.s!==s)ct.wk={s,p:0};ct.wk.p+=v;guarda(ct)}
const topo=()=>[...contas.values()].filter(c=>c.wk&&c.wk.s===semana()&&c.wk.p>0&&!c.ban&&!c.susp).sort((a,b)=>b.wk.p-a.wk.p),estCa=id=>({t:'ca',at:D.camp.at,h:D.camp.h.slice(0,8),l:topo().slice(0,20).map(c=>({id:c.id,n:c.nome,cls:c.rk?c.rk.cls:'guerreiro',lvl:c.rk?c.rk.lvl:1,p:Math.round(c.wk.p)})),eu:((contas.get(id)||{}).wk||{}).s===semana()?Math.round(contas.get(id).wk.p):0});
Object.assign(M,{ca:(c,j)=>c.manda(estCa(j.id)),wk(c,j,m,a){const dt=Math.min(300,(a-(j.wkH||a-6e4))/1000);j.wkH=a;ponto(j.ct,nu(m.p,0,dt*.6+30))}});
// ---------- mundo da temporada ----------
const tempN=()=>Math.floor((X.dia()+3)/28),estTw=id=>{const s=tempN();return{t:'tw',s,l:[...contas.values()].filter(c=>c.tw&&c.tw.s===s&&!c.ban&&!c.susp).map(c=>({id:c.id,n:c.nome,...c.tw})).sort((a,b)=>b.m-a.m||b.f-a.f||a.h-b.h).slice(0,30),h:D.tempo.h.slice(0,6)}};
Object.assign(M,{tw:(c,j)=>c.manda(estTw(j.id)),
 twP(c,j,m,a){const s=tempN();if(m.s!==s)return;const v=j.ct.tw&&j.ct.tw.s===s?j.ct.tw:{s,m:0,f:0,l:1,cls:'guerreiro',h:a},n=nu(m.m,0,60)|0,f=nu(m.f,0,400)|0;v.cls=chave(m.cls)||'guerreiro';v.l=Math.max(v.l,nu(m.l,1,500)|0);if(n>v.m||f>v.f)v.h=a;v.m=Math.max(v.m,n);v.f=Math.max(v.f,f);j.ct.tw=v;guarda(j.ct)}});
function vira(){const s=semana();
 if(D.ginc.s!==s){const l=Object.entries(D.ginc.c).filter(([i,v])=>D.clas.l[i]&&v.p>0).sort((a,b)=>b[1].p-a[1].p);if(l.length){D.ginc.ult=l.slice(0,3).map(([i])=>D.clas.l[i].n);if(l.length>1)for(const id of Object.keys(l[0][1].q))if(D.clas.l[l[0][0]].m.includes(id))cx(id,{k:'premio',r:{runa:1,chave:2,item:3},x:`${D.ginc.ult[0]} venceu a gincana da semana`});fala('Vale',`Gincana da semana: ${D.ginc.ult[0]} em primeiro.`,1)}D.ginc={s,c:{},ult:D.ginc.ult};G('ginc')}
 if(D.camp.s!==s){const l=[...contas.values()].filter(c=>c.wk&&c.wk.s===D.camp.s&&c.wk.p>=20&&!c.ban&&!c.susp).sort((a,b)=>b.wk.p-a.wk.p),g=l[0];l.slice(0,3).forEach((c,i)=>cx(c.id,{k:'premio',r:[{item:4,runa:2,chave:2},{item:3,runa:1,chave:1},{item:3,chave:1}][i],x:i?`Você ficou em ${i+1}º na semana`:'Você é o campeão da semana! Sua estátua está na praça de todos'}));if(g){D.camp.at={id:g.id,n:g.nome,cls:g.pf?g.pf.cls:'guerreiro',eq:g.pf?g.pf.eq:{},ap:g.pf?g.pf.ap||{}:{},p:Math.round(g.wk.p),s};D.camp.h=[{n:g.nome,p:Math.round(g.wk.p),s},...D.camp.h].slice(0,12);fala('Vale',`${g.nome} é o campeão da semana. A estátua já está na praça.`,1)}else D.camp.at=null;D.camp.s=s;G('camp');for(const j of on.values())j.c.manda(estCa(j.id))}
 const t=tempN();if(D.tempo.s!==t){if(D.tempo.s>=0){const l=[...contas.values()].filter(c=>c.tw&&c.tw.s===D.tempo.s&&c.tw.m>0&&!c.ban&&!c.susp).sort((a,b)=>b.tw.m-a.tw.m||b.tw.f-a.tw.f||a.tw.h-b.tw.h);l.slice(0,3).forEach((c,i)=>cx(c.id,{k:'temp',pos:i+1,s:D.tempo.s,x:`Você terminou a temporada em ${i+1}º`}));if(l[0]){D.tempo.h=[{n:l[0].nome,m:l[0].tw.m,s:D.tempo.s},...D.tempo.h].slice(0,12);fala('Vale',`${l[0].nome} venceu o mundo da temporada.`,1)}}D.tempo.s=t;G('tempo')}}
setInterval(vira,2e4).unref();vira();
return{entrou(j){const c=j.c;c.manda(estCa(j.id));c.manda({t:'az',n:j.ct.amz||0});c.manda(estPd(j.id));if(clDe(j.id))c.manda(estG(j.id))},vira(){D.ginc.s--;D.camp.s--;for(const c of contas.values())if(c.wk)c.wk.s--;vira()},viraT(){for(const c of contas.values())if(c.tw)c.tw.s--;D.tempo.s--;vira()}}};
