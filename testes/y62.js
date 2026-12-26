// a criança depois do tutorial: só obedece a tela. Sem ordem na tela, toca em "O que eu faço?" e no botão verde de cima.
module.exports=async(p,s)=>{const sv=require('fs').readFileSync(process.env.SV||'sv12.json','utf8');await p.click('[data-a=comeca]').catch(()=>{});await p.evaluate(sv=>{Telas.modal('');Mundo.poeVista('luta');gui=null;carrega(JSON.parse(sv));Telas.modal('');Mundo.poeVista('luta')},sv);
const E=()=>{const mid=e=>{const r=e.getBoundingClientRect?e.getBoundingClientRect():e;return[r.left+r.width/2,r.top+r.height/2]};const T=e=>e.innerText.replace(/\n+/g,' / ').trim(),o={v:Mundo.vista,aba:Telas.aba,h:S.hist,l:S.lvl,f:S.zona+S.fase[S.zona]};
const mo=$('modal');if(mo.firstChild){const b=[...mo.querySelectorAll('.bt.g,.bt:not(.s)')].find(b=>!b.disabled)||mo.querySelector('.bt,[data-a]');o.k='M '+T(mo).slice(0,150);if(b)o.p=mid(b),o.b=T(b);return o}
if(Mundo.vista==='mini'){o.k='CENA';o.p=[195,600];return o}
const g=document.getElementById('gt');if(g&&!g.hidden&&gui){o.k='G '+gui.L.id+':'+gui.i+' '+g.querySelector('.gba p').innerText;const k=g.querySelector('[data-a=gtok]');if(k)o.p=mid(k),o.b='Entendi';else{const r=alvoG();if(r)o.p=mid(r),o.b='mão'}return o}
if(gui){o.k=null;return o}
if(masm){o.k='ESPECIAL '+(masm.area7||masm.regra);const b=[...document.querySelectorAll('#jogo .bt')].find(b=>/^sai/.test(b.dataset.a||'')&&vis5(b));if(b)o.sai=mid(b);return o}
const d=$('dica5');if(Telas.aba){if(d){o.k='DICA '+T(d).slice(0,80);o.p=mid(d.querySelector('.bt'));return o}
 if(Telas.aba==='agora'){const m=document.querySelector('#fcorpo .mi9'),b=(m&&m.querySelector('.bt.g'))||document.querySelector('#fcorpo .um9 .bt')||(m&&m.querySelector('.bt'));if(b){b.scrollIntoView({block:'center'});const c=b.closest('.card');o.k='IDEIA '+T(c).slice(0,140);o.p=mid(b);o.b=T(b);return o}o.k='TELA agora vazia';o.x=1;return o}
 o.k='TELA '+Telas.aba;o.x=1;return o}
const h=$('hist');if(!h.hidden&&/Pronto/.test(h.innerText)&&vis5(h)){o.k='OURO '+HIST[S.hist].o;o.p=mid(h);return o}
o.k='LIVRE '+Mundo.vista;const e=$('agb');if(vis5(e))o.st=mid(e);const n=document.querySelector('#nav [data-a="nav:aventura"]');o.lu=mid(n);return o};
const bate=(x,y)=>p.touchscreen.tap(x,y),anda=async n=>{for(let i=0;i<n;i++){await p.evaluate(()=>{for(let i=0;i<4;i++){tick(.05);quadroX(.05)}DT+=200;passo(.05)});await p.waitForTimeout(8)}};
const alvo=+(process.env.ATE||16),lim=+(process.env.N||900);let ult='',ig=0,k=1,rep={},h0=-1,liv=0,ap=0;const LE=process.env.LE;
for(let n=0;n<lim;n++){const o=await p.evaluate(E);if(o.h!==h0){h0=o.h;rep={};ap=0;console.log('MISSÃO',o.h,await p.evaluate(()=>HIST[S.hist]?HIST[S.hist].o:'fim'),'| nv',o.l,o.f,'| passo',n)}if(o.h>=alvo)break;if(!o.k){await anda(3);continue}
 if(o.k!==ult){ult=o.k;ig=0;if(LE&&!/^LIVRE/.test(o.k))console.log('  ',o.k.slice(0,170),o.b?'=> '+o.b.slice(0,40):'')}else ig++;
 if(o.k.startsWith('IDEIA')){const q=o.k.slice(0,60);rep[q]=(rep[q]||0)+1;if(rep[q]===7&&!/Também|sozinho/.test(o.k)){console.log('REPETE 7x',o.k);await s(k++)}if(rep[q]>14){console.log('ERRO a mesma ideia 15 vezes: '+o.k);await s(k++);break}}
 if(o.k.startsWith('LIVRE')){liv++;if(o.v!=='luta'&&liv>4){await bate(...o.lu);liv=0;await anda(4);continue}if(o.st&&liv>+(process.env.ESP||22)){await bate(...o.st);liv=0;ap++;await anda(3);continue}await anda(8);continue}
 if(o.k.startsWith('ESPECIAL')){if(ig>60&&o.sai){await bate(...o.sai);ig=0}await anda(8);continue}
 if(o.p){await bate(...o.p);await anda(4);if(/^M |^CENA/.test(o.k))await p.waitForTimeout(220);if(o.k.includes(' passe o dedo')||/Passe o dedo/.test(o.k)){const[x,y]=o.p;const cd=p._cd=p._cd||await p.context().newCDPSession(p),e=(type,q)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:q});await e('touchStart',[{x:x-30,y}]);for(let i=0;i<8;i++){await e('touchMove',[{x:x-30+i*9,y}]);await anda(1)}await e('touchEnd',[])}}
 else if(o.x){if(ig>5){const x=await p.$('#fcab [data-a="fecha"]');if(x)await x.click({force:true}).catch(()=>{})}await anda(4)}else await anda(4);
 if(ig>70){console.log('ERRO travou em: '+o.k.slice(0,200));await s(k++);break}}
const f=await p.evaluate(()=>({h:S.hist,l:S.lvl,q:S.c.quedas||0,p:Math.round(H.st.poder),z:S.zona+S.fase[S.zona]}));console.log(f.h>=alvo?'OK':'ERRO parou na missão '+f.h,JSON.stringify(f));if(process.env.SALVA)require('fs').writeFileSync(process.env.SALVA,await p.evaluate(()=>{S.ts=agora();return JSON.stringify(S)}));await s(k++)};
