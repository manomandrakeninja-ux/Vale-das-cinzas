// Expedição do dia: corrida curta com três poderes para escolher a cada nível, eventos no caminho, prêmio mesmo na derrota e acampamento que cresce.
const novoN14=()=>({ex6:{d:0,n:0,mc:0,gm:0,ac:{},rec:0,v:0,vis:{},em:null,tot:0,au:0},...(typeof novoN15==='function'?novoN15():{})});
REGRA.exped={n:'Expedição do dia',d:''};
const EX6=()=>S.x.ex6,X6=()=>masm&&masm.r6||null,pw6=k=>{const r=X6();return r&&r.pw[k]||0};
const RAR6=[['Comum','#b5c4b0',58],['Raro','#5ab8f0',29],['Épico','#c77dff',11],['Lendário','#ffb04a',2]];
// n: nome, d(nível): texto, r: raridade, i: ícone, b: bônus por nível, m: nível máximo, g: marcas totais para entrar no sorteio
const PW6={
 furia:{n:'Fúria',r:0,i:'s3',m:5,b:{dano:18},d:()=>'+18% de dano'},
 casca:{n:'Casca de ent',r:0,i:'peito',m:5,b:{vida:22},d:()=>'+22% de vida'},
 olho:{n:'Olho de coruja',r:0,i:'estrela2',m:4,b:{crit:9},d:()=>'+9% de chance crítica'},
 pressa:{n:'Pressa',r:0,i:'botas',m:4,b:{vel:14},d:()=>'+14% de velocidade'},
 couro:{n:'Couro duro',r:0,i:'elmo',m:3,b:{def:7},d:()=>'Leva 7% menos dano'},
 seiva:{n:'Seiva',r:0,i:'s2',m:3,b:{regen:.8},d:()=>'Recupera 0,8% da vida por segundo'},
 vulto:{n:'Vulto',r:0,i:'lua',m:3,b:{esq:8},d:()=>'+8% de esquiva'},
 raio:{n:'Raio em cadeia',r:1,i:'raio6',m:3,d:n=>`A cada 4 golpes, um raio salta por ${2+n} bichos`},
 lamina:{n:'Lâminas girando',r:1,i:'aventura',m:3,d:n=>`${1+n} lâminas giram em volta de você e cortam quem chega perto`},
 explode:{n:'Adeus barulhento',r:1,i:'s3',m:3,d:n=>`Quem cai explode e fere em volta: ${60+n*40}% do seu golpe`},
 gelo:{n:'Mão gelada',r:1,i:'gelo',m:3,d:n=>`${10+n*8}% de chance de congelar a cada golpe`},
 fogo:{n:'Brasa viva',r:1,i:'voto6',m:3,d:n=>`Golpes queimam por 4 segundos: ${20+n*15}% do golpe por segundo`},
 calma:{n:'Fôlego',r:0,i:'coracao',m:3,d:n=>`Cada sala vencida cura ${10+n*8}% da vida`},
 vaga:{n:'Vaga-lumes',r:1,i:'po',m:3,g:15,d:n=>`${n} vaga-lume${n>1?'s atiram':' atira'} por você`},
 espinho:{n:'Espinhos',r:1,i:'cristal',m:3,g:35,d:n=>`Quem bate em você leva ${80+n*60}% do seu golpe de volta`},
 estreia:{n:'Primeira impressão',r:1,i:'s1',m:2,g:60,d:n=>`O primeiro golpe em cada bicho vale ${dec(1+n*1.5)} vezes`},
 meteoro:{n:'Chuva de pedra',r:2,i:'minerio',m:3,g:90,d:n=>`Um meteoro cai a cada ${dec(8-n*1.5)} segundos`},
 embalo:{n:'Embalo',r:2,i:'portal',m:2,g:120,d:n=>`Cada bicho vencido dá +${2+n}% de dano até o fim da corrida (máximo 60%)`},
 vidro:{n:'Pacto de vidro',r:2,i:'reliquia',m:1,g:160,b:{dano:65,vida:-25},d:()=>'+65% de dano, mas 25% menos vida'},
 ceifa:{n:'Ceifa',r:2,i:'necro',m:2,g:200,d:n=>`Bicho comum com menos de ${10+n*8}% de vida cai na hora. Chefes, com metade disso`},
 vortice:{n:'Redemoinho',r:2,i:'s0',m:2,g:250,d:n=>`A cada 7 segundos, junta todos em um ponto e fere ${80+n*60}%`},
 eco:{n:'Eco',r:2,i:'carta',m:2,g:310,d:n=>`${15*n}% de chance de um poder voltar na hora`},
 fenix:{n:'Pena de fênix',r:3,i:'pluma6',m:1,g:380,d:()=>'Se cair, volta com 60% da vida. Uma vez por corrida'},
 titan:{n:'Sangue de titã',r:3,i:'heroi',m:1,g:460,b:{dano:40,vida:40,def:8},d:()=>'+40% de dano, +40% de vida e +8% de defesa'},
 // fusões: aparecem quando você já tem os dois
 tempest:{n:'Nevasca elétrica',r:3,i:'raio6',m:1,f:['raio','gelo'],d:()=>'Fusão. O raio congela todos que toca e volta mais uma vez'},
 praga:{n:'Rastro de cinza',r:3,i:'voto6',m:1,f:['fogo','explode'],d:()=>'Fusão. Quem cai queimando espalha fogo em volta'},
 ciclone:{n:'Ciclone',r:3,i:'aventura',m:1,f:['lamina','pressa'],d:()=>'Fusão. As lâminas giram em dobro e alcançam mais longe'},
 couraca:{n:'Couraça viva',r:3,i:'peito',m:1,f:['espinho','casca'],d:()=>'Fusão. Cada sala começa com um escudo de 35% da vida'},
 enxame:{n:'Enxame',r:3,i:'po',m:1,f:['vaga','olho'],d:()=>'Fusão. Os vaga-lumes sempre acertam crítico'}};
