// Começo fácil: a Pipoca segue sempre a mesma missão do cartão, e a tela só mostra o que já foi ensinado.
// Vale do primeiro minuto até a Guilda ficar de pé (missão 11). Quem toca em "Já sei jogar" vê tudo de uma vez.
let ultNov9=-1e9;
const novo9=()=>!!(S&&S.x&&S.cls&&S.hist<11&&S.x.tut<99);
const calma9=()=>novo9()||!!gui||performance.now()-ultNov9<24e4; // uma novidade por vez, e nenhuma durante o tutorial
const predM9=()=>{const q=HIST[S.hist];return q&&/^(Erga|Construa|Reconstrua)/.test(q.o)?Object.keys(PREDIOS).find(k=>q.o.includes(PREDIOS[k].n)):''};
const alvoPd9=()=>{const k=predM9();return!!k&&!PREDIOS[k].b&&!S.pd[k]&&!podePd(k)&&tem(custoPd(k))};
// missão que se cumpre só lutando ou esperando: é nessa folga que a Pipoca ensina outra coisa
const espera9=()=>{const q=HIST[S.hist];if(!q)return true;if((guia9()||{}).trava)return true;const k=predM9();return/fase|bichos|Vença/.test(q.o)||S.hist===7&&S.incub.length>0&&S.incub.every(i=>i.fim>agora())||!!k&&!S.pd[k]&&!tem(custoPd(k))};
// ---------- as lições, na ordem das missões ----------
const L9=id=>LIC5.find(l=>l.id===id),MIS9={arma:1,pd_ferreiro:2,comb8:3,pd_fazenda:4,roca:5,pd_viveiro:6,ovo:7,pet:7,talento:8,refino:9,bola:9,pd_guilda:10,missao:10};
{const naTela=r=>r&&r.left>4&&r.left+r.width<innerWidth-4&&r.top>150&&r.top+r.height<innerHeight*.62?r:null;
 L9('ola').p=[{t:'Méééé! Eu sou a <b>Pipoca</b>. Vou te ensinar a jogar. É rapidinho!',b:'Vamos!'},
  {t:'Este é você. Ele anda e luta <b>sozinho</b>.',q:()=>rectM(H.x,.8,H.z,46)},
  {t:()=>{const n=3-(gui&&gui.n9||0);return naTela(bicho9())?`Mas você pode ajudar! <b>Toque no bicho</b>${n<3?`. Falta${n>1?'m':''} ${n}!`:' 3 vezes.'}`:'Mas você pode ajudar! Espere, já vem um bicho…'},solto:1,q:()=>naTela(bicho9()),ini:g=>{g.n0=S.c.toques;g.n9=0;g.v9=null},ok:g=>{const n=S.c.toques-g.n0,v=!!naTela(bicho9());if(n!==g.n9||v!==g.v9){g.n9=n;g.v9=v;g.novo=1}g.sem=0;return n>=3},max:60},
  {t:'Boa! Vença os bichos que faltam e você passa de <b>fase</b>.',q:'#luta .fase'}];
 function bicho9(){const m=mobs.filter(m=>m.hp>0&&!m.dorme).sort((a,b)=>dist(a,H)-dist(b,H))[0]||mobs.filter(m=>m.hp>0).sort((a,b)=>dist(a,H)-dist(b,H))[0];return m?rectM(m.x,.7,m.z,34):null}
 // o bicho da aula não morre antes dos três toques
 maisTick(()=>{if(gui&&gui.L.id==='ola'&&gui.i===2){for(const m of mobs)if(!m.dorme)m.hp=Math.max(m.hp,m.max*.4);H.hp=H.st.hp}})}
