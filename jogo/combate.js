// Combate da terceira leva: golpes próprios dos chefes, perigos no chão, combos, defesa perfeita, armadilhas, papéis dos bichos,
// efeitos de elemento, mira, especialistas, dificuldade e fôlego depois das quedas.
const novoN=()=>({esp:{},trei:{},qd:{n:0,t:0},...(typeof novoN2==='function'?novoN2():{})});
// ---------- perigos no chão ----------
// tp: c (círculo), anel (seguro no meio), linha, cone, poca (fica no chão). t: tempo até cair.
let PER=[];const T0P=1.15;
const dentroP=(p,h)=>{const dx=h.x-p.x,dz=h.z-p.z,d=Math.hypot(dx,dz);if(p.tp==='c'||p.tp==='poca')return d<p.r;if(p.tp==='anel')return d>p.r2&&d<p.r;const s=Math.sin(p.a),c=Math.cos(p.a),l=dx*s+dz*c,w=dx*c-dz*s;if(p.tp==='linha')return l>-.3&&l<p.r&&Math.abs(w)<p.w;return d<p.r&&Math.abs(Math.atan2(w,l))<p.w};
let pid=1;const perigo=(m,tp,o)=>{const p={id:pid++,tp,m,x:m.x,z:m.z,r:2,w:.9,a:0,t:T0P,d:1.5,cor:'#ff4b32',...o};p.t0=p.t;PER.push(p);return p};
const angH=m=>Math.atan2(H.x-m.x,H.z-m.z);
const G3={
 circ:m=>perigo(m,'c',{x:H.x,z:H.z,r:1.5+m.tam*.4,d:1.8}),
 chuva:(m,o={})=>{for(let i=0;i<(o.n||4);i++){const a=R()*6.28,q=i?rnd(1.2,3.6):0;perigo(m,'c',{x:H.x+Math.sin(a)*q,z:H.z+Math.cos(a)*q,r:o.r||1.25,t:T0P+i*.22,d:1.3,...o})}},
 pisada:(m,o)=>perigo(m,'c',{r:3.6,t:1.3,d:2,...o}),anel:(m,o)=>perigo(m,'anel',{r2:2.3,r:6.5,t:1.35,d:1.9,...o}),
 cone:(m,o)=>perigo(m,'cone',{a:angH(m),r:6.2,w:.55,t:1.2,d:1.9,...o}),leque:(m,o)=>{for(const k of[-1,0,1])perigo(m,'cone',{a:angH(m)+k*.95,r:6.4,w:.3,t:1.25,d:1.7,...o})},
 linha:(m,o)=>perigo(m,'linha',{a:angH(m),r:9,w:.9,t:1.1,d:1.8,...o}),
 cruz:(m,o)=>{const a=angH(m);for(let k=0;k<4;k++)perigo(m,'linha',{a:a+k*1.571,r:7.5,w:.75,t:1.35,d:1.7,...o})},
 ossos:(m,o)=>{for(const k of[-1,0,1])perigo(m,'linha',{a:angH(m)+k*.42,r:8.5,w:.55,t:1.05+Math.abs(k)*.25,d:1.4,...o})},
 investida:(m,o={})=>perigo(m,'linha',{a:angH(m),r:Math.min(9.5,dist(m,H)+3.4),w:.8+m.tam*.25,t:1,d:2,vai:1,...o}),
 pocas:(m,o={})=>{for(let i=0;i<(o.n||3);i++){const a=R()*6.28,q=i?rnd(1.4,3.4):.3;perigo(m,'c',{x:H.x+Math.sin(a)*q,z:H.z+Math.cos(a)*q,r:1.3,t:1.1+i*.15,d:.9,fica:5,...o})}},
 puxa:(m,o)=>{H.puxa={m,t:.75};G3.pisada(m,{t:1.7,...o})}};
