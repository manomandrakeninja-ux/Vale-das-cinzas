const fs=require('fs');const sv=JSON.parse(fs.readFileSync(__dirname+'/saves.json'));
module.exports=async(p,s)=>{await p.click('[data-a=comeca]');await p.evaluate(sv=>{carrega(JSON.parse(sv));Telas.modal('');S.x.tut=99;gui=null;escF=null;S.pd.portal=5;for(const z of ORD){S.best[z]=20;S.max[z]=20}S.x.cfg.q='alta';vaiPara('floresta');for(let i=0;i<30;i++)tick(.05)},sv.g);await p.waitForTimeout(2500);
await p.evaluate(()=>{window.HR=h=>{let i=0;while(Math.abs(horaDia()-h)>.02&&i++<400)DT+=5000}});
await p.evaluate(()=>{HR(.3);for(let i=0;i<30;i++)passo(.05)});await s('1');await p.evaluate(()=>{HR(.75);for(let i=0;i<60;i++)passo(.05)});await s('2');
let k=3;for(const z of['selva','pantano','outono','mangue']){await p.evaluate(z=>{HR(.3);S.lvl=99;vaiPara(z);S.x.vil&&(S.x.vil.p=1e9);for(let i=0;i<20;i++)tick(.05);for(let i=0;i<60;i++)passo(.05)},z);await s(String(k++))}};