IC.pluma6=['#ff9a4a','<path d="M20 2C10 3 5 9 5 17l-2 5 2 0 1.500-3C14 19 20 13 20 2z"/><path d="M6 18C9 12 13 8 17 6" stroke="#7a2a14" stroke-width="1.500" fill="none"/>'];
const MUT6=[['Mata fechada','Bichos em bandos maiores e mais fracos',{q:1.5,hp:.68}],['Terra de gigantes','Poucos bichos, enormes',{q:.6,hp:1.75,tam:1.45}],['Noite agitada','Bichos mais velozes, e você sobe de nível mais rápido',{v:1.35,xp:1.35}],['Dia de sorte','Poderes raros aparecem mais',{sorte:1}],['Caça aos elites','Um elite em toda sala',{elite:1}],['Sol forte','Você e os bichos batem 30% mais forte',{d:1.3,dano:30}],['Trilha das fogueiras','Cada sala vencida cura 12%, mas são mais bichos',{cura:.12,q:1.25}]];
const muta6=()=>MUT6[Math.floor(hash(hoje()*1.7+3)*MUT6.length)%MUT6.length],zonaEx=()=>{const l=ORD.filter(aberto);return l[Math.floor(hash(hoje()*2.3+9)*l.length)%l.length]};
// ---------- acampamento: melhorias que ficam ----------
const ACP6={forca:['Fogueira alta','+6% de dano na expedição',5,8],couro:['Tenda reforçada','+7% de vida na expedição',5,8],cura:['Chá da Cida','+4% de cura entre as salas',4,10],sorte:['Trevo guardado','Poderes raros aparecem mais',4,12],troca:['Mapa rabiscado','+1 troca de poderes por corrida',3,14],saque:['Mochila grande','+12% de prêmio no fim',4,12],largada:['Mochila pronta','Começa com um poder a mais',2,30],vida:['Segunda chance','Levanta uma vez por corrida',1,60],mapa:['Quarta carta','Quatro poderes para escolher, em vez de três',1,80]};
const nvAc=k=>EX6().ac[k]||0,cusAc=k=>Math.round(ACP6[k][3]*(1+nvAc(k)*.8));
const naBolsa6=k=>{const p=PW6[k];return!p.f&&(p.g||0)<=EX6().gm};
// ---------- sorteio ----------
function sorteia6(q){const r=X6(),op=[],peso=RAR6.map((x,i)=>i?x[2]*(1+nvAc('sorte')*.22+(r.mu[2].sorte?.8:0)+r.sala*.05):x[2]);
 const fus=Object.keys(PW6).filter(k=>PW6[k].f&&!r.pw[k]&&PW6[k].f.every(z=>r.pw[z]));if(fus.length&&R()<.55)op.push(pick(fus));
 for(let t=0;op.length<q&&t<80;t++){let v=R()*peso.reduce((a,b)=>a+b),i=0;while(i<3&&(v-=peso[i])>0)i++;const l=Object.keys(PW6).filter(k=>PW6[k].r===i&&naBolsa6(k)&&(r.pw[k]||0)<PW6[k].m&&!op.includes(k));if(l.length)op.push(pick(l))}return op}
