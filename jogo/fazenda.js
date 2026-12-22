// Fazenda: um jogo dentro do jogo, com moeda, nível e terreno próprios. Aqui ficam dados e regras; nada desenha.
const FZN=24,EST=['Primavera','Verão','Outono','Inverno'],MIN=6e4;
const estacao=()=>Math.floor(agora()/864e5)%4,diaF=()=>Math.floor(agora()/864e5),semanaF=()=>Math.floor((agora()/864e5+3)/7);
// n nome, s estações (0 a 3), t minutos, c semente, v valor, q rende, nv nível, f forma, a cor do fruto, l cor da folha
const L_=(n,s,t,c,v,q,nv,f,a,l)=>({n,s,t,c,v,q,nv,f,a,l});
const PLF={
 trigo:L_('Trigo','012',2,2,3,3,1,'alto','#e8c04a','#c9b04a'),cenoura:L_('Cenoura','0123',4,4,5,3,1,'raiz','#ff8b34'),alface:L_('Alface','03',3,3,4,3,1,'folha','#9be36a'),
 milho:L_('Milho','12',8,8,10,3,2,'alto','#ffd24a'),batata:L_('Batata','023',10,10,12,3,3,'raiz','#c9a05a'),tulipa:L_('Tulipa','0',14,12,18,2,4,'flor','#ff7bb0'),tomate:L_('Tomate','1',12,14,13,4,4,'arbusto','#e2483d'),
 morango:L_('Morango','01',15,20,18,4,5,'baixo','#f0304a'),cebola:L_('Cebola','03',14,16,19,3,6,'raiz','#d8a0c0'),abobora:L_('Abóbora','2',25,30,80,1,6,'rasteira','#ff8a2b'),feijao:L_('Feijão','12',18,18,17,4,7,'arbusto','#7a4d33'),
 algodao:L_('Algodão','1',28,34,36,3,8,'arbusto','#fdfbf4'),lirio:L_('Lírio-da-neve','3',30,34,46,2,8,'flor','#f0f6ff'),girassol:L_('Girassol','1',35,40,56,2,9,'flor','#ffcf3a'),rosa:L_('Rosa','0',40,45,62,2,10,'flor','#e2304a'),
 cafe:L_('Café','02',55,60,50,4,10,'arbusto','#a83a2a'),uva:L_('Uva','12',50,55,46,4,11,'arbusto','#7a4ad0'),pimenta:L_('Pimenta','1',40,50,46,4,12,'baixo','#ff3b2a'),beterraba:L_('Beterraba','23',45,52,64,3,13,'raiz','#a02a5a'),repolho:L_('Repolho-roxo','03',55,60,78,2,13,'folha','#9a6ad0'),
 cana:L_('Cana','1',65,70,64,4,14,'alto','#a8d86a'),lavanda:L_('Lavanda','01',70,80,82,3,15,'flor','#b08aff'),arroz:L_('Arroz','01',60,66,42,6,15,'alto','#f0e6b0'),berinjela:L_('Berinjela','12',80,85,90,3,16,'arbusto','#5a2a8a'),melancia:L_('Melancia','1',110,120,350,1,17,'rasteira','#3f9a4a'),
 cha:L_('Chá','03',85,100,72,5,18,'folha','#3f8a4a'),cacau:L_('Cacau','12',140,150,125,4,19,'arbusto','#8a4b2a'),abacaxi:L_('Abacaxi','1',170,180,460,1,21,'rasteira','#f0b83a'),baunilha:L_('Baunilha','01',200,220,190,3,23,'flor','#fff3c0'),acafrao:L_('Açafrão','23',240,300,270,3,25,'flor','#c06aff'),
 // plantas mágicas: comer fortalece o herói
 forcaroot:{...L_('Raiz da força','0123',120,150,60,1,8,'magica','#ff6a3a'),m:['dano',25]},florvida:{...L_('Flor da vida','0123',120,170,65,1,12,'magica','#6affa0'),m:['vida',30]},cogulua:{...L_('Cogumelo-lua','0123',150,220,80,1,16,'magica','#8fb8ff'),m:['sorte',60]},trevo:{...L_('Trevo dourado','0123',150,260,90,1,20,'magica','#ffd24a'),m:['ouro',35]}};