const GEL={ef:'gelo',cor:'#6fd0ff'},FOG={ef:'fogo',cor:'#ff7a2a'},VEN={ef:'natureza',cor:'#7fe04a'},RAI={ef:'raio',cor:'#ffe04a'},LUZ_={cor:'#ffe9a0'},SOM_={cor:'#b06aff'};
// cada chefe com os próprios golpes: [nome, função]
const GOLC={
 ent:[['Raízes vivas',m=>G3.pocas(m,VEN)],['Pisada do tronco',m=>G3.pisada(m,{r:4})],['Galhada',m=>G3.leque(m,{cor:'#a0d050'})]],
 escorpiao:[['Ferroada',m=>G3.linha(m,VEN)],['Pinças',m=>G3.cone(m,{w:.8,r:4.4})],['Chuva de areia',m=>G3.chuva(m,{n:5,cor:'#ffc060'})]],
 rei:[['Sopro gelado',m=>G3.cone(m,GEL)],['Estacas de gelo',m=>G3.chuva(m,{n:5,...GEL})],['Onda de frio',m=>G3.anel(m,GEL)]],
 hidra:[['Três cabeças',m=>G3.leque(m,VEN)],['Lodo ácido',m=>G3.pocas(m,{n:4,...VEN})],['Bote',m=>G3.investida(m,{r:6})]],
 dragona:[['Sopro de brasa',m=>G3.cone(m,{fica:3,r:7,...FOG})],['Meteoros',m=>G3.chuva(m,{n:6,r:1.45,...FOG})],['Voo rasante',m=>G3.investida(m,FOG)]],
 tita:[['Cruz de estrelas',m=>G3.cruz(m,RAI)],['Lâmina do horizonte',m=>G3.anel(m,LUZ_)],['Queda do céu',m=>G3.chuva(m,{n:5,...RAI})]],
 vaelen:[['Sentença',m=>G3.cruz(m,LUZ_)],['Investida de aço',m=>G3.investida(m,{w:1.2})],['Fogueira santa',m=>G3.pocas(m,FOG)]],
 coracao:[['Esporos',m=>G3.chuva(m,{n:6,...VEN})],['Cipó que puxa',m=>G3.puxa(m,{cor:'#3fc06a'})],['Seiva ácida',m=>G3.pocas(m,VEN)]],
 serpeosso:[['Lanças de osso',m=>G3.ossos(m,{cor:'#e8dcc0'})],['Hálito fúnebre',m=>G3.cone(m,SOM_)],['Rasante morto',m=>G3.investida(m,SOM_)]],
 capitao:[['Fogo dos canhões',m=>G3.chuva(m,{n:7,r:1.35,...FOG})],['Âncora',m=>G3.linha(m,{r:10,w:1.1,cor:'#4fb8d8'})],['Maré alta',m=>G3.anel(m,{cor:'#4fb8d8'})]],
 dragaovazio:[['Buraco no céu',m=>G3.puxa(m,{r:4.2,...SOM_})],['Sopro do vazio',m=>G3.leque(m,SOM_)],['Chuva negra',m=>G3.chuva(m,{n:7,...SOM_})]],
 antigo:[['Mil raízes',m=>G3.ossos(m,VEN)],['O chão lembra',m=>G3.cruz(m,VEN)],['Copa que cai',m=>G3.pisada(m,{r:5,t:1.6})]],
 mamute:[['Estouro',m=>G3.investida(m,{w:1.6})],['Pisão',m=>G3.pisada(m,{r:4.6})],['Nevada',m=>G3.chuva(m,{n:6,...GEL})]],
 fenris:[['Bote triplo',m=>{G3.investida(m);depois(1.3,()=>m.hp>0&&G3.investida(m,{t:.7}));depois(2.4,()=>m.hp>0&&G3.investida(m,{t:.6}))}],['Uivo',m=>G3.anel(m,GEL)],['Garras',m=>G3.leque(m)]]};
