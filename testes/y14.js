const fs=require('fs');const sv=JSON.parse(fs.readFileSync(__dirname+'/saves.json'));
module.exports=async(p,s)=>{await p.click('[data-a=comeca]');await p.evaluate(sv=>{carrega(JSON.parse(sv));Telas.modal('');S.x.tut=99;gui=null;escF=null},sv.g);await p.waitForTimeout(2000);
await p.evaluate(()=>{raideL(0,0);for(let i=0;i<20*12;i++)tick(.05);Telas.luta();quadroX(.05)});await s('1');
await p.evaluate(()=>{Se7.limpa();Telas.modal('');local7(new M7.Campo({m:'campo',ps:[euU(0),...botsL(4,0),...botsL(5,1)]}),{n:'x'});for(let i=0;i<20*14;i++)tick(.05);Telas.luta();quadroX(.05)});await s('2');
await p.evaluate(()=>{Se7.limpa();Telas.modal('');A.cap7();for(let i=0;i<20;i++)tick(.05);Telas.luta()});await s('3');
await p.evaluate(()=>{A.sai7();S.x.arc7={};S.x.gru.duda=60*200;A.arc7('duda');for(let i=0;i<60;i++)passo(.05)});await s('4')};