L9('hist').pronto=(p0=>()=>S.hist<(novo9()?3:0)&&p0())(L9('hist').pronto);
L9('hist').p[0].t=()=>S.hist?'Outro prêmio! Toque no cartão dourado.':'O cartão ficou <b>dourado</b>. É prêmio! Toque nele.';
{const p=L9('arma').p;p[0].t='Você ganhou uma arma! Toque em <b>Herói</b> para vestir.';p[1].t='Toque aqui. Ele veste sozinho o que você tem de melhor.';p[2]={t:'Olha só, já está mais forte! Agora feche no X.',q:X5,ok:()=>!Telas.aba};p.length=3}
{const T9={ferreiro:['Você já tem o que precisa para o <b>Ferreiro</b>! Toque em Vila.','Esta é a sua vila. Ela queimou, e você vai reconstruir. Toque em <b>Ferreiro</b>.','<b>Verde</b> quer dizer que você já tem. Toque em Reconstruir.','O <b>Ferreiro</b> voltou! Cada casa de pé ajuda você.'],
 fazenda:['Agora a <b>Fazenda</b>. É lá que eu moro! Toque em Vila.','Toque em <b>Fazenda</b>.','Está tudo verde. Toque em Reconstruir.','Minha casa! Obrigada!'],
 viveiro:['Vamos levantar o <b>Viveiro</b>. É onde nascem os pets! Toque em Vila.','Toque em <b>Viveiro</b>.','Tudo verde. Toque em Reconstruir.','Pronto! Agora dá para chocar ovos.'],
 guilda:['Falta a <b>Guilda</b>. Toque em Vila.','Toque em <b>Guilda</b>.','Tudo verde. Toque em Reconstruir.','A Guilda abriu! Ela dá missões com prêmio.']};
 for(const k in T9){const L=L9('pd_'+k);T9[k].forEach((t,i)=>L.p[i].t=t);L.p=L.p.slice(0,5)}}
L9('roca').p=[{t:'Vamos na <b>fazenda</b>! Toque na casinha.',q:'#fzb',ok:()=>Mundo.vista==='fazenda'},
 {t:'<b>Bolinha amarela</b> é planta pronta. Passe o dedo por cima para colher.',solto:1,q:()=>alvoF(o=>cresF(o.p)>=1),ok:()=>S.hist!==5||histOk(),max:90},
 {t:'Colheu! Agora vamos plantar de novo. Toque em <b>Plantar</b>.',q:'#faz [data-a="fzf:planta"]',ok:()=>Faz3.ferr==='planta'},
 {t:'Passe o dedo na <b>terra marrom</b> para plantar trigo.',solto:1,q:()=>alvoV5(),ini:g=>{Faz3.sem='trigo';g.p0=S.fz.o.filter(o=>o.t==='can'&&o.p).length},ok:g=>S.fz.o.filter(o=>o.t==='can'&&o.p).length>g.p0+(S.fz.o.some(o=>o.t==='can'&&!o.p)?1:0),max:60},
 {t:'Perfeito! Agora é só esperar crescer. Volte para a luta: toque na <b>espada</b>.',q:nav5('aventura'),ini:()=>{Faz3.ferr='mao'},ok:naLuta}];