// espécies que só nascem no laboratório, cruzando duas plantas
const HIB={arcoiris:{...L_('Milho arco-íris','012',20,30,60,3,1,'alto','#ff7bd0'),x:['milho','tulipa']},gelorango:{...L_('Morango de gelo','0123',30,45,85,3,1,'baixo','#8fe0ff'),x:['morango','lirio']},lanterna:{...L_('Abóbora-lanterna','23',45,60,240,1,1,'rasteira','#ff5a1a'),x:['abobora','pimenta']},rosaouro:{...L_('Rosa dourada','01',70,90,190,2,1,'flor','#ffcf3a'),x:['rosa','girassol']},uvaestrela:{...L_('Uva-estrela','12',90,110,150,4,1,'arbusto','#ff9aff'),x:['uva','lavanda']},quadrada:{...L_('Melancia quadrada','12',150,200,900,1,1,'rasteira','#2a7a5a'),x:['melancia','beterraba']},chocoflor:{...L_('Flor de chocolate','0123',120,160,320,2,1,'flor','#6a3a22'),x:['cacau','baunilha']},trevolua:{...L_('Trevo-lua','0123',180,300,700,1,1,'magica','#d0b0ff'),x:['trevo','cogulua'],m:['xp',45]}};
const pl_=k=>PLF[k]||HIB[k];
// árvores: g minutos até crescer, t minutos entre colheitas
const ARV={macieira:{n:'Macieira',p:'maca',c:180,nv:3,g:60,t:60,q:4},laranjeira:{n:'Laranjeira',p:'laranja',c:320,nv:6,g:90,t:80,q:4},bananeira:{n:'Bananeira',p:'banana',c:520,nv:9,g:120,t:100,q:6},limoeiro:{n:'Limoeiro',p:'limao',c:700,nv:12,g:120,t:90,q:5},cerejeira:{n:'Cerejeira',p:'cereja',c:1400,nv:16,g:180,t:140,q:6},coqueiro:{n:'Coqueiro',p:'coco',c:2400,nv:20,g:240,t:180,q:4}};
const FRU={maca:{n:'Maçã',v:16,a:'#e2483d'},laranja:{n:'Laranja',v:24,a:'#ff9a2e'},banana:{n:'Banana',v:26,a:'#ffe04a'},limao:{n:'Limão',v:32,a:'#a8e04a'},cereja:{n:'Cereja',v:60,a:'#c01a3a'},coco:{n:'Coco',v:110,a:'#7a4d33'}};
const BICHO={cabra:{n:'Cabra',casa:'aprisco',c:220,nv:1,p:'leitecabra',t:20,cr:90,nomes:'Pipoca|Berenice|Mimosa|Bolota|Chifruda|Farofa|Jurema|Paçoca'},galinha:{n:'Galinha',casa:'galinheiro',c:60,nv:2,p:'ovo',t:8,cr:30,nomes:'Cocó|Gertrudes|Penosa|Clotilde|Canja'},pato:{n:'Pato',casa:'galinheiro',c:160,nv:5,p:'ovopata',t:16,cr:45,nomes:'Quack|Donizete|Marreco|Pingo'},coelho:{n:'Coelho',casa:'galinheiro',c:260,nv:8,p:'angora',t:30,cr:40,nomes:'Orelha|Cenourinha|Fofo|Pompom'},ovelha:{n:'Ovelha',casa:'aprisco',c:380,nv:6,p:'lanova',t:40,cr:100,nomes:'Nuvem|Lãzinha|Dolores|Merino'},vaca:{n:'Vaca',casa:'curral',c:600,nv:7,p:'leitevaca',t:35,cr:150,nomes:'Mimosa|Estrela|Malhada|Princesa'},porco:{n:'Porco',casa:'chiqueiro',c:900,nv:10,p:'trufa',t:60,cr:120,nomes:'Bacon|Rosinha|Torresmo|Lama'},cavalo:{n:'Cavalo',casa:'curral',c:2500,nv:13,p:null,t:90,cr:240,nomes:'Trovão|Faísca|Relâmpago|Pampa'}};
const DAN={ovo:{n:'Ovo',v:14},leitecabra:{n:'Leite de cabra',v:42},ovopata:{n:'Ovo de pata',v:30},angora:{n:'Pelo angorá',v:55},lanova:{n:'Lã',v:70},leitevaca:{n:'Leite',v:60},trufa:{n:'Trufa',v:120},mel:{n:'Mel',v:48}};
// produtos: d desenho, a cor, i ingredientes, t minutos, v valor, nv nível, q rende, r serve no restaurante
const R_=(n,d,a,i,t,v,nv,r=0,q=1)=>({n,d,a,i,t,v,nv,r,q});
const REFI={
 moinho:{racao:R_('Ração','saco','#c9a05a',{trigo:2},1,3,1,0,3),farinha:R_('Farinha','saco','#f6f0e0',{trigo:3},3,14,2),fuba:R_('Fubá','saco','#ffd24a',{milho:3},6,44,3),acucar:R_('Açúcar','saco','#ffffff',{cana:3},20,260,14),pocafe:R_('Café moído','saco','#6a3a22',{cafe:3},18,210,10)},
 queijaria:{queijocabra:R_('Queijo de cabra','queijo','#fbf6e6',{leitecabra:3},15,175,2,1),manteiga:R_('Manteiga','queijo','#ffe27a',{leitevaca:2},12,165,7),queijo:R_('Queijo','queijo','#ffc23d',{leitevaca:3},22,255,8,1),docecabra:R_('Doce de leite de cabra','pote','#b5703a',{leitecabra:4,acucar:1},40,640,15,1)},
 padaria:{pao:R_('Pão','pao','#c98a4a',{farinha:2},6,42,3,1),bolocenoura:R_('Bolo de cenoura','bolo','#ff9a4a',{farinha:2,cenoura:3,ovo:2},14,112,5,1),paoqueijo:R_('Pão de queijo','pao','#ffd98a',{farinha:2,queijocabra:1},16,265,7,1),tortamaca:R_('Torta de maçã','bolo','#d99a4a',{farinha:3,maca:3,ovo:2},22,175,8,1),tortacacau:R_('Bolo de chocolate','bolo','#5a3222',{farinha:3,cacau:2,ovopata:2,acucar:1},45,830,19,1)},
 geleia:{gelmorango:R_('Geleia de morango','pote','#f0304a',{morango:4},12,110,5,1),geluva:R_('Geleia de uva','pote','#7a4ad0',{uva:4},25,270,11,1),docabobora:R_('Doce de abóbora','pote','#ff8a2b',{abobora:2},20,225,7,1),molho:R_('Molho picante','pote','#ff3b2a',{pimenta:4,tomate:3},30,340,12)},
 tear:{tecido:R_('Tecido','pano','#e8dcc8',{algodao:3},16,165,8),cobertor:R_('Cobertor','pano','#6f9fd8',{lanova:3},30,315,9),cachecol:R_('Cachecol angorá','pano','#e88ab8',{angora:3,lanova:1},35,365,10),roupa:R_('Vestido florido','pano','#c06aff',{tecido:2,rosa:3},50,690,14)},
 vinicola:{sucolaranja:R_('Suco de laranja','garrafa','#ff9a2e',{laranja:4},10,145,6,1),limonada:R_('Limonada','garrafa','#e8f08a',{limao:4,acucar:1},14,560,14,1),vinho:R_('Vinho','garrafa','#8a1a3a',{uva:6},60,480,12,1),aguacoco:R_('Água de coco','garrafa','#e8f6f0',{coco:2},12,330,20,1)},
 defumador:{defumado:R_('Peixe defumado','peixe','#c98a4a',{'px:tilapia':2},15,120,4,1),pate:R_('Patê de trufa','pote','#7a5a4a',{trufa:2,manteiga:1},35,560,12,1)},
 apiario:{mel:{...R_('Mel','pote','#ffb52e',{},30,48,4,1,2)}}};
