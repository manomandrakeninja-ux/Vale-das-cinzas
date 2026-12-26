// movimento: sequência de quadros perto do herói
const fs=require('fs');const sv=JSON.parse(fs.readFileSync(__dirname+'/saves.json'));
module.exports=async(p,s)=>{await p.click('[data-a=comeca]');await p.evaluate(sv=>{carrega(JSON.parse(sv));Telas.modal('');S.x.tut=99;gui=null;escF=null;S.x.vil&&(S.x.vil.p=1e18);S.x.ab8.todas=1;Telas.fecha();S.skAuto=false;H.sk=H.sk.map(()=>999)},sv.g);await p.waitForTimeout(2500);
await p.evaluate(()=>{Mundo.poeVista('luta');vaiPara('floresta',3);S.trecho=5;inicioTrecho();limpaTrecho();montada=true;espera=1e9;const p=rota(5*PASSO+3);H.x=p[0];H.z=p[1];S.monta=null;FX.visual();Telas.foto=false;for(let i=0;i<20;i++){tick(.05);Mundo.quadro(.05)}});await p.waitForTimeout(500);await p.evaluate(()=>{for(const o of Mundo.fxi.cena.children)if(o.isInstancedMesh)o.visible=false});
const cena=async(n,fn,q)=>{await p.evaluate(fn);for(let i=0;i<q;i++){await p.evaluate(()=>{for(let k=0;k<2;k++){window.PAS&&PAS();tick(.04);quadroX(.04);Mundo.quadro(.04)}});}
 await p.evaluate(()=>{for(const e of document.querySelectorAll('#jogo>*:not(canvas)'))e.style.visibility='hidden';const c=Mundo.fxi.cam;c.position.set(Mundo.fxi.x0()+H.x+3.4,2.9+(H.y7||0),H.z+7.4);c.lookAt(Mundo.fxi.x0()+H.x,1+(H.y7||0),H.z);c.updateMatrixWorld();Mundo.fxi.pinta()});await p.screenshot({path:'s_'+n+'.png',clip:{x:75,y:180,width:240,height:330}});await p.evaluate(()=>{for(const e of document.querySelectorAll('#jogo>*'))e.style.visibility=''})};
const J=(dx,dy,m)=>`window.PAS=()=>{JOY.on=1;JOY.dx=${dx};JOY.dy=${dy};JOY.m=${m}}`;
await cena(1,J(0,1,1),8);await cena(2,J(1,0,1),2);await cena(3,`window.PAS=null;JOY.on=0;JOY.m=0;H.livre=5`,2);
await cena(4,`{const m=cria('javali',H.x+2.4,H.z+.4,{});m.d=0;m.hp=m.max=1e30;m.st=99;window.PAS=()=>{JOY.on=1;JOY.dx=0;JOY.dy=1;JOY.m=1;H.gesto=.3;H.ang=Math.atan2(m.x-H.x,m.z-H.z)}}`,3);
await cena(5,`window.PAS=()=>{JOY.on=0;JOY.m=0;H.livre=5;H.gesto=0};for(let i=0;i<20;i++){PAS();tick(.04);Mundo.quadro(.04)};bate9(Mundo.fxi.heroi(),H.ang+Math.PI,.9,.5)`,1);
await cena(6,`window.PAS=()=>{JOY.on=1;JOY.dx=0;JOY.dy=1;JOY.m=1;H.agua7=1}`,7);
await cena(7,`window.PAS=()=>{JOY.on=1;JOY.dx=0;JOY.dy=1;JOY.m=.32;H.agua7=0}`,9);await cena(8,`window.PAS=()=>{JOY.on=1;JOY.dx=0;JOY.dy=1;JOY.m=1;H.esca7=1}`,6);
console.log(await p.evaluate(()=>{const m=Mundo.fxi.heroi().userData.m9;return JSON.stringify({v:m.v,o:Object.keys(m.o),mx:!!m.mx})}))};