L9('ovo').pronto=()=>S.pd.viveiro>0&&ORD.some(z=>S.ovos[z]>0)&&S.incub.length<vagasOvo();
{const p=L9('ovo').p;p[0].t='Você achou um ovo! Toque em <b>Pets</b>.';p[1].t='Toque aqui para pôr o ovo no ninho.';p[2].t='Agora ele vai chocar. Pode ir lutar: eu aviso quando nascer!'}
{const p=L9('pet').p;p[0].t='O ovo está mexendo! Toque em <b>Pets</b>.';p[2].t='Seu primeiro <b>pet</b>! Ele luta do seu lado.';p.length=4}
{const L=L9('talento'),gasto=()=>Object.values(S.tal).reduce((a,b)=>a+b,0);L.feito=null;L.pronto=(p0=>()=>gasto()<2&&p0())(L.pronto);
 L.p=[{t:'Cada nível dá um <b>ponto de talento</b>. Eles deixam você mais forte. Toque em Herói.',q:nav5('heroi'),ok:()=>Telas.aba==='heroi'},{t:'Toque em <b>Talentos</b>.',q:'#fcorpo [data-a="sub:heroi:tal"]',ok:()=>Telas.sub.heroi==='tal'},
 {t:'Toque nos talentos acesos até gastar os pontos. Não tem erro: dá para trocar de graça.',q:()=>[...document.querySelectorAll('#fcorpo .tal .pd')].find(e=>!e.disabled),ok:()=>gasto()>=2||pontos()<1},fecha5('Muito bem! Agora feche no X.')]}
{const p=L9('refino').p;p[0].t='O <b>Ferreiro</b> deixa sua arma mais forte. Toque em Vila.';p[1].t='Toque no <b>Ferreiro</b>. Ele deixa sua arma mais forte.';p[2].t='Toque em <b>+1</b>. Vale até para a próxima arma que você achar.';p.length=4}
L9('bola').p[0].t='<b>Bolinha vermelha</b> em um botão: tem coisa boa ali!';
{const p=L9('missao').p;p[0].t='A Guilda dá <b>missões</b> com prêmio. Toque em Missões.';p[1].t='A barra enche sozinha enquanto você joga. Encheu? Volte aqui e toque em <b>Receber</b>.'}
L9('estrela').p=[{t:'Não sabe o que fazer? <b>Toque aqui!</b>',q:'#agb',ok:()=>Telas.aba==='agora'},{t:'Eu sempre digo a próxima coisa. O <b>botão verde</b> leva você até lá.',q:()=>document.querySelector('#fcorpo .gr9b')||document.querySelector('#fcorpo .card'),ini:()=>{S.x.cfg.oq9=1}},fecha5()];
{const p=L9('comb8').p;p[0].t='Quer andar você mesmo? <b>Encoste o dedo aqui e arraste.</b>';p[1].t='Isso! Quando solta, ele anda sozinho. Este botão <b>pula para longe</b> do perigo. Toque nele.';p[2].t='O <b>escudo</b> protege você. Toque nele.';
 L9('comb8').p=[p[0],p[1],p[2],{t:'E este é o seu <b>poder</b>! Ele usa sozinho, mas você pode tocar quando quiser.',q:()=>document.querySelector('#luta [data-a^="sk:"]')}]}
