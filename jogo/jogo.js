// Regras do jogo. Não toca na tela: avisa o mundo 3D e as telas por fx(nome, ...).
const FX={},fx=(n,...a)=>FX[n]&&FX[n](...a);
const R=Math.random,rnd=(a,b)=>a+R()*(b-a),pick=a=>a[R()*a.length|0],clamp=(v,a,b)=>v<a?a:v>b?b:v;
let difHora=0;const agora=()=>Date.now()+difHora; // no modo online, a hora é a do servidor
const DIA=300; // segundos de um dia inteiro
const horaDia=()=>(agora()/1000%DIA)/DIA;
const ehNoite=()=>{const t=horaDia();return t>.62&&t<.97};
const OFF_MAX=12*3600;

let S;
const H={r:0,col:null,x:0,z:0,ang:0,hp:1,cd:0,sk:Array(10).fill(0),morto:0,buff:{dano:0,vel:0},esc:0,anda:0,st:null};
let masm=null; // masmorra em andamento: {z, nv, tier, sala}
const salasM=()=>masm.salas||(masm.port?3:SALAS);
const faseA=()=>masm?(masm.port?masm.so?10:7:masm.inv?(masm.sala===SALAS-1?5:7):masm.torre?((masm.torre+masm.sala)%5===0?10:7):masm.sala===SALAS-1?10:7):S.fase[S.zona],trechoA=()=>masm?(masm.t0||0)+masm.sala:S.trecho;
let nos=[],montada=false;
let mobs=[],fila=[],espera=0,idm=0,K=0,relogio=0,mortesJan=[],chefao=null;

const porZ=v=>Object.fromEntries(ORD.map(z=>[z,Array.isArray(v)?[]:v]));
function novo(){
 const pd={};for(const k in PREDIOS)pd[k]=0;
 return{v:1,ts:agora(),cls:null,lvl:1,xp:0,ouro:0,madeira:0,erva:0,minerio:0,...Object.fromEntries(Object.keys(REC).map(k=>[k,0])),po:0,chave:1,diaCh:'',montas:{},monta:null,reliq:{},torre:0,rep:0,ped:[],exp:[],conq:{},tier:porZ(1),forja:0,
  zona:'floresta',fase:porZ(1),max:porZ(1),auto:true,caiu:false,trecho:0,lug:porZ([]),skAuto:true,
  eq:Object.fromEntries(Object.keys(SLOTS).map(s=>[s,null])),ref:Object.fromEntries(Object.keys(SLOTS).map(s=>[s,0])),inv:[],recAuto:-1,nid:1,
  tal:{},pd,prod:agora(),can:Array(6).fill(null),semente:'trigo',plantas:Object.fromEntries(Object.keys(PLANTAS).map(k=>[k,0])),comida:null,
  pets:{},pet:null,ovos:porZ(0),incub:[],compraOvo:0,cartas:{},kills:{},hist:0,miss:[],
  ...NOVOS(),c:{mortes:0,colheitas:0,itens:0,chefes:0,recic:0,refino:0,toques:0,dourados:0,comida:0,ovos:0,masm:0},taxa:.25,som:true}}
// Completa saves antigos com campos novos, sem perder nada.
function migra(o){const n=novo();
 // conserta saves em que o ouro virou número inválido (cartas sem valor, corrigido)
 for(const k of['ouro','xp','po',...Object.keys(REC)])if(o[k]!==undefined&&!Number.isFinite(o[k]))o[k]=k==='ouro'?Math.round(3000*Math.pow(1.135,o.lvl||1)):0;
if(!o.best&&o.max)o.best={...n.best,...o.max};for(const k in n)if(o[k]===undefined)o[k]=n[k];
 for(const k of['lug','tier','best','faseS','maxS','rv','px','an','bic','fase','max','eq','ref','pd','plantas','ovos','c'])o[k]={...n[k],...o[k]};return o}

// ---------- atributos ----------
const nMob=(z,f)=>z===undefined&&masm?masm.nv+(masm.torre?masm.sala:masm.sala>>1):(z=z||S.zona,(f===undefined?S.fase[z]:f)+BIOMAS[z].off+(S.sombra?26:0));
var aberto=z=>{const q=BIOMAS[z].req;if(q)return S.pd.portal>0&&S.best[q]>10;const i=ORD.indexOf(z);return i===0||S.pd.portal>0&&(i===1||S.best[ORD[i-1]]>10)&&(z!=='ilhas'||!!(S.montas.grifo||S.montas.dragao))};
const xpNec=l=>Math.round(48*Math.pow(1.3,Math.min(l,25)-1)*Math.pow(1.25,Math.max(0,l-25))+l*22);
var petBonus=k=>{const p=S.pets[k];return p?PETS[k].v*(1+.08*(p.nv-1))*(1+.25*p.est):0};
const cartaNv=k=>{let n=0;for(const q of CARTA_NV)if((S.cartas[k]||0)>=q)n++;return n};
var pontos=()=>S.lvl-1-Object.values(S.tal).reduce((a,b)=>a+b,0);
var base=(slot,it)=>it.p*(1+.06*S.ref[slot]);
function calc(){
 const b={};for(const k in ATR)b[k]=0;b.crit=5;b.critd=60;
 const c=CLS[S.cls]||CLS.guerreiro;if(S.cls==='arqueiro')b.crit+=9;if(S.cls==='assassino'){b.crit+=14;b.critd+=25}
 for(const g in TAL)for(const[k,,a,v]of TAL[g].t)b[a]+=(S.tal[k]||0)*v;
 let ar=0,hp=0;
 for(const s in S.eq){const i=S.eq[s];if(!i)continue;{const q=PESO_S[s],v=base(s,i);ar+=v*q[0];hp+=v*q[1]}for(const[a,v]of i.af)b[a]+=v}
 for(const k in S.cartas)b[BICHOS[k].a]+=cartaNv(k)*CARTA_V[BICHOS[k].a]*(BICHOS[k].m?.35:1);
 for(const k in S.pets){const at=S.pet===k;b[PETS[k].a]+=petBonus(k)*(at?1:S.x&&S.x.pet2===k?.6:.15);if(at){const p=PERS[S.pets[k].per];b[p.a]+=p.v}}
 if(S.comida&&S.comida.fim>agora())b[PLANTAS[S.comida.k].b]+=PLANTAS[S.comida.k].bv;
 for(const k in S.reliq)b[RELIQ[k].a]+=RELIQ[k].v*(1+.5*(S.reliq[k]-1));
 if(S.monta)b[MONT[S.monta].a]+=MONT[S.monta].b;
 const cl=climaDe(S.zona);if(cl)b[cl[1]]+=cl[2];
 b.dano+=nvRep()*2;b.vida+=nvRep()*2;
 extraCalc(b);
 b.ouro+=S.pd.mercado*5;b.xp+=S.pd.portal*5;b.sorte+=S.forja*6;
 b.def=Math.min(b.def,60);b.esq=Math.min(b.esq,50);b.crit=Math.min(b.crit,90);
 const o={b,atk:(9+2.1*(S.lvl-1)+ar)*c.atk*(1+b.dano/100),hp:Math.round((115+17*(S.lvl-1)+hp)*c.hp*(1+b.vida/100)),int:c.int/(1+b.vel/100),alc:c.alc};
 o.poder=Math.round(o.atk/o.int*(1+b.crit/100*b.critd/100)*2+o.hp/(1-b.def/100)*.35);
 const f=H.st?H.hp/H.st.hp:1;H.st=o;H.hp=o.hp*clamp(f,0,1);return o}

