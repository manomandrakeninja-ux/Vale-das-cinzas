const{chromium}=require('playwright');const{fork}=require('child_process');const fs=require('fs');const V=(process.env.VALE_PC||__dirname+'/'),D='/tmp/vale'+Date.now();
const abre=()=>new Promise(r=>{const s=fork(V+'servidor/servidor.js',{env:{...process.env,VALE_DADOS:D,PORTA:8131,VALE_TESTE:1},silent:true});s.stdout.on('data',d=>{if(/erro/i.test(d))process.stdout.write('  srv '+d);if(/aberto/.test(d))r(s)});s.stderr.on('data',d=>console.log('SRV ERRO '+d))});
const W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=await abre();const cod=JSON.parse(fs.readFileSync(D+'/config.json')).codigo;
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const cria=async(nome,cls,lvl)=>{const c=await b.newContext({viewport:{width:390,height:760},hasTouch:true});const p=await c.newPage();p.on('pageerror',e=>console.log('ERRO',nome,e.message,e.stack.split('\n')[1]));p.on('console',m=>m.type()==='error'&&!/GL Driver|ERR_|WebSocket/.test(m.text())&&console.log('con',nome,m.text().slice(0,200)));await p.route('**/fonts.g*/**',r=>r.abort());await p.goto('http://localhost:8131/');await p.waitForSelector('#rb1,#rf');await p.click('#rb1');await p.fill('#rn',nome);await p.fill('#rs','abcd1');await p.fill('#rc',cod);await p.click('#rf .bt');await p.waitForSelector('.ini',{timeout:60000});await p.click(`[data-a="esc:${cls}"]`);await p.click('[data-a=comeca]');await p.click('[data-a=ok]');
 await p.evaluate(([l])=>{window.PARADO=true;S.x.tut=99;S.hist=99;S.lvl=l;S.pd.fazenda=1;for(const z of ORD)S.best[z]=S.max[z]=12;for(const q in SLOTS)if(q!=='anel2')S.eq[q]=criaItem(l,3,q);S.x.apa={capa:'vermelha'};evT=1e9;calc();H.hp=H.st.hp;FX.visual();S.taxa=0;window.TK=setInterval(()=>{for(let i=0;i<3;i++)tick(.05)},150)},[lvl]);return p};