let esc6=null;
function abreEsc6(tit){const r=X6();if(!r)return;const op=sorteia6(3+nvAc('mapa'));if(!op.length)return;esc6={op,t:0,tit,lim:EX6().au?1.6:22};pintaE6();som('nivel')}
function pintaE6(){let e=$('esc6');if(!e){e=document.createElement('div');e.id='esc6';$('jogo').appendChild(e)}const r=X6();e.hidden=!esc6;if(!esc6)return e.innerHTML='';e.innerHTML=`<div class="e6"><small>${esc6.tit}</small><h2>Escolha um poder</h2>${esc6.op.map((k,i)=>{const p=PW6[k],n=r.pw[k]||0,c=RAR6[p.r];return`<button data-a="esc6:${i}" style="--c:${c[1]};animation-delay:${i*70}ms"><span>${ic(p.i)}</span><div><b>${p.n}${n?` <u>${n+1}</u>`:''}</b><small>${p.d(n+1)}</small></div><em>${p.f?'Fusão':c[0]}</em></button>`}).join('')}<div class="lin"><button class="bt s" data-a="tro6" ${r.tr>0?'':'disabled'}>Trocar (${r.tr})</button><button class="bt ${EX6().au?'g':'s'}" data-a="aut6">Escolher sozinho: ${EX6().au?'sim':'não'}</button></div><i class="tb6"><b></b></i></div>`}
function pega6(i){const r=X6(),e=esc6;if(!r||!e)return;const k=e.op[i]||e.op[0];esc6=null;$('esc6').hidden=true;r.pw[k]=(r.pw[k]||0)+1;EX6().vis[k]=1;const p=PW6[k];if(p.b)for(const q in p.b)masm.bn[q]=(masm.bn[q]||0)+p.b[q];calc();if(p.b&&p.b.vida>0)cura(.15);fx('pw6',p);r.pend>0&&r.pend--;salva()}
FX.pw6=p=>{const x=Mundo.fxi.x0()+H.x,c=RAR6[p.r][1];if(Mundo.vista!=='luta')return;Cine.feixe(x,H.z,c,.6+p.r*.25,5+p.r*2,.8);Mundo.fxi.onda(x,H.z,2.2+p.r*.6,c,.5);Mundo.fxi.part(x,1,H.z,c,16+p.r*10,4);FX.texto(H,p.n,c);Audio3.toca(p.r>1?'soul_release_01':'crit_punch_01',.6)};
const nec6=n=>3+n*.62;
function xp6(q){const r=X6();if(!r)return;r.xp+=q*(r.mu[2].xp||1);while(r.xp>=nec6(r.nv)){r.xp-=nec6(r.nv);r.nv++;r.pend++}}
{const t0=tick;tick=function(dt){if(esc6){if(!X6()){esc6=null;$('esc6')&&($('esc6').hidden=true)}else{esc6.t+=dt;const b=document.querySelector('#esc6 .tb6 b');if(b)b.style.width=clamp(100-esc6.t/esc6.lim*100,0,100)+'%';if(esc6.t>=esc6.lim){let m=0;esc6.op.forEach((k,i)=>{if(PW6[k].r>PW6[esc6.op[m]].r)m=i});pega6(m)}return}}t0(dt);const r=X6();if(r&&r.pend>0&&!esc6&&!(H.morto>0)&&!escF)abreEsc6(`Nível ${r.nv-r.pend+1} da expedição`)}}
// ---------- efeitos na luta ----------
const perto6=(c,rr,q=99)=>mobs.filter(m=>m.hp>0&&!m.dorme&&dist(m,c)<rr).sort((a,b)=>dist(a,c)-dist(b,c)).slice(0,q),fogo6=(m,n)=>{m.fg6=4;m.fn6=n};
function golpe6(m){const r=X6();if(!r)return;r.g=(r.g||0)+1;let n;
 if((n=r.pw.raio)&&r.g%4===0){let de=H;for(const a of perto6(m,6,2+n)){fx('raio6',de,a);fere(a,1.1,{cor:1});if(r.pw.tempest)a.st=Math.max(a.st||0,1.4);de=a}if(r.pw.tempest)for(const a of perto6(m,6,2+n))depois(.25,()=>a.hp>0&&fere(a,.7,{cor:1}))}
 if(m.hp>0){if((n=r.pw.gelo)&&R()*100<10+n*8){if(!m.chefe)m.st=Math.max(m.st||0,1.3);else m.lento=2;fx('gelo6',m)}if(n=r.pw.fogo)fogo6(m,n)}}
{const p0=procs;procs=function(m){p0(m);if(X6())comF('Expedição',()=>golpe6(m))}}
{const f0=fere;fere=function(m,mul,o={}){const r=X6();if(!r||!m||m.hp<=0)return f0(m,mul,o);let n;if((n=r.pw.estreia)&&!m.e6&&!o.p6){m.e6=1;mul*=1+n*1.5}f0(m,mul,o);if((n=r.pw.ceifa)&&m.hp>0&&m.hp<m.max*(10+n*8)/100*(m.chefe?.5:1)){fx('texto',m,'ceifa','#c77dff');m.hp=0;morre(m)}}}
{const m0=morreY;morreY=function(m){m0(m);const r=X6();if(!r)return;let n;xp6(m.chefe?4:m.elite?2.5:1);r.mt++;if((n=r.pw.embalo)&&r.emb<60){const q=Math.min(60-r.emb,2+n);r.emb+=q;masm.bn.dano=(masm.bn.dano||0)+q;calc()}const c={x:m.x,z:m.z};
 if(n=r.pw.explode){const fe=.6+n*.4;depois(.12,()=>{fx('boom6',c,'#ff8b34');comF('Expedição',()=>{for(const a of perto6(c,2.7))fere(a,fe,{cor:1,p6:1})})})}
 if(r.pw.praga&&m.fg6>0)for(const a of perto6(c,3.4))fogo6(a,r.pw.fogo+1)}}
{const l0=levaDano;levaDano=function(d,m){const r=X6();if(!r)return l0(d,m);const a=H.hp;l0(d*(r.mu[2].d||1),m);const n=r.pw.espinho;if(n&&H.hp<a&&m&&m.hp>0&&m.k&&!(r.esp>relogio)){r.esp=relogio+.35;comF('Expedição',()=>fere(m,.8+n*.6,{cor:1,p6:1}))}
 if(H.morto>0&&r.vi>0){r.vi--;H.morto=0;H.hp=H.st.hp*.6;H.inv=1.5;fx('fenix');for(const q of perto6(H,5))q.st=Math.max(q.st||0,1.6)}}}
{const u0=usaSk;usaSk=function(i){const ok=u0(i),n=pw6('eco');if(ok&&n&&R()<.15*n){H.sk[i]=.6;fx('texto',H,'eco','#c77dff')}return ok}}
function tickEx(dt){const r=X6();if(!r)return;let n;
 for(const m of mobs)if(m.fg6>0){m.fg6-=dt;if((m.ft6=(m.ft6||0)-dt)<=0){m.ft6=.5;comF('Expedição',()=>fereD(m,H.st.atk*(.2+m.fn6*.15)*.5));if(m.hp>0)fx('fogo6',m)}}
 if(n=r.pw.lamina){const c=r.pw.ciclone,al=c?3.1:2.1;r.la=(r.la||0)+dt*(c?7:3.6);if((r.lt=(r.lt||0)-dt)<=0){r.lt=c?.3:.5;comF('Expedição',()=>{for(const m of perto6(H,al+.5))fere(m,.16*(1+n),{cor:1,p6:1})})}}
 if(n=r.pw.vaga){if((r.vt=(r.vt||0)-dt)<=0){r.vt=1.25/n;const m=perto6(H,9,3)[Math.floor(R()*3)]||perto6(H,9,1)[0];if(m){fx('vaga6',m,r.vn=((r.vn||0)+1)%n);depois(.2,()=>m.hp>0&&comF('Expedição',()=>fere(m,.55,{cor:1,p6:1,crit:r.pw.enxame?100:0})))}}}
 if(n=r.pw.meteoro){if((r.mt6=(r.mt6===undefined?3:r.mt6)-dt)<=0){const m=perto6(H,10,6);if(m.length){r.mt6=8-n*1.5;const fm=2.6+n*.7,c={x:pick(m).x,z:pick(m).z};fx('met6',c);depois(.55,()=>{fx('boom6',c,'#ffb04a',1);comF('Expedição',()=>{for(const a of perto6(c,3))fere(a,fm,{cor:1,p6:1})})})}}}
 if(n=r.pw.vortice){if((r.vo=(r.vo===undefined?4:r.vo)-dt)<=0){const l=perto6(H,8);if(l.length>1){r.vo=7;const c={x:l.reduce((a,m)=>a+m.x,0)/l.length,z:l.reduce((a,m)=>a+m.z,0)/l.length};fx('vort6',c);for(const m of l)if(!m.chefe){m.x+=(c.x-m.x)*.8;m.z+=(c.z-m.z)*.8;m.st=Math.max(m.st||0,.7)}comF('Expedição',()=>{for(const m of l)fere(m,.8+n*.6,{cor:1,p6:1})})}}}}
