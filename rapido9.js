// Pacote 9, parte 1: viagem sem travar, tela que não apaga e controle Bluetooth.
// ---------- 10: a região nova é montada atrás de uma tela de viagem ----------
let via9=null;
const VDIC9=['Ande fora da trilha: cada região esconde uma casa e uma gruta.','Rolar na hora certa evita o golpe inteiro.','Um pet com humor alto rende mais.','Chefes têm um ponto fraco de elemento. Veja na Enciclopédia.','Segure um poder para mirar com o dedo.','A chave do dia abre uma masmorra de graça.','Guarde comida no celeiro: ela sai na hora no restaurante.','O herói continua lutando com o jogo fechado.'];
function viaja9(z,fim){if(via9)return;via9={z,t:performance.now()};let e=$('via9');if(!e){e=document.createElement('div');e.id='via9';$('jogo').append(e)}e.className='';e.hidden=false;e.innerHTML=`<div><small>Viajando para</small><b>${BIOMAS[z].n}</b><i></i><p>${VDIC9[R()*VDIC9.length|0]}</p></div>`;for(const k in BICHOS)if(BICHOS[k].b===z)GL.pega('mob_'+mod7(k));
 const vai=()=>{const f=()=>{const q=Math.max(0,420-(performance.now()-via9.t));setTimeout(()=>{via9=null;fim();e.className='sai';setTimeout(()=>{if(!via9)e.hidden=true},320)},q)};Mundo.prepA(z,f)};requestAnimationFrame(()=>requestAnimationFrame(vai))}
const falta9=z=>z&&BIOMAS[z]&&aberto(z)&&!masm&&!Mundo.fxi.gr[z]&&!window.PARADO&&!Rede.seg();
{const Z={vai:z=>z,evp7:z=>z,irg8:()=>gg8().z,zp7:()=>zpZ(),irv7:()=>zonaV(),corv8:()=>'floresta',irate:id=>(Rede.gente.find(p=>p.id===id)||{}).zona};for(const k in Z){const f0=A[k];if(!f0)continue;A[k]=function(...q){const z=Z[k](...q);if(!falta9(z))return f0.apply(this,q);viaja9(z,()=>{f0.apply(this,q);Telas.folha();Telas.hud();Telas.luta()})}}
 const p0=passa7;passa7=function(q){const z=viz7(q.v);if(!falta9(z))return p0(q);pt7T=relogio+2.5;viaja9(z,()=>p0(q))}}
{const t0=tick;tick=function(dt){if(via9)return;t0(dt)}}
// ---------- 16: tela acesa ----------
let luzT9=null;async function acende9(){try{if(luzT9||document.hidden||!S||!S.cls||S.x.cfg.acesa===0||!navigator.wakeLock)return;luzT9=await navigator.wakeLock.request('screen');luzT9.addEventListener('release',()=>{luzT9=null})}catch(e){luzT9=null}}
const apagaL9=()=>{if(luzT9)luzT9.release().catch(()=>{});luzT9=null};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)acende9()});addEventListener('pointerup',()=>{if(!luzT9)acende9()},{passive:true});
{const c0=A.cfg;A.cfg=function(k,v){c0.call(this,k,v);if(k==='acesa')S.x.cfg.acesa===0?apagaL9():acende9()}}
{const a0=Telas.ajustesX;Telas.ajustesX=function(){const c=S.x.cfg,op=(t,d,k,l)=>`<div class="card"><b>${t}</b><small>${d}</small><div class="abas" style="margin:8px 0 0">${l.map(([v,n])=>`<button data-a="cfg:${k}:${v}" class="${(c[k]===undefined?l[0][0]:c[k])==v?'on':''}">${n}</button>`).join('')}</div></div>`;return(navigator.wakeLock?op('Manter a tela acesa','Para deixar o herói lutando sem o celular apagar. Gasta mais bateria.','acesa',[[1,'Sim'],[0,'Não']]):'')+`<div class="card h"><div class="m"><b>Controle Bluetooth</b><small>${GP9.on?'Ligado: '+esc(GP9.nome):'Conecte pelo Bluetooth do celular e aperte qualquer botão.'}</small></div><button class="bt s" data-a="ctr9">Ver botões</button></div>`+a0.call(this)}}
// ---------- 18: controle ----------
const GP9={on:0,nome:'',b:[],uso:0,j:0,rep:0,ps:0};
A.ctr9=()=>Telas.modal(`<div class="cx"><h2>Controle Bluetooth</h2><p>Funciona com controles de Xbox, PlayStation e os comuns de celular.</p><div class="ct9">${[['Alavanca esquerda','Andar'],['Alavanca direita','Girar a câmera'],['A ou X','Atacar o mais perto, falar, confirmar'],['B ou bola','Rolar. Nas telas, voltar'],['X ou quadrado','Segurar para defender'],['Y ou triângulo','Golpe combinado'],['LB, RB, LT, RT','Os quatro primeiros poderes'],['Setas','Na luta, os outros poderes. Nas telas, escolher'],['Start e Select','Menu e mapa']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div><button class="bt w" data-a="ok">Fechar</button></div>`);
const vis9=e=>e&&!e.hidden&&e.offsetParent!==null&&e.getBoundingClientRect().width>0;
const alvo9=()=>{const m=$('modal');if(m&&m.firstChild)return m;for(const q of['cena9','mesa8','banda8','sal8','tru8'])if(vis9($(q)))return $(q);if(vis9($('papo7')))return $('papo7');if(Telas.aba)return $('folha');if(vis9($('evc')))return $('evc');return null};
let foc9=null;const tira9=()=>{if(foc9)foc9.classList.remove('foc9');foc9=null},poe9=e=>{tira9();foc9=e;e.classList.add('foc9');e.scrollIntoView({block:'nearest'})};
function anda9(dx,dy){const r=alvo9()||$('jogo'),l=[...r.querySelectorAll('button,[data-a],input')].filter(e=>!e.disabled&&vis9(e)&&!(e.querySelector&&e.querySelector('button')));if(!l.length)return;if(!foc9||!r.contains(foc9)||!vis9(foc9))return poe9(l.find(e=>!e.closest('#fcab')&&!e.closest('.abas'))||l[0]);const a=foc9.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;let b=null,bd=1e9;for(const e of l){if(e===foc9)continue;const q=e.getBoundingClientRect(),x=q.left+q.width/2-ax,y=q.top+q.height/2-ay,f=dx?x*dx:y*dy,g=Math.abs(dx?y:x);if(f<6)continue;const d=f+g*2.2;if(d<bd){bd=d;b=e}}if(b)poe9(b);som('toque')}
const clica9=s=>{const e=typeof s==='string'?document.querySelector(s):s;if(vis9(e)&&!e.disabled){e.click();return true}return false};
function botao9(i,ap){const ui=alvo9();
 if(i===2){if(!ui)def7(ap);return}if(!ap)return;GP9.uso=performance.now();
 if(ui){if(i===0){if(foc9&&ui.contains(foc9)&&vis9(foc9)){const f=foc9;f.click();if(!document.contains(f))tira9()}else if(ui.id==='papo7')clica9('#papo7 [data-a=papo7p]');else anda9(0,1);return}
  if(i===1){tira9();if(ui.id==='modal')return clica9('#modal [data-a=ok]')||clica9('#modal button');if(ui.id==='folha')return A.fecha?A.fecha():Telas.fecha();if(ui.id==='papo7')return A.papo7p();return}
  if(i===12)anda9(0,-1);if(i===13)anda9(0,1);if(i===14)anda9(-1,0);if(i===15)anda9(1,0);if(i===4||i===5){const l=[...ui.querySelectorAll('.abas button')].filter(vis9),k=l.findIndex(e=>e.classList.contains('on'));if(l.length)l[(k+(i===5?1:-1)+l.length)%l.length].click()}if(i===9||i===8)Telas.fecha();return}
 if(i===9)return A.menu8();if(i===8)return A.tela('mapa');if(Mundo.vista!=='luta'){if(i>11){return anda9(i===14?-1:i===15?1:0,i===12?-1:i===13?1:0)}if(i===0&&foc9&&vis9(foc9)){foc9.click();return}if(i===1){tira9();Mundo.poeVista('luta')}return}
 if(i===0){if(clica9('#por8 button')||clica9('#por8')||clica9('#agf7'))return;const m=maisPerto();if(m&&dist(m,H)<14)toca(m);return}
 if(i===1)return rola7();if(i===3)return clica9('#cmb8');
 const l=[...document.querySelectorAll('#luta .sk')].filter(vis9),k={4:0,5:1,6:2,7:3,12:4,15:5,13:6,14:7}[i];if(k!==undefined&&l[k])l[k].click()}