// ---------- recursos ----------
// 'pl:trigo' lê S.plantas.trigo; sem prefixo lê direto de S
const GAV={pl:'plantas',px:'px',an:'an'},qt=k=>{const[a,b]=k.split(':');return b?S[GAV[a]][b]||0:S[k]||0},poe=(k,n)=>{const[a,b]=k.split(':');if(b)S[GAV[a]][b]=(S[GAV[a]][b]||0)+n;else S[k]=(S[k]||0)+n};
const tem=c=>Object.entries(c).every(([k,v])=>qt(k)>=v);
const paga=c=>{if(!tem(c))return false;for(const k in c)poe(k,-c[k]);return true};
function custoPd(k){const l=S.pd[k],p=PREDIOS[k],o={};for(const r in p.c)o[r]=Math.round(p.c[r]*Math.pow(1.75,l));
 if(l>=4&&!p.b){o.minerio=Math.round(12*Math.pow(1.6,l-4));if(l>=6)o.cristal=Math.round(10*Math.pow(1.6,l-6))}return o}
const podePd=k=>k==='portal'&&S.best.floresta<=10?'Vença o Ent, na fase 10 da floresta':PREDIOS[k].x&&!S.pd[PREDIOS[k].x]?'Reconstrua primeiro: '+PREDIOS[PREDIOS[k].x].n:PREDIOS[k].b&&!aberto(PREDIOS[k].b)?'Abra este bioma primeiro':'';
function constroi(k){if(S.pd[k]>=NV_MAX||podePd(k))return false;if(PREDIOS[k].r)produz();if(!paga(custoPd(k)))return false;S.pd[k]++;calc();fx('predio',k);fx('som','obra');salva();return true}
const porMin=k=>S.pd[k]*3.2*(1+H.st.b.rec/100)*(S.trab[k]?1.6:1);
function produz(){const t=agora(),m=Math.min((t-S.prod)/6e4,OFF_MAX/60);if(m<=0){S.prod=t;return}
 for(const k in PREDIOS)if(PREDIOS[k].r&&S.pd[k])S[PREDIOS[k].r]+=porMin(k)*m*(1);S.prod=t}

// ---------- equipamento ----------
function sorteiaRar(min=0,extra=0){const s=1+(H.st.b.sorte+extra)/100;let t=0;const w=RAR.map((r,i)=>i<min?0:i?r.w*Math.pow(s,.6+i*.35):r.w);for(const x of w)t+=x;let v=R()*t;for(let i=0;i<w.length;i++)if((v-=w[i])<0)return i===4&&S.lvl>=30&&R()<.05?5:i;return min}
function criaItem(nv,min=0,slot){return enfeita(criaItem0(nv,min,slot))}
function criaItem0(nv,min=0,slot){
 slot=slot||pick(Object.keys(SLOTS).filter(s=>s!=='anel2'&&S.lvl>=(SLV[s]||1)));const r=sorteiaRar(min),af=[],ks=Object.keys(AFIXOS);
 while(af.length<r){const k=ks.splice(R()*ks.length|0,1)[0],[a,z]=AFIXOS[k];af.push([k,+(rnd(a,z)*(1+nv*.015)).toFixed(1)])}
 const ns=slot==='arma'?NOMES.arma[S.cls]:NOMES[slot];
 return{id:S.nid++,s:slot,r,nv,n:pick(ns)+' '+pick(SUFIXO[r]),p:+(4.2*Math.pow(1.17,nv-1)*RAR[r].m*rnd(.92,1.1)).toFixed(1),af}}
const valorItem=i=>i?i.p*(1+i.af.length*.07)*(1+(i.en||0)*.04):0;
const slotOk=s=>S.lvl>=(SLV[s]||1),alvoS=i=>{if(i.s!=='anel'&&i.s!=='anel2')return i.s;const a=S.eq.anel,b=S.eq.anel2;return!a||!slotOk('anel2')?'anel':!b||valorItem(b)<valorItem(a)?'anel2':'anel'};
const melhora=i=>slotOk(i.s)&&valorItem(i)>valorItem(S.eq[alvoS(i)])*1.01;
const forjaNec=()=>Math.round(24*Math.pow(1.5,S.forja));
function recicla(it,quieto){S.po+=Math.ceil((2+it.nv*.5)*(it.r*1.6+1));S.c.recic++;while(S.po>=forjaNec()){S.po-=forjaNec();S.forja++;fx('aviso','Reciclagem nível '+S.forja+': drops melhores','po');calc()}if(!quieto)fx('som','moeda')}
function ganhaItem(it,quieto){S.c.itens++;
 if(it.r<=S.recAuto&&!melhora(it)){recicla(it,1);return}
 if(S.inv.length>=30){let p=0;S.inv.forEach((x,i)=>{if(valorItem(x)<valorItem(S.inv[p]))p=i});recicla(S.inv.splice(p,1)[0],1)}
 S.inv.push(it);if(!quieto)fx('loot',it)}
function equipa(id){const i=S.inv.findIndex(x=>x.id===id);if(i<0||!slotOk(S.inv[i].s==='anel2'?'anel':S.inv[i].s))return;const it=S.inv.splice(i,1)[0];it.s=alvoS(it);const v=S.eq[it.s];S.eq[it.s]=it;if(v){if(v.s==='anel2')v.s='anel';S.inv.push(v)}calc();fx('visual');fx('som','equipa');salva()}
function equipaMelhores(){let n=0;for(const s in SLOTS){const m=S.inv.filter(i=>i.s===s||s==='anel2'&&i.s==='anel').sort((a,b)=>valorItem(b)-valorItem(a))[0];if(m&&melhora(m)){equipa(m.id);n++}}return n}
const custoRef=s=>{const n=S.ref[s],o={ouro:Math.round(28*Math.pow(1.23,n)*(1-.03*ami(0))),madeira:2+Math.floor(n*.6)};if(n>=12)o.minerio=(n-10)*3;return o};
function refina(s){if(S.ref[s]>=S.pd.ferreiro*5||!paga(custoRef(s)))return false;S.ref[s]++;S.c.refino++;calc();fx('som','obra');return true}

// ---------- pets e ovos ----------
const vagasOvo=()=>1+Math.floor(S.pd.viveiro/3);
const tempoOvo=t=>(S.c.ovos+S.incub.length===0?15:TOVO[t])*(1-.06*S.pd.viveiro);
function incuba(t){if(!S.pd.viveiro||!S.ovos[t]||S.incub.length>=vagasOvo())return;S.ovos[t]--;const d=tempoOvo(t)*1000;S.incub.push({t,ini:agora(),fim:agora()+d});salva()}
function choca(i){const o=S.incub[i];if(!o||o.fim>agora())return null;if(o.t==='cruz')return chocaCruz(i);S.incub.splice(i,1);S.c.ovos++;
 const ks=Object.keys(PETS).filter(k=>PETS[k].o===o.t);let t=0;for(const k of ks)t+=PESO_PET[PETS[k].r];let v=R()*t,k=ks[0];for(const x of ks)if((v-=PESO_PET[PETS[x].r])<0){k=x;break}
 const dup=!!S.pets[k];if(dup){const p=S.pets[k];if(p.est<5)p.est++;else S.po+=60}else S.pets[k]={nv:1,xp:0,est:0,per:pick(Object.keys(PERS))};
 if(!S.pet)S.pet=k;calc();fx('visual');fx('petsMudou');salva();return{k,dup}}