const MOVIDO={};for(const b in REFI)for(const k in REFI[b])MOVIDO[k]={...REFI[b][k],b};
const itF=k=>pl_(k)||FRU[k]||DAN[k]||MOVIDO[k]||{n:k,v:0},TODOS=()=>[...Object.keys(PLF),...Object.keys(HIB),...Object.keys(FRU),...Object.keys(DAN),...Object.keys(MOVIDO).filter(k=>k!=='mel')];
// o que dá para pôr no terreno: w e h em quadrados
const O_=(n,w,h,c,nv,cat,d,b=0)=>({n,w,h,c,nv,cat,d,b});
const OBJ={casa:O_('Casa da fazenda',3,3,0,1,'x','O coração da fazenda.'),barraca:O_('Barraca',2,2,0,1,'x','Vende na estrada, mesmo com o jogo fechado.'),carroca:O_('Carroça de encomendas',2,2,0,1,'x','Leva pedidos para a cidade.'),
 celeiro:O_('Celeiro',2,2,250,2,'pd','Guarda mais 80 itens por nível.'),silo:O_('Silo',2,2,700,8,'pd','Guarda mais 140 itens por nível.'),moinho:O_('Moinho',2,2,120,2,'pd','Ração, farinha, fubá, açúcar.'),queijaria:O_('Queijaria',2,2,200,2,'pd','Queijo de cabra e muito mais.'),padaria:O_('Padaria',2,2,350,3,'pd','Pães, bolos e tortas.'),apiario:O_('Apiário',1,1,300,4,'pd','Mel. Flores por perto rendem mais.'),defumador:O_('Defumador',2,2,420,4,'pd','Usa os peixes do lago da vila.'),geleia:O_('Fábrica de geleia',2,2,600,5,'pd','Geleias, doces e molhos.'),vinicola:O_('Casa de sucos',2,2,900,6,'pd','Sucos e vinho.'),restaurante:O_('Restaurante',2,2,1800,7,'pd','Serve pratos pelo dobro do preço.'),tear:O_('Tear',2,2,1300,8,'pd','Tecidos e cobertores.'),lab:O_('Laboratório de sementes',2,2,1500,8,'pd','Cruza duas plantas e cria espécies novas.'),estufa:O_('Estufa',2,2,2000,9,'pd','Canteiros a até 4 passos ignoram a estação.'),
 aprisco:O_('Aprisco',2,2,150,1,'cb','Casa de cabras e ovelhas.'),galinheiro:O_('Galinheiro',2,2,120,2,'cb','Galinhas, patos e coelhos.'),curral:O_('Curral',2,2,500,7,'cb','Vacas e cavalos.'),chiqueiro:O_('Chiqueiro',2,2,800,10,'cb','Porcos que acham trufas.'),
 caminho:O_('Caminho de pedra',1,1,4,1,'de','',1),cerca:O_('Cerca',1,1,6,1,'de','',1),espantalho:O_('Espantalho',1,1,80,3,'de','Protege de pragas os canteiros a até 3 passos.',4),vaso:O_('Vaso de flores',1,1,30,2,'de','',3),banco:O_('Banco',1,1,45,3,'de','',3),lampiao:O_('Lampião',1,1,60,4,'de','',4),arbusto:O_('Arbusto podado',1,1,55,4,'de','',4),catavento:O_('Cata-vento',1,1,120,6,'de','',6),arco:O_('Arco de rosas',2,1,260,8,'de','',10),laguinho:O_('Laguinho',2,2,400,9,'de','',14),fonte:O_('Fonte',2,2,900,12,'de','',25),estatua:O_('Estátua da cabra',2,2,2500,15,'de','Em homenagem à chefe da fazenda.',50)};
for(const k in ARV)OBJ[k]={...O_(ARV[k].n,1,1,ARV[k].c,ARV[k].nv,'ar',`Dá ${FRU[ARV[k].p].n.toLowerCase()} a cada ${ARV[k].t} min, para sempre.`,2)};
const ENTU={mato:{n:'Mato',c:2,x:1},pedra:{n:'Pedra',c:12,x:3},tronco:{n:'Tronco',c:20,x:4}};
const LOTC=[0,400,1200,3000,7000,14000,26000,45000,80000],LOTN=[0,3,5,7,9,11,13,15,17];
const FERR={reg:['Regador',[0,600,4000]],foi:['Foice',[0,700,4500]],enx:['Enxada',[0,500,3500]]};
const CLIF=[['Dona Cida','É para o almoço de domingo.'],['Seu Nico','Dizem que o seu é o melhor.'],['Iara','Os pets lá em casa adoram.'],['Prefeito Amaro','A visita chega hoje, e eu esqueci.'],['Tomé','Forja dá uma fome!'],['A viajante','Pago bem por coisa boa.']];

