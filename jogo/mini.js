// Fazenda extra (mapas, corrida, concurso, raposa, turistas), minijogos e festivais: regras.
const novoZ=()=>({cor:{d:0,n:0,v:0},quei:{s:-1},rap:{n:-1,fim:0},tur:{s:-1,l:[],e:0},tp:{},cartas:{},pl:{},def:{r:0,d:0},...(typeof novoS==='function'?novoS():{})});
// ---------- 95: fazenda submersa e nas nuvens ----------
const MAPF={t:{n:'Fazenda do vale',nv:1,c:0,d:'Onde tudo começou.'},mar:{n:'Fazenda submersa',nv:10,c:6000,d:'Algas, pérolas e corais. As plantas daqui só crescem aqui.'},ceu:{n:'Fazenda nas nuvens',nv:16,c:15000,d:'Algodão-doce, estrelas e raios em lote.'}};
const PX_=(n,t,c,v,q,nv,f,a,l,mp)=>({...L_(n,'0123',t,c,v,q,nv,f,a,l),mp});
Object.assign(PLF,{alga:PX_('Alga crocante',18,20,22,4,10,'alto','#5fd08a','#2f8a6a','mar'),coral:PX_('Coral rosa',45,60,78,3,11,'arbusto','#ff7a9a','#c04a7a','mar'),perola:PX_('Pérola',120,160,520,1,14,'rasteira','#f4f0ff','#4fb0a0','mar'),anemona:PX_('Anêmona',70,90,105,3,17,'flor','#b06aff','#3f9a8a','mar'),
 algodoce:PX_('Algodão-doce',30,40,48,4,16,'arbusto','#ffb0dc','#e8f4ff','ceu'),estrelinha:PX_('Estrelinha',80,110,140,3,18,'flor','#ffe04a','#bfe0ff','ceu'),raiolote:PX_('Raio em lote',50,70,64,4,20,'alto','#8fe0ff','#d8f0ff','ceu'),luaz:PX_('Lua-cheia',240,320,1100,1,22,'rasteira','#fff6c8','#c8d8ff','ceu')});