L9('esquiva').p[0].t='<b>Vermelho no chão</b> é perigo! Arraste o dedo para sair de cima, ou toque no botão de pular.';
L9('chefe').p[0].t='Um <b>chefe</b>! Quando aparecer <b>Interromper</b>, toque bem rápido.';
L9('queda').p=[{t:'Você caiu, mas não perde nada. O herói já levanta!'},{t:'Para ficar mais forte: vista itens melhores em <b>Herói</b> e melhore a arma no <b>Ferreiro</b>.'}];
L9('fim').p[0].t=()=>'Você já sabe jogar! Pode fechar o jogo tranquilo: o herói continua lutando, e na volta você pega tudo.'+(window.PAGINA?' No celular, use Compartilhar e depois <b>Adicionar à Tela de Início</b>.':'');
L9('fim').p[1].t='Esqueceu alguma coisa? Toque no <b>?</b> de qualquer tela, ou no menu em <b>Como jogar</b>.';
LIC5.push(
 {id:'mapa9',pronto:()=>S.hist>=11&&naLuta()&&vis5($('mpb9')),p:[{t:'Novo botão: o <b>mapa</b>! Ele leva você para qualquer lugar.',q:'#mpb9'}]},
 {id:'nivel9',vez:1,pronto:()=>naLuta()&&S.hist>=3&&!!GT().f.comb8&&!(chefao&&!chefao.dorme),p:[{t:'Aqui fica o seu <b>nível</b>. A barra azul enche quando você vence bichos.',q:'#hud .eu'}]},
 {id:'nina9',vez:1,pronto:()=>naLuta()&&S.x.comp.on&&!!window.nina9&&!(chefao&&!chefao.dorme),p:[{t:'Esta é a <b>Nina</b>. Ela desenha mapas e quer viajar com você!',q:()=>window.nina9?rectM(nina9.position.x-Mundo.fxi.x0(),.8,nina9.position.z,40):null}]},
 {id:'roca9',pronto:()=>S.hist>=8&&Mundo.vista==='fazenda'&&!Telas.aba&&!!GT().f.roca&&!Faz3.pondo,p:[{t:'<b>Gota azul</b> é planta com sede. Passe o dedo nela para regar, e ela cresce mais rápido.',q:()=>alvoF(o=>sedeF(o.p))},{t:'Aqui você <b>vende</b> o que colheu.',q:'#faz [data-a="tela:fzv"]'},{t:'E na <b>Loja</b> tem sementes, bichos e casinhas.',q:'#faz [data-a="tela:fzs"]'}]},
 {id:'veste9',rep:1,pronto:()=>novo9()&&S.hist>2&&ve9<4&&performance.now()-ve9t>6e4&&naLuta()&&!(chefao&&!chefao.dorme)&&S.inv.filter(melhora).length>(S.hist===9?0:2),p:[{t:'Você achou coisas melhores! Toque em <b>Herói</b>.',q:nav5('heroi'),ini:()=>{ve9++;ve9t=performance.now()},ok:()=>Telas.aba==='heroi'},{t:'Toque aqui para vestir tudo.',q:bt5('melhores'),ini:()=>{Telas.sub.heroi='eq';Telas.folha()},ok:()=>!S.inv.some(melhora)},fecha5('Mais forte! Agora feche no X.')]},
 {id:'avanca9',rep:1,pronto:()=>!novo9()&&av9n<3&&!S.auto&&!masm&&naLuta()&&S.fase[S.zona]>=S.max[S.zona]-1&&!(H.morto>0)&&av9t>12,p:[{t:'O herói ficou parado nesta fase. Toque em <b>Avançar</b> para ele tentar a próxima.',q:'#luta .bt',ini:()=>{av9n++;av9t=-60},ok:()=>S.auto}]},
 {id:'fecha9',rep:1,vez:1,pronto:()=>novo9()&&S.hist>2&&!!Telas.aba&&histOk()&&!$('modal').firstChild&&performance.now()-mexeu>2200,p:[{t:'Missão pronta! Feche no X e pegue o prêmio.',q:X5,ok:()=>!Telas.aba}]},
 {id:'sai9',rep:1,vez:1,pronto:()=>novo9()&&S.hist>2&&sa9<4&&!!Telas.aba&&!histOk()&&espera9()&&!$('modal').firstChild&&performance.now()-mexeu>9e3,p:[{t:'Quando terminar aqui, feche no <b>X</b>.',solto:1,q:X5,ini:()=>{sa9++},ok:()=>!Telas.aba,max:10}]},
 {id:'ir9',rep:1,pronto:()=>gtOn()&&S.hist>2&&S.hist<16&&ir9.n<3&&ir9.t>(histOk()?2.5:9)&&(histOk()||!espera9())&&!Telas.aba&&/luta|casa/.test(Mundo.vista)&&!masm&&vis5($('hist'))&&!(chefao&&!chefao.dorme),p:[{t:()=>histOk()?'Prêmio pronto! Toque no cartão <b>dourado</b>.':'Toque em <b>Ir</b>. Eu levo você até lá!',solto:1,q:()=>histOk()?$('hist'):$('hist').querySelector('.irl'),ini:g=>{ir9.n++;ir9.t=-10;g.h0=S.hist;g.v0=Mundo.vista},ok:g=>S.hist>g.h0||!!Telas.aba||Mundo.vista!==g.v0,max:12}]});