// ---------- estado ----------
const sorteF=(a,b)=>a+(R()*(b-a+1)|0);
function novoFz(){const f={nv:1,xp:0,m:300,lo:[4],o:[],id:1,inv:{racao:4,trigo:4},alb:{},fe:{reg:1,foi:1,enx:1},tr:0,cam:[],bar:null,ba:[],re:[],bf:null,aj:0,cao:null,gato:null,an:[],desc:{},pts:0,sem:0,ap:0,log:[],vis:0,ago:agora()};
 const p=(t,x,y,e={})=>f.o.push({i:f.id++,t,x,y,r:0,...e});p('casa',11,8);p('barraca',8,8);p('carroca',14,8);p('aprisco',14,12,{n:1});for(let i=0;i<4;i++)p('can',9+i%2,12+(i>>1),{p:{k:'trigo',ini:agora()-(i<2?2e5:3e4),d:120,w:0,s:0}});
 f.an.push({i:f.id++,k:'cabra',n:'Pipoca',ini:agora()-9e7,pt:0,ca:20,ct:0,ra:0});for(const[t,x,y]of[['mato',12,13],['mato',8,14],['pedra',13,15],['mato',10,15],['tronco',12,15],['mato',15,15]])p(t,x,y);return f}
let vsF=null; // fazenda visitada: {id,nome,f}
const FZ=()=>vsF?vsF.f:S.fz;
const ehEnt=o=>!!ENTU[o.t],ehArv=o=>!!ARV[o.t],tamO=o=>{const q=OBJ[o.t];return q?(o.r%2?[q.h,q.w]:[q.w,q.h]):[1,1]};
let mapF=null,mapDe=null;const sujaF=()=>{mapF=null;fx('fzMuda')};
function mapa_(){const f=FZ();if(mapF&&mapDe===f)return mapF;mapDe=f;mapF=new Map();for(const o of f.o){const[w,h]=tamO(o);for(let y=0;y<h;y++)for(let x=0;x<w;x++)mapF.set((o.x+x)+','+(o.y+y),o)}return mapF}
const emF=(x,y)=>mapa_().get(x+','+y),loteF=(x,y)=>x<0||y<0||x>=FZN||y>=FZN?-1:(y>>3)*3+(x>>3),meuF=(x,y)=>FZ().lo.includes(loteF(x,y));
const cabeF=(t,x,y,r,ign)=>{const[w,h]=tamO({t,r});for(let j=0;j<h;j++)for(let i=0;i<w;i++){if(!meuF(x+i,y+j))return false;const o=emF(x+i,y+j);if(o&&o!==ign)return false}return true};
var beleza;
var pdF=t=>S.fz.o.filter(o=>o.t===t),temPd=t=>S.fz.o.some(o=>o.t===t);
const capF=()=>120+S.fz.nv*4+pdF('celeiro').reduce((a,o)=>a+80*(o.n||1),0)+pdF('silo').reduce((a,o)=>a+140*(o.n||1),0),cheioF=()=>Object.values(S.fz.inv).reduce((a,b)=>a+b,0);
const qF=k=>k.startsWith('px:')?S.px[k.slice(3)]||0:S.fz.inv[k]||0;
function poeF(k,n){if(k.startsWith('px:')){S.px[k.slice(3)]=(S.px[k.slice(3)]||0)+n;return}const v=S.fz.inv;v[k]=(v[k]||0)+n;if(v[k]<=0)delete v[k];if(n>0&&!S.fz.alb[k])S.fz.alb[k]=1}
const nomeF=k=>k.startsWith('px:')?PEIXE[k.slice(3)].n:itF(k).n;
const temF=c=>Object.entries(c).every(([k,q])=>qF(k)>=q);
const cabeInv=n=>{if(cheioF()+n<=capF())return true;fx('aviso','Celeiro cheio. Venda algo ou construa mais espaço.','fcel');return false};
beleza=()=>S.fz.o.reduce((a,o)=>a+(OBJ[o.t]?OBJ[o.t].b:0),0);const bonusB=()=>Math.min(30,Math.floor(beleza()/8));
const necF=n=>Math.round(24*Math.pow(1.34,n-1)+n*12);
function xpF(x){const f=S.fz;f.xp+=x*(1+bonusB()/100)*(Rede.festaOn()?1.25:1);let u=0;while(f.xp>=necF(f.nv)){f.xp-=necF(f.nv);f.nv++;f.m+=40*f.nv;u=1}if(u){calc();fx('fzNivel',f.nv)}}
const pagaF=n=>{if(S.fz.m<n){fx('aviso','Faltam moedas da fazenda','fmoe');return false}S.fz.m-=n;return true};
// preço do dia: cada produto sobe e desce sozinho
const fatorF=k=>{let h=0;for(const c of k)h=h*31+c.charCodeAt(0)|0;return .75+.6*hash((h&65535)+diaF()*13)},valF=k=>Math.max(1,Math.round(itF(k).v*fatorF(k)));
const pontuaF=v=>{const f=S.fz;if(f.sem!==semanaF()){f.sem=semanaF();f.pts=0}f.pts+=v};

