const fs=require('fs');const sv=JSON.parse(fs.readFileSync(__dirname+'/saves.json'));
module.exports=async(p,s)=>{await p.click('[data-a=comeca]');await p.evaluate(sv=>{carrega(JSON.parse(sv));Telas.modal('');S.x.tut=99;gui=null;escF=null;S.x.vil&&(S.x.vil.p=1e18);S.x.ab8.todas=1;Telas.sub.heroi='vis';Telas.abre('heroi')},sv.g);await p.waitForTimeout(1500);
const ql=()=>p.evaluate(()=>{for(let i=0;i<6;i++)quadroX(.05)});
await ql();await s(1);await p.evaluate(()=>{A.sub('vs9','c')});await p.waitForTimeout(150);await ql();await s(2);
const f=async(n,c,k,x={})=>{await p.evaluate(([c,k,x])=>{Object.assign(S.x.apa,{cab:c,se:1,...x});A.pro9(k);const sc=document.querySelector('#fcorpo');sc&&(sc.scrollTop=0);Telas.folha()},[c,k,x]);await p.waitForTimeout(250);await ql();await p.waitForTimeout(120);await ql();const b=await p.evaluate(()=>{const r=document.querySelector('#pcv').getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height}});await p.screenshot({path:'c_'+n+'.png',clip:b})};
const L=[[6,'forte',{mc:9}],[7,'magro',{pe:4}],[8,'alto',{cc:3,mc:2}],[9,'baixo',{pe:11,cc:8}],[10,'gigante',{pe:5}],[11,'elegante',{cc:4,mc:5}],[12,'zero',{ol:2}],[13,'sorte',{cc:5}],[14,'zero',{cc:7,mc:0,lb:2,g:'f'}],[15,'elegante',{cc:3,g:'f'}]];
for(let i=0;i<L.length;i++)await f(i,...L[i]);
await p.evaluate(()=>{delete S.x.apa.g;A.pro9('gigante');Telas.fecha();Mundo.poeVista('luta');for(let i=0;i<20;i++){tick(.05);Mundo.quadro(.05)}});await s(3);console.log(await p.evaluate(()=>JSON.stringify(S.x.apa)))};