const petNec=n=>Math.round(8*Math.pow(1.32,n-1)),petMax=()=>S.pd.viveiro*8;
function alimenta(k,pl){const p=S.pets[k];if(!p||!S.plantas[pl]||p.nv>=petMax())return false;S.plantas[pl]--;S.c.comida++;p.xp+=PLANTAS[pl].xp;while(p.nv<petMax()&&p.xp>=petNec(p.nv)){p.xp-=petNec(p.nv);p.nv++}calc();return true}

// ---------- fazenda ----------
const canteiros=()=>S.pd.fazenda?Math.min(6,2+S.pd.fazenda):0;
const tempoPl=k=>PLANTAS[k].t*(1-.05*S.pd.fazenda)*(1-.03*ami(1));
const cresc=c=>c?clamp((agora()-c.ini)/(c.d*1000),0,1):0;
function planta(i,k){if(i>=canteiros()||S.can[i]||S.ouro<PLANTAS[k].c)return false;S.ouro-=PLANTAS[k].c;S.can[i]={k,ini:agora(),d:tempoPl(k),g:R()<.08};fx('canteiro');return true}
function colhe(i){const c=S.can[i];if(!c||cresc(c)<1)return 0;const q=PLANTAS[c.k].q*(c.g?5:1);S.plantas[c.k]+=q;S.can[i]=null;S.c.colheitas++;if(c.g)fx('aviso','Colheita gigante! +'+q+' '+PLANTAS[c.k].n,'erva');fx('canteiro');return q}
function colheTudo(){let n=0;for(let i=0;i<6;i++)n+=colhe(i)?1:0;if(n){fx('som','moeda');salva()}return n}
function plantaTudo(){let n=0;for(let i=0;i<canteiros();i++)n+=planta(i,S.semente)?1:0;if(n)salva();return n}
function come(k){if(!S.plantas[k])return;S.plantas[k]--;S.comida={k,fim:agora()+9e5};calc();fx('som','equipa')}
const vende=k=>Math.round(PLANTAS[k].v*(1+S.lvl*.05)*(1+S.pd.mercado*.05+.03*ami(2)));
const precoRec=k=>VALREC[k]*(1+S.pd.mercado*.08);
const precoOvo=t=>Math.round(PRECOVO[t]*Math.pow(1.35,S.compraOvo));

// ---------- missões ----------
const PREM={ouro:'Ouro',madeira:'Madeira',erva:'Ervas',minerio:'Minério',cristal:'Cristal',po:'Pó',trigo:'Trigo',ovo:'Ovo da floresta',ovoD:'Ovo do deserto',ovoG:'Ovo do gelo',ovoP:'Ovo do pântano',ovoV:'Ovo do vulcão',ovoI:'Ovo das ilhas',ovoR:'Ovo das ruínas',ovoS:'Ovo da selva',ovoC:'Ovo do cemitério',ovoM:'Ovo do mar',runa:'Runa',insig:'Insígnias',...REC,chave:'Chave',pele:'Peles',gelo:'Gelo eterno',item:'Equipamento'};
function premia(r){for(const k in r){const v=r[k];if(k==='item')ganhaItem(criaItem(Math.max(nMob(),1),v,v===1?'arma':undefined));else if(k==='ovo')S.ovos.floresta+=v;else if(k==='ovoD')S.ovos.deserto+=v;else if(/^ovo[A-Z]$/.test(k))S.ovos[ORD.find(z=>NOVO_OVO[z]===k)]+=v;else if(k==='runa')for(let i=0;i<v;i++)ganhaRuna();else if(k.includes(':'))poe(k,v);else if(k==='trigo')S.plantas.trigo+=v;else if(k==='po'){S.po+=v;while(S.po>=forjaNec()){S.po-=forjaNec();S.forja++}}else S[k]+=v}calc();fx('som','nivel');salva()}
function recebeHist(){const q=HIST[S.hist];if(!q)return;const[a,b]=q.p(S);if(a<b)return;S.hist++;premia(q.r);fx('historia',q,HIST[S.hist])}
function novasMiss(){if(!S.pd.guilda)return;while(S.miss.length<3){const m=pick(MISS.filter(m=>!S.miss.some(x=>x.k===m.k)&&(!m.pr||S.pd[m.pr])));const n=m.q(S.lvl),e=1+S.pd.guilda*.1;
  const r={ouro:Math.round(60*Math.pow(1.13,S.lvl)*e)};const s=R();if(s<.4)r.po=Math.round((10+S.lvl)*e);else if(s<.55)r[NOVO_OVO[S.zona]]=1;else if(s<.7)r.chave=1;else r[pick(BIOMAS[S.zona].rec)]=Math.round((12+S.lvl*2)*e);S.miss.push({k:m.k,n,ini:S.c[m.k]||0,r})}}
var missP=m=>Math.min(m.n,S.c[m.k]-m.ini);
function recebeMiss(i){const m=S.miss[i];if(!m||missP(m)<m.n)return;S.miss.splice(i,1);premia(m.r);novasMiss()}

// ---------- pedidos, expedições e conquistas ----------
const nvRep=()=>{let n=0;while(n<REPN.length-1&&S.rep>=REPN[n+1])n++;return n};
function novosPed(){while(S.ped.length<3){const op=ORD.filter(aberto).slice(-3).flatMap(z=>BIOMAS[z].rec.map((k,j)=>[k,Math.round((14+S.lvl*2.2)*rnd(.8,1.3)*Math.max(.35,1-.1*TIER(z))*(j?.7:1))]));
  if(S.pd.fazenda)op.push(['pl:trigo',Math.round(rnd(6,14))],['pl:cenoura',Math.round(rnd(5,11))]);if(S.pd.fazenda>2)op.push(['pl:abobora',Math.round(rnd(4,9))]);
  const li=op.filter(o=>!S.ped.some(p=>p.k===o[0]));if(!li.length)return;const[k,q]=pick(li),r={ouro:Math.round(90*Math.pow(1.135,S.lvl)*rnd(.9,1.2))};if(R()<.25)r.chave=1;else if(R()<.4)r.po=12+S.lvl;S.ped.push({k,q,r,g:R()*GENTE.length|0,f:R()*FALA.length|0})}}