// ---------- plantar e colher ----------
const fimP=p=>p.ini+p.d*1000,cresF=p=>clamp((agora()-p.ini)/(p.d*1000),0,1),pertoF=(o,t,r)=>FZ().o.some(q=>q.t===t&&Math.abs(q.x-o.x)<=r&&Math.abs(q.y-o.y)<=r);
const guardaF=a=>a&&a.fo>agora();
const pragaF=p=>p.pr===1&&cresF(p)>.45&&cresF(p)<1,sedeF=p=>{const c=cresF(p);return c<1&&p.w<(c<.5?1:2)};
var podeSem=k=>PLF[k]?PLF[k].nv<=S.fz.nv:!!S.fz.desc[k];
function semeia(o,k,ini){const q=pl_(k),e=q.s.includes(String(estacao()))||pertoF(o,'estufa',4);o.p={k,ini:ini||agora(),d:Math.round(q.t*60*(e?.8:1.4)),w:0,ad:0,g:R()<.03?1:0,s:0};if(R()<(pertoF(o,'espantalho',3)?0:guardaF(S.fz.gato)?.03:.14))o.p.pr=1}
function plantaF1(x,y,k){if(!meuF(x,y)||!podeSem(k))return false;let o=emF(x,y);if(o&&(o.t!=='can'||o.p))return false;const c=pl_(k).c+(o?0:3);if(S.fz.m<c){fx('aviso','Faltam moedas da fazenda','fmoe');return null}S.fz.m-=c;if(!o){o={i:S.fz.id++,t:'can',x,y,r:0};S.fz.o.push(o)}semeia(o,k);sujaF();return true}
function rendeP(p){const q=pl_(p.k),st=clamp(1+(p.w>=2?1:0)+(p.ad?1:0)+(R()<.12?1:0)-(p.pr===1?1:0),1,3);let n=q.q+(p.ad?1:0);if(p.pr===1)n=Math.ceil(n/2);if(p.g)n*=8;n=Math.max(1,n-(p.rb||0));return{n,st}}
function colheP(o,quieto){const p=o.p,q=pl_(p.k),{n,st}=rendeP(p);if(!cabeInv(n))return false;poeF(p.k,n);S.fz.alb[p.k]=Math.max(S.fz.alb[p.k]||0,st);if(p.k==='trigo'||p.k==='cenoura'||p.k==='abobora')S.plantas[p.k]+=Math.ceil(n/2);const v=q.v*n;S.fz.m+=Math.round(q.v*(st-1)*.5);pontuaF(v*(1+(st-1)*.25));xpF(q.v*q.q*.38*(1+(st-1)*.2)+1);S.c.colheitas++;o.p=null;if(!quieto){fx('fzColhe',o,p.k,n,st);if(p.g)fx('aviso',`${q.n} gigante! +${n}`,'fcol')}return true}
function colheArv(o,quieto){const A=ARV[o.t];if(!prontaArv(o)||!cabeInv(A.q))return false;poeF(A.p,A.q);o.uc=agora();pontuaF(FRU[A.p].v*A.q);xpF(FRU[A.p].v*A.q*.3);if(!quieto)fx('fzColhe',o,A.p,A.q,0);return true}
const cresArv=o=>clamp((agora()-o.ini)/(ARV[o.t].g*MIN),0,1),prontaArv=o=>cresArv(o)>=1&&agora()-(o.uc||0)>=ARV[o.t].t*MIN;
function regaP(o){const p=o.p;if(!p||!sedeF(p))return false;p.w=cresF(p)<.5?1:2;p.ini-=Math.max(0,fimP(p)-agora())*.2;return true}
// ferramenta "cuidar": faz o que o quadrado precisa
function cuidaF(x,y){const o=emF(x,y);if(!o)return'';if(o.t==='can'){const p=o.p;if(!p)return'';if(cresF(p)>=1)return colheP(o)?(sujaF(),'colhe'):'cheio';if(pragaF(p)){p.pr=2;S.fz.m+=2;xpF(1);sujaF();return'praga'}if(regaP(o)){xpF(.6);sujaF();return'rega'}return''}
 if(ehArv(o)&&prontaArv(o))return colheArv(o)?(sujaF(),'colhe'):'cheio';if(ehEnt(o))return limpaF(o)?'limpa':'';if(REFI[o.t]&&(o.f||[]).some(q=>q.fim<=agora()))return pegaF(o)?'colhe':'cheio';return''}
function limpaF(o){const e=ENTU[o.t];if(!pagaF(e.c))return false;S.fz.o.splice(S.fz.o.indexOf(o),1);xpF(e.x);if(o.t==='tronco')S.madeira+=8;if(o.t==='pedra')S.minerio+=4;if(R()<.06){S.fz.m+=60;fx('aviso','Achou um saquinho com 60 moedas!','fmoe')}sujaF();return true}
function adubaF(x,y){const o=emF(x,y),p=o&&o.t==='can'&&o.p;if(!p||p.ad||cresF(p)>=1)return false;if(!pagaF(Math.max(2,Math.round(pl_(p.k).c*.25))))return null;p.ad=1;p.ini-=p.d*50;sujaF();return true}
const areaF=n=>n>2?[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]:n>1?[[0,0],[1,0],[-1,0],[0,1],[0,-1]]:[[0,0]];