maisTick(tickEx);
// ---------- desenho dos efeitos ----------
const v6=()=>Mundo.vista==='luta';
Object.assign(FX,{raio6(a,b){if(!v6())return;const x=Mundo.fxi.x0();Mundo.fxi.raio([x+a.x,1.1,a.z],[x+b.x,.7,b.z]);Mundo.fxi.part(x+b.x,.7,b.z,'#bfe8ff',5,3)},gelo6(m){if(!v6())return;const x=Mundo.fxi.x0();Mundo.fxi.part(x+m.x,.7,m.z,'#c4effc',12,2.6);Mundo.fxi.onda(x+m.x,m.z,1.1,'#8fe8ff',.35)},fogo6(m){if(v6()&&R()<.6)Mundo.fxi.part(Mundo.fxi.x0()+m.x+rnd(-.3,.3),rnd(.3,1),m.z,R()<.5?'#ff8b34':'#ffd24a',2,1.6)},boom6(c,cor,g){if(!v6())return;const x=Mundo.fxi.x0()+c.x;Mundo.fxi.onda(x,c.z,g?3.4:2.6,cor,.4);Mundo.fxi.part(x,.5,c.z,cor,g?34:16,g?7:5);if(g){Mundo.fxi.treme(.3);Audio3.toca('slam_01',.7)}else Audio3.toca('fire_impact_01',.3,1,.12)},
 vaga6(m,i){const o=lum6[i];if(!v6()||!o)return;Mundo.fxi.tiro([o.position.x,o.position.y,o.position.z],[Mundo.fxi.x0()+m.x,.7,m.z],'#d8ff8a',.13,.2,.12,false)},met6(c){if(!v6())return;const x=Mundo.fxi.x0()+c.x;Cine.chao('runa',x,c.z,'#ff8b34',3,.7,2);Mundo.fxi.tiro([x-3,11,c.z-3],[x,.3,c.z],'#ffb04a',.55,.2,.6,false)},vort6(c){if(!v6())return;const x=Mundo.fxi.x0()+c.x;Cine.chao('runa',x,c.z,'#c77dff',4,.9,-6);Mundo.fxi.onda(x,c.z,4.4,'#c77dff',.5)}});
