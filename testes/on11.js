// pacote 8: medidor, funil e painel do dono
const{chromium}=require('playwright');const{fork}=require('child_process');const fs=require('fs');const V=(process.env.VALE_PC||__dirname+'/'),D='/tmp/valek'+Date.now();
const abre=()=>new Promise(r=>{const s=fork(V+'servidor/servidor.js',{env:{...process.env,VALE_DADOS:D,PORTA:8141,VALE_TESTE:1},silent:true});s.stdout.on('data',d=>{if(/erro/i.test(d))process.stdout.write('  srv '+d);if(/aberto/.test(d))r(s)});s.stderr.on('data',d=>console.log('SRV ERRO '+d))});
const W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=await abre();const cfg=JSON.parse(fs.readFileSync(D+'/config.json')),cod=cfg.codigo;
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:390,height:760},hasTouch:true});const p=await c.newPage();p.on('pageerror',e=>console.log('ERRO',e.message));await p.route('**/fonts.g*/**',r=>r.abort());await p.goto('http://localhost:8141/');await p.waitForSelector('#rb1,#rf');await p.click('#rb1');await p.fill('#rn','lucas');await p.fill('#rs','abcd1');await p.fill('#rc',cod);await p.click('#rf .bt');await W(1500);
await p.evaluate(()=>{gui=null;S.x.tut=99;S.lvl=9;A.menu8();Salvo.sujo=true;Rede.sobe();Rede.manda({t:'md8',d:'iPhone iOS 26 390x844',f:22,p:14,q:2,b:9});Rede.manda({t:'fn8',u:'heroi',a:'Sem ouro',l:'comb8',m:12})});await W(800);
const q=await c.newPage();await q.goto('http://localhost:8141/painel');await q.fill('#s',cfg.dono);await q.press('#s','Enter');await W(900);await q.evaluate(()=>[...document.querySelectorAll('h2')].find(h=>/param/.test(h.textContent)).scrollIntoView());await q.screenshot({path:V+'j1.png'});console.log(await q.evaluate(()=>JSON.stringify(Y_)));
await b.close();srv.kill();process.exit()})().catch(e=>{console.log('FALHA',e.message.slice(0,600));process.exit(1)});