// ---------- terreno e construções ----------
const custoLote=()=>LOTC[S.fz.lo.length],nvLote=()=>LOTN[S.fz.lo.length];
const vizLote=l=>{const x=l%3,y=l/3|0;return S.fz.lo.some(q=>Math.abs(q%3-x)+Math.abs((q/3|0)-y)===1)};
function compraLote(l){const f=S.fz;if(l<0||f.lo.includes(l)||!vizLote(l)||f.nv<nvLote()||!pagaF(custoLote()))return false;f.lo.push(l);const X=l%3*8,Y=(l/3|0)*8,us=new Set();for(let i=0;i<26;i++){const x=X+sorteF(0,7),y=Y+sorteF(0,7),k=x+','+y;if(us.has(k))continue;us.add(k);f.o.push({i:f.id++,t:i<14?'mato':i<20?'pedra':'tronco',x,y,r:sorteF(0,3)})}sujaF();fx('som','obra');salva();return true}
const custoObj=t=>{const q=OBJ[t],n=(q.cat==='pd'||q.cat==='cb')&&!q.lin?pdF(t).length:0;return Math.round(q.c*Math.pow(1.7,n))};
function constroiF(t,x,y,r){const q=OBJ[t];if(q.nv>S.fz.nv||!cabeF(t,x,y,r)||!pagaF(custoObj(t)))return false;const o={i:S.fz.id++,t,x,y,r};if(q.cat==='pd'||q.cat==='cb')o.n=1;if(q.cat==='ar')o.ini=agora();S.fz.o.push(o);xpF(q.c*.04+1);sujaF();fx('som','obra');salva();return true}
const nvMaxO=o=>['casa','barraca','carroca','estufa','lab','apiario','aspersor','esteira'].includes(o.t)?1:5,custoMel=o=>Math.round(Math.max(100,OBJ[o.t].c)*Math.pow(1.9,o.n||1));
function melhoraO(o){if((o.n||1)>=nvMaxO(o)||!pagaF(custoMel(o)))return false;o.n=(o.n||1)+1;xpF(10*o.n);sujaF();fx('som','obra');salva();return true}
function moveF(o,x,y){if(ehEnt(o)||!cabeF(o.t,x,y,o.r,o))return false;o.x=x;o.y=y;sujaF();return true}
function giraF(o){const r=(o.r+1)%4;if(!cabeF(o.t,o.x,o.y,r,o))return false;o.r=r;sujaF();return true}
function vendeO(o){if(OBJ[o.t]&&OBJ[o.t].cat==='x')return false;if(OBJ[o.t]&&OBJ[o.t].cat==='cb'&&S.fz.an.filter(a=>BICHO[a.k].casa===o.t).length>vagasB(o.t)-4-2*((o.n||1)-1)){fx('aviso','Ainda tem bicho morando aí','fcab');return false}S.fz.o.splice(S.fz.o.indexOf(o),1);if(OBJ[o.t])S.fz.m+=Math.round(OBJ[o.t].c*.5);sujaF();return true}

// ---------- animais ----------
const vagasB=c=>pdF(c).reduce((a,o)=>a+4+2*((o.n||1)-1),0),moraB=c=>S.fz.an.filter(a=>BICHO[a.k].casa===c).length;
const adulto=a=>agora()-a.ini>=BICHO[a.k].cr*MIN,cresB=a=>clamp((agora()-a.ini)/(BICHO[a.k].cr*MIN),0,1);
const RARO={cabra:'Cabra dourada',galinha:'Galinha azul',pato:'Pato-mandarim',coelho:'Coelho lunar',ovelha:'Ovelha-negra',vaca:'Vaca-morango',porco:'Porco rosa-choque',cavalo:'Cavalo branco'};
function nasceB(k,filhote,raro){const f=S.fz,B=BICHO[k],us=f.an.map(a=>a.n),l=B.nomes.split('|'),n=l.find(x=>!us.includes(x))||l[R()*l.length|0]+' '+sorteF(2,99);const a={i:f.id++,k,n,ini:filhote?agora():agora()-B.cr*MIN,pt:0,ca:0,ct:0,ra:raro||R()<.05?1:0};f.an.push(a);fx('fzMuda');if(a.ra)fx('aviso',`Raça rara: ${RARO[k]}!`,'fcab');return a}
function compraB(k){const B=BICHO[k];if(B.nv>S.fz.nv)return false;if(moraB(B.casa)>=vagasB(B.casa)){fx('aviso',`Falta vaga no ${OBJ[B.casa].n.toLowerCase()}`,'fcab');return false}if(!pagaF(B.c))return false;nasceB(k,true);xpF(B.c*.03);salva();return true}
function daRacao(a){if(!adulto(a)||a.pt||!BICHO[a.k].p)return false;if(qF('racao')<1){fx('aviso','Falta ração. O moinho faz com trigo.','fcab');return null}poeF('racao',-1);a.pt=agora()+BICHO[a.k].t*MIN*(1-a.ca/400);
 if(a.k==='cabra'){const m=S.fz.o.find(o=>o.t==='mato');if(m){S.fz.o.splice(S.fz.o.indexOf(m),1);sujaF();fx('aviso',a.n+' comeu um pé de mato de sobremesa','fcab')}}return true}
function tiraB(a){if(!a.pt||a.pt>agora())return false;const p=BICHO[a.k].p,n=(a.ra?2:1)+(a.ca>=60&&R()<.35?1:0);if(!cabeInv(n))return false;poeF(p,n);a.pt=0;pontuaF(DAN[p].v*n);xpF(DAN[p].v*.35);fx('fzBicho',a,p,n);return true}
const carB=a=>agora()-a.ct>=30*MIN;
function carinho(a){if(!carB(a))return false;a.ct=agora();a.ca=Math.min(100,a.ca+10);xpF(2);if(!adulto(a))a.ini-=BICHO[a.k].cr*MIN*.08;if(a.ca>=100)premioB(a);return true}
function premioB(a){const m={cabra:'bode',cavalo:'cavalo'}[a.k];if(m&&!S.montas[m]&&adulto(a)){S.montas[m]=1;fx('aviso',`${a.n} agora leva você: nova montaria!`,'fcab');fx('som','nivel')}}
const parB=a=>S.fz.an.find(b=>b!==a&&b.k===a.k&&adulto(b)&&b.ca>=40&&!(b.fi>agora()));
function cruzaB(a){const b=parB(a);if(!adulto(a)||a.ca<40||a.fi>agora()||!b)return false;if(moraB(BICHO[a.k].casa)>=vagasB(BICHO[a.k].casa)){fx('aviso','Falta vaga para o filhote','fcab');return false}a.fi=b.fi=agora()+8*36e5;const n=nasceB(a.k,true,(a.ra||b.ra)&&R()<.35);fx('aviso','Nasceu '+n.n+'!','fcab');fx('som','nivel');xpF(20);salva();return true}
function vendeB(a){const i=S.fz.an.indexOf(a);if(i<0)return;S.fz.an.splice(i,1);S.fz.m+=Math.round(BICHO[a.k].c*(adulto(a)?.7:.3)*(a.ra?3:1));fx('fzMuda')}
// cachorro (espanta ladrão) e gato (caça pragas): uma ração por dia
function compraG(k){if(S.fz[k]||S.fz.nv<(k==='cao'?5:4)||!pagaF(k==='cao'?800:500))return false;S.fz[k]={fo:agora()+864e5};fx('fzMuda');salva();return true}
function daG(k){if(qF('racao')<1){fx('aviso','Falta ração','fcab');return false}poeF('racao',-1);S.fz[k].fo=agora()+864e5;return true}

