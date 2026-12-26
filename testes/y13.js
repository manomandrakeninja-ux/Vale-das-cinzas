const fs=require('fs');const sv=JSON.parse(fs.readFileSync(__dirname+'/saves.json'));
module.exports=async(p,s)=>{await p.click('[data-a=comeca]');await p.evaluate(sv=>{carrega(JSON.parse(sv));Telas.modal('');S.x.tut=99;gui=null;escF=null;A.idi7('en')},sv.g);await p.waitForTimeout(1500);await s('1');
let i=2;for(const[t,k,v]of[['pvp7','pv7','b'],['heroi','heroi','vis'],['ajustes'],['raides7','rd7','r']]){await p.evaluate(([t,k,v])=>{Telas.modal('');Telas.fecha();if(k)Telas.sub[k]=v;Telas.abre(t)},[t,k,v]);await s(String(i++))}await p.evaluate(()=>{A.idi7('es');Telas.fecha();Telas.sub.rd7='r';Telas.abre('mapa')});await s('6');
console.log(await p.evaluate(()=>{const t=performance.now();for(let i=0;i<60;i++){Telas.luta();Telas.hud()}return Math.round(performance.now()-t)+' ms/60 hud'}))};
