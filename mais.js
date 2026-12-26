// Sistemas extras: runas, conjuntos, armas lendárias, cozinha, alquimia, pesca, quintal, casa, amizade,
// museu, invasões, mercador, ajudantes, mercenário, caravanas, caçadas, diárias, eventos, renascimento.
const NOVOS=()=>({best:porZ(1),faseS:porZ(1),maxS:porZ(1),sombra:false,brasas:0,renasc:0,run:{},runE:[null,null,null],px:{},iscas:8,iscaT:agora(),pxMax:{},an:{ovo:0,la:0,leite:0},bic:{galinha:0,ovelha:0,vaca:0},bicT:agora(),
 prato:null,pocao:null,mov:{},ami:[0,0,0,0,0,0],amiD:{},lend:{},invU:0,portU:0,merU:{s:0,c:[]},trab:{},merc:null,car:[],rv:porZ(0),rvR:{},cac:null,insig:0,dia:null,evt:0,evtC:{},fz:novoFz(),x:novoX()});
const hash=n=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
var hoje=()=>{const d=new Date(agora());return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
const ami=i=>Math.floor((S.ami[i]||0)/3); // 3 presentes = 1 coração, até 5

// ---------- itens especiais ----------
const CONJ={floresta:{n:'da Mata',b2:['vida',15],b4:['regen',1.2]},deserto:{n:'das Dunas',b2:['ouro',30],b4:['critd',50]},gelo:{n:'da Geada',b2:['def',8],b4:['chefe',35]},pantano:{n:'do Brejo',b2:['esq',7],b4:['dano',28]},vulcao:{n:'da Brasa',b2:['dano',18],b4:['vel',18]},ilhas:{n:'do Céu',b2:['vel',12],b4:['dano',45]},ruinas:{n:'do Castelo',b2:['def',7],b4:['critd',45]},selva:{n:'de Jade',b2:['regen',.6],b4:['vida',30]},cemiterio:{n:'dos Esquecidos',b2:['dano',14],b4:['crit',12]},mar:{n:'das Marés',b2:['ouro',35],b4:['esq',12]}};
const EFEITO={lobos:['Alcateia','às vezes, três lobos atacam o alvo'],tempestade:['Tempestade','às vezes, um raio salta entre cinco inimigos'],sol:['Sol poente','às vezes, o golpe explode em volta'],gigante:['Punho de gigante','às vezes, o golpe vale cinco'],sede:['Sede','cada golpe cura um pouco'],tempo:['Fora do tempo','às vezes, as habilidades voltam mais cedo']};
// ---------- visual dos itens: 21 armaduras e 52 armas por classe ----------
const TEMA='de Couro|do Bosque|de Ferro|de Malha|do Brejo|de Prata|dos Corsários|de Coral|das Geleiras|das Runas|de Mithril|dos Faraós|de Adamante|do Vulcão|dos Demônios|dos Céus|do Abismo|dos Titãs|da Eternidade|do Cosmos|dos Deuses'.split('|');
const ARMN={rustyDagger:'de Treino',huntingSpear:'de Caça',throwSpear1:'do Caçador',throwSpear2:'do Mar',throwSpear3:'das Cinzas',goblinKnife:'dos Goblins',orcAxe:'dos Orcs',drownedTrident:'dos Afogados',grokkAxe:'da Horda',pirateSabre:'dos Piratas',hydraFang:'da Hidra',captainSabre:'do Capitão',frostSpear:'da Nevasca',giantClub:'dos Gigantes',desertScimitar:'do Deserto',pharaohStaff:'do Sol',magmaBlade:'de Magma',dragonClaw:'do Dragão',abyssBlade:'do Vazio'};
const ARMT={E:'Espada',L:'Lança',M:'Martelo',A:'Machado',T:'Tridente',G:'Gancho',S:'Sabre'},ARMK='ELLEMEMEATALESEGTELESTEELETMSEMETLEMETEEMEEEEMESETET';
const AMUL={necro:'do Corvo|da Garra|das Profundezas|da Lua|das Raízes|do Sol Negro|do Gelo|da Ampulheta|da Rosa|do Carneiro|do Trovão|do Grimório|do Dragão|do Coração Frio|do Eclipse|da Harpa|do Cogumelo|da Ametista|da Serpente|dos Cristais',guerreiro:'da Cruz|do Carvalho|de Ferro|do Sapo|Real|do Navegante|de Coral|da Geada|de Ébano|das Folhas|da Águia|do Leão|Rubro|dos Chifres|das Asas|do Olho Roxo|do Labirinto|das Marés|da Estrela|do Sol',arqueiro:'da Folha|do Corvo|da Raposa|da Serpente|do Lince|da Abelha|da Palmeira|da Arara|do Escorpião|da Orquídea|do Tubarão|da Coruja|do Cervo|da Aranha|do Raio|das Raízes|da Fênix|do Dragão|do Eclipse|da Galhada',mago:'da Caveira|do Morcego|do Gelo|do Vampiro|da Lanterna|do Corvo|da Ametista|das Profundezas|do Olho Rubro|do Faraó|do Dragão Ossudo|dos Tentáculos|do Espectro|do Demônio|da Catedral|da Mata Morta|da Aranha|da Coroa Fria|do Eclipse|do Rei Morto'};
const postoIt=(nv,r)=>clamp(Math.floor((nv-1)/4.6)+[0,1,2,4,6,7][r]+(R()*3|0)-1,0,20);
const mesmo6=n=>({guerreiro:n,arqueiro:n,mago:n,templario:n,assassino:n,necro:n,monge:n,druida:n});
const NOMEC={elmo:{guerreiro:'Elmo',arqueiro:'Capuz',mago:'Chapéu',templario:'Elmo',assassino:'Capuz',necro:'Capuz'},peito:{guerreiro:'Armadura',arqueiro:'Gibão',mago:'Manto',templario:'Armadura',assassino:'Gibão',necro:'Manto'},mao2:{guerreiro:'Escudo',templario:'Escudo',arqueiro:'Aljava',mago:'Grimório',assassino:'Punhal',necro:'Crânio'},luvas:mesmo6('Luvas'),anel:mesmo6('Anel'),anel2:mesmo6('Anel'),cinto:mesmo6('Cinto')};
function nomeIt(i){if(i.un){i.n=UNICO[i.un].n;return i}const c=S.cls,v=i.vi;if(i.s==='arma'){const k=GL.ARM[i.wi],t=/_weapon/.test(k)?TEMA[GL.CJN.indexOf(k.split('_')[0])]:ARMN[k];i.n=(BASEC[c]==='guerreiro'?(c==='assassino'?'Lâminas':c==='monge'?'Bastão':ARMT[ARMK[i.wi]]):c==='arqueiro'?'Arco':'Cajado')+' '+t}else i.n=(i.s==='amuleto'?'Amuleto':i.s==='botas'?'Botas':NOMEC[i.s][c])+' '+(i.s==='amuleto'?AMUL[AMUL[c]?c:c==='templario'?'guerreiro':'arqueiro'].split('|')[v%20]:TEMA[v]);return i}
function vesteIt(i){if(i.vi!==undefined)return i;i.vi=i.s==='amuleto'?R()*20|0:postoIt(i.nv,i.r);if(i.s==='arma')i.wi=clamp(Math.round(i.vi*2.55)+(R()*3|0)-1,0,51);return nomeIt(i)}
const icIdx=i=>i.s==='arma'?63+i.wi:i.s==='amuleto'?115+i.vi:({elmo:0,peito:21,botas:42})[i.s]+i.vi;
const atlas=(f,n,c,l)=>`<i class="ig" style="background-image:url(i/${f}.webp);background-size:${c*100}% ${l*100}%;background-position:${n%c/(c-1)*100}% ${l>1?(n/c|0)/(l-1)*100:0}%"></i>`;
let icone=i=>{vesteIt(i);if(SLV[i.s])return`<img class="i3" src="${Mundo.foto('m3:'+(i.s==='mao2'?'mao2'+S.cls:i.s==='anel2'?'anel':i.s)+':'+i.vi)}" alt="">`;return atlas(i.s==='arma'?GL.CW[S.cls]||GL.CL[S.cls]:GL.CL[S.cls],icIdx(i),15,9)};
const RUNAI={chama:0,eco:1,sangue:2,trovao:3,geada:4,fortuna:5,casco:6,ritmo:7},runaIc=k=>atlas('runas',RUNAI[k],13,1);
function enfeita(i){vesteIt(i);const z=masm?masm.z:S.zona;if(i.r>=2)i.cj=z;if(i.s==='arma'){if(i.r>=1)i.el=pick(Object.keys(ELEM));if(i.r>=4){i.ef=pick(Object.keys(EFEITO));S.lend[i.ef]=1}}return i}
const pecas=()=>{const c={};for(const s in S.eq){const i=S.eq[s];if(i&&i.cj)c[i.cj]=(c[i.cj]||0)+1}return c};
const multEl=m=>{const i=S.eq.arma,e=i&&i.el,t=BICHOS[m.k].el;return!e?1:ELEM[e][2]===t?1.35:e===t?.85:1};
const RUNAS={chama:{n:'Runa da chama',d:n=>`a cada 5 golpes, explosão de ${100+n*20}% em volta`},eco:{n:'Runa do eco',d:n=>`${6+n*2}% de chance de repetir o golpe`},sangue:{n:'Runa do sangue',d:n=>`cada golpe cura ${dec1(.3+n*.12)}% da vida`},trovao:{n:'Runa do trovão',d:n=>`${8+n*2}% de chance de raio em 3 inimigos`},geada:{n:'Runa da geada',d:n=>`${6+n*2}% de chance de congelar o alvo`},
 fortuna:{n:'Runa da fortuna',d:n=>`+${n*10}% de ouro`},casco:{n:'Runa do casco',d:n=>`+${n*3}% de defesa`},ritmo:{n:'Runa do ritmo',d:n=>`habilidades ${n*4}% mais rápidas`}};
const dec1=n=>(+n).toLocaleString('pt-BR',{maximumFractionDigits:1});
const RN=[1,3,6,10,16,24,35];
const runaNivel=k=>{let n=0;for(const q of RN)if((S.run[k]||0)>=q)n++;return n},vagasRuna=()=>S.pd.ferreiro>=5?3:2;
const runaNv=k=>S.runE.slice(0,vagasRuna()).includes(k)?runaNivel(k):0;
function ganhaRuna(){const k=pick(Object.keys(RUNAS));S.run[k]=(S.run[k]||0)+1;const l=S.runE.slice(0,vagasRuna()).indexOf(null);if(l>=0&&!S.runE.includes(k))S.runE[l]=k;fx('aviso',RUNAS[k].n,'runa');return k}
function poeRuna(k){const i=S.runE.indexOf(k);if(i>=0)S.runE[i]=null;else{const l=S.runE.slice(0,vagasRuna()).indexOf(null);if(l<0)return false;S.runE[l]=k}calc();return true}
let nGolpe=0;
function procs(m){nGolpe++;const perto=(c,r,q)=>mobs.filter(o=>!o.dorme&&dist(o,c)<r).slice(0,q),c={x:m.x,z:m.z},alvo=()=>m.hp>0?m:maisPerto();let n;
 if((n=runaNv('chama'))&&nGolpe%5===0){fx('efe','sol',c);perto(c,3,9).forEach(o=>fere(o,1+n*.2,{cor:1}))}
 if((n=runaNv('eco'))&&R()*100<6+n*2)depois(.12,()=>{const a=alvo();if(a&&!a.dorme)fere(a,1,{cor:1})});
 if(n=runaNv('sangue'))cura((.3+n*.12)/100);
 if((n=runaNv('trovao'))&&R()*100<8+n*2){const l=perto(c,6,3);fx('efe','raio',c,l);l.forEach(o=>fere(o,.8+n*.08,{cor:1}))}
 if((n=runaNv('geada'))&&R()*100<6+n*2&&m.hp>0&&!m.chefe){m.st=1.1;fx('efe','gelo',c)}
 const e=S.eq.arma&&S.eq.arma.ef;if(!e)return;
 if(e==='sede')cura(.012);else if(e==='tempo'){if(R()<.12){for(let i=0;i<3;i++)H.sk[i]=Math.max(0,H.sk[i]-2);fx('efe','tempo',H)}}
 else if(e==='gigante'){if(R()<.08&&m.hp>0){fx('efe','sol',c);fere(m,5,{cor:1})}}
 else if(R()<.13){if(e==='lobos'){fx('efe','lobos',c);for(let k=0;k<3;k++)depois(.25+k*.12,()=>{const a=alvo();if(a&&!a.dorme)fere(a,1.2,{cor:1})})}else if(e==='tempestade'){const l=perto(c,8,5);fx('efe','raio',c,l);l.forEach(o=>fere(o,1.4,{cor:1}))}else{fx('efe','sol',c);perto(c,3.4,9).forEach(o=>fere(o,2,{cor:1}))}}}

// ---------- cozinha, alquimia, pesca, quintal ----------
const BIC={galinha:{n:'Galinha',p:'ovo',pn:'Ovos',t:600,c:300},ovelha:{n:'Ovelha',p:'la',pn:'Lã',t:1500,c:1400},vaca:{n:'Vaca',p:'leite',pn:'Leite',t:2400,c:4500}};
const PEIXE={lambari:{n:'Lambari',r:0,v:12,c:'#b8c8d4'},tilapia:{n:'Tilápia',r:0,v:18,c:'#8fa07a'},carpa:{n:'Carpa dourada',r:1,v:60,c:'#ffa53a'},tucunare:{n:'Tucunaré',r:1,v:75,c:'#c9b83a'},dourado:{n:'Dourado',r:2,v:260,c:'#ffd24a'},lua:{n:'Peixe-lua',r:2,v:320,c:'#c9d8ff'},pirarucu:{n:'Pirarucu',r:3,v:1200,c:'#d8503f'},fantasma:{n:'Peixe-fantasma',r:4,v:6000,c:'#9ff0ff'}};
const PRATOS={pao:{n:'Pão de trigo',c:{'pl:trigo':6},b:{vida:18},l:1},omelete:{n:'Omelete da Cida',c:{'an:ovo':3,'pl:cenoura':3},b:{dano:12,vida:8},l:1},moqueca:{n:'Moqueca do lago',c:{'px:tilapia':2,'pl:cenoura':4},b:{vel:12,regen:.5},l:2},torta:{n:'Torta de abóbora',c:{'pl:abobora':5,'an:leite':2},b:{ouro:40,xp:15},l:3},queijo:{n:'Queijo da serra',c:{'an:leite':5},b:{def:10,vida:15},l:3},caldo:{n:'Caldo de tucunaré',c:{'px:tucunare':2,'pl:abobora':3},b:{crit:8,critd:30},l:5},banquete:{n:'Banquete da vila',c:{'px:dourado':1,'an:ovo':6,'pl:flor':4,'an:leite':4},b:{dano:25,vida:25,ouro:25,xp:25},l:7}};
const POCOES={forca:{n:'Poção de força',c:{erva:40},b:{dano:12},l:1},casca:{n:'Poção de casca',c:{erva:40,madeira:60},b:{def:10},l:1},faro:{n:'Elixir do faro',c:{erva:80,cristal:20},b:{sorte:45},l:2},pressa:{n:'Elixir da pressa',c:{cristal:40,'an:la':3},b:{vel:16},l:3},sabio:{n:'Tônico do sábio',c:{gelo:20,'pl:flor':3},b:{xp:40},l:4},caca:{n:'Óleo de caça',c:{veneno:12,pele:30},b:{chefe:40},l:6},astral:{n:'Essência astral',c:{estrela:8,enxofre:20,cristal:200},b:{dano:35,critd:50},l:8}};
function prepara(tipo,k){const q=(tipo==='prato'?PRATOS:POCOES)[k],n=S.pd[tipo==='prato'?'cozinha':'alquimia'];if(n<q.l||!paga(q.c))return false;S[tipo]={k,fim:agora()+(30+n*6)*6e4};calc();fx('som','nivel');salva();return true}
const iscaMax=()=>8+S.pd.doca*2;
function repoeIsca(){const t=Math.floor((agora()-S.iscaT)/15e4);if(t>0){S.iscas=Math.min(Math.max(iscaMax(),S.iscas),S.iscas+t);S.iscaT+=t*15e4}}
function fisga(acerto){repoeIsca();if(S.iscas<1)return null;S.iscas--;if(acerto<.12)return'nada';const l=S.pd.doca,w={0:60,1:22+l*3,2:4+l*1.6,3:l>2?.8+l*.5:0,4:l>5?.12*l:0},ks=Object.keys(PEIXE),p=ks.map(k=>w[PEIXE[k].r]*(PEIXE[k].r?.45+acerto*1.3:1));let v=R()*p.reduce((a,b)=>a+b,0),k=ks[0];for(let i=0;i<ks.length;i++)if((v-=p[i])<0){k=ks[i];break}
 S.px[k]=(S.px[k]||0)+1;const cm=Math.round((14+PEIXE[k].r*22)*rnd(.7,1.2)*(1+acerto*.5)),rec=cm>(S.pxMax[k]||0);if(rec)S.pxMax[k]=cm;salva();return{k,cm,rec}}
const bicMax=()=>S.pd.fazenda>=3?Math.min(6,S.pd.fazenda-1):0;
const custoBic=k=>({ouro:Math.round(BIC[k].c*Math.pow(1.7,S.bic[k]))});
function bicProd(){const s=Math.min((agora()-S.bicT)/1000,OFF_MAX),o={};for(const k in BIC)o[k]=Math.floor(S.bic[k]*s/BIC[k].t);return o}
function recolhe(){const p=bicProd();let n=0;for(const k in p){S.an[BIC[k].p]+=p[k];n+=p[k]}if(n){S.bicT=agora();fx('som','moeda');salva()}return n}

// ---------- casa, amizade, museu ----------
const MOVEIS={tapete:{n:'Tapete de lã',c:{ouro:900,'an:la':4},b:['off',8]},lareira:{n:'Lareira',c:{ouro:2500,madeira:150},b:['vida',5]},estante:{n:'Estante',c:{ouro:4000,madeira:220},b:['xp',6]},cama:{n:'Cama macia',c:{ouro:8000,'an:la':12},b:['off',15]},aquario:{n:'Aquário',c:{ouro:12000,'px:carpa':2,cristal:60},b:['sorte',10]},boneco:{n:'Boneco de treino',c:{ouro:25000,minerio:150},b:['dano',6]},poltrona:{n:'Poltrona de pele',c:{ouro:60000,pele:120},b:['regen',.3]},luneta:{n:'Luneta',c:{ouro:9e5,obsidiana:60},b:['crit',4]},arvoren:{n:'Árvore de Natal',b:['ouro',12],evt:'natal'},lanterna:{n:'Lanterna de abóbora',b:['sorte',12],evt:'hallo'},bandeirinhas:{n:'Bandeirinhas',b:['xp',10],evt:'joao'}};
function compraMov(k){if(S.mov[k]||MOVEIS[k].evt||!S.pd.casa||!paga(MOVEIS[k].c))return false;S.mov[k]=1;calc();fx('moveis');fx('som','obra');salva();return true}
const GOSTA=[['minerio',12],['pl:abobora',3],['px:lambari',3],['pele',8],['pl:trigo',10],['an:leite',2]],GOSTA0=[['madeira',30],['pl:trigo',8],['madeira',30],['erva',25],['pl:cenoura',5],['erva',25]];
const AMIB=['reforço 3% mais barato','plantas 3% mais rápidas','venda 3% melhor','+1% de crítico','+3% de experiência','bônus dos pets +4%'];
const gosto=i=>qt(GOSTA[i][0])>=GOSTA[i][1]||S.lvl>25?GOSTA[i]:GOSTA0[i];
function presenteia(i){const[k,q]=gosto(i);if(S.ami[i]>=15||S.amiD[i]===hoje()||qt(k)<q)return false;poe(k,-q);S.ami[i]++;S.amiD[i]=hoje();if(S.ami[i]%3===0){fx('aviso',GENTE[i]+' gosta mais de você','coracao');fx('som','nivel')}else fx('som','moeda');calc();salva();return true}
function museu(){const t=[['Bichos',Object.keys(BICHOS).filter(k=>S.kills[k]).length,Object.keys(BICHOS).length],['Lugares',Object.values(S.lug).reduce((a,l)=>a+l.length,0),ORD.length*NL],['Peixes',Object.keys(S.pxMax).length,Object.keys(PEIXE).length],['Pets',Object.keys(S.pets).length,Object.keys(PETS).length],['Relíquias',Object.keys(S.reliq).length,Object.keys(RELIQ).length],['Runas',Object.keys(S.run).length,Object.keys(RUNAS).length],['Armas lendárias',Object.keys(S.lend).length,Object.keys(EFEITO).length]];const a=t.reduce((x,q)=>x+q[1],0),b=t.reduce((x,q)=>x+q[2],0);return{t,p:a/b}}
const museuB=()=>S.pd.museu?museu().p*(20+S.pd.museu*4):0;

// ---------- ajudantes, mercenário, caravanas, vilas ----------
const vagasTrab=()=>Math.min(6,Math.floor(Object.keys(PREDIOS).filter(k=>!PREDIOS[k].b).reduce((a,k)=>a+S.pd[k],0)/9));
function emprega(k){if(S.trab[k])delete S.trab[k];else if(Object.keys(S.trab).length<vagasTrab())S.trab[k]=1;else return false;salva();return true}
const custoMerc=()=>({ouro:Math.round(120*Math.pow(1.14,S.lvl))});
function contrata(c){if(S.merc&&S.merc.fim>agora()||!paga(custoMerc()))return false;S.merc={c,fim:agora()+36e5};fx('merc');fx('som','equipa');salva();return true}
const mercOn=()=>S.merc&&S.merc.fim>agora();
const precoCar=(k,z)=>{const o=ORD.find(q=>BIOMAS[q].rec.includes(k));return o===z?0:1.3+hash(hoje()+ORD.indexOf(z)*17+Object.keys(REC).indexOf(k)*31)*1.7};
function mandaCar(k,z){const q=50;if(S.car.length>=2||S[k]<q||!aberto(z)||!precoCar(k,z))return false;S[k]-=q;S.car.push({k,z,q,ini:agora(),fim:agora()+72e5,o:Math.round(q*precoRec(k)*precoCar(k,z)*2)});salva();return true}
function voltaCar(i){const c=S.car[i];if(!c||c.fim>agora())return;S.car.splice(i,1);S.ouro+=c.o;S.rv[c.z]+=3;fx('som','moeda');salva();return c}
const rvNv=z=>Math.min(10,Math.floor(Math.sqrt(S.rv[z]/2)));
const rvPronto=z=>[3,6,10].filter(n=>rvNv(z)>=n&&!S.rvR[z+n]);
function recebeRv(z){const n=rvPronto(z)[0];if(!n)return;S.rvR[z+n]=1;const g=S.zona;for(let i=0;i<(n===10?2:1);i++){const it=criaItem0(BIOMAS[z].off+S.best[z],n===3?2:3);it.cj=z;vesteIt(it);ganhaItem(it)}S.ovos[z]+=n===3?1:2;S.chave++;fx('som','nivel');salva()}

// ---------- caçadas e diárias ----------
function novaCac(){const ks=Object.keys(BICHOS).filter(k=>!BICHOS[k].chefe&&aberto(BICHOS[k].b)&&BICHOS[k].f<=S.best[BICHOS[k].b]);return Array.from({length:3},(_,i)=>{const k=ks[Math.floor(hash(hoje()*3+i+S.insig*7+(S.c.cac||0)*13)*ks.length)],n=[25,50,90][i];return{k,n,p:[3,7,14][i]}})}
function aceitaCac(i){if(!S.cac){const c=novaCac()[i];S.cac={...c,q:0};salva()}}
function recebeCac(){const c=S.cac;if(!c||c.q<c.n)return;S.insig+=c.p;S.c.cac=(S.c.cac||0)+1;S.cac=null;premia({ouro:Math.round(mobO(nMob())*c.n*.6)})}
const LOJAC=[{n:'Runa',i:'runa',p:8,r:{runa:1}},{n:'Chave de masmorra',i:'chave',p:5,r:{chave:1}},{n:'Equipamento épico',i:'item',p:18,r:{item:3}},{n:'Ovo do bioma atual',i:'ovo',p:12,z:1},{n:'Equipamento lendário',i:'item',p:80,r:{item:4}}];
function compraCac(i){const l=LOJAC[i];if(S.insig<l.p)return false;S.insig-=l.p;premia(l.z?{[NOVO_OVO[S.zona]]:1}:l.r);return true}
const DIAR=[['mortes',120,'Vença 120 bichos',{po:25}],['colheitas',6,'Colha 6 canteiros',{chave:1}],['coletas',10,'Colete 10 vezes na trilha',{ouro:1}],['toques',30,'Acerte 30 toques',{po:15}]];
function diaria(){if(!S.dia||S.dia.d!==hoje())S.dia={d:hoje(),i:Object.fromEntries(DIAR.map(q=>[q[0],S.c[q[0]]||0])),ok:{}};return S.dia}
const diaP=i=>Math.min(DIAR[i][1],(S.c[DIAR[i][0]]||0)-diaria().i[DIAR[i][0]]);
function recebeDia(i){const d=diaria();if(d.ok[i]||diaP(i)<DIAR[i][1])return;d.ok[i]=1;const r={...DIAR[i][3]};if(r.ouro)r.ouro=Math.round(mobO(nMob())*90);if(Object.keys(d.ok).length===DIAR.length)r.runa=1;premia(r)}

// ---------- mercador viajante, invasão, portal instável ----------
const slotM=()=>Math.floor(agora()/72e5),mercador=()=>hash(slotM())<.5;
function banca(){const s=slotM();if(S.merU.s!==s)S.merU={s,c:[]};const g=Math.pow(1.14,S.lvl),L=[['item',{item:3},900],['runa',{runa:1},500],['chave',{chave:1},300],[NOVO_OVO[S.zona],{[NOVO_OVO[S.zona]]:1},700],['po',{po:80},260],['item',{item:4},9000],['trigo',{'pl:flor':6},350]];const u=L.map((x,i)=>[hash(s*9+i),x]).sort((a,b)=>a[0]-b[0]).slice(0,4);return u.map(([h,x],i)=>({k:x[0],r:x[1],c:Math.round(x[2]*g*(.8+h*.5)),i}))}
function compraMer(i){const b=banca()[i];if(!mercador()||S.merU.c.includes(i)||S.ouro<b.c)return false;S.ouro-=b.c;S.merU.c.push(i);premia(b.r);return true}
const slotI=()=>Math.floor(agora()/288e5),invasao=()=>S.pd.guilda>0&&S.invU!==slotI();
const forte=()=>Math.max(1,Math.max(...ORD.filter(aberto).map(z=>BIOMAS[z].off+S.best[z]))-2);
// ---------- elites, goblin do tesouro e fases dos chefes ----------
const ELITE={veneno:{n:'Venenoso',c:'#8aff6a'},escudo:{n:'Blindado',c:'#8fd0ff'},salto:{n:'Fantasma',c:'#d9a0ff'},furia:{n:'Furioso',c:'#ff7a5a'}};
function especial(m){if(m.chefe||m.dourado||m.mundial||nMob()<5||(masm&&masm.port)||R()>.045)return;m.elite=pick(Object.keys(ELITE));m.tam*=1.35;m.hp=m.max=m.max*3.2;m.ouro*=5;m.xp*=4;m.te=rnd(1,3);if(m.elite==='furia')m.v*=1.35}
function eliteTick(m,dt){if(m.imune>0)m.imune-=dt;m.te-=dt;const d=dist(m,H);if(m.elite==='furia'){m.cd-=dt*.7;return}if(m.te>0)return;
 if(m.elite==='veneno'){m.te=3;if(d<5){levaDano(H.st.hp*.035,m);fx('texto',H,'veneno',ELITE.veneno.c)}}
 else if(m.elite==='escudo'){m.te=7;m.imune=2.2;fx('texto',m,'escudo',ELITE.escudo.c)}
 else if(m.elite==='salto'){m.te=4.5;if(d>2.2){const a=R()*6.28;m.x=H.x+Math.cos(a)*1.6;m.z=H.z+Math.sin(a)*1.6;fx('texto',m,'!',ELITE.salto.c)}}}
let tJ=0;function jorraOuro(m){if(relogio-tJ<.25)return;tJ=relogio;const o=Math.max(1,Math.round(mobO(nMob())*3*(1+H.st.b.ouro/100)));S.ouro+=o;fx('moeda',m,o)}
function faseNova(m){if(!BIOMAS[BICHOS[m.k].b]){m.v*=1.2;m.d*=1.15;m.furia=1;return}if(m.g1===1){fx('aviso',BICHOS[m.k].n+' chamou ajuda!','carga');const ks=Object.keys(BICHOS).filter(k=>BICHOS[k].b===BICHOS[m.k].b&&!BICHOS[k].chefe);for(let i=0;i<3;i++){const a=i*2.1+R();cria(pick(ks),m.x+Math.cos(a)*2.6,m.z+Math.sin(a)*2.6,{hx:m.x,hz:m.z,g:m.g})}}else{m.v*=1.45;m.d*=1.25;m.furia=1;fx('aviso',BICHOS[m.k].n+' ficou furioso!','carga')}}
// Títulos: cada conquista no grau II abre um, e no grau IV outro
var TITULOS=['Caçador|Terror dos Bichos','Derruba-gigantes|Mata-chefes','Viajante|Dono das Estradas','Mãos de Terra|Rei da Colheita','Amigo dos Bichos|Mestre dos Pets','Mineiro de Sombras|Senhor das Masmorras','Alpinista|Topo da Torre','Construtor|Pai da Vila','Dedo de Ouro|Rei do Tesouro','Bom Vizinho|Herói do Povo'].map(t=>t.split('|'));
var meusTit=()=>TITULOS.flatMap((t,i)=>[...(conqNv(i)>1?[t[0]]:[]),...(conqNv(i)>3?[t[1]]:[])]);
function abreEsp(o){masm={sala:0,tier:0,...o};K=0;espera=.3;fila=[];H.morto=0;H.hp=H.st.hp;inicioTrecho();fx('masm');fx('som','carga')}
function defende(){if(!invasao()||masm)return false;S.invU=slotI();abreEsp({inv:1,z:ORD.filter(aberto).pop(),nv:Math.max(1,forte()-1)});salva();return true}
const REGRA={gigantes:{n:'Terra de gigantes',d:'poucos bichos, enormes e cheios de ouro',tam:1.7,hp:2.2,ouro:4,xp:2.5,q:2},formiga:{n:'Formigueiro',d:'bichos minúsculos por todo lado',tam:.6,hp:.45,ouro:1.2,xp:1.2,q:6},chuva:{n:'Chuva de ouro',d:'cada bicho vale três vezes mais ouro',ouro:3,q:3},pressa:{n:'Tudo acelerado',d:'bichos velozes, experiência em dobro',v:1.7,xp:2.2,q:3}};
const slotP=()=>Math.floor(agora()/108e5),portalI=()=>S.pd.portal>0&&S.portU!==slotP()?{z:ORD[Math.floor(hash(slotP()*5)*ORD.length)],regra:Object.keys(REGRA)[Math.floor(hash(slotP()*11)*4)]}:null;
function entraPort(){const p=portalI();if(!p||masm)return false;S.portU=slotP();abreEsp({port:1,z:p.z,regra:p.regra,t0:Math.floor(R()*7),nv:Math.max(1,forte()-3)});salva();return true}
function premioEsp(m,pr){const o=Math.round(mobO(m.nv)*(m.inv?160:120)*(1+H.st.b.ouro/100));S.ouro+=o;pr.ouro=o;pr.po=m.inv?40:30;S.po+=pr.po;ganhaItem(criaItem(m.nv+2,m.inv?3:2),1);pr.itens=1;if(m.inv){S.rep+=2;S.chave++;pr.rep=2}else{ganhaRuna();pr.runa=1}}

// ---------- cruzamento ----------
const VAR=[['Rubi','#e0405a','#ffd0c0'],['Safira','#3f6fe0','#cfe0ff'],['Esmeralda','#2fa870','#d0ffd8'],['Ametista','#9a50d8','#f0d0ff'],['Dourado','#f0b020','#fff4c0']];
const podeCruz=k=>S.pets[k]&&S.pets[k].nv>=5;
function cruza(a,b){if(a===b||!podeCruz(a)||!podeCruz(b)||S.incub.length>=vagasOvo()||!paga({'pl:cenoura':10,po:60}))return false;S.incub.push({t:'cruz',a,b,ini:agora(),fim:agora()+36e5*(1-.05*S.pd.viveiro)});salva();return true}
function chocaCruz(i){const o=S.incub.splice(i,1)[0];S.c.ovos++;const k=R()<.5?o.a:o.b,p=S.pets[k],q=S.pets[k===o.a?o.b:o.a];p.cor=(R()*VAR.length)|0;p.per2=q.per===p.per?pick(Object.keys(PERS).filter(x=>x!==p.per)):q.per;if(p.est<5)p.est++;calc();fx('visual');salva();return{k,dup:true,cruz:VAR[p.cor][0]}}

// ---------- evento de época ----------
const EVENTOS={natal:{n:'Natal no Vale',i:'presente',m:'Presentes',de:1215,ate:106,pet:'rena',mov:'arvoren',d:'Os bichos estão carregando presentes que não são deles.'},joao:{n:'Arraial do Vale',i:'presente',m:'Fichas',de:610,ate:705,pet:'galo',mov:'bandeirinhas',d:'Fogueira acesa, milho no fogo e bichos no meio da quadrilha.'},hallo:{n:'Noite das Abóboras',i:'presente',m:'Doces',de:1020,ate:1103,pet:'abobrinha',mov:'lanterna',d:'Alguém trocou o ouro dos bichos por doces.'}};
const evento=()=>{const d=new Date(),m=(d.getMonth()+1)*100+d.getDate();for(const k in EVENTOS){const e=EVENTOS[k];if(e.de>e.ate?m>=e.de||m<=e.ate:m>=e.de&&m<=e.ate)return{k,...e}}return null};
const LOJAE=e=>[{n:PETS[e.pet].n,p:180,k:'pet',f:'pet:'+e.pet,un:1},{n:MOVEIS[e.mov].n+' para a casa',p:90,k:'mov',i:'vila',un:1},{n:'Chave de masmorra',p:30,k:'chave',i:'chave'},{n:'Runa',p:45,k:'runa',i:'runa'},{n:'Equipamento épico',p:70,k:'item',i:'item'}];
function compraEvt(i){const e=evento();if(!e)return false;const l=LOJAE(e)[i];if(S.evt<l.p||l.k==='pet'&&S.pets[e.pet]||l.k==='mov'&&S.mov[e.mov])return false;S.evt-=l.p;if(l.k==='pet'){S.pets[e.pet]={nv:1,xp:0,est:0,per:pick(Object.keys(PERS))};fx('petsMudou')}else if(l.k==='mov'){S.mov[e.mov]=1;fx('moveis')}else premia({[l.k]:l.k==='item'?3:1});calc();fx('som','nivel');salva();return true}

// ---------- mundo sombrio e renascimento ----------
const podeSomb=()=>S.best.gelo>10,podeRen=()=>S.best.deserto>10&&S.lvl>=25;
function trocaSomb(){if(!podeSomb()||masm)return;[S.fase,S.faseS]=[S.faseS,S.fase];[S.max,S.maxS]=[S.maxS,S.max];S.sombra=!S.sombra;S.auto=true;calc();vaiPara(S.zona)}
const ganhoRen=()=>Math.floor(ORD.reduce((a,z)=>a+S.max[z]-1,0)*.5*(S.sombra?0:1)+Math.max(0,S.lvl-20)*.8);
function renasce(){if(!podeRen()||S.sombra||masm)return false;const g=ganhoRen();S.brasas+=g;S.renasc++;S.lvl=1;S.xp=0;S.tal={};S.ouro=500;S.inv=[];for(const s in S.eq)S.eq[s]=null;for(const s in S.ref)S.ref[s]=0;for(const z of ORD)S.fase[z]=S.max[z]=1;S.zona='floresta';S.trecho=0;S.auto=true;S.caiu=false;S.taxa=.25;calc();H.hp=H.st.hp;fx('visual');vaiPara('floresta',1);return g}

// ---------- ganchos ----------
function extraCalc(b){if(typeof calcY==='function')calcY(b);calcF(b);const rb=Rede.bonus();b.xp+=rb;b.ouro+=rb;
 const c=pecas();for(const z in c){if(c[z]>=2)b[CONJ[z].b2[0]]+=CONJ[z].b2[1];if(c[z]>=4)b[CONJ[z].b4[0]]+=CONJ[z].b4[1]}
 b.ouro+=runaNv('fortuna')*10;b.def+=runaNv('casco')*3;
 for(const[t,T_]of[['prato',PRATOS],['pocao',POCOES]]){const q=S[t];if(q&&q.fim>agora())for(const k in T_[q.k].b)b[k]+=T_[q.k].b[k]}
 for(const k in S.mov)b[MOVEIS[k].b[0]]+=MOVEIS[k].b[1];
 b.crit+=ami(3);b.xp+=ami(4)*3;const m=museuB();b.dano+=m*.5;b.vida+=m*.5;b.ouro+=m;
 for(const k in S.pets){const p=S.pets[k];if(S.pet===k){const e=petBonus(k)*(.04*ami(5)+(p.cor!==undefined?.3:0));b[PETS[k].a]+=e;if(p.per2)b[PERS[p.per2].a]+=PERS[p.per2].v}}
 b.rec+=rvNv(S.zona)*3;b.dano+=S.brasas*2;b.vida+=S.brasas*2;b.ouro+=S.brasas*2;b.xp+=S.brasas;
 if(S.sombra){b.sorte+=60;b.ouro+=80;b.xp+=50}}
function extraMorre(m){if(typeof morreY==='function')morreY(m);if(S.cac&&S.cac.k===m.k&&S.cac.q<S.cac.n&&++S.cac.q===S.cac.n){fx('aviso','Caçada completa! Volte à Guilda','missoes');fx('som','nivel')}
 if(m.chefe&&!masm&&!m.vilao)S.rv[S.zona]++;const e=evento();if(e&&R()<(m.chefe?1:.22)){const q=m.chefe?8:m.dourado?5:1;S.evt+=q;fx('presente',m,q)}
 if(m.dourado&&R()<.4)ganhaRuna()}
let tMerc=0,tFaz=0;
let tFz=0;let tSv=0;function extraTick(dt){combX(dt);if(typeof tickY==='function')tickY(dt);if(H.buff.servos>0&&(tSv-=dt)<=0){tSv=.75;const a=mobs.filter(m=>!m.dorme&&dist(m,H)<8)[0];if(a){fere(a,.5,{cor:1});fx('servo',a)}}if((tFz+=dt)>2){tFz=0;tickF()}Rede.tick(dt);for(const m of mobs)if(m.elite&&!m.rem&&!m.dorme&&!(m.st>0))eliteTick(m,dt);tMerc-=dt;if(tMerc<=0&&mercOn()&&!(H.morto>0)){const a=mobs.filter(m=>!m.dorme&&dist(m,H)<8).sort((x,y)=>dist(x,H)-dist(y,H))[0];if(a){tMerc=CLS[S.merc.c].int*1.15;fx('mercAtaca',a);depois(.2,()=>{if(a.hp>0)fere(a,.45)})}}
 if((tFaz-=dt)<=0){tFaz=3;repoeIsca();if(S.trab.fazenda){colheTudo();if(S.can.some((c,i)=>!c&&i<canteiros()))plantaTudo()}if(S.trab.quintal&&agora()-S.bicT>6e5)recolhe()}}
function extraFora(s){tickF();s=Math.min(s,OFF_MAX);if(S.trab.fazenda&&canteiros()){const k=S.semente,n=Math.max(0,Math.floor(s/tempoPl(k)-1)*canteiros()),q=Math.min(n,Math.floor(S.ouro/PLANTAS[k].c));if(q>0){S.ouro-=q*PLANTAS[k].c;S.plantas[k]+=q*PLANTAS[k].q;S.c.colheitas+=q}}}