// ---------- produção ----------
const tempoR=(o,k)=>MOVIDO[k].t*60*(1-.08*((o.n||1)-1))*(o.t==='apiario'?1/(1+.15*Math.min(6,floresP(o))):1),floresP=o=>FZ().o.filter(q=>q.t==='can'&&q.p&&pl_(q.p.k).f==='flor'&&Math.abs(q.x-o.x)<=3&&Math.abs(q.y-o.y)<=3).length,filaMax=o=>2+(o.n||1);
function produzF(o,k){const r=MOVIDO[k];if(!r||r.b!==o.t||r.nv>S.fz.nv)return false;o.f=o.f||[];if(o.f.length>=filaMax(o)){fx('aviso','A fila está cheia','fcel');return false}if(!temF(r.i))return false;for(const q in r.i)poeF(q,-r.i[q]);const u=o.f.length?Math.max(agora(),o.f[o.f.length-1].fim):agora();o.f.push({k,fim:u+tempoR(o,k)*1000});salva();return true}
function pegaF(o){const l=(o.f||[]).filter(q=>q.fim<=agora());if(!l.length)return false;let n=0;for(const q of l){const r=MOVIDO[q.k];if(!cabeInv(r.q))break;poeF(q.k,r.q);o.f.splice(o.f.indexOf(q),1);pontuaF(r.v*r.q*.6);xpF(r.v*r.q*.22+1);fx('fzColhe',o,q.k,r.q,0);n++}if(n)salva();return n>0}
function cruzaP(a,b){if(a===b||!pagaF(200))return null;if(qF(a)<5||qF(b)<5){S.fz.m+=200;return null}poeF(a,-5);poeF(b,-5);const k=Object.keys(HIB).find(k=>HIB[k].x.includes(a)&&HIB[k].x.includes(b));if(!k)return'nada';if(S.fz.desc[k]){poeF(k,2);return k}if(R()<.55){S.fz.desc[k]=1;xpF(60);poeF(k,1);salva();return k}return'quase'}
function comeF(k){const p=pl_(k);if(!p.m||qF(k)<1)return false;poeF(k,-1);S.fz.bf={k,fim:agora()+36e5};calc();return true}

// ---------- vendas ----------
const vendeF=(k,n)=>{n=Math.min(n,qF(k));if(n<1)return;poeF(k,-n);S.fz.m+=Math.max(1,Math.round(valF(k)*.8*n))};
const LOJAS={ba:{t:120,m:1.15,s:()=>3+Math.floor(S.fz.nv/6)},re:{t:300,m:2,s:()=>pdF('restaurante').reduce((a,o)=>a+1+(o.n||1),0)}};
function expoe(l,k,n){const f=S.fz,L=LOJAS[l];n=Math.min(n,qF(k),20);if(n<1||f[l].length>=L.s())return false;poeF(k,-n);f[l].push({k,q:n,u:agora(),p:Math.round(valF(k)*L.m)});salva();return true}
function vendeLojas(){for(const l in LOJAS){const f=S.fz,L=LOJAS[l];for(const e of f[l]){const n=Math.min(e.q,Math.floor((agora()-e.u)/(L.t*1000)));if(n>0){e.q-=n;e.u+=n*L.t*1000;f.m+=n*e.p;f.gv=(f.gv||0)+n*e.p;xpF(n*e.p*.05)}}f[l]=f[l].filter(e=>e.q>0)}}
var possoF=()=>{const f=S.fz,l=Object.keys(PLF).filter(k=>PLF[k].nv<=f.nv&&!PLF[k].m);for(const o of f.o){if(ARV[o.t])l.push(ARV[o.t].p);if(REFI[o.t])for(const k in REFI[o.t])if(REFI[o.t][k].nv<=f.nv&&k!=='racao')l.push(k)}for(const a of f.an)if(BICHO[a.k].p)l.push(BICHO[a.k].p);return[...new Set(l)]};
function encomenda(cl){const l=possoF(),i={},n=1+(R()<.5?1:0)+(S.fz.nv>8&&R()<.4?1:0);let v=0;for(let j=0;j<n;j++){const k=pick(l.slice(-14));if(i[k])continue;const q=Math.max(1,Math.round(clamp((60+S.fz.nv*26)/itF(k).v,1,10)*rnd(.6,1.1)));i[k]=q;v+=itF(k).v*q}const o={i,m:Math.round(v*(cl?1.7:1.35)+10),x:Math.round(v*.4+4)};if(cl){o.cl=R()*CLIF.length|0;o.pr=pick(['chave','runa','po'])}return o}
function camF(){const f=S.fz;while(f.cam.length<4)f.cam.push(encomenda(f.cam.length===3));return f.cam}
function entregaFz(i){const o=camF()[i];if(!o||o.z>agora()||!temF(o.i))return false;for(const k in o.i)poeF(k,-o.i[k]);S.fz.m+=o.m;xpF(o.x);if(o.pr)premia({[o.pr]:o.pr==='po'?40+S.fz.nv*4:1});S.fz.cam[i]={...encomenda(i===3),z:i===3?agora()+20*MIN:0};salva();return o}
function trocaEnc(i){S.fz.cam[i]={...encomenda(i===3),z:agora()+4*MIN}}
const slotBar=()=>Math.floor(agora()/216e5),fimBar=()=>(slotBar()+1)*216e5;
function barcoF(){const f=S.fz;if(!f.bar||f.bar.s!==slotBar()){const l=possoF(),c=[];for(let i=0;i<5;i++){const k=pick(l.slice(-18));c.push({k,q:Math.max(3,Math.round(clamp((160+f.nv*70)/itF(k).v,3,24)))})}f.bar={s:slotBar(),c}}return f.bar}
function cargaF(i){const b=barcoF(),c=b.c[i];if(!c||c.ok||qF(c.k)<c.q)return false;poeF(c.k,-c.q);c.ok=1;const v=itF(c.k).v*c.q;S.fz.m+=Math.round(v*1.5);xpF(v*.4);if(b.c.every(x=>x.ok)){S.fz.m+=300+S.fz.nv*90;premia({chave:2,runa:1});fx('aviso','Barco cheio! Prêmio extra na sua conta.','fbar')}salva();return true}