const foto=async(p,n)=>{await p.evaluate(()=>{for(let i=0;i<3;i++){Mundo.quadro(.05);quadroX(.05)}Telas.hud()});await W(100);await p.screenshot({path:V+'o_'+n+'.png'})};
const P=[];for(const[n,c,l]of[['lucas','guerreiro',30],['bia','mago',34],['caio','arqueiro',26],['duda','templario',30]])P.push(await cria(n,c,l));const[a,z,c,d]=P;console.log('4 contas');
await W(3000);
// arena
await a.evaluate(()=>A.avfila());await W(300);await z.evaluate(()=>A.avdes('lucas'));await W(500);await z.evaluate(()=>A.avfila());await W(1500);await W(4000);
console.log('arena',await a.evaluate(()=>JSON.stringify([!!Av.b,Av.b&&Av.b.hp,Rede.sala(),mobs.length,masm&&masm.regra])),await z.evaluate(()=>JSON.stringify([!!Av.b,mobs.length&&mobs[0].nome])));await foto(a,1);await foto(z,2);
for(let i=0;i<60;i++){await W(2000);if(!await a.evaluate(()=>!!Av.b)){console.log('acabou em',(i+4)*2);break}}await W(900);
console.log('fim',await a.evaluate(()=>document.getElementById('modal').innerText.slice(0,80)),'|',await z.evaluate(()=>document.getElementById('modal').innerText.slice(0,80)),await a.evaluate(()=>JSON.stringify([!!masm,H.hp>0,H.morto])));
for(const p of P)await p.evaluate(()=>Telas.modal(''));await a.evaluate(()=>A.arena3());await W(500);await foto(a,3);
// clãs e território
await a.evaluate(()=>{Telas.fecha();Rede.manda({t:'clN',n:'Brasas',b:{c:0,s:3}})});await c.evaluate(()=>Rede.manda({t:'clN',n:'Lobos',b:{c:1,s:1}}));await W(500);
await z.evaluate(()=>Rede.manda({t:'clE',id:'c1'}));await d.evaluate(()=>Rede.manda({t:'clE',id:'c2'}));await W(600);
await a.evaluate(()=>A.teata('gelo'));await W(2600);console.log('guardião',await a.evaluate(()=>JSON.stringify([masm&&masm.regra,mobs.map(m=>m.nome)])));await a.evaluate(()=>{H.st.atk*=500;H.st.hp*=50;H.hp=H.st.hp});for(let i=0;i<20;i++){await W(1000);if(!await a.evaluate(()=>!!masm))break}await W(500);
console.log('território',await a.evaluate(()=>JSON.stringify([Rede.te.filter(q=>q.c),Rede.cl.eu.pts,document.getElementById('modal').innerText.slice(0,90)])));
await a.evaluate(()=>{calc();Telas.modal('')});await c.evaluate(()=>A.teata('gelo'));await W(500);for(const p of[z,d])console.log('chamado',await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>/Lutar junto|Defender/.test(b.innerText));const t=b&&b.innerText;b&&b.click();return t||'nada'}));
await W(6000);console.log('2x?',await d.evaluate(()=>JSON.stringify([Av.b&&Av.b.T.map(l=>l.map(p=>p.id)),Av.b&&Av.b.hp,mobs.length,Rede.perto().length])));await foto(d,4);await foto(z,5);
for(let i=0;i<60;i++){await W(2000);if(!await d.evaluate(()=>!!Av.b))break}await W(900);console.log('batalha',await d.evaluate(()=>document.getElementById('modal').innerText.slice(0,80)),'|',await z.evaluate(()=>document.getElementById('modal').innerText.slice(0,80)),await d.evaluate(()=>JSON.stringify(Rede.te.filter(q=>q.c))));
for(const p of P)await p.evaluate(()=>Telas.modal(''));
// fazenda do clã
await a.evaluate(()=>{for(let i=0;i<8;i++){Telas.cfs=['trigo','girassol','cenoura','abobora'][i%4];A.cfpl(i)}});await W(400);await z.evaluate(()=>{for(let i=0;i<8;i++)A.cfreg(i)});await W(400);await a.evaluate(()=>A.soccl());await W(500);await foto(a,6);await a.evaluate(()=>{document.getElementById('fcorpo').scrollTop=400});await a.screenshot({path:V+'o_7.png'});
await a.evaluate(()=>A.clsede());await W(400);await foto(a,8);await a.evaluate(()=>Mundo.poeVista('luta'));
await W(1000);console.log('horta',await a.evaluate(()=>JSON.stringify(Rede.cf.pl.map(p=>p.k+p.rg.length))));
// bichos
await a.evaluate(()=>{const b=nasceB('cabra');b.n='Xodó';b.rp='cartola';b.rps={cartola:1};nasceB('galinha');nasceB('vaca')});await z.evaluate(()=>{nasceB('ovelha').n='Nuvem';nasceB('galinha')});
await a.evaluate(()=>{Telas.bs=S.fz.an.find(q=>q.n==='Xodó').i;A.bapro('bia')});await W(400);await z.evaluate(()=>{Telas.bs=S.fz.an.find(q=>q.n==='Nuvem').i;A.baof(Rede.ba[0].i)});await W(400);await a.evaluate(()=>A.socba());await W(300);await foto(a,9);await a.evaluate(()=>A.baok(Rede.ba[0].i));await W(500);
console.log('bichos',await a.evaluate(()=>S.fz.an.map(q=>q.n+(q.rp||'')).join()),'|',await z.evaluate(()=>S.fz.an.map(q=>q.n+(q.rp||'')).join()));
await a.evaluate(()=>{Telas.bs=S.fz.an.find(q=>q.k==='galinha').i;A.bada('caio')});await W(400);await c.evaluate(()=>A.baad(Rede.ba[0].i));await W(400);console.log('adotou',await c.evaluate(()=>S.fz.an.map(q=>q.k).join()));
// grupo: perigos e reencontro
await a.evaluate(()=>{Telas.fecha();A.gconv('bia')});await W(400);await z.evaluate(()=>{Telas.modal('');Rede.manda({t:'gpA',id:'lucas'})});await W(3500);
await a.evaluate(()=>{const m=cria('ent',H.x+2,H.z+2,{chefe:1,g:++idm,dorme:0});m.hp=m.max=1e15;perigo(m,'c',{x:H.x,z:H.z,r:3,t:3});perigo(m,'poca',{x:H.x,z:H.z,r:2,t:3,fica:4})});await W(700);console.log('perigos no amigo',await z.evaluate(()=>JSON.stringify([Rede.seg(),PER.filter(p=>p.gid).map(p=>[p.tp,p.r])])));await foto(z,10);
await z.evaluate(()=>{Rede.ws.close()});await W(500);console.log('caiu',await a.evaluate(()=>JSON.stringify(Rede.gp&&Rede.gp.m)));await W(4800);console.log('voltou',await z.evaluate(()=>JSON.stringify([Rede.ok,Rede.gp&&Rede.gp.m.length,Rede.seg()])));
await a.evaluate(()=>Rede.ws.close());await W(700);console.log('lider caiu',await z.evaluate(()=>JSON.stringify([Rede.gp&&Rede.gp.l])));await W(4800);console.log('lider voltou',await a.evaluate(()=>JSON.stringify([Rede.gp&&Rede.gp.m.length,Rede.gp&&Rede.gp.l])));
// relato
await a.evaluate(()=>{A.rel3()});await W(200);await a.fill('#relt','A cabra subiu no telhado <b>e</b> não desce');await foto(a,11);await a.evaluate(()=>A.relenv());await W(500);
const cf=JSON.parse(fs.readFileSync(D+'/config.json'));const r=await(await fetch('http://localhost:8131/painel',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({senha:cf.dono,a:'lista'})})).json();console.log('relato no painel',JSON.stringify(r.rel).slice(0,260));
{const p=await b.newPage();await p.goto('http://localhost:8131/painel');await p.fill('#s',cf.dono);await p.click('#f button');await p.waitForTimeout(600);await p.screenshot({path:V+'o_12.png'})}
await a.evaluate(()=>{Telas.abre('ajustes')});await W(200);await foto(a,13);
await b.close();srv.kill();process.exit()})().catch(e=>{console.log('FALHA',e.message);process.exit(1)});
