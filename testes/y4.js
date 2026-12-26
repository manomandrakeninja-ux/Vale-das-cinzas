const sv=JSON.parse(require('fs').readFileSync(__dirname+'/saves.json'));
module.exports=async(p,s)=>{await p.click('[data-a=comeca]');const r=await p.evaluate(sv=>{carrega(JSON.parse(sv));Telas.modal('');S.x.tut=99;gui=null;escF=null;while(!(horaDia()>.15&&horaDia()<.3))DT+=1e4;const t=performance.now();A.cap7();const o=[Math.round(performance.now()-t),masm&&masm.cap7,Rede.sala()];const pr=[];for(const q of CAP7.npc){const a=Math.atan2(-q.x,-q.z);H.x=q.x+Math.sin(a)*2;H.z=q.z+Math.cos(a)*2;const[x,z]=livra7(H.x,H.z);pr.push(+Math.hypot(x-H.x,z-H.z).toFixed(1));
 // dá para chegar andando desde a praça?
 H.x=0;H.z=8;H.ir={x:q.x+Math.sin(a)*2,z:q.z+Math.cos(a)*2,t:40};for(let i=0;i<900&&H.ir;i++)tick(.05);pr.push(+Math.hypot(q.x-H.x,q.z-H.z).toFixed(1),npc7&&npc7.id)}o.push(JSON.stringify(pr));H.x=0;H.z=8;return o},sv.g);console.log('CAP',r.join(' '));
await p.evaluate(()=>{for(let i=0;i<40;i++){tick(.05);quadroX(.05)}Telas.luta();S.x.cfg.cam=1.25});await s('1');
await p.evaluate(()=>{H.x=20;H.z=-9;for(let i=0;i<4;i++)tick(.05);FX.salto();Telas.luta()});await s('2');
await p.evaluate(()=>{H.x=0;H.z=-26;tick(.05);FX.salto();Telas.luta()});await s('3');
await p.evaluate(()=>{H.x=-20;H.z=25;tick(.05);FX.salto();Telas.luta()});await s('4');
await p.evaluate(()=>{H.x=9;H.z=29;tick(.05);FX.salto();Telas.luta()});await s('5');
await p.evaluate(()=>{H.x=-29;H.z=9;tick(.05);FX.salto();Telas.luta()});await s('6');
console.log('CHAMADAS',await p.evaluate(()=>JSON.stringify(Mundo.info())))};