function gp9(dt){const g=navigator.getGamepads?[...navigator.getGamepads()].find(q=>q&&q.connected&&q.buttons.length>9):null;if(!g){if(GP9.on){GP9.on=0;tira9();if(GP9.j){GP9.j=0;JOY.on=0;JOY.m=0}aviso('Controle desligado','k_rol')}return}
 if(!GP9.on){GP9.on=1;GP9.nome=(g.id||'controle').replace(/\(.*$/,'').trim()||'controle';GP9.b=[];$('jogo').classList.add('gp9');aviso('Controle ligado. Start abre o menu.','k_rol')}
 g.buttons.forEach((b,i)=>{const p=b.pressed||b.value>.5;if(p!==!!GP9.b[i]){GP9.b[i]=p;botao9(i,p)}});
 const[x,y,rx=0]=g.axes,d=Math.hypot(x,y),ui=alvo9();
 if(ui||Mundo.vista!=='luta'){if(GP9.j){GP9.j=0;JOY.on=0;JOY.m=0}if(d>.6){if((GP9.rep-=dt)<=0){GP9.rep=GP9.ps?.16:.34;GP9.ps=1;Math.abs(x)>Math.abs(y)?anda9(Math.sign(x),0):anda9(0,Math.sign(y))}}else{GP9.rep=0;GP9.ps=0}}
 else if(d>.18&&JOY.id===null){if(!GP9.j){GP9.j=1;H.ir=null;H.col=null;tira9()}JOY.on=1;JOY.dx=x/d;JOY.dy=y/d;JOY.m=Math.min(1,.3+(d-.18)*.95)}
 else if(GP9.j){GP9.j=0;if(JOY.id===null){JOY.on=0;JOY.m=0}}
 if(Math.abs(rx)>.2&&Mundo.vista!=='mini')Mundo.yaw=Mundo.yaw-rx*dt*1.9}
maisQuadro(dt=>gp9(dt));addEventListener('pointerdown',()=>{if(foc9)tira9()},{passive:true,capture:true});