const pedTem=p=>qt(p.k);
function entrega(i){const p=S.ped[i];if(!p||pedTem(p)<p.q)return;poe(p.k,-p.q);S.ped.splice(i,1);const n=nvRep();S.rep++;if(nvRep()>n)fx('aviso','Reputação nível '+nvRep()+': +2% de dano e vida','vila');premia(p.r);novosPed()}
// Pets que ficaram na vila podem sair por 1, 4 ou 8 horas
const vagasExp=()=>Math.min(3,1+Math.floor(S.pd.viveiro/4));
function manda(k,h){if(!S.pets[k]||S.pet===k||S.exp.some(e=>e.k===k)||S.exp.length>=vagasExp())return false;S.exp.push({k,h,ini:agora(),fim:agora()+h*36e5,z:S.zona});salva();return true}
function voltaExp(i){const e=S.exp[i];if(!e||e.fim>agora())return null;S.exp.splice(i,1);const p=S.pets[e.k],f=Math.pow(e.h,.85)*(1+p.nv*.05+p.est*.15),rc=BIOMAS[e.z].rec,n=S.best[e.z]+BIOMAS[e.z].off,r={ouro:Math.round(mobO(n)*45*f)};r[rc[0]]=Math.round(26*f*(1+n*.04));r[rc[1]]=Math.round(17*f*(1+n*.04));if(R()<.06*e.h)r[NOVO_OVO[e.z]]=1;if(R()<.09*e.h)r.chave=1;p.xp+=6*e.h;premia(r);return r}
const conqNv=i=>S.conq[i]||0,conqOk=i=>conqNv(i)<4&&CONQ[i].v(S)>=CONQ[i].g[conqNv(i)];
function recebeConq(i){if(!conqOk(i))return;const n=conqNv(i);S.conq[i]=n+1;premia({po:25*(n+1),chave:1+(n>1?1:0),...(n>1?{item:3}:{})})}

// ---------- combate ----------
const faseChefe=f=>f%5===0;
const mobHp=n=>30*Math.pow(1.33,n-1),mobD=n=>4.6*Math.pow(1.235,n-1),mobO=n=>4.4*Math.pow(1.17,n-1),mobX=n=>7.8*Math.pow(1.22,n-1);
const need=()=>masm&&masm.n&&!masm.so?masm.n:faseChefe(faseA())?1:10;
function cria(k,x,z,o={}){const n=nMob(),B=BICHOS[k],m={id:++idm,k,x,z,ang:0,cd:rnd(.4,1.4),st:0,nasce:0,t:R()*9,tam:1,v:B.v,...o};
 if(masm&&masm.port){const G=REGRA[masm.regra];m.tam*=G.tam||1;m.v*=G.v||1}
 const h=B.chefe?1:B.hp,d=B.chefe?1:B.d;m.max=m.hp=mobHp(n)*h*(o.chefe?(B.chefe?13:9):o.dourado?3:1);m.d=mobD(n)*d*(o.chefe?1.9:1);m.ouro=mobO(n)*(o.chefe?12:o.dourado?25:1);m.xp=mobX(n)*(o.chefe?9:o.dourado?4:1);
 if(masm&&masm.port){const G=REGRA[masm.regra];m.hp=m.max=m.max*(G.hp||1);m.ouro*=G.ouro||1;m.xp*=G.xp||1}
 especial(m);mobs.push(m);fx('nasce',m);return m}
// Monta um trecho da jornada: bandos que já moram na trilha, coisas para coletar e, às vezes, um chefe na clareira.
function limpaTrecho(){mobs.slice().forEach(m=>fx('some',m));mobs=[];chefao=null;nos.forEach(n=>fx('noSome',n));nos=[];H.col=null;H.ir=null}
function inicioTrecho(){limpaTrecho();H.r=trechoA()*PASSO;const p=rota(H.r);H.x=p[0];H.z=p[1];montada=false;fx('salto')}
function montaTrecho(){
 mobs.slice().forEach(m=>fx('some',m));mobs=[];chefao=null;nos=nos.filter(n=>{const longe=Math.hypot(n.x-H.x,n.z-H.z)>16;if(longe||n.feito)fx('noSome',n);return!longe&&!n.feito});montada=true;H.r=trechoA()*PASSO;H.col=null;
 const f=faseA(),bio=masm?masm.z:S.zona,noite=ehNoite(),n0=H.r,ks=Object.keys(BICHOS).filter(k=>BICHOS[k].b===bio&&!BICHOS[k].chefe&&BICHOS[k].f<=f);
 const w=ks.map(k=>BICHOS[k].noite?(noite?4:1):2),tw=w.reduce((a,b)=>a+b,0),sorteia=()=>{let v=R()*tw;for(let j=0;j<ks.length;j++)if((v-=w[j])<0)return ks[j];return ks[0]};
 const bando=(i,q,esp)=>{const[cx,cz]=rota(n0+i),g=++idm,pr=sorteia(),a0=R()*6.28;for(let j=0;j<q;j++){const a=a0+j*6.28/q,r=rnd(.5,1)*esp;const x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;cria(R()<.65?pr:sorteia(),x,z,{hx:x,hz:z,dorme:1,g,ang:R()*6.28})}};
 if(masm&&masm.mundial){const[x,z]=rota(n0+4);chefao=cria(masm.k,x,z,{chefe:1,mundial:1,tam:1.7,g1:2,carga:0,hx:x,hz:z,g:++idm});chefao.max=1e6;chefao.hp=1e6*(Rede.cm.f||1);chefao.d=H.st.hp*.055;chefao.v=1.2;fx('chefe',chefao)}
 else if(masm&&masm.monta)masm.monta();
 else if(masm&&masm.port){const G=REGRA[masm.regra];bando(4,G.q,2);bando(8,G.q,2);bando(PASSO,10,2.8)}
 else if(faseChefe(f)){bando(5,2,1.6);const k=f%10===0?BIOMAS[bio].chefe:sorteia(),[x,z]=rota(n0+PASSO);chefao=cria(k,x,z,{chefe:1,tam:f%10===0?1:2.1,g1:0,carga:0,hx:x,hz:z,dorme:1,g:++idm});fx('chefe',chefao)}
 else{bando(3,2,1.3);bando(6,3,1.8);bando(9,2,1.4);bando(PASSO,3,2.8)}
 if(masm&&masm.monta)return fx('trecho');
 if(!masm&&R()<.03&&S.lvl>4){const[x,z]=rota(n0+7);cria('cogumelo',x,z,{dourado:1,tesouro:1,vida:16,v:3.7,tam:1.25,hx:x,hz:z,dorme:1,g:++idm})}
 else if(!masm&&S.hist>2&&R()<.13){const[x,z]=rota(n0+6);cria(sorteia(),x,z,{dourado:1,vida:14,v:3.4,tam:1.15,hx:x,hz:z,dorme:1,g:++idm})}
 const rec=BIOMAS[bio].rec;for(const i of[2,6,10]){if(R()>(masm?.5:.72))continue;const[x,z]=rota(n0+i),[x2,z2]=rota(n0+i+1),a0=Math.atan2(x2-x,z2-z),a=a0+(Math.cos(a0+1.57)<0?1.57:-1.57),d=masm?rnd(1.8,2.4):rnd(2.6,3.4),bau=R()<(masm?.5:.16);if(masm&&masm.inv)break;const n={id:++idm,t:bau?'bau':masm?rec[1]:R()<.6?rec[0]:rec[1],x:x+Math.sin(a)*d,z:z+Math.cos(a)*d,falta:bau?.8:1.5,feito:0};nos.push(n);fx('no',n)}
 fx('trecho')}
