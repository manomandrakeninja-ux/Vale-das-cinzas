const fs=require('fs');const sv=JSON.parse(fs.readFileSync(__dirname+'/saves.json'));
module.exports=async(p,s)=>{await p.click('[data-a=comeca]');await p.evaluate(sv=>{carrega(JSON.parse(sv));Telas.modal('');S.x.tut=99;gui=null;escF=null;S.x.vil&&(S.x.vil.p=1e18);S.x.ab8.todas=1;S.x.cfg.hora=0},sv.g);await p.waitForTimeout(1500);let k=1;
await p.evaluate(()=>{Mundo.poeVista('casa')});await p.waitForTimeout(900);await s(k++);await p.evaluate(()=>{Mundo.poeVista('fazenda')});await p.waitForTimeout(900);await s(k++);
await p.evaluate(()=>{Mundo.poeVista('luta');vaiCap();for(let i=0;i<30;i++)tick(.05)});await p.waitForTimeout(1500);await s(k++);
await p.evaluate(()=>{if(masm)masm.cap7?saiCap():(masm=null);S.chaves=9;entraMasm('floresta')});await p.waitForTimeout(1200);await s(k++);
await p.evaluate(()=>{masm=null;inicioTrecho();raideL(0,0);for(let i=0;i<200;i++){tick(.05);if(i%4==0)quadroX(.05)}});await p.waitForTimeout(900);await s(k++);
await p.evaluate(()=>{Se7.limpa();masm=null;inicioTrecho();S.x.lab={r:0,s:-1};vaiLab();for(let i=0;i<120;i++)tick(.05)});await p.waitForTimeout(900);await s(k++)};