let sa9=0,av9n=0,av9t=0;maisTick(dt=>{av9t=S.auto?Math.min(av9t,0):av9t+dt});
let ve9=0,ve9t=-1e9;const ir9={k:'',t:0,n:0};maisTick(dt=>{if(!gtOn())return;const k=S.hist+(histOk()?'o':'');if(k!==ir9.k){ir9.k=k;ir9.t=0;ir9.n=0}else if(!Telas.aba&&!masm&&/luta|casa/.test(Mundo.vista))ir9.t+=dt});
L9('volta').pronto=()=>gtOn()&&S.hist<16&&Mundo.vista==='casa'&&!Telas.aba&&!histOk()&&espera9()&&performance.now()-mexeu>3500;
L9('volta').p=[irLuta('Agora é hora de lutar! Toque na <b>espada</b>.')];
JA5.push('pet','veste9','pd_ferreiro','pd_fazenda','pd_viveiro','pd_guilda','ovo','comb8','talento','ir9','roca9');
// quando cada lição pode aparecer
for(const L of LIC5){if(L.id==='ola'||L.re||L.id==='hist'||L.id==='ir9'||L.id==='volta'||L.id==='veste9'||L.id==='fecha9'||L.id==='avanca9'||L.id==='sai9')continue;const p0=L.pronto,m=MIS9[L.id];
 L.pronto=()=>{if(!novo9())return p0();const h=S.hist;
  if(L.vez)return(L.id==='chefe'||L.id==='nina9'||L.id==='nivel9'||!!GT().f.comb8||L.id==='queda')&&p0();
  if(L.id==='roca9')return p0();if(chefao&&!chefao.dorme)return false;
  if(m===undefined)return false;if(h<m)return false;
  return(h===m||m===3||L.id==='pet'||espera9())&&p0()}}
{const p0=L9('fim').pronto;L9('fim').pronto=()=>S.hist>=11&&!!GT().f.estrela&&!!GT().f.mapa9&&p0()}
{const t0=tickG;tickG=function(dt){try{t0(dt)}catch(e){gui=null;desG();if(!tickG.v){tickG.v=1;console.error('lição: '+e.message)}}}}
// caiu no começo? volta uma fase, tenta de novo sozinho, e o chefe fica um pouco mais fraco a cada queda
let qd9=0;{const l0=levaDano;levaDano=function(d,m){const v=!(H.morto>0);l0(d,m);if(v&&H.morto>0&&!masm&&novo9()){S.auto=true;S.caiu=false;qd9++}}}
{const e0=especial;especial=function(m){e0(m);if(novo9()&&!masm&&(m.chefe||m.elite)){const f=Math.max(.2,.6-.12*qd9);m.hp=m.max=m.max*f;m.d*=f}}}
{const v0=vaiHist;vaiHist=function(q){const r=v0(q);if(r!==false&&S.zona===q.z)S.auto=true;return r}}
// ---------- tocou fora do lugar: a mão pula para mostrar onde é ----------
document.addEventListener('pointerdown',e=>{const g=e.target.closest&&e.target.closest('#gt');if(!g||e.target.closest('.gba'))return;for(const q of g.querySelectorAll('.mao,.an')){q.classList.remove('pula9');void q.getBoundingClientRect();q.classList.add('pula9')}},true);
// ---------- a tela mostra só o que já foi ensinado ----------
travaN=(t0=>k=>{if(!novo9())return t0(k);return k==='pets'&&!S.pd.viveiro?'Os pets chegam quando o Viveiro ficar de pé':k==='missoes'&&!S.pd.guilda?'As missões abrem quando a Guilda ficar de pé':''})(travaN);
{const h0=Telas.hud;Telas.hud=function(){const r=h0.call(this);if(!S||!S.cls)return r;const j=$('jogo').classList,n=novo9(),f=GT().f,L=(c,v)=>j.toggle(c,!!v);
 L('f-n',n);L('f-agb',gtOn()&&!f.missao);L('f-casa',n&&Mundo.vista==='casa');L('f-vil',gtOn()&&S.hist<15);L('f-res',n&&S.hist<2);L('f-mov',n&&!f.comb8&&!(gui&&gui.L.id==='comb8'));L('f-map',gtOn()&&!f.missao&&!S.pd.portal);L('f-auto',n&&S.auto);L('f-faz',n||S.x.tut<99&&S.fz&&S.fz.nv<3);L('aba9',!!this.aba);L('int9',!$('golpe').hidden);{const q=HIST[S.hist];L('f-ir',n&&espera9()&&!predM9()&&S.hist!==7&&S.auto&&Mundo.vista==='luta'&&(!q.z||q.z===S.zona))}
 if(n&&Mundo.vista==='casa'){const a=predM9();for(const b of $('rot').children){const k=(b.dataset.a||'').slice(7);b.classList.toggle('fr9',!S.pd[k]&&k!==a)}}return r}}