function colheNo(n){n.feito=1;H.col=null;const l=nMob(),b=H.st.b;S.c.coletas=(S.c.coletas||0)+1;
 if(n.t==='bau'){const o=Math.round(mobO(l)*rnd(9,16)*(1+b.ouro/100));S.ouro+=o;fx('moeda',n,o);ganhaItem(criaItem(l,R()<.25?2:1));fx('som','loot')}
 else{const q=Math.ceil(rnd(4,7)*(1+l*.05)*(1+b.rec/100));S[n.t]+=q;fx('rec',n,n.t,q)}fx('noFim',n)}
let fonte='Golpe';const depois=(t,f)=>{const q=fonte;fila.push({t,f:()=>{const a=fonte;fonte=q;try{f()}finally{fonte=a}}})},comF=(n,f)=>{const a=fonte;fonte=n;try{return f()}finally{fonte=a}};
function fere(m,mul,o={}){if(!m||m.hp<=0)return;const b=H.st.b;let d=H.st.atk*mul*rnd(.9,1.1)*(H.buff.dano>0?1.35:1)*(H.buff.fera>0?1.75:1)*(m.chefe?1+b.chefe/100:1)*multEl(m);const cr=R()*100<b.crit+(o.crit||0);if(cr)d*=1+b.critd/100;if(o.gol)d*=o.gol;if(m.imune>0)d*=.12;if(m.mundial){Rede.dano+=d/H.st.atk;m.dor=.16;fx('dano',m,d,cr,o.cor);return}if(m.tesouro)jorraOuro(m);DPS[fonte]=(DPS[fonte]||0)+Math.min(d,Math.max(0,m.hp));if(m.rem){Rede.bateG(m,d);m.dor=.16;fx('dano',m,d,cr,o.cor);return}m.hp-=d;m.dor=.16;fx('dano',m,d,cr,o.cor);if(m.hp<=0)morre(m)}
function morre(m){if(m.hp===-1)return;ultM=m;if(S.cls==='necro'&&!m.mundial)cura(.02);m.hp=-1;mobs.splice(mobs.indexOf(m),1);fx('morre',m);if(chefao===m)chefao=null;
 const b=H.st.b,n=nMob(),o=Math.max(1,Math.round(m.ouro*(1+b.ouro/100)*rnd(.8,1.2)));S.ouro+=o;ganhaXp(m.xp*(1+b.xp/100));S.c.mortes++;extraMorre(m);S.kills[m.k]=(S.kills[m.k]||0)+1;fx('moeda',m,o);
 mortesJan.push(relogio);
 if(m.chefe||R()<.42){const q=Math.ceil((m.chefe?9:rnd(.6,2))*(1+n*.05)*(1+b.rec/100)),r=BIOMAS[S.zona].rec,k=R()<(S.pd.portal?.6:.74)?r[0]:r[1];S[k]+=q;fx('rec',m,k,q)}
 if(masm){if(m.chefe)ganhaItem(criaItem(n+1,2));else if(R()<.09)ganhaItem(criaItem(n))}
 else if(m.dourado){S.c.dourados++;ganhaItem(criaItem(n,2));if(m.tesouro){for(let i=0;i<3;i++)ganhaItem(criaItem(n+1,1));S.chave++;fx('aviso','Tesouro do goblin: 4 itens e uma chave','chave')}}
 else if(m.elite){S.c.elites=(S.c.elites||0)+1;ganhaItem(criaItem(n+1,R()<.3?2:1));S.po+=8}
 else if(m.vilao);
 else if(m.chefe){ganhaItem(criaItem(n+1,1));if(S.fase[S.zona]===S.max[S.zona]){ganhaItem(criaItem(n+1,R()<.35?2:1));if(m.k===BIOMAS[S.zona].chefe){S.ovos[S.zona]++;S.chave++}}else if(R()<.1)S.ovos[S.zona]++;if(R()<.3){S.chave++;fx('aviso','Você achou uma chave de masmorra','chave')}}
 else if(R()<.05*(ehNoite()?1.25:1))ganhaItem(criaItem(n));
 if(!m.chefe&&R()<.006){S.ovos[S.zona]++;fx('aviso','Você achou um ovo!','ovo')}
 if(R()<(m.chefe?.35:.03)){S.cartas[m.k]=(S.cartas[m.k]||0)+1;fx('aviso','Carta: '+BICHOS[m.k].n,'carta');calc()}
 if(m.chefe)S.c.chefes++;
 if(!m.vilao&&!m.rem&&(faseChefe(faseA())?m.chefe:!m.dourado))K++;
 if(masm&&K>=need()){K=0;proxSala();return}
 if(K>=need()){K=0;const z=S.zona,f=S.fase[z],nova=f===S.max[z];if(nova){S.max[z]=f+1;if(!S.sombra)S.best[z]=Math.max(S.best[z],f+1)}if(S.auto||nova&&m.chefe)S.fase[z]=f+1;
 S.trecho=(S.trecho+1)%NL;descobre();montada=false;espera=.25;mobs.slice().forEach(x=>{fx('some',x)});mobs=[];
  if(nova&&f===10)fx('aviso',BICHOS[BIOMAS[z].chefe].n+' caiu!'+(z==='floresta'&&!S.pd.portal?' O Portal pode ser reconstruído.':''),'portal');fx('fase');salva()}}
function ganhaXp(x){S.xp+=x;let u=0;while(S.xp>=xpNec(S.lvl)){S.xp-=xpNec(S.lvl);S.lvl++;u=1}if(u){calc();H.hp=H.st.hp;if(S.caiu){S.caiu=false;S.auto=true}fx('nivel');fx('som','nivel')}}
var cura=p=>{H.hp=Math.min(H.st.hp,H.hp+H.st.hp*p)};
function levaDano(d,m){if(H.morto>0)return;const b=H.st.b;if(R()*100<b.esq){fx('texto',H,'esquivou','#cfe8ff');return}d*=(1-b.def/100)*rnd(.9,1.1);if(H.esc>0){const a=Math.min(H.esc,d);H.esc-=a;d-=a}H.hp-=d;H.dor=.15;fx('levou',d);
 if(H.hp<=0){H.hp=0;H.morto=masm?2.2:3.5;if(masm){fx('aviso','Você caiu na masmorra','heroi');return}const z=S.zona;K=0;if(S.fase[z]>1){S.fase[z]--;if(faseChefe(S.fase[z])&&S.fase[z]>1)S.fase[z]--}S.auto=false;S.caiu=true;fx('caiu')}}