// ---------- ferramentas, trator, ajudante, álbum ----------
function melhoraFe(k){const f=S.fz,n=f.fe[k];if(n>2||f.nv<n*4||!pagaF(FERR[k][1][n]))return false;f.fe[k]++;fx('som','nivel');salva();return true}
function compraTr(){if(S.fz.tr||S.fz.nv<11||!pagaF(12000))return false;S.fz.tr=1;fx('fzMuda');fx('som','nivel');salva();return true}
function tratorF(t,k){let n=0;for(const o of S.fz.o.slice()){if(t==='cuida'){if((o.t==='can'||ehArv(o))&&cuidaF(o.x,o.y))n++}else if(t==='planta'){if(o.t==='can'&&!o.p){const r=plantaF1(o.x,o.y,k);if(r===null)break;if(r)n++}}else if(t==='aduba'&&o.t==='can'){const r=adubaF(o.x,o.y);if(r===null)break;if(r)n++}}return n}
const custoAj=()=>60+S.fz.nv*25;function contrataAj(){if(S.fz.nv<3||S.fz.aj>agora()||!pagaF(custoAj()))return false;S.fz.aj=agora()+6*36e5;salva();return true}
// o ajudante colhe, replanta e rega, também com o jogo fechado
function ajudaF(){const f=S.fz;if(!f.aj)return;const lim=Math.min(agora(),f.aj);let mu=0;for(const o of todosO()){if(o.t!=='can'||!o.p)continue;let n=0;while(o.p&&fimP(o.p)<=lim&&n++<40){const k=o.p.k,t=fimP(o.p);if(cheioF()+pl_(k).q+1>capF())return mu&&sujaF();colheP(o,1);if(f.m<pl_(k).c)break;f.m-=pl_(k).c;semeia(o,k,t);o.p.pr=0;mu=1}if(o.p&&agora()<f.aj&&regaP(o))mu=1}if(agora()>=f.aj)f.aj=0;if(mu)sujaF()}
const ALBP=[{po:40},{chave:1},{runa:1},{item:2},{chave:2},{runa:2},{item:3},{po:300},{item:4}],albN=()=>Object.keys(S.fz.alb).length;
function premioAlb(){const n=S.fz.ap;if(n>=ALBP.length||albN()<(n+1)*8)return false;S.fz.ap++;premia(ALBP[n]);return ALBP[n]}
function tickF(){if(!S||!S.fz)return;vendeLojas();ajudaF();if(S.fz.bf&&S.fz.bf.fim<agora()){S.fz.bf=null;calc()}}
function calcF(b){const f=S.fz;if(!f)return;const n=f.nv-1;b.dano+=n;b.vida+=n;b.ouro+=n;if(f.bf&&f.bf.fim>agora()){const m=pl_(f.bf.k).m;b[m[0]]+=m[1]}}
const prontosF=()=>{const f=S.fz;return todosO().filter(o=>o.t==='can'&&o.p&&cresF(o.p)>=1||ehArv(o)&&prontaArv(o)||REFI[o.t]&&(o.f||[]).some(q=>q.fim<=agora())).length+f.an.filter(a=>a.pt&&a.pt<=agora()).length};

// ---------- acontecimentos que chegam do servidor ----------
function eventoF(e){const f=S.fz,de=String(e.de||''),o=e.i&&f.o.find(q=>q.i===e.i),reg=t=>{f.log.unshift({t,h:agora()});f.log.length=Math.min(f.log.length,25);fx('aviso',t,'fcol')};
 if(e.t==='roubo'){if(o&&o.p&&o.p.ini===e.ini)o.p.rb=(o.p.rb||0)+1;reg(`${de} pegou 1 ${nomeF(e.k)}`)}
 else if(e.t==='agua'){if(o&&o.p){regaP(o);sujaF()}reg(`${de} regou sua horta`)}
 else if(e.t==='presente'){poeF(e.k,e.q);reg(`${de} mandou ${e.q} ${nomeF(e.k)}`)}
 else if(e.t==='venda'){f.m+=e.p;reg(`${de} comprou ${e.q} ${nomeF(e.k)} por ${e.p}`)}
 else if(e.t==='volta'){poeF(e.k,e.q);reg(`${e.q} ${nomeF(e.k)} voltou do mercado`)}
 else if(e.t==='concurso'){f.m+=[0,3000,1500,800][e.pos]||200;premia({chave:4-e.pos,item:e.pos===1?4:3});reg(`Concurso da semana: você ficou em ${e.pos}º!`)}
 else if(e.t==='festa'){f.m+=500+f.nv*40;premia({runa:1,chave:1});reg('Festa da colheita! Todos que ajudaram ganharam prêmio')}salva()}