let lam6=[],lum6=[];function quadroE6(){const r=X6(),on=r&&v6()&&!(H.morto>0),nl=on&&r.pw.lamina?1+r.pw.lamina:0,nv=on?r.pw.vaga||0:0,x=Mundo.fxi.x0()+H.x,t=Mundo.fxi.tt();
 while(lam6.length<nl){const G=malha([P(g.b(.08,.95,.03),'#dfe8f0',0,.1,0),P(g.k(.075,.26,4),'#f6fbff',0,.7,0),P(g.b(.3,.07,.08),'#ffc23d',0,-.4,0),P(g.b(.07,.26,.07),'#6a4630',0,-.56,0)]);G.castShadow=false;Mundo.fxi.cena.add(G);lam6.push(G)}while(lum6.length<nv){const G=new T.Mesh(new T.SphereGeometry(.11,8,6),new T.MeshBasicMaterial({color:'#e6ff9a',fog:false}));Mundo.fxi.cena.add(G);lum6.push(G)}
 lam6.forEach((m,i)=>{m.visible=i<nl;if(i>=nl)return;const c=r.pw.ciclone,al=c?3:2,a=(r.la||0)+i*6.283/nl;m.position.set(x+Math.sin(a)*al,.95,H.z+Math.cos(a)*al);m.rotation.set(1.57,0,-a-1.57);m.scale.setScalar(c?1.5:1.15)});
 lum6.forEach((m,i)=>{m.visible=i<nv;if(i>=nv)return;const a=t*1.3+i*2.1;m.position.set(x+Math.sin(a)*1.1,1.7+Math.sin(t*2.4+i)*.25,H.z+Math.cos(a)*1.1);m.scale.setScalar(.85+Math.sin(t*9+i*2)*.25)})}
maisQuadro(quadroE6);
// ---------- eventos entre as salas ----------
const EVE6=[
 ['Um poço murmura o seu nome.',[['Beber da água','60%: cura tudo. 40%: perde 25% da vida',()=>{if(R()<.6){cura(1);evtFala('A água era boa','coracao')}else{H.hp=Math.max(1,H.hp-H.st.hp*.25);evtFala('Gosto de ferrugem','heroi')}}],['Jogar uma moeda','Troca de poderes +1',()=>{X6().tr++;evtFala('O poço agradece: +1 troca','po')}]]],
 ['Uma raposa carrega algo brilhante na boca.',[['Correr atrás','Sobe um nível, mas a próxima sala tem um elite',()=>{X6().pend++;X6().nv++;X6().el=1}],['Deixar ir','+8% de velocidade',()=>{masm.bn.vel=(masm.bn.vel||0)+8;calc()}]]],
 ['Um altar rachado pede sangue.',[['Oferecer','Perde 30% da vida e ganha +25% de dano',()=>{H.hp=Math.max(1,H.hp-H.st.hp*.3);masm.bn.dano=(masm.bn.dano||0)+25;calc()}],['Consertar o altar','+15% de vida',()=>{masm.bn.vida=(masm.bn.vida||0)+15;calc();cura(.15)}]]],
 ['Um velho joga cartas sozinho.',[['Jogar','50%: um poder raro. 50%: nada',()=>{if(R()<.5){const l=Object.keys(PW6).filter(k=>PW6[k].r>0&&PW6[k].r<3&&naBolsa6(k)&&pw6(k)<PW6[k].m);if(l.length){esc6={op:[pick(l)],t:0,tit:'Você ganhou a mão',lim:9};pintaE6();X6().pend++;X6().nv++}}else evtFala('Ele riu e guardou o baralho','carta')}],['Só sentar um pouco','Cura 35%',()=>cura(.35)]]],
 ['O caminho se divide em dois.',[['Atalho pela caverna','Pula uma sala, mas leva 20% de dano',()=>{H.hp=Math.max(1,H.hp-H.st.hp*.2);if(masm.sala<6)masm.sala++}],['Trilha longa','Mais bichos na próxima sala, e mais experiência',()=>{X6().mais=4}]]],
 ['Uma cabra perdida olha para você.',[['Levar junto','Ela cabeceia os bichos: +12% de dano e +12% de vida',()=>{masm.bn.dano=(masm.bn.dano||0)+12;masm.bn.vida=(masm.bn.vida||0)+12;calc();evtFala('Mééé!','heroi')}],['Dar um punhado de trigo','Ela mostra um baú',()=>{ganhaItem(criaItem(nMob()+1,1));S.po+=15}]]]];