const GPADR=[['Golpe pesado',m=>G3.circ(m)],['Investida',m=>G3.investida(m)],['Pisada',m=>G3.pisada(m,{r:3})]];
const golpesDe=m=>m.vilao?[['Vento de cinzas',q=>G3.leque(q,SOM_)],['Passo no escuro',q=>G3.investida(q,SOM_)],['Redemoinho',q=>G3.puxa(q,SOM_)]]:GOLC[m.k]||GPADR;
const livreP=(x,z)=>!PER.some(p=>p.t<1&&dentroP(p,{x,z}));
// sai pelo lado livre mais próximo
function foge(){let b=null,bd=9;for(let i=0;i<12;i++){const a=i*.5236;for(const q of[1.6,2.9]){const x=H.x+Math.sin(a)*q,z=H.z+Math.cos(a)*q;if(livreP(x,z)&&q+R()*.4<bd){bd=q;b=[x,z]}}}return b}
function cai(p){fx('perCai',p);if(p.vai&&p.m.hp>0){p.m.x=p.x+Math.sin(p.a)*(p.r-1.2);p.m.z=p.z+Math.cos(p.a)*(p.r-1.2)}
 if(dentroP(p,H)&&!(H.inv>0)&&!(H.morto>0)){levaDano(p.m.d*p.d,p.m);if(p.ef&&!(H.morto>0))efHeroi(p.ef)}if(p.amigo)for(const m of mobs.slice())if(dentroP(p,m)&&!m.dorme)fereD(m,H.st.atk*2,'#ffb04a');
 if(p.fica)PER.push({...p,tp:p.tp==='cone'?'cone':'poca',t:-1,dur:p.fica,fica:0,vai:0,tq:.5})}
function tickPer(dt){for(const p of PER.slice()){if(p.m.hp<=0&&!p.dur&&!p.solo){PER.splice(PER.indexOf(p),1);continue}if(p.dur!==undefined){p.dur-=dt;p.tq-=dt;if(p.tq<=0){p.tq=.6;if(dentroP(p,H)&&!(H.inv>0))levaDano(p.m.d*.32,p.m)}if(p.dur<=0)PER.splice(PER.indexOf(p),1);continue}
  p.t-=dt;if(p.t<.5&&!p.r1){p.r1=1;if(dentroP(p,H)&&!(H.esqC>0)&&R()<.42+H.st.b.esq/100){const f=foge();if(f)esquiva(f[0],f[1],1)}}if(p.t<=0){PER.splice(PER.indexOf(p),1);cai(p)}}
 if(H.puxa){const q=H.puxa;q.t-=dt;const d=dist(q.m,H);if(q.t<=0||q.m.hp<=0||d<1.6)H.puxa=null;else if(!(H.inv>0)){H.x+=(q.m.x-H.x)/d*4.2*dt;H.z+=(q.m.z-H.z)/d*4.2*dt}}
 for(const m of mobs){if(!m.chefe||m.dorme||m.mundial||m.sosia||m.rem)continue;m.gc=1;m.tg=(m.tg===undefined?rnd(2.5,4):m.tg)-dt;if(m.tg>0||m.carga>0||m.st>0||H.morto>0||dist(m,H)>9.5)continue;const l=golpesDe(m);let i=R()*l.length|0;if(i===m.ug)i=(i+1)%l.length;m.ug=i;m.gesto=.6;l[i][1](m);fx('nomeG',m,l[i][0]);m.tg=rnd(4.6,7)*(m.furia?.72:1);Audio3.toca('telegraph_slam_01',.4)}}
// ---------- defesa perfeita ----------
{const e0=esquiva;esquiva=function(x,z,auto){let q=null;if(x!==undefined&&!auto){q=PER.find(p=>p.t>0&&p.t<.42&&dentroP(p,H));if(!q){const m=mobs.find(m=>!m.rem&&(m.alv&&m.alv.t<.42&&dist(m.alv,H)<m.alv.r||m.carga>0&&m.carga<.42&&dist(m,H)<6.5));if(m)q={m}}}
 const ok=e0(x,z);if(ok&&q){H.inv=1;H.contra=(H.contra||0)+1;S.c.perf=(S.c.perf||0)+1;for(let i=0;i<H.sk.length;i++)if(H.sk[i]>0)H.sk[i]=Math.max(0,H.sk[i]-2);cura(.04);const m=q.m;fx('perfeita',m);depois(.28,()=>comF('Contra-ataque',()=>{if(m.hp>0){m.st=Math.max(m.st||0,1.1);fere(m,6,{cor:1,crit:40})}}))}return ok}}