const acordados=()=>mobs.filter(m=>!m.dorme);
var vePor=(a,b)=>!(masm&&masm.lab)||LAB.ve(a,b),desvio=(a,b)=>LAB.passo(a,b),recuo=.66;
var pesoAlvo=()=>0,atacaPP=()=>{};
function maisPerto(){let b=null,d=1e9;for(const m of mobs){const q=Math.hypot(m.x-H.x,m.z-H.z)+(m.dorme?50:pesoAlvo(m,0))-(m.dourado?3:0);if(q<d){d=q;b=m}}return b}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const SKF={
 guerreiro:[(al,p)=>p(3.4).forEach(m=>fere(m,2,{cor:1})),al=>{avanca(al,1.2);al.st=1.6;depois(.2,()=>fere(al,4,{cor:1}))},()=>{cura(.25);H.buff.dano=7},al=>supr(al,5.5,[[.95,7.5]])],
 arqueiro:[al=>{const c={x:al.x,z:al.z};for(let k=0;k<3;k++)depois(.3+k*.25,()=>emVolta(c,3.6).forEach(m=>fere(m,.8,{cor:1})))},al=>depois(.2,()=>fere(al,4.6,{cor:1,crit:25})),()=>{H.buff.vel=7;cura(.12)},al=>supr(al,7,[[.7,2.4],[.95,2.4],[1.2,2.6]])],
 mago:[al=>{const c={x:al.x,z:al.z};depois(.5,()=>emVolta(c,3.4).forEach(m=>fere(m,2.5,{cor:1})))},(al,p)=>p(8).slice(0,5).forEach((m,k)=>depois(.08*k,()=>fere(m,2.1-k*.25,{cor:1}))),()=>{cura(.2);H.esc=H.st.hp*.3},al=>supr(al,6.5,[[.8,2.5],[1.05,2.5],[1.3,2.5]])],
 templario:[(al,p)=>{p(3.6).forEach(m=>fere(m,1.8,{cor:1}));cura(.07)},al=>{const c={x:al.x,z:al.z};depois(.35,()=>emVolta(c,2.8).forEach(m=>{m.st=1.8;fere(m,2.8,{cor:1})}))},()=>{cura(.32);H.esc=H.st.hp*.25},al=>{cura(.3);supr(al,7,[[.8,3.4],[1.1,3.6]],1.6)}],
 assassino:[(al,p)=>p(4.6).forEach(m=>depois(.12,()=>fere(m,1.6,{cor:1,crit:15}))),al=>{H.x=al.x-Math.sin(H.ang)*-1.1;H.z=al.z-Math.cos(H.ang)*-1.1;H.ang+=Math.PI;depois(.1,()=>fere(al,4.8,{cor:1,crit:40}))},(al,p)=>{H.buff.vel=6;H.esc=H.st.hp*.15;p(4).forEach(m=>{m.st=1.6})},al=>supr(al,7.5,[[.45,1.3],[.6,1.3],[.75,1.3],[.9,1.3],[1.15,2.6]])],
 necro:[al=>{const c={x:al.x,z:al.z};depois(.35,()=>emVolta(c,3.4).forEach(m=>fere(m,2.4,{cor:1})))},(al,p)=>p(8).slice(0,3).forEach((m,k)=>depois(.1*k,()=>{fere(m,1.9,{cor:1});cura(.05)})),()=>{H.buff.servos=12},al=>{supr(al,7.5,[[.7,2.4],[1,2.4],[1.3,2.6]]);cura(.2)}]};
const emVolta=(c,r)=>mobs.filter(m=>dist(m,c)<r),avanca=(al,q)=>{const a=Math.atan2(al.x-H.x,al.z-H.z),d=Math.max(0,dist(al,H)-q);H.x+=Math.sin(a)*d;H.z+=Math.cos(a)*d};
// golpe supremo: vários impactos em área, no tempo da cena
function supr(al,r,gs,st=1){const c={x:al.x,z:al.z};emVolta(c,r).forEach(m=>{m.st=Math.max(m.st||0,st)});for(const[t,d]of gs)depois(t,()=>emVolta(c,r).forEach(m=>fere(m,d,{cor:1})))}
function usaSk(i){const c=CLS[S.cls],s=c.sk[i];if(!S||H.morto>0||S.lvl<s.lv||H.sk[i]>0)return false;const mi=mira7,al=mi||maisPerto(),perto=r=>mobs.filter(m=>dist(m,H)<r),ac7=alcSk(i);
 if(ac7&&!mi&&(!al||al.dorme&&i>3||dist(al,H)>ac7+(al.tam-1)*.7))return false;H.sk[i]=s.cd*(1-.04*runaNv('ritmo'));H.gesto=i===3?.9:.45;H.poder=i;comF(s.n,()=>{fx('skill',S.cls,i,al);SKF[S.cls][i](al,perto,mi)});return true}
var podeUsar=i=>i===2?H.hp<H.st.hp*.65||!!chefao:i===3?!!chefao||acordados().length>2:true;
function descobre(){const z=S.zona,i=S.trecho;if(S.lug[z].includes(i))return;S.lug[z].push(i);const o=Math.round(mobO(nMob())*14);S.ouro+=o;S.po+=6;fx('descobre',NLUG[z][i],o,S.lug[z].length);if(S.lug[z].length===NL)S.ovos[z]+=2}
// Toque no chão: o herói vai até lá, sem se perder longe da trilha
var vMonta=()=>S.monta&&!masm?MONT[S.monta].v:1;
function vaiAte(x,z){if(masm&&(masm.cap7||masm.rd7)){H.ir={x,z,t:9};return true}if(H.morto>0||Rede.seg()||(masm&&masm.inv?Math.hypot(x,z)>10:masm&&!masm.port?Math.abs(x-Math.sin(-z/2.3*.33)*2)>3.4:distRota(x,z)>6.5)||Math.hypot(x-H.x,z-H.z)>26)return false;H.ir={x,z,t:7};H.col=null;return true}
function toca(m){return comF('Seus toques',()=>toca0(m))}
function toca0(m){if(!m||m.hp<=0||H.morto>0)return;S.c.toques++;if(m.carga>0){m.carga=0;m.st=3;fx('texto',m,'Interrompido!','#ffe27a');fere(m,5,{cor:1});return}fere(m,m.dourado?1.2:.35,{cor:2})}