// ---------- a corrida ----------
const corr6=()=>EX6().d===hoje()?EX6().n:0,MAXC6=3;
var vaiEx6=function(){if(masm)return false;const x=EX6();if(x.d!==hoje()){x.d=hoje();x.n=0}const mu=muta6(),z=zonaEx(),r={pw:{},nv:0,xp:0,pend:1+nvAc('largada'),tr:1+nvAc('troca'),vi:nvAc('vida'),mu,mt:0,emb:0,sala:0,el:0,mais:0,t0:relogio,dia:hoje(),pri:x.n===0,vale:x.n<MAXC6};r.nv=r.pend;
 const bn={dano:nvAc('forca')*6+(mu[2].dano||0),vida:nvAc('couro')*7},nv=Math.max(1,forte()-7);
 const ok=modo({regra:'exped',z,salas:8,nv,n:7,bn,t0:Math.floor(hash(hoje())*20),r6:r,
  monta(){const s=masm.sala,M2=mu[2],q=n=>Math.max(2,Math.round(n*(M2.q||1)));r.sala=s;masm.so=s===7;masm.nv=nv+Math.round(s*.85);const a=mobs.length;
   if(s===7){chefeY(BIOMAS[z].chefe,1.05,'Dono da trilha');chefao.d*=.78}
   else{const n1=q(3),n2=q(4)+r.mais;r.mais=0;masm.n=n1+n2;bandoY(5,n1);bandoY(PASSO,n2);if(s===4||r.el||M2.elite){r.el=0;const m=mobs[mobs.length-1];if(m&&!m.elite){m.elite=pick(Object.keys(ELITE));m.tam*=1.35;m.hp=m.max=m.max*2.6;m.ouro*=5;m.xp*=4;m.te=2}}}
   for(const m of mobs.slice(a)){m.hp=m.max=m.max*(M2.hp||1);m.tam*=M2.tam||1;m.v*=M2.v||1}
   if(r.pw.couraca)H.esc=H.st.hp*.35},
  entre(){const s=masm.sala;r.sala=s;x.em={s,h:hoje(),v:r.vale?1:0,p:r.pri?1:0};const n=r.pw.calma;cura((n?.1+n*.08:0)+nvAc('cura')*.04+(mu[2].cura||0));if(s===7){cura(1);evtFala('Uma fogueira antes do dono da trilha: vida cheia','coracao')}
   if(s===2||s===5){montada=false;espera=99;const e=pick(EVE6);fx('escolha',e[0],e[1].map(([a,b,f])=>[a,b,()=>{f();espera=.5}]),16)}else{montada=false;espera=.4;fx('aviso',`Sala ${s+1} de 8`,'exped6')}salva()},
  fimX(v){fimEx6(v,r)}});
 if(!ok)return false;x.n++;x.tot++;x.em={s:0,h:hoje(),v:r.vale?1:0,p:r.pri?1:0};calc();H.hp=H.st.hp;return true};