const mapaAt=()=>S.fz.mp||'t',temMapa=k=>k==='t'||!!(S.fz.maps&&S.fz.maps[k])||mapaAt()===k;
const outrosO=()=>Object.values(S.fz.maps||{}).flatMap(m=>m.o),todosO=()=>S.fz.maps?[...S.fz.o,...outrosO()]:S.fz.o;
pdF=t=>todosO().filter(o=>o.t===t);temPd=t=>todosO().some(o=>o.t===t);
{const p0=podeSem;podeSem=k=>PLF[k]?(PLF[k].mp||'t')===mapaAt()&&p0(k):mapaAt()==='t'&&p0(k);const q0=possoF;possoF=()=>q0().filter(k=>!PLF[k]||!PLF[k].mp||temMapa(PLF[k].mp))}
function vaiMapa(k){const f=S.fz,m=MAPF[k];if(mapaAt()===k)return false;f.maps=f.maps||{};if(!temMapa(k)){if(f.nv<m.nv||!pagaF(m.c))return false;f.maps[k]={o:[],lo:[4]};for(let i=0;i<9;i++)f.maps[k].o.push({i:f.id++,t:i<6?'pedra':'mato',x:8+i%4*2,y:8+(i/4|0)*3,r:i%4});diario('Abriu a '+m.n.toLowerCase())}f.maps[mapaAt()]={o:f.o,lo:f.lo};f.o=f.maps[k].o;f.lo=f.maps[k].lo;f.mp=k;delete f.maps[k];sujaF();fx('fzMapa');salva();return true}
// ---------- 91: corrida de cabras ----------
const CORR=['Trovoada','Dona Lã','Cometa','Pé-de-Pano','Ventania','Malhada','Foguete','Rainha','Sossega','Bigode'];
const cabraM=()=>S.fz.an.filter(a=>a.k==='cabra'&&adulto(a)).sort((a,b)=>b.ca-a.ca)[0];
function grade(){const c=S.x.cor;if(c.d!==hoje()){c.d=hoje();c.n=0}const s=hoje()*7+c.n*31,m=cabraM(),l=Array.from({length:m?3:4},(_,i)=>({n:CORR[(Math.floor(hash(s)*CORR.length)+i*3)%CORR.length],f:.8+hash(s+i*5)*.4}));if(m)l.push({n:m.n,f:.82+m.ca*.0042,eu:1});const t=l.reduce((a,b)=>a+Math.pow(b.f,6),0);return l.map(q=>({...q,od:Math.max(1.3,Math.round(.92*t/Math.pow(q.f,6)*10)/10)}))}
const CORMAX=10;
function sorteiaCor(l,torc){const p=l.map((q,i)=>Math.pow(q.f*(i===torc.i?1+torc.b:1),6)),t=p.reduce((a,b)=>a+b,0);let v=R()*t;for(let i=0;i<p.length;i++)if((v-=p[i])<0)return i;return 0}
// ---------- 93: concurso de queijo ----------
const QUEI={queijocabra:62,queijo:58,docecabra:70,manteiga:44},JURI=[['Dona Cida','gosto'],['Tomé','textura'],['Prefeito Amaro','cheiro']];
function concorre(k){if(S.x.quei.s===semanaF()||!QUEI[k]||qF(k)<1)return false;poeF(k,-1);const cs=S.fz.an.filter(a=>a.k==='cabra'),ca=cs.length?cs.reduce((a,b)=>a+b.ca,0)/cs.length:0,n=JURI.map(()=>clamp(Math.round((QUEI[k]+ca*.22+S.fz.nv*.5+rnd(-9,12))/10*10)/10,1,10)),eu=n.reduce((a,b)=>a+b,0),r=[['Fazenda Boa Vista',rnd(16,24)],['Sítio do Nico',rnd(14,22)],['Rancho Iara',rnd(17,26)],['Quintal da Benta',rnd(13,21)]].map(q=>[q[0],Math.round(q[1]*10)/10]),l=[...r,['Você',Math.round(eu*10)/10]].sort((a,b)=>b[1]-a[1]),pos=l.findIndex(q=>q[0]==='Você')+1;S.x.quei={s:semanaF(),k,n,l,pos};S.fz.m+=[0,2500,1200,600,200,200][pos];if(pos===1){premia({runa:1,chave:1});diario('Ganhou o concurso de queijo da semana')}xpF(30);salva();return true}
// ---------- 94: raposa ----------
const noiteN=()=>Math.floor(agora()/1000/DIA),temAve=()=>S.fz.an.some(a=>['galinha','pato','coelho'].includes(a.k)&&adulto(a)),rapOn=()=>S.x.rap.fim>agora();
function tickRap(){const r=S.x.rap;if(r.fim&&r.fim<=agora()){r.fim=0;const k=qF('ovo')>0?'ovo':qF('ovopata')>0?'ovopata':null,q=k?Math.min(5,qF(k)):0;let t;if(k){poeF(k,-q);t=`A raposa levou ${q} ${nomeF(k).toLowerCase()}`}else{const m=Math.round(S.fz.m*.04);S.fz.m-=m;t=`A raposa assustou os bichos e derrubou ${m} moedas no brejo`}S.fz.log.unshift({t,h:agora()});evtFala(t,'faz');fx('fzMuda')}if(!ehNoite()||r.n===noiteN()||!temAve())return;r.n=noiteN();if(R()>.4)return;if(guardaF(S.fz.cao)){S.fz.log.unshift({t:'O cachorro espantou uma raposa',h:agora()});return}r.fim=agora()+45e3;evtFala('Raposa na fazenda! Toque nela','faz');fx('fzMuda')}
function espanta(){if(!rapOn())return;S.x.rap.fim=0;const m=25+S.fz.nv*8;S.fz.m+=m;xpF(6);evtFala(`Raposa espantada: +${m} moedas`,'fmoe');fx('som','dourado');fx('fzMuda')}
// ---------- 96: turistas ----------
const TURN='Família Souza|Casal de Curitiba|Dona Neide|Turma da escola|Um poeta|Dois mochileiros|Vovô Arlindo|Uma fotógrafa|Os gêmeos|Um crítico famoso'.split('|');
function notaF(){const f=S.fz,b=beleza(),bi=new Set(f.an.map(a=>a.k)).size,pl=new Set(todosO().filter(o=>o.p).map(o=>o.p.k)).size,mt=f.o.filter(o=>o.t==='mato').length;return{b:Math.min(5,b/40),bi:Math.min(5,bi*.8),pl:Math.min(5,pl*.7),li:Math.max(0,5-mt*.4)}}
function tickTur(){const t=S.x.tur,s=vezS(3);if(t.s===s||S.fz.nv<3)return;t.s=s;const q=notaF(),md=(q.b*1.3+q.bi+q.pl+q.li)/4.3,n=2+Math.floor(md),L=[['b','Tudo tão bonito!','Faltam flores e enfeites.'],['bi','Os bichos roubaram a cena.','Queria ver mais bichos.'],['pl','Que horta caprichada!','Quase não tinha o que ver na horta.'],['li','Limpinha e bem cuidada.','Tropecei no mato.']];t.l=[];let g=0;for(let i=0;i<n;i++){const e=clamp(Math.round(md+rnd(-.9,.9)),1,5),c=pick(L);t.l.push({n:TURN[(s*3+i)%TURN.length],e,t:q[c[0]]>2.5?c[1]:c[2]});g+=e*(4+S.fz.nv*2)}t.g=Math.round(g);t.e=Math.round(t.l.reduce((a,b)=>a+b.e,0)/n*10)/10}
function recebeTur(){const t=S.x.tur;if(!t.g)return;S.fz.m+=t.g;xpF(t.g*.05);t.g=0;fx('som','moeda');salva()}
// ---------- 92: cabra que luta ----------
let tCab=0;function tickCab(){const a=S.x.cabra&&S.fz.an.find(q=>q.i===S.x.cabra);if(!a||(tCab-=1)>0||H.morto>0)return;const m=acordados().filter(q=>dist(q,H)<7)[0];if(!m)return;tCab=3;fx('cabeca',m);comF('Cabra',()=>depois(.25,()=>{if(m.hp>0){if(!m.chefe)m.st=Math.max(m.st||0,.9);fere(m,.7+a.ca*.006,{cor:1})}}))}
function tickZ(){tickCab();tickRap();tickTur();if(typeof tickS==='function')tickS()}
// ---------- 97: forja com ritmo (têmpera permanente) ----------
{const b0=base;base=(slot,it)=>b0(slot,it)*(1+(it.tp||0)/100)}
const custoTemp=()=>({ouro:ouroE(22),madeira:20+S.lvl*2});
function tempera(s,q){const i=S.eq[s];if(!i)return 0;const v=Math.round(q*12*10)/10,a=i.tp||0;if(v>a)i.tp=v;xpProf('ferreiro',4+Math.round(q*8));calc();salva();return v}
// ---------- 98: cartas com bichos ----------
const TIER2=b=>BIOMAS[b]?TIER(b):7;
const forcaC=k=>{const B=BICHOS[k],i=TIER2(B.b);return B.chefe?9+i:2+i+Math.floor((B.f||1)/2)+(S.x.cartas[k]?2:0)};
const RIVAL=[['Ritinha, 8 anos',0],['Seu Nico',1],['Dona Cida',2],['Iara',3],['Tomé',4],['O mercador',5],['Um goblin trapaceiro',6],['Malaquias',8]];
const maoC=(l,n)=>{const c=l.slice();const o=[];while(o.length<n&&c.length)o.push(c.splice(R()*c.length|0,1)[0]);return o};
const baralho=()=>Object.keys(BICHOS).filter(k=>S.kills[k]&&BIOMAS[BICHOS[k].b]);
function lutaC(a,b){const e=BICHOS[a].el,f=BICHOS[b].el,x=forcaC(a)+(ELEM[e]&&ELEM[e][2]===f?4:0),y=(BICHOS[b].chefe?9:2+Math.floor((BICHOS[b].f||1)/2))+TIER2(BICHOS[b].b)+(ELEM[f]&&ELEM[f][2]===e?4:0);return{x,y,v:Math.sign(x-y)}}
// ---------- 99: pesca lendária ----------
const LEND={carpaim:{n:'Carpa Imperial',f:1,l:3,c:'#ffb52e',d:'Dizem que já foi coroada.'},boto:{n:'Boto Encantado',f:1.35,l:5,c:'#ff9ac0',d:'Usa chapéu aos sábados.'},leviata:{n:'Leviatã do Lago',f:1.8,l:8,c:'#4f8ad8',d:'O lago é que mora nele.'}};
function ganhaLend(k){const n=S.x.pl[k]=(S.x.pl[k]||0)+1;if(n===1){diario('Pescou: '+LEND[k].n);S.x.po2+=2}calc();const r={ouro:ouroE(120*LEND[k].f),po:30};if(n===1)r.item=3;else r.item=2;premia(r);return r}
function calcZ(b){for(const k in S.x.pl){b.sorte+=5;b.off+=5}if(typeof calcS==='function')calcS(b)}
// ---------- 100: defesa em turnos ----------
const TROP={guarda:{n:'Guarda',e:'🛡️',c:2,hp:9,d:1,a:1},arqueira:{n:'Arqueira',e:'🏹',c:3,hp:3,d:2,a:9},maga:{n:'Maga',e:'🔥',c:5,hp:3,d:2,a:4,ar:1},curandeira:{n:'Curandeira',e:'🌿',c:3,hp:3,d:0,a:0,cu:2}};
const novaDef=()=>({t:0,en:7,vida:5,u:{},m:[],fim:0,esc:'guarda',id:1});
function ondaDef(g){const t=g.t;if(t>13)return;const n=Math.min(5,1+Math.floor(t/3)+(t%5===4?1:0));const l=[0,1,2,3,4].sort(()=>R()-.5).slice(0,n);for(const y of l){const f=t>8&&R()<.35?'urso':R()<.3?'lobo':'cogumelo';g.m.push({id:g.id++,x:6,y,k:f,hp:{urso:9,lobo:3,cogumelo:4}[f]+Math.floor(t/4),v:f==='lobo'?2:1,d:f==='urso'?3:1})}}
function turnoDef(g){ // tropas atacam, depois os bichos andam
 for(const p in g.u){const u=g.u[p],[x,y]=p.split(',').map(Number),T_=TROP[u.k];if(T_.cu){for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const o=g.u[(x+a)+','+(y+b)];if(o)o.hp=Math.min(TROP[o.k].hp,o.hp+T_.cu)}continue}const al=g.m.filter(m=>m.y===y&&m.x>=x&&m.x-x<=T_.a).sort((a,b)=>a.x-b.x)[0];if(al){al.hp-=T_.d;if(T_.ar)g.m.forEach(m=>{if(m!==al&&Math.abs(m.x-al.x)<2&&Math.abs(m.y-al.y)<2)m.hp-=1})}}
 const mo=g.m.filter(m=>m.hp<=0).length;g.en+=1+mo;g.m=g.m.filter(m=>m.hp>0);
 for(const m of g.m.sort((a,b)=>a.x-b.x))for(let s=0;s<m.v;s++){const u=g.u[(m.x-1)+','+m.y];if(u){u.hp-=m.d;if(u.hp<=0)delete g.u[(m.x-1)+','+m.y];break}if(g.m.some(o=>o!==m&&o.y===m.y&&o.x===m.x-1))break;m.x--;if(m.x<0){g.vida--;m.hp=0;break}}
 g.m=g.m.filter(m=>m.hp>0);g.t++;ondaDef(g);if(g.vida<=0)g.fim=-1;else if(g.t>13&&!g.m.length)g.fim=1;return g}
