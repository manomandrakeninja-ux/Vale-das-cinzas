const fs=require('fs');const sv=JSON.parse(fs.readFileSync(__dirname+'/saves.json'));
module.exports=async(p,s)=>{await p.click('[data-a=comeca]');await p.evaluate(sv=>{carrega(JSON.parse(sv));Telas.modal('');S.x.tut=99;gui=null;escF=null;S.x.vil&&(S.x.vil.p=1e18);S.x.ab8.todas=1;S.pets.raposa={nv:12,xp:0,est:1,per:Object.keys(PERS)[0]};S.pet='raposa';S.x.cfg.id='en';window.fal=new Set();window.PTT=JSON.stringify([...document.querySelectorAll('x')])},sv.g);await p.waitForTimeout(1500);let k=1;
await p.evaluate(()=>ligaId7());await p.waitForTimeout(1500);console.log(await p.evaluate(()=>[typeof DIH8,hs8&&hs8.size,DI7.size].join(' ')));
const col=()=>p.evaluate(()=>{const w=document.createTreeWalker($('jogo'),4);let n;while(n=w.nextNode()){const t=n.data.trim();if(!t||!/[a-zà-ú]{3}/i.test(t)||!n.parentNode.offsetParent||/^(STYLE|SCRIPT)$/.test(n.parentNode.nodeName))continue;if(tr7(t)===null&&![...DI7.values()].includes(t))fal.add(t)}});
const T=['menu8','moedas8','segr8','corr8','junt8','conv8','cart8','escr8','peix8','niver8','roca8','esc8','caps8','truq8','salao8','rara8'];
for(const t of T){await p.evaluate(t=>{if(Telas.aba)Telas.fecha();if(t==='truq8'||t==='salao8'||t==='rara8'||t==='caps8'||t==='junt8'||t==='segr8')A[t]();else Telas.abre(t)},t).catch(e=>console.log(t,e.message.slice(0,90)));await p.waitForTimeout(200);await col();if(['menu8','caps8','segr8'].includes(t))await s(k++)}
await p.evaluate(()=>{Telas.fecha();A.capi8(0)});await p.waitForTimeout(1500);await p.evaluate(()=>{for(let i=0;i<40;i++)quadroX(.05)});await s(k++);await p.evaluate(()=>{for(let i=0;i<8;i++)A.papo7p();Telas.modal('')});
await p.evaluate(()=>{tocaCena(Object.keys(CENAS)[1])});await p.waitForTimeout(1500);await s(k++);
await p.click('text=Skip');await p.waitForTimeout(800);await p.evaluate(()=>Telas.modal(''));
await p.evaluate(()=>{papo7([[...(q=>['g:'+q[1],q[2],q[0]])(Object.values(RG8)[3])]],[['ok','ok','',()=>{}]],()=>{})});await p.waitForTimeout(1500);await p.evaluate(()=>{for(let i=0;i<40;i++)quadroX(.05)});await s(k++);
await p.evaluate(()=>{Telas.modal('');A.truq8();A.aul8('raposa','morto')});await p.waitForTimeout(400);await s(k++);await p.evaluate(()=>{A.aux8();Telas.fecha();S.x.fl8={k:'gelo',ag:6,ult:'',col:{},n:0,sec:0};A.rara8()});await p.waitForTimeout(400);await s(k++);
fs.writeFileSync('fal.txt',(await p.evaluate(()=>[...fal])).join('\n'))};
