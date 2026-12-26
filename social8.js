// Pacote 8: desempenho dos aparelhos e onde os jogadores param de jogar.
'use strict';
module.exports=(X,SOC,D,F,G,aj)=>{const{contas,on,guarda,texto,nu,le,fala,todos,limite,dia,semana,teste,log,cfg}=X,{cx,gDe}=aj,M=SOC.M,CLS8=['guerreiro','arqueiro','mago','templario','assassino','necro'];
const T=(n,t)=>teste?t:n;D.med8=le(F('med8'),{});
Object.assign(M,{
 md8(c,j,m,a){if(!limite(j.ct,'md8',200))return;D.med8[j.id]={d:texto(m.d,60),f:nu(m.f,0,240)|0,p:nu(m.p,0,240)|0,q:nu(m.q,0,2)|0,b:nu(m.b,0,100)|0,h:a};G('med8')},
 fn8(c,j,m){const q=j.ct.fn8=j.ct.fn8||{};q.u=texto(m.u,60);q.a=texto(m.a,60);q.l=texto(m.l,24);q.m=nu(m.m,0,1e6)|0;guarda(j.ct)}});
// golpe combinado: avisa quem é do mesmo grupo e está na mesma sala
Object.assign(M,{cb8(c,j,m,a){const g=gDe(j.id),k=CLS8.includes(m.c)?m.c:'guerreiro';if(!g||a-(j.cb8||0)<(m.ok?500:T(8000,200)))return;j.cb8=a;const o={t:'cb8',id:j.id,n:j.nome,c:k};if(m.ok){const q=on.get(String(m.id));if(q&&g.m.includes(q.id)&&q.sala===j.sala&&a-(q.cb8||0)<9000)q.c.manda({...o,ok:1})}else for(const i of g.m){const q=on.get(i);if(q&&q!==j&&q.sala===j.sala)q.c.manda(o)}}});
const PAS=[['Criou a conta',c=>1],['Escolheu a classe',c=>c.save&&c.save.cls],...[2,3,5,8,12,16,20,30,40].map(n=>['Nível '+n,c=>c.save&&c.save.lvl>=n]),['Renasceu',c=>c.save&&c.save.renasc>0]];
const P={oito(){const l=[...contas.values()].filter(c=>!c.ban),a=Date.now(),fora=c=>!on.has(c.id)&&a-(c.visto||c.criada||0)>3*864e5,at=c=>{let i=0;PAS.forEach((p,k)=>{if(p[1](c))i=k});return i};
 return{ok:1,md:Object.entries(D.med8).filter(([i])=>contas.has(i)).map(([i,q])=>({n:contas.get(i).nome,...q})).sort((x,y)=>x.f-y.f),t:l.length,fun:PAS.map((p,k)=>({n:p[0],q:l.filter(c=>at(c)>=k).length,p:l.filter(c=>at(c)===k&&fora(c)).length})),par:l.filter(fora).map(c=>({n:c.nome,v:c.visto||c.criada||0,nv:c.save?c.save.lvl:0,...(c.fn8||{})})).sort((x,y)=>y.v-x.v).slice(0,40)}}};
return{P,entrou(j){},saiu(j){},vira(){}}};