function agoraZ(p){const x=S.x;if(x.tur.g)p('Turistas deixaram gorjeta',x.tur.e+' de 5 estrelas','fzxt','faz',6);if(rapOn())p('Raposa na fazenda!','Toque nela para espantar','fazenda','faz',9);if(x.quei.s!==semanaF()&&Object.keys(QUEI).some(k=>qF(k)>0))p('Concurso de queijo','Mande o seu melhor','fzxq','fven',5);if(typeof agoraS==='function')agoraS(p)}
// ---------- 89: um festival por estação ----------
Object.assign(EVENTOS,{verao:{n:'Festival do Sol',m:'Conchas',de:107,ate:209,pet:'caranguejo',mov:'guardasol',d:'O vale vira praia, e os bichos roubaram as conchas.'},carnaval:{n:'Carnaval do Vale',m:'Confetes',de:210,ate:305,pet:'arara',mov:'estandarte',d:'O bloco saiu, e os bichos foram atrás.'},outono:{n:'Festa da Colheita',m:'Espigas',de:401,ate:425,pet:'esquilo',mov:'cesta',d:'Celeiros cheios, e bichos com as bochechas também.'},inverno:{n:'Festival das Luzes',m:'Lanternas',de:715,ate:810,pet:'coelhoneve',mov:'bonecon',d:'Quem perdeu a lanterna? Todo mundo.'},primavera:{n:'Festa das Flores',m:'Pétalas',de:922,ate:1010,pet:'borboleta',mov:'vasao',d:'Tudo floresceu, até a armadura do Tomé.'}});
