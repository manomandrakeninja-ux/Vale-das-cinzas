// Teste de carga: liga muitos jogadores de mentira no servidor e mede a demora. Use só no servidor de teste.
// node carga.js 100 60 ws://localhost:8091/ws CODIGO
'use strict';
const[,,N='50',SEG='30',URL_='ws://localhost:8091/ws',COD='']=process.argv,n=+N,t0=Date.now(),lat=[];let on=0,rx=0,by=0,cai=0,erro='';const Z=['floresta','deserto','gelo'],CL=['guerreiro','arqueiro','mago','templario','assassino','necro'];
if(typeof WebSocket==='undefined'){console.log('Precisa do Node 22 ou mais novo.');process.exit(1)}
for(let i=0;i<n;i++)setTimeout(()=>{const w=new WebSocket(URL_),nm='carga'+i+'x'+(t0%1e4);let x=Math.random()*20,z=-Math.random()*60,ok=0;const zona=Z[i%3],m=o=>w.readyState===1&&w.send(JSON.stringify(o));
 w.onopen=()=>m({t:'entra',nova:1,nome:nm.slice(0,14),senha:'abcd1',codigo:COD});w.onclose=()=>{if(ok){on--;cai++}};
 w.onmessage=e=>{rx++;by+=e.data.length;let d;try{d=JSON.parse(e.data)}catch(_){return}if(d.t==='erro'){erro=d.m;return}if(d.t==='ping7')lat.push(Date.now()-d.h);if(d.t==='ok'){ok=1;on++;const eq={};for(const s of['arma','elmo','peito','botas','anel'])eq[s]={s,r:3,vi:i%18,wi:i%40,nv:20,n:'Peça de teste'};m({t:'eu',cls:CL[i%6],lvl:20+i%40,poder:1e4,zona,eq});
  setInterval(()=>{x+=(Math.random()-.5)*2;z+=(Math.random()-.5)*2;m({t:'p',s:zona,x,z,a:0,an:1,g:0,mt:0,hp:1,k:0,m:[]})},260);setInterval(()=>m({t:'ping7',h:Date.now()}),2000);setInterval(()=>m({t:'eu',cls:CL[i%6],lvl:20+i%40,poder:1e4+Math.random()*1e3,zona,eq}),15000);if(i%4===0)setTimeout(()=>m({t:'flE',k:i%8?'raide':'campo',r:0,dif:0,pap:['tanque','cura','dano'][i%3]}),4000);
  setInterval(()=>m({t:'sp',x:x%9,z:z%9,a:0,an:1,g:1,h:[['b',2]],c:0}),200)}}},i*25);
setTimeout(()=>{lat.sort((a,b)=>a-b);const q=p=>lat[Math.floor(lat.length*p)]||0;console.log(JSON.stringify({pedidos:n,ligados:on,caidos:cai,demora_media_ms:q(.5),demora_pior_5pct_ms:q(.95),mensagens_por_s:Math.round(rx/((Date.now()-t0)/1000)),KB_por_s_por_jogador:+(by/1024/((Date.now()-t0)/1000)/n).toFixed(1),erro}));process.exit()},+SEG*1000+n*25);