function tick(dt){
 if(!S||!S.cls)return;relogio+=dt;extraTick(dt);
 for(let i=fila.length;i--;){const q=fila[i];if(q&&(q.t-=dt)<=0){fila.splice(i,1);q.f()}}
 const st=H.st;
 if(H.morto>0){H.morto-=dt;if(H.morto<=0){if(masm&&(masm.mundial||masm.grupo||masm.rd7)){H.morto=0;H.hp=st.hp;fx('levanta');return}if(masm){saiMasm(false);return}H.morto=0;H.hp=st.hp;inicioTrecho();espera=.3;fx('levanta')}return}
 for(let i=0;i<H.sk.length;i++)if(H.sk[i]>0)H.sk[i]-=dt;
 for(const k in H.buff)if(H.buff[k]>0)H.buff[k]-=dt;
 if(H.gesto>0)H.gesto-=dt;if(H.dor>0)H.dor-=dt;
 cura((.008+st.b.regen/100)*dt*(acordados().length?1:4));
 if(!montada&&!Rede.seg()){espera-=dt;if(espera<=0)montaTrecho()}
 // acorda bandos por perto; quem está no mesmo bando acorda junto
 for(const m of mobs)if(m.dorme&&!m.rem&&(dist(m,H)<(m.chefe?6.5:5)+(st.alc>3?1.6:0)&&vePor(m,H)||m.hp<m.max)){for(const o of mobs)if(o.g===m.g&&o.dorme){o.dorme=0;o.cd=rnd(.3,1);if(o===m||o.chefe)acordou(o);fx('texto',o,'!','#ffd24a');if(o.dourado){fx('aviso',o.tesouro?'Goblin do tesouro! Toque nele sem parar':'Um bicho dourado! Toque nele antes que fuja','ouro');fx('som','dourado')}}}
 let al=null,bd=1e9;for(const m of mobs)if(!m.dorme){const d=dist(m,H);if(m.dourado&&d>8)continue;const q=d+pesoAlvo(m,d)+(vePor(m,H)?0:30);if(q<bd){bd=q;al=m}}
 H.anda=0;H.colhe=0;
 const anda=(x,z,v)=>{const dx=x-H.x,dz=z-H.z,d=Math.hypot(dx,dz);if(d<.01)return d;const p=Math.min(d,v*dt*(H.lento>0?.6:1));H.x+=dx/d*p;H.z+=dz/d*p;H.ang=Math.atan2(dx,dz);H.anda=1;return d};
 const man=mao7(dt,al);if(man);else if(!al&&Rede.seg()){const q=Rede.lidPos();if(q){const d=Math.hypot(q.x-H.x,q.z-H.z);if(d>24){H.x=q.x;H.z=q.z}else if(d>2.6)anda(q.x,q.z,6.4)}}
 else if(!al&&montada){
  if(H.ir){const q=anda(H.ir.x,H.ir.z,5.6*vMonta());if(q<.3||(H.ir.t-=dt)<0){H.ir=null;let b=1e9;for(let i=trechoA()*PASSO;i<=(trechoA()+1)*PASSO;i++){const p=rota(i),d=Math.hypot(p[0]-H.x,p[1]-H.z);if(d<b){b=d;H.r=i}}}}
  else if(!H.col)H.col=nos.find(n=>!n.feito&&!n.pula&&dist(n,H)<4.6&&vePor(n,H))||null;
  if(H.ir);else if(H.col){const n=H.col;if(dist(n,H)>1.35){const v=vePor(n,H)?n:desvio(H,n);anda(v.x,v.z,5);if((n.esp=(n.esp||0)+dt)>12){n.pula=1;H.col=null}}else{H.ang=Math.atan2(n.x-H.x,n.z-H.z);H.colhe=1;n.falta-=dt;if((H.bate=(H.bate||0)-dt)<=0){H.bate=.42;H.gesto=.3;fx('bate',n)}if(n.falta<=0)colheNo(n)}}
  else{const fim=(trechoA()+1)*PASSO;if(H.r<fim){const p=rota(H.r+1),o={x:p[0],z:p[1]};if(vePor(o,H)){if(anda(p[0],p[1],5.4*vMonta())<.5)H.r++}else{const q=desvio(H,o);anda(q.x,q.z,5.4)}}
   else{const m=maisPerto();if(m){const p=vePor(m,H)?m:desvio(H,m);anda(p.x,p.z,5)}else{montada=false;espera=.2}}}}
 if(al){const cv=vePor(al,H),pv=cv?al:desvio(H,al),d=dist(al,H)+(cv?0:40),a=Math.atan2(pv.x-H.x,pv.z-H.z),alc=st.alc+(al.tam-1)*.7;if(!man||d<=alc+.2&&H.gesto>0&&!(H.rola>0))H.ang=a;
  if(man);else if(d>alc){const v=cv?Math.min(4.8*dt,d-alc*.9):4.8*dt;H.x+=Math.sin(a)*v;H.z+=Math.cos(a)*v;H.anda=1}
  else if(H.gesto<=0&&H.cd>.12){ // não fica plantado: guerreiro rodeia, arqueiro e mago recuam
   H.lt=(H.lt||0)-dt;if(H.lt<=0){H.lt=rnd(1.2,2.8);H.ld=R()<.5?-1:1}
   const longe=st.alc>3&&d<3,v=(longe?3.1:1.25)*dt,b=longe?a+Math.PI+H.ld*.5:a+H.ld*1.57;H.x+=Math.sin(b)*v;H.z+=Math.cos(b)*v;H.anda=longe?1:.45}
  H.cd-=dt*(H.buff.vel>0?1.8:1);
  if(d<=alc+.2&&H.cd<=0){H.cd=st.int;H.gesto=.3;fx('ataca',al);const bc=BASEC[S.cls],t=bc==='guerreiro'?.12:.06+d*.035;
   depois(t,()=>{if(bc==='mago'){const c={x:al.x,z:al.z};mobs.filter(m=>m!==al&&dist(m,c)<2).forEach(m=>fere(m,.4));}else if(bc==='guerreiro')mobs.filter(m=>m!==al&&dist(m,H)<1.9).forEach(m=>fere(m,.35));fere(al,1);comF('Runas e efeitos',()=>procs(al))});
   if(S.pet&&R()<.5)comF('Pet',()=>depois(.25,()=>{fx('petAtaca',al);fere(al,(.18+S.pets[S.pet].nv*.012)*(typeof forcaPet==='function'?forcaPet(S.pet):1))}))}
  if(S.skAuto)for(const i of S.x.ordem)if(!S.x.off[i]&&usa7(i)&&H.sk[i]<=0&&S.lvl>=CLS[S.cls].sk[i].lv){if(!podeUsar(i))continue;if(H.gesto<=0&&usaSk(i))break}}
 for(const m of mobs.slice()){
  m.t+=dt;m.nasce+=dt;if(m.dor>0)m.dor-=dt;if(m.rem){Rede.mobR(m,dt);continue}m.anda=0;if(m.st>0){m.st-=dt;continue}
  if(m.nasce<.3)continue;
  if(m.dorme){m.pw=(m.pw||0)-dt;if(m.pw<=0){m.pw=rnd(1.5,4.5);m.px=m.hx+rnd(-1.3,1.3);m.pz=m.hz+rnd(-1.3,1.3)}const dx=m.px-m.x,dz=m.pz-m.z,q=Math.hypot(dx,dz);if(!m.chefe&&q>.12){m.x+=dx/q*.8*dt;m.z+=dz/q*.8*dt;m.ang=Math.atan2(dx,dz);m.anda=1}continue}
  const cv=vePor(m,H),pv=cv?H:desvio(m,H),d=dist(m,H)+(cv?0:40),a=Math.atan2(pv.x-m.x,pv.z-m.z);
  if(m.dourado){m.vida-=dt;m.ang=a+Math.PI+Math.sin(m.t*2)*.8;m.x+=Math.sin(m.ang)*m.v*dt*.75;m.z+=Math.cos(m.ang)*m.v*dt*.75;const l=Math.hypot(m.x-m.hx,m.z-m.hz);if(l>7){m.x=m.hx+(m.x-m.hx)*7/l;m.z=m.hz+(m.z-m.hz)*7/l}m.anda=1;if(m.vida<=0){fx('some',m);mobs.splice(mobs.indexOf(m),1);fx('aviso','O bicho dourado fugiu','ouro')}continue}
  m.ang=a;
  if(m.chefe&&!m.carga&&m.g1<(m.sosia||m.mundial||m.vilao?2:3)&&m.hp<m.max*[.66,.33,.12][m.g1]){m.g1++;m.carga=2.6;fx('carga',m);faseNova(m)}
  if(m.carga>0){m.carga-=dt;if(m.carga<=0){m.carga=0;fx('estouro',m);if(d<6.5)levaDano(m.d*3.2,m)}continue}
  const al2=1.15+m.tam*.45+(m.pp?m.pp==='longe'?4.4:3.4:0);
  if(d>al2){const vm=m.v*(m.lento>0?.45:1)*dt;m.x+=Math.sin(a)*vm;m.z+=Math.cos(a)*vm;m.anda=1;for(const o of mobs)if(o!==m){const q=dist(o,m);if(q<1&&q>.01){m.x+=(m.x-o.x)/q*dt*1.6;m.z+=(m.z-o.z)/q*dt*1.6}}}
  else{m.cd-=dt;if(m.cd<=0){m.cd=m.chefe?1.5:1.7;m.gesto=.3;if(m.pp)atacaPP(m);else depois(.15,()=>{if(m.hp>0)levaDano(m.d,m)})}}
  if(m.gesto>0)m.gesto-=dt}
 while(mortesJan.length&&mortesJan[0]<relogio-90)mortesJan.shift();
 if(!masm&&relogio>90&&!faseChefe(S.fase[S.zona])&&mortesJan.length>4)S.taxa=S.taxa*.995+mortesJan.length/90*.005}
