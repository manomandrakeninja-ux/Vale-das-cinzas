const sv=JSON.parse(require('fs').readFileSync(__dirname+'/saves.json'));
module.exports=async(p,s)=>{await p.click('[data-a=comeca]');await p.evaluate(sv=>{carrega(JSON.parse(sv));Telas.modal('');S.x.tut=99;gui=null;S.pd.portal=5;S.montas.grifo=1;for(const z of ORD){S.best[z]=20;S.max[z]=20}},sv.g);
let i=1;for(const z of['outono','cogumelos','salina','aurora','canion','mangue','engrenagem','cinzas','cristalina','vazio']){const r=await p.evaluate(z=>{const t=performance.now();S.x.cfg.q='alta';vaiPara(z,9);Telas.modal('');escF=null;Mundo.poeVista('luta');for(let i=0;i<60;i++)tick(.05);const q=z==='vazio'?null:ALT7[z].sp[0];return[z,Math.round(performance.now()-t),ALT7[z].sp.length,mobs.length,mobs.map(m=>m.k).join()]},z);console.log('Z',JSON.stringify(r));await s(''+i++)}
await p.evaluate(()=>{vaiPara('floresta',9);const m=ALT7.floresta.sp.find(q=>q.t==='mesa');H.x=m.x+3;H.z=m.z+9;H.livre=9;limpaTrecho();montada=true;FX.salto()});await s('11');
await p.evaluate(()=>{const m=ALT7.floresta.sp.find(q=>q.t==='ruina');H.x=m.x+3;H.z=m.z+4;H.livre=9;FX.salto()});await s('12');
await p.evaluate(()=>{const m=ALT7.floresta.sp.find(q=>q.t==='passa');H.x=m.x+4;H.z=m.z+2;H.livre=9;FX.salto()});await s('13');
await p.evaluate(()=>{const m=ALT7.floresta.sp.find(q=>q.t==='lago');H.x=m.x;H.z=m.z+4;H.y7=-.6;H.livre=9;FX.salto()});await s('14')};