const premEx=(s,v,pri)=>{const f=1+nvAc('saque')*.12,r={ouro:Math.round(oModo(pri?20*s+12:7*s+4)*f),po:Math.round((pri?7*s+6:2*s+2)*f)};if(pri){if(s>=3)r.chave=1;if(s>=5)r.item=2;if(v){r.item=3;r.runa=1;r.chave=2}}return r},marcEx=(s,v,pri,vale)=>vale?Math.round((s*2+(v?8:0)+2)*(pri?2:1)):0;
function fimEx6(v,r){const x=EX6(),s=v?8:masm?masm.sala:r.sala,m=marcEx(s,v,r.pri,r.vale),pr=premEx(s,v,r.pri),gm0=x.gm;x.mc+=m;x.gm+=m;x.em=null;x.rec=Math.max(x.rec,s);if(v)x.v++;esc6=null;if($('esc6'))$('esc6').hidden=true;const nov=Object.keys(PW6).filter(k=>PW6[k].g>gm0&&PW6[k].g<=x.gm);if(v)diario('Venceu a expedição do dia');fx('exFim',v,s,m,pr,r,nov);premia(pr)}
FX.exFim=(v,s,m,pr,r,nov)=>{som('nivel');const ks=Object.keys(r.pw);setTimeout(()=>Telas.modal(`<div class="cx"><h2>${v?'Trilha vencida!':'Fim da expedição'}</h2><p>${v?'O dono da trilha caiu.':s?`Você chegou à sala ${s+1} de 8. Nada se perde.`:'Foi rápido. Nada se perde.'}</p>${ks.length?`<div class="bol6">${ks.map(k=>`<span style="--c:${RAR6[PW6[k].r][1]}" title="${PW6[k].n}">${ic(PW6[k].i)}${r.pw[k]>1?`<u>${r.pw[k]}</u>`:''}</span>`).join('')}</div>`:''}${premio(pr).replace('custo"','custo" style="justify-content:center"')}${m?`<p class="am6">+${m} marcas para o acampamento</p>`:'<p class="am6">Treino: as três corridas que dão marcas já foram hoje.</p>'}${nov.map(k=>`<div class="card h">${ic(PW6[k].i)}<div class="m"><b>Poder novo: ${PW6[k].n}</b><small>${PW6[k].d(1)}</small></div></div>`).join('')}<div class="lin"><button class="bt s" data-a="ok">Fechar</button><button class="bt g" data-a="exped6">Acampamento</button></div></div>`),500)};
// fechou o jogo no meio: recebe pelo que já andou
{const b0=chega;chega=function(){b0();if(!S.cls||!S.x.ex6)return;const x=EX6(),e=x.em;if(e&&!X6()){x.em=null;const m=marcEx(e.s,0,e.p,e.v);x.mc+=m;x.gm+=m;x.rec=Math.max(x.rec,e.s);if(e.s){const pr=premEx(e.s,0,e.p);premia(pr);setTimeout(()=>aviso(`Expedição interrompida: você recebeu o prêmio da sala ${e.s} e ${m} marcas`,'exped6'),2500)}}}}
// ---------- telas ----------
Telas.t_exped6=function(){const[s,a]=this.abas('ex6',[['c','Corrida'],['a',`Acampamento${Object.keys(ACP6).some(k=>nvAc(k)<ACP6[k][2]&&EX6().mc>=cusAc(k))?' •':''}`],['p','Poderes']]),x=EX6(),n=corr6(),mu=muta6();
 if(s==='a')return['Expedição do dia',a+`<p>Marcas: <b style="color:#ffd98a">${x.mc}</b>. Toda corrida dá, mesmo perdendo.</p>${Object.entries(ACP6).map(([k,q])=>{const l=nvAc(k);return`<div class="card h"><div class="m"><b>${q[0]} ${l}/${q[2]}</b><small>${q[1]}</small></div>${l<q[2]?botao('acp6:'+k,cusAc(k)+'',x.mc>=cusAc(k),'g'):'<small>No máximo</small>'}</div>`}).join('')}`];
 if(s==='p'){const pr=Object.values(PW6).filter(p=>p.g>x.gm).sort((q,w)=>q.g-w.g)[0];return['Expedição do dia',a+`<p>${pr?`Próximo poder: <b>${pr.n}</b>, com ${pr.g-x.gm} marcas a mais no total.`:'Todos os poderes já aparecem no sorteio.'}</p>${Object.entries(PW6).map(([k,p])=>{const ab=p.f||p.g===undefined||p.g<=x.gm,v=x.vis[k];return`<div class="card h ${ab?'':'nao'}" style="border-left:4px solid ${RAR6[p.r][1]}">${ic(p.i)}<div class="m"><b>${p.f&&!v?'Fusão secreta':p.n}</b><small>${p.f?v?p.d(1)+` (${p.f.map(q=>PW6[q].n).join(' + ')})`:'Junte dois poderes que combinam':ab?p.d(1):`Entra no sorteio com ${p.g} marcas no total`}</small></div></div>`}).join('')}`]}
 return['Expedição do dia',a+`<div class="card exc6"><small>Hoje em ${BIOMAS[zonaEx()].n}</small><b class="lt" style="font-size:21px">${mu[0]}</b><small>${mu[1]}. Igual para todos os amigos.</small></div><p>Oito salas, uns seis minutos. A cada nível, escolha um poder. Os poderes valem só na corrida.</p>${n===0?`<p>A primeira corrida do dia dá o prêmio grande e marcas em dobro.</p>`:`<p>Corridas de hoje: ${n}. ${n<MAXC6?`Mais ${MAXC6-n} ainda ${MAXC6-n>1?'dão':'dá'} marcas.`:'As próximas são treino, sem marcas.'}</p>`}${botao('exvai6',n===0?'Partir':'Correr de novo',!masm,'w g')}<h3>Prêmio da primeira corrida</h3>${[[2,0],[4,0],[6,0],[8,1]].map(([q,v])=>`<div class="card h"><b style="min-width:66px">${v?'Vitória':'Sala '+(q+1)}</b><div class="m">${premio(premEx(q,v,1))}</div></div>`).join('')}<p>Recorde: ${x.rec>=8?'vitória':'sala '+(x.rec+1)}. Vitórias: ${x.v}.</p>`]};