// ---------- combo no tempo certo ----------
const CMB={n:0,t:0,u:0};const janela=()=>{const c=H.cd/H.st.int;return c<.2||c>.86};
{const t0=toca0;toca0=function(m){if(!m||m.hp<=0||H.morto>0||m.dorme||m.carga>0||m.dourado)return t0(m);if(relogio-CMB.u<.16)return;CMB.u=relogio;if(janela()){CMB.n=Math.min(10,CMB.n+1);CMB.t=3.4;S.c.comboM=Math.max(S.c.comboM||0,CMB.n);S.c.toques++;fx('comboT',m,CMB.n);fere(m,.35+CMB.n*.13,{cor:2})}else{if(CMB.n>2)fx('comboX',m);CMB.n=0;t0(m)}}}
// ---------- efeitos de elemento, visíveis nos bichos e no herói ----------
function fereD(m,d,cor){if(!m||m.hp<=0||m.mundial)return;if(m.imune>0)d*=.12;DPS['Efeitos']=(DPS['Efeitos']||0)+Math.min(d,m.hp);if(m.rem)return Rede.bateG(m,d);m.hp-=d;fx('dano',m,d,0,3);if(m.hp<=0)morre(m)}
const poeEf=(m,el,f=1)=>{S.c.efe=(S.c.efe||0)+1;const q=m.q||(m.q={});if(el==='fogo')q.f=3*f;else if(el==='natureza'){q.n=Math.min(5,(q.n||0)+1);q.nt=4}else if(el==='raio')q.r=3.5*f;else if(el==='gelo'){m.lento=q.g=2.6;q.gs=(q.gs||0)+1;if(q.gs>3){q.gs=0;m.st=Math.max(m.st||0,m.chefe?.5:1.3);fx('texto',m,'congelado','#8fe8ff')}}};
{const f0=fere;fere=function(m,mul,o={}){if(!m||m.hp<=0)return;if(m.q&&m.q.r>0)mul*=1.18;if(CMB.n>1)mul*=1+CMB.n*.025;f0(m,mul,o);if(m.hp<=0||m.mundial)return;const i=S.eq.arma,e=i&&i.el,sp=espAt();if(e&&R()<(o.cor?.1:.2))poeEf(m,e);if(sp){if(sp.el&&R()<.3)poeEf(m,sp.el);if(sp.sede&&!o.cor)cura(sp.sede);if(sp.st&&o.cor&&!m.chefe&&R()<.12)m.st=Math.max(m.st||0,.8)}}}
const efHeroi=e=>{const q=H.q||(H.q={});if(e==='gelo')q.g=H.lento=2.4;else if(e==='fogo')q.f=3;else if(e==='natureza')q.n=4;else H.cd+=.5};
let tEf=0;function tickEf(dt){tEf+=dt;const vai=tEf>.5;if(vai)tEf=0;for(const m of mobs.slice()){if(m.lento>0)m.lento-=dt;const q=m.q;if(!q)continue;for(const k of['f','g','r','nt'])if(q[k]>0)q[k]-=dt;if(!(q.nt>0))q.n=0;if(vai&&!m.dorme){if(q.f>0)fereD(m,H.st.atk*.17);if(q.n>0&&m.hp>0)fereD(m,H.st.atk*.06*q.n)}}
 if(H.lento>0)H.lento-=dt;const q=H.q;if(q){for(const k in q)if(q[k]>0)q[k]-=dt;if(vai&&!(H.morto>0)&&H.hp>H.st.hp*.12){if(q.f>0)H.hp-=H.st.hp*.007;if(q.n>0)H.hp-=H.st.hp*.006}}}
{const l0=levaDano;levaDano=function(d,m){const sp=espAt();if(sp&&sp.bloq&&R()<sp.bloq&&m&&m.hp>0){fx('texto',H,'bloqueou','#ffe9a0');depois(.1,()=>comF('Contra-ataque',()=>fere(m,1.6,{cor:1})));return}const a=H.hp;l0(d,m);if(H.hp<a&&m&&m.k&&!(H.morto>0)&&R()<.09&&nMob()>6){const e=BICHOS[m.k].el;if(e&&e!=='raio')efHeroi(e)}}}
// ---------- bichos que curam e que atacam de longe ----------
const LONGE='cacador esqueleto piratam ladrao fagulha fatuo cacto espectro cadente abissal cogumelo gaviao'.split(' '),CURAM='sapao boneco escaravelho corrompido guardamar salam nuvem ceifador pinguim'.split(' '),PROJ={fogo:'#ff8b34',gelo:'#8fe8ff',natureza:'#9fe05a',raio:'#ffe27a'};
atacaPP=m=>{if(m.pp==='cura'){fx('petG',m);depois(.15,()=>{if(m.hp>0&&dist(m,H)<6)levaDano(m.d*.55,m)});fx('tiroM',m);return}const a={x:H.x,z:H.z},t=.18+dist(m,H)*.05;fx('tiroM',m,t);depois(t,()=>{if(m.hp<=0&&!mobs.length)return;if(dist(a,H)<1.15)levaDano(m.d*.8,m);else fx('texto',H,'desviou','#cfe8ff')})};
let tCu=0;function tickPP(dt){tCu+=dt;if(tCu<.25)return;tCu=0;for(const m of mobs){if(m.pp!=='cura'||m.dorme||m.rem||m.st>0)continue;m.tc=(m.tc===undefined?2:m.tc)-.25;if(m.tc>0)continue;const f=mobs.filter(o=>o!==m&&!o.dorme&&o.hp<o.max*.92&&dist(o,m)<6.5).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0]||null;if(!f||(f.cur3||0)>3){m.tc=1;continue}f.cur3=(f.cur3||0)+1;m.tc=4.4;const q=f.max*(f.chefe?.03:.16);f.hp=Math.min(f.max,f.hp+q);fx('curaM',m,f,q)}}
// ---------- dificuldade, papéis e fôlego ----------
const DIF=[{n:'Calma',hp:.78,d:.68,g:.9,s:0,t:'Bichos mais fracos, 10% menos ouro e experiência.'},{n:'Normal',hp:1,d:1,g:1,s:0,t:'Do jeito que o vale foi pensado.'},{n:'Difícil',hp:1.35,d:1.28,g:1.4,s:20,t:'Bichos bem mais fortes. +40% de ouro e experiência, +20% de sorte.'}],difA=()=>DIF[cfgX().dif===undefined?1:cfgX().dif]||DIF[1];
{const c0=cria;cria=function(k,x,z,o={}){const m=c0(k,x,z,o),D=difA();if(D!==DIF[1]&&!m.sosia){m.hp*=D.hp;m.max*=D.hp;m.d*=D.d;m.ouro*=D.g;m.xp*=D.g}if(!m.chefe&&!m.dourado&&!m.tesouro&&nMob()>3&&!m.sosia){if(LONGE.includes(k)&&(m.id%5<3))m.pp='longe';else if(CURAM.includes(k)&&!m.elite&&m.id%5<2)m.pp='cura'}return m}}
{const l0=levaDano;levaDano=function(d,m){const vivo=!(H.morto>0),z=S.zona,f=S.fase[z];l0(d,m);if(vivo&&H.morto>0&&!masm){const q=S.x.qd,rec=agora()-q.t<3e5;q.n=rec?Math.min(4,q.n+1):1;q.t=agora();if(rec&&q.n>1&&f>1){let n=q.n>3?f-1:f;if(faseChefe(n)&&n>1)n--;S.fase[z]=Math.max(S.fase[z],Math.min(n,S.max[z]))}if(q.n>1){aviso(`Fôlego ${q.n-1}: +${(q.n-1)*15}% de vida e +${(q.n-1)*8}% de dano por 5 min`,'coracao')}calc()}}}
const folego=()=>S.x.qd&&S.x.qd.n>1&&agora()-S.x.qd.t<3e5?S.x.qd.n-1:0;
// ---------- mira ----------
const ALVOS=[['perto','Mais perto'],['fraco','Mais fraco'],['forte','Mais forte'],['apoio','Curandeiros']];
pesoAlvo=(m,d)=>{if(H.mira===m.id)return d<13?-60:0;const a=cfgX().alvo||'perto';if(a==='perto'||d>8.5)return 0;return a==='fraco'?-7+m.hp/m.max*4+(m.max/mobHp(nMob()))*.8:a==='forte'?-(m.chefe?8:m.elite?6:Math.min(4,m.max/mobHp(nMob())*2)):m.pp==='cura'?-8:m.pp==='longe'?-4:0};
// ---------- treino: ouro que sobra vira força ----------
const TREI={dano:['Força','dano',.6],vida:['Vigor','vida',.8],critd:['Precisão','critd',1.2],ouro:['Faro para ouro','ouro',.8],rec:['Mãos rápidas','rec',.8]},nvTrei=k=>(S.x.trei||{})[k]||0,custoTrei=k=>Math.round(2500*Math.pow(1.14,nvTrei(k)));
function treina(k,n=1){let q=0;while(q<n&&S.ouro>=custoTrei(k)){S.ouro-=custoTrei(k);S.x.trei[k]=nvTrei(k)+1;q++}if(q){calc();fx('som','equipa');salva()}return q}
// ---------- especialistas: dois caminhos por classe, a partir do nível 15 ----------
const ESP={guerreiro:[{n:'Berserker',d:'Cada golpe cura e a fúria cresce.',b:{dano:22,vel:10},sede:.008},{n:'Guardião',d:'Bloqueia e devolve o golpe.',b:{vida:32,def:10},bloq:.2}],arqueiro:[{n:'Atirador',d:'Flechas que perfuram qualquer couro.',b:{crit:10,critd:45},st:1},{n:'Caçador',d:'Flechas com veneno e um pet mais bravo.',b:{vel:14,esq:6},el:'natureza',pet:1}],mago:[{n:'Piromante',d:'Tudo o que você toca pega fogo.',b:{dano:16,critd:20},el:'fogo'},{n:'Criomante',d:'Golpes que esfriam e congelam.',b:{vida:14,def:8},el:'gelo'}],templario:[{n:'Cruzado',d:'Luz contra os grandes.',b:{dano:14,chefe:30},st:1},{n:'Sacerdote',d:'Cura mais e protege quem está perto.',b:{regen:1,vida:18},bloq:.1}],assassino:[{n:'Duelista',d:'Um alvo de cada vez, sem errar.',b:{crit:8,chefe:28},sede:.006},{n:'Sombra',d:'Difícil de acertar, fácil de temer.',b:{esq:14,vel:10},el:'natureza'}],necro:[{n:'Ceifador',d:'Cada golpe rouba um pouco de vida.',b:{dano:18,critd:20},sede:.01},{n:'Invocador',d:'Os servos nunca vão embora.',b:{vida:16,dano:6},servos:1}]};
const espAt=()=>{const e=S&&S.x&&S.x.esp;return e&&S.cls&&e[S.cls]!==undefined?ESP[S.cls][e[S.cls]]:null};
function escolheEsp(i){if(S.lvl<15)return false;const t=S.x.esp[S.cls]!==undefined;if(S.x.esp[S.cls]===i)return false;if(t){if(S.po<120&&S.forja<1)return false;S.po-=Math.min(S.po,120)}S.x.esp[S.cls]=i;calc();fx('som','nivel');fx('visual');salva();return true}
// ---------- armadilhas e barris ----------
let ARS=[];const ARMT_={barril:{n:'Barril de pólvora',r:3.1,d:7,ef:'fogo',cor:'#ff8b34'},gelo:{n:'Cristal frio',r:3,d:3,ef:'gelo',st:2.4,cor:'#8fe8ff'},esporo:{n:'Cogumelo inchado',r:3.2,d:3,ef:'natureza',v:4,cor:'#9fe05a'},raio:{n:'Pedra de raio',r:3.4,d:5,ef:'raio',cor:'#ffe27a'},espinho:{n:'Espinhos',r:1.35,cor:'#c8b8a0'}};
const ARMZ={floresta:['barril','esporo'],deserto:['barril','espinho'],gelo:['gelo','barril'],pantano:['esporo','espinho'],vulcao:['barril','espinho'],ilhas:['raio','gelo'],ruinas:['espinho','barril'],selva:['esporo','espinho'],cemiterio:['espinho','gelo'],mar:['raio','esporo']};
function poeArms(){for(const a of ARS.slice())if(a.feito||Math.hypot(a.x-H.x,a.z-H.z)>18){fx('armSome',a);ARS.splice(ARS.indexOf(a),1)}if(!S.cls||nMob()<3||masm&&(masm.inv||masm.mundial||masm.grupo||masm.regra==='tempo'))return;const n0=trechoA()*PASSO,l=ARMZ[masm?masm.z:S.zona]||['barril'];for(const i of[5,9]){if(R()>.55)continue;const[x,z]=rota(n0+i),a=R()*6.28,k=pick(l),o={id:++idm,k,x:x+Math.sin(a)*1.9,z:z+Math.cos(a)*1.9,t:rnd(1,3)};ARS.push(o);fx('armPoe',o)}}
function estouraArm(a){if(a.feito||a.k==='espinho')return false;const T_=ARMT_[a.k];a.feito=1;S.c.arm=(S.c.arm||0)+1;fx('armBum',a,T_);comF(T_.n,()=>{for(const m of mobs.slice())if(dist(m,a)<T_.r+m.tam*.3){for(const o of mobs)if(o.g===m.g)o.dorme=0;for(let i=0;i<(T_.v||1);i++)poeEf(m,T_.ef);if(T_.st&&!m.chefe)m.st=Math.max(m.st||0,T_.st);fere(m,T_.d*(m.chefe?.6:1),{cor:1})}});if(dist(a,H)<T_.r*.55&&!(H.inv>0)&&a.k==='barril'){levaDano(H.st.hp*.1,{k:null,d:0,x:a.x,z:a.z,hp:0})}for(const o of ARS)if(o!==a&&!o.feito&&dist(o,a)<4)depois(.25,()=>estouraArm(o));return true}
function tickArm(dt){for(const a of ARS){if(a.feito)continue;if(a.k==='espinho'){if((a.t-=dt)<=0&&dist(a,H)<9){a.t=3.6;const p={id:pid++,tp:'c',solo:1,amigo:1,x:a.x,z:a.z,r:1.35,t:.8,t0:.8,d:1,cor:'#e8c890',arm:a,m:{k:null,hp:1,d:H.st.hp*.07,x:a.x,z:a.z}};PER.push(p)}}else{const n=mobs.filter(m=>!m.dorme&&dist(m,a)<ARMT_[a.k].r*.8).length;if(n>1&&R()<dt*.16)estouraArm(a)}}}
// ---------- ganchos ----------
{const m0=montaTrecho;montaTrecho=function(){PER=[];m0();poeArms()};const i0=limpaTrecho;limpaTrecho=function(){PER=[];H.puxa=null;for(const a of ARS)fx('armSome',a);ARS=[];i0()}}
{const y0=tickY;tickY=function(dt){y0(dt);tickPer(dt);tickEf(dt);tickPP(dt);tickArm(dt);if(CMB.t>0&&(CMB.t-=dt)<=0)CMB.n=0;if(H.mira&&!mobs.some(m=>m.id===H.mira))H.mira=0;const sp=espAt();if(sp&&sp.servos&&acordados().length&&!(H.buff.servos>.2))H.buff.servos=1.2;if(typeof tickN==='function')tickN(dt)}}
{const y0=calcY;calcY=function(b){y0(b);const sp=espAt();if(sp)for(const k in sp.b)b[k]+=sp.b[k];for(const k in TREI)b[TREI[k][1]]+=nvTrei(k)*TREI[k][2];const f=folego();b.vida+=f*15;b.dano+=f*8;b.sorte+=difA().s;if(S.cls==='guerreiro')b.def+=8;if(S.cls==='assassino')b.esq+=9;if(typeof calcN==='function')calcN(b)}}
// troca de recursos no Mercado
const trocaQ=(a,b,q)=>Math.floor(q*VALREC[a]/VALREC[b]*(.55+S.pd.mercado*.02));
function trocaRec(a,b,q){if(a===b||S[a]<q||!S.pd.mercado)return 0;const n=trocaQ(a,b,q);if(n<1)return 0;S[a]-=q;S[b]+=n;fx('som','moeda');salva();return n}
// ---------- o que falta e onde achar ----------
const ONDE=k=>{const z=ORD.find(z=>BIOMAS[z].rec.includes(k));if(k==='ouro')return'lute, venda no Mercado ou faça missões';if(!z)return'fazenda e bichos';const i=BIOMAS[z].rec.indexOf(k),p=BIOMAS[z].pd[i];return`${BIOMAS[z].n}${S.pd[p]?'':`, e ${PREDIOS[p].n} em ${BIOMAS[z].vn}`}`};
const PROXP=['ferreiro','fazenda','viveiro','guilda','serraria','mercado','portal','herbario','mina'];
function travado(){const k=PROXP.find(k=>!S.pd[k]&&!podePd(k)&&!tem(custoPd(k)));if(!k)return null;const c=custoPd(k),f=Object.keys(c).filter(r=>qt(r)<c[r]).sort((a,b)=>qt(a)/c[a]-qt(b)/c[b]);return{k,r:f[0],n:Math.ceil(c[f[0]]-qt(f[0])),f}}