// recado repetido embaixo do cartão sai; fica só quando diz algo novo (o que falta juntar)
{const c0=cartaoT;cartaoT=function(dt){c0(dt);if(gtT&&!gtT.hidden&&novo9()&&!psQ&&!/^<img[^>]*><span>Falta/.test(gtT.innerHTML))gtT.hidden=true}}
// menos avisos pulando enquanto se aprende
{const a0=aviso;aviso=function(t,...r){if(novo9()&&(S.hist<6&&/^(Descobriu|Carta|Raro|Um bicho dourado|O bicho dourado|Goblin|Tesouro|Nina)/.test(t)||gui&&!gui.solto&&/melhor que o seu/.test(t)))return;return a0(t,...r)};FX.aviso=aviso}
// ---------- primeira tela e primeiro minuto ----------
{const f0=A.fazenda;A.fazenda=(...a)=>{if(gtOn()&&S.fz&&!S.fz.vis)S.fz.vis=1;return f0(...a)}}
const FACIL9=['guerreiro','arqueiro','templario'];
{const i0=Telas.inicio;Telas.inicio=function(){i0.call(this);const e=$('modal').querySelector('.ini');if(!e)return;const p=e.querySelector('p');if(p)p.innerHTML='A vila pegou fogo. Escolha um herói para reconstruir tudo!';for(const b of e.querySelectorAll('.cls button'))if(FACIL9.includes(b.dataset.a.slice(4)))b.insertAdjacentHTML('beforeend','<em class="fc9">Fácil</em>')}}
{const c0=A.comeca;A.comeca=(...a)=>{c0(...a);Telas.modal(`<div class="cx"><h2>${esc((S.nome||'')||CLS[S.cls].n)}, acorde!</h2>${foto('cls:'+S.cls).replace('<img','<img width="120"')}<p style="font-size:18px;color:#fff6e0">A vila pegou fogo ontem à noite, e a mata está cheia de bichos.</p><button class="bt w g" style="font-size:19px;min-height:54px" data-a="ok">Vamos lá!</button><button class="lk7b" data-a="abert7">Ver a história</button></div>`)}}
// ninguém luta sozinho enquanto a pessoa lê a primeira tela
{const t0=tick;tick=function(dt){if(S&&S.cls&&S.hist===0&&S.x.tut<99&&!GT().f.ola&&($('modal').firstChild||Mundo.vista==='mini'))return;if(novo9()&&S.hist<10&&S.zona==='floresta'&&S.fase.floresta===5&&!masm&&Mundo.vista!=='luta'&&Mundo.vista!=='mini')return;t0(dt)}}
// ---------- tela do herói: o botão que importa vem logo abaixo das peças ----------
const tiraS9=q=>{const c=$('fcorpo'),e=[...c.querySelectorAll('h3,.sec9')].find(e=>e.textContent.trim().startsWith(q));if(!e)return;while(e.nextElementSibling&&!e.nextElementSibling.matches('h3,.sec9'))e.nextElementSibling.remove();e.remove()};
{const f0=Telas.folha;Telas.folha=function(){const r=f0.call(this);if(this.aba==='pets'&&S.lvl<10&&Object.keys(S.pets||{}).length<2){tiraS9('Juntar dois pets');tiraS9('Mandar pet')}if(this.aba==='heroi'&&(this.sub.heroi||'eq')==='eq')arruma9();return r}}
function arruma9(){const c=$('fcorpo'),eq=c.querySelector('.eqs');if(!eq||c.querySelector('.tp9'))return;const n=S.inv.filter(melhora).length,d=document.createElement('div');d.className='tp9';const v=c.querySelector('[data-a="melhores"]');if(v)v.remove();
 const P=simp9()&&!novo9()?plano9():null;
 d.innerHTML=P&&P.length?`<button class="bt w g gr9b" data-a="forte9">Ficar mais forte<small>${P.join(', ')}</small></button>`:`<button class="bt w ${n?'g':'s'}" data-a="melhores" ${n?'':'disabled'}>${n?`Vestir os melhores (${n})`:'Você já veste o melhor que tem'}</button>`;eq.after(d);
 if(S.lvl<15){tiraS9('Vestir para');tiraS9('Conjuntos prontos');
  const s=c.querySelector('[data-a="msel0"]');if(s)s.remove();const l=c.querySelector('[data-a="limpa"]');if(l&&S.inv.length<12)l.remove();const f=c.querySelector('[data-a^="filt:"]');if(f&&S.inv.length<12)f.parentElement.remove();for(const e of c.querySelectorAll('.card'))if(/^Travar sozinho/.test(e.textContent.trim()))e.remove()}}