// ---------- masmorras ----------
const nvMasm=z=>BIOMAS[z].off+4+S.tier[z]*3;
const masmLivre=z=>aberto(z)&&S.best[z]>5;
function entraMasm(z){if(!masmLivre(z)||S.chave<1)return false;S.chave--;masm={z,nv:nvMasm(z),tier:S.tier[z],sala:0};K=0;espera=.3;fila=[];H.morto=0;H.hp=H.st.hp;inicioTrecho();fx('masm');fx('som','carga');salva();return true}
// Torre: um andar por sala, sem fim; recomeça no maior andar vencido (de 5 em 5)
function entraTorre(){if(!S.pd.portal)return false;const a=Math.floor(S.torre/5)*5+1;masm={z:ORD.filter(aberto).pop(),torre:a,nv:7+a,tier:0,sala:0};K=0;espera=.3;fila=[];H.morto=0;H.hp=H.st.hp;inicioTrecho();fx('masm');fx('som','carga');return true}
function proxSala(){
 if(masm.torre){const a=masm.torre+masm.sala;let t='Andar '+a+' vencido';if(a>S.torre){S.torre=a;const o=Math.round(mobO(nMob())*18);S.ouro+=o;S.po+=4+a;t+=': +'+num(o)+' de ouro';if(a%5===0){ganhaRuna();ganhaItem(criaItem(nMob()+1,a%10===0?3:2));S.chave++}}fx('aviso',t,'torre');masm.sala++;montada=false;espera=.3;mobs.slice().forEach(x=>fx('some',x));mobs=[];cura(.2);if(masm.sala>=20){const n=masm;saiMasm(false);if(n)entraTorre()}return}
 masm.sala++;montada=false;espera=.3;mobs.slice().forEach(x=>fx('some',x));mobs=[];cura(.35);if(masm.sala>=salasM())saiMasm(true);else if(masm.entre){masm.entre();fx('sala')}else fx('aviso',(masm.inv?'Onda ':'Sala ')+(masm.sala+1)+' de '+salasM(),masm.inv?'vila':'chave')}
function saiMasm(v){const m=masm,pr={};if(m.fimX)m.fimX(v,pr);else if(v&&(m.port||m.inv))premioEsp(m,pr);else if(v){ganhaRuna();S.c.masm++;S.tier[m.z]++;pr.ouro=Math.round(mobO(m.nv)*110*(1+H.st.b.ouro/100));pr.po=30+m.tier*8;S.ouro+=pr.ouro;S.po+=pr.po;for(let i=0;i<2;i++)ganhaItem(criaItem(m.nv+2,2),1);
  const ks=Object.keys(RELIQ).filter(k=>RELIQ[k].z===m.z),k=pick(ks);S.reliq[k]=(S.reliq[k]||0)+1;pr.rel=k}
 limpaTrecho();masm=null;K=0;fila=[];H.morto=0;calc();H.hp=H.st.hp;espera=.4;inicioTrecho();fx('masmFim',v,m,pr);salva()}
function compraMonta(k){const m=MONT[k];if(S.montas[k]||m.fz||m.z&&!aberto(m.z)||!paga(m.c))return false;S.montas[k]=1;S.monta=k;calc();fx('visual');fx('som','nivel');salva();return true}
function chaveDoDia(){const d=new Date(),h=d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();if(S.diaCh!==h){S.diaCh=h;S.chave++;return true}return false}
function vaiPara(z,f){if(!aberto(z))return;masm=null;S.zona=z;S.fase[z]=clamp(f||S.fase[z],1,S.max[z]);K=0;espera=.3;fila=[];inicioTrecho();H.morto=0;H.hp=H.st.hp;fx('zona');fx('fase');salva()}
function trocaClasse(c){S.cls=c;H.sk=Array(10).fill(0);[...S.inv,...Object.values(S.eq)].forEach(i=>i&&nomeIt(i));calc();H.hp=H.st.hp;fx('visual');salva()}

// ---------- enquanto você esteve fora ----------
function ausente(seg){
 const t=Math.min(seg,OFF_MAX),b=H.st.b,mult=1+b.off/100,z=S.zona;let f=S.fase[z];if(faseChefe(f)&&f>1)f--;
 const n=nMob(z,f),k=Math.floor(t*clamp(S.taxa,.08,.8)*.6*mult),a={seg:t,k,ouro:0,xp:0,itens:0,nv:S.lvl,rec:{},ovos:0,mel:0};
 const ant={};for(const r in REC)ant[r]=S[r];
 a.ouro=Math.round(k*mobO(n)*(1+b.ouro/100));S.ouro+=a.ouro;a.xp=k*mobX(n)*(1+b.xp/100)*.7;
 const bio=BIOMAS[z];S[bio.rec[0]]+=k*.3*(1+n*.05);S[bio.rec[1]]+=k*.2*(1+n*.05);produz();
 for(const r in REC){const d=Math.floor(S[r]-ant[r]);if(d>0)a.rec[r]=d}
 S.c.mortes+=k;const ks=Object.keys(BICHOS).filter(x=>BICHOS[x].b===z&&!BICHOS[x].chefe&&BICHOS[x].f<=f);for(const x of ks)S.kills[x]=(S.kills[x]||0)+Math.floor(k/ks.length);
 a.itens=Math.min(20,Math.floor(k*.03));for(let i=0;i<a.itens;i++){const it=criaItem(n);if(melhora(it))a.mel++;ganhaItem(it,1)}
 a.ovos=Math.min(3,Math.floor(k*.0025+R()*.6));if(t<1200)a.ovos=0;S.ovos[z]+=a.ovos;
 ganhaXp(a.xp);a.nv=S.lvl-a.nv;extraFora(seg);return a}
function salva(){fx('salvar')}