Object.assign(A,{exped6(){Telas.modal('');if(Telas.aba)Telas.fecha();Telas.abre('exped6')},exvai6(){if(vaiEx6()){Telas.fecha();Mundo.poeVista('luta');FX.salto()}},esc6:i=>pega6(+i),tro6(){const r=X6();if(r&&esc6&&r.tr>0){r.tr--;esc6.op=sorteia6(3+nvAc('mapa'));esc6.t=0;pintaE6()}},aut6(){const x=EX6();x.au=x.au?0:1;if(esc6){esc6.lim=x.au?1.6:22;esc6.t=0;pintaE6()}},acp6(k){const x=EX6(),c=cusAc(k);if(nvAc(k)>=ACP6[k][2]||x.mc<c)return;x.mc-=c;x.ac[k]=nvAc(k)+1;som('nivel')}});
{const m0=Telas.t_mapa;Telas.t_mapa=function(){const r=X6();if(!r)return m0.call(this);const ks=Object.keys(r.pw);return['Expedição',`<div class="card"><b>Sala ${masm.sala+1} de 8 · nível ${r.nv-r.pend}</b><small>${r.mu[0]}: ${r.mu[1].toLowerCase()}.</small>${barra(masm.sala,8,'o')}</div><h3>Seus poderes</h3>${ks.map(k=>`<div class="card h" style="border-left:4px solid ${RAR6[PW6[k].r][1]}">${ic(PW6[k].i)}<div class="m"><b>${PW6[k].n}${r.pw[k]>1?' '+r.pw[k]:''}</b><small>${PW6[k].d(r.pw[k])}</small></div></div>`).join('')||'<p>Nenhum ainda.</p>'}<button class="bt w s" data-a="saimasm">Encerrar a corrida e receber</button>`]}}
{const l0=Telas.luta;Telas.luta=function(){l0.call(this);const r=X6(),on=r&&Mundo.vista==='luta'&&!this.aba;let e=$('exb6');if(!e){if(!on)return;e=document.createElement('button');e.id='exb6';e.dataset.a='tela:mapa';$('jogo').append(e)}e.hidden=!on;$('jogo').classList.toggle('exp6',!!on);if(on)this.poe('exb6',`<b>${masm.sala+1}/8</b><span>${barra(r.xp,nec6(r.nv),'x')}<small>Nível ${Math.max(1,r.nv-r.pend)}</small></span><em>${Object.keys(r.pw).slice(-6).map(k=>`<i style="--c:${RAR6[PW6[k].r][1]}">${ic(PW6[k].i)}</i>`).join('')}</em>`)}}
MENU.exped6=['exped6','Expedição'];
maisAgora(p=>{if(corr6()===0&&S.lvl>=5&&!masm)p('Expedição do dia',muta6()[0]+': prêmio grande na primeira corrida','exped6','exped6',7);if(Object.keys(ACP6).some(k=>nvAc(k)<ACP6[k][2]&&EX6().mc>=cusAc(k)))p('Melhorar o acampamento',EX6().mc+' marcas guardadas','exac6','exped6',5)});
A.exac6=()=>{Telas.sub.ex6='a';A.exped6()};
AJ5.exped6=['Expedição do dia',['Uma corrida de oito salas, uma vez por dia com prêmio grande.','A cada nível, escolha um poder. Dois que combinam podem virar uma <b>fusão</b>.','Caiu? Você recebe pelo que andou, e as <b>marcas</b> melhoram o acampamento para sempre.'],'exped6'];
MAN5.splice(-3,0,['exped6','Expedição do dia',()=>['Oito salas em uns seis minutos. A região e a regra do dia são iguais para todos.','Vencer bichos dá nível, e cada nível dá um poder à sua escolha. Eles somem no fim da corrida.','<b>Fusões:</b> quem tem dois poderes que combinam pode achar um terceiro, bem mais forte.','<b>Marcas:</b> toda corrida dá, até perdendo. Gaste no Acampamento.','Com pressa? Ligue <b>Escolher sozinho</b> e deixe rodar.'],'exped6']);
