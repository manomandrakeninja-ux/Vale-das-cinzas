// a criança: começa do zero, faz só o que a tela manda (mão, Entendi, cartão dourado, Ir) e precisa chegar à missão 11 sem se perder
module.exports=async(p,s)=>{const E=()=>{const mid=e=>{const r=e.getBoundingClientRect?e.getBoundingClientRect():e;return[r.left+r.width/2,r.top+r.height/2]};const o={v:Mundo.vista,aba:Telas.aba,h:HIST[S.hist]&&HIST[S.hist].o,l:S.lvl,f:S.zona+S.fase[S.zona]};
const mo=document.getElementById('modal');if(mo.firstChild){const b=mo.querySelector('.bt.g,.bt:not(.s)')||mo.querySelector('.bt,[data-a]');o.k='M '+mo.innerText.slice(0,160).replace(/\n+/g,' / ');if(b)o.p=mid(b),o.b=b.innerText;return o}
const cp=document.querySelector('[data-a=cenpula]');if(Mundo.vista==='mini'){o.k='CENA '+[...document.querySelectorAll('.cen,.cena,#cen,#leg,.leg7')].map(e=>e.innerText).join(' ').slice(0,120);o.p=[195,600];return o}
const g=document.getElementById('gt');if(g&&!g.hidden&&gui){o.k='G '+gui.L.id+':'+gui.i+' '+g.querySelector('.gba p').innerText;const k=g.querySelector('[data-a=gtok]');if(k)o.p=mid(k),o.b='Entendi';else{const r=alvoG();if(r)o.p=mid(r),o.b='mão'}return o}
if(gui)return{...o,k:null};
if(Telas.aba){o.k='TELA '+Telas.aba;return o}
const h=document.getElementById('hist');if(!h.hidden&&h.getBoundingClientRect().width){if(/Pronto/.test(h.innerText)){o.k='OURO '+o.h;o.p=mid(h);return o}o.k='LIVRE '+h.innerText.replace(/\n+/g,' / ');o.ir=1;const i=h.querySelector('.irl');if(i)o.i=mid(i);return o}
o.k='NADA '+Mundo.vista;return o};
const cd=await p.context().newCDPSession(p),bate=(x,y)=>p.touchscreen.tap(x,y),anda=async n=>{for(let i=0;i<n;i++){await p.evaluate(()=>{for(let i=0;i<4;i++){tick(.05);quadroX(.05)}DT+=200;passo(.05)});await p.waitForTimeout(8)}};
const puxa=async(x,y)=>{const e=(type,q)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:q});await e('touchStart',[{x,y}]);for(let i=1;i<9;i++){await e('touchMove',[{x:x+i*9,y}]);await anda(1)}await e('touchEnd',[])};
await p.click('[data-a="esc:'+(process.env.CL||'arqueiro')+'"]');await p.click('[data-a=comeca]');let ult='',ig=0,k=1;const lido=[],alvo=+(process.env.ATE||11);
for(let n=0;n<2600;n++){const o=await p.evaluate(E);if(await p.evaluate(()=>S.hist)>=alvo)break;if(!o.k){await anda(3);continue}
 if(o.k!==ult){ult=o.k;ig=0;lido.push(o.k);if(process.env.LE)console.log(o.k.slice(0,150),'| nv',o.l,o.f)}else ig++;
 if(o.k.startsWith('LIVRE')){if(ig>25&&o.i){await bate(...o.i);ig=0}await anda(6)}else if(o.k.includes('comb8:0'))await puxa(...o.p);else if(o.p){await bate(...o.p);await anda(4);if(o.k.includes('M ')||o.k.startsWith('CENA'))await p.waitForTimeout(250)}else await anda(6);
 if(ig>90){console.log('ERRO a criança travou em: '+o.k.slice(0,160));await s(k++);break}}
const f=await p.evaluate(()=>({h:S.hist,l:S.lvl,q:S.c.quedas||0}));const grande=lido.filter(x=>x.startsWith('G ')&&x.length>150);
if(f.h<alvo)console.log('ERRO parou na missão '+f.h);if(grande.length)console.log('ERRO fala comprida demais: '+grande[0]);console.log(f.h>=alvo?'OK':'',JSON.stringify(f),lido.length+' momentos');if(process.env.SALVA)require('fs').writeFileSync(process.env.SALVA,await p.evaluate(()=>{S.ts=agora();return JSON.stringify(S)}));await s(k++)};
