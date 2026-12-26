const sv=JSON.parse(require('fs').readFileSync(__dirname+'/saves.json'));
module.exports=async(p,s)=>{await p.click('[data-a=comeca]');
const log=await p.evaluate(sv=>{carrega(JSON.parse(sv));Telas.modal('');S.x.tut=99;gui=null;const o={};S.x.esp={};
 // todos os poderes, todas as classes
 for(const c in CLS){trocaClasse(c);S.lvl=60;calc();o[c]=[];for(let i=0;i<10;i++){S.x.esp[c]=i===9?1:0;S.x.bar7[c]=[i,(i+1)%4===i?3:(i+1)%4,2===i?1:2,3===i?0:3];H.sk.fill(0);limpaTrecho();montada=true;espera=9;H.hp=H.st.hp*.6;H.morto=0;H.gesto=0;for(let k=0;k<4;k++){const m=cria('javali',H.x+1.5+k*.5,H.z+1+k*.4,{hp:1});m.hp=m.max=1e12;m.d=0;m.nasce=1}
  const at=H.st.atk,ok=usaSk(i);let d0=mobs.reduce((a,m)=>a+m.max-m.hp,0);const an=S.skAuto;S.skAuto=false;const oc=H.cd;for(let t=0;t<180;t++){H.cd=9;tick(.05)}S.skAuto=an;const d=mobs.reduce((a,m)=>a+m.max-m.hp,0);o[c].push([ok?1:0,+(d/at).toFixed(1),Math.round(H.hp/H.st.hp*100)])}}
 return o},sv.g);for(const c in log)console.log('SK',c,JSON.stringify(log[c]));
// direcional, colisão, escalada, planar, nadar
const r=await p.evaluate(()=>{trocaClasse('guerreiro');S.lvl=60;calc();masm=null;S.zona='floresta';const o={};inicioTrecho();o.sp=ALT7.floresta.sp.map(q=>[q.t,Math.round(q.x),Math.round(q.z),+altG7(q.x,q.z).toFixed(1)]);
 const vai=(x,z,seg)=>{const n=seg/.05;let mx=0;for(let i=0;i<n;i++){const dx=x-H.x,dz=z-H.z,d=Math.hypot(dx,dz);if(d<.6)break;JOY.on=1;JOY.m=1;JOY.dx=dx/d;JOY.dy=dz/d;for(const m of mobs)m.d=0;H.hp=H.st.hp;tick(.05);mx=Math.max(mx,H.y7||0)}JOY.on=0;JOY.m=0;return[+Math.hypot(x-H.x,z-H.z).toFixed(1),+(H.y7||0).toFixed(2),+mx.toFixed(2)]};
 const m=ALT7.floresta.sp.find(q=>q.t==='mesa');H.x=m.x-14;H.z=m.z;o.sobe=vai(m.x,m.z,30);o.alt=+altG7(H.x,H.z).toFixed(1);o.desce=vai(m.x+16,m.z,1.4);o.plana=H.plana;for(let i=0;i<200;i++)tick(.05);o.caiu=[H.y7,H.plana,H.livre];
 const l=ALT7.floresta.sp.find(q=>q.t==='lago');H.x=l.x-12;H.z=l.z;o.nada=vai(l.x,l.z,20);
 o.obst=OB7.floresta.size;H.livre=0;for(let i=0;i<400;i++)tick(.05);o.volta=[+maisR()[1].toFixed(1),S.trecho,mobs.length];
 const c0=S.zona;return o});console.log('MAPA',JSON.stringify(r));
const q=await p.evaluate(()=>{const o={};limpaTrecho();montada=true;H.x=0;H.z=4;H.morto=0;H.hp=H.st.hp;S.skAuto=false;const b=cria('ent',H.x+2,H.z+1,{chefe:1,g1:0,carga:0,hx:0,hz:0});chefao=b;b.nasce=1;b.hp=b.max=1e9;o.pt=b.pt7.map(p=>p.n);def7(1);const h=H.hp;levaDano(H.st.hp*.5,b);o.aparo=[H.hp===h,b.st>0,b.pos7];H.gd0=-9;levaDano(H.st.hp*.2,b);o.bloq=+(1-H.hp/H.st.hp).toFixed(3);def7(0);postura7(b,99);o.quebra=[b.quebra7,b.posM7];H.parte7=0;const d=b.d;for(let i=0;i<400&&b.pt7[0].h>0;i++)bateP7(b,b.max*.001);o.parte=[b.pt7[0].h,b.d<d,S.x.tr7];H.carga7=2;const x=H.x;o.rola=rola7();for(let i=0;i<8;i++)tick(.05);o.rx=+Math.hypot(H.x-x,0).toFixed(1);o.c7=H.carga7;return o});console.log('CHEFE',JSON.stringify(q));
await p.evaluate(()=>{S.skAuto=true;S.x.bar7.guerreiro=[0,4,5,3];S.x.esp.guerreiro=1;H.livre=2;H.sk.fill(0);zona_(H.x,H.z,4.2,7,'#ffe88a',l=>{});JOY.on=1;JOY.m=1;JOY.dx=.7;JOY.dy=-.7;const b=joyD();b.hidden=false;b.style.transform='translate(90px,540px)';b.firstChild.style.transform='translate(26px,-26px)';falaB7(chefao,0);Telas.luta();Telas.hud()});await s('1');
await p.evaluate(()=>{JOY.on=0;joyD().hidden=true;limpaTrecho();const m=ALT7.floresta.sp.find(q=>q.t==='mesa');H.x=m.x+4;H.z=m.z+5;H.y7=0;H.livre=9;montada=true;Mundo.fxi.cam;FX.salto()});await s('2');
await p.evaluate(()=>{const m=ALT7.floresta.sp.find(q=>q.t==='lago');H.x=m.x;H.z=m.z+4;H.livre=9;H.y7=-.6;FX.salto()});await s('3');
await p.evaluate(()=>{Telas.sub.heroi='hab';Telas.abre('heroi');Telas.folha()});await s('4')};
