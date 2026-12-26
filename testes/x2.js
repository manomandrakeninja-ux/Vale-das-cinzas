module.exports=async(p,s)=>{await p.click('[data-a=comeca]');const go=async(f,n=10)=>{const r=await p.evaluate(f);if(r!==undefined)console.log('LOG',JSON.stringify(r));await p.evaluate(n=>{for(let k=0;k<n;k++){tick(.05);Mundo.quadro(.05);quadroX(.05)}Telas.luta();Telas.hud();if(Telas.aba)Telas.folha()},n)};
await go(()=>{$('modal').innerHTML='';S.x.tut=99;S.lvl=20;for(const k in PREDIOS)S.pd[k]=3;S.hist=16;S.best.floresta=S.max.floresta=12;S.best.deserto=S.max.deserto=6;for(const q in SLOTS)S.eq[q]=criaItem(16,2,q);calc();FX.visual();S.x.ex6.mc=60;S.x.ex6.gm=60;S.x.d6.n=2;S.x.d6.u=1;diaD6()},4);await s('1');
await go(()=>{A.vd6('exped6')},2);await s('2');await go(()=>{A.exac6()},2);await s('3');
await go(()=>{A.exvai6()},30);await s('4');
await go(()=>{pega6(0);const r=X6();r.pw={lamina:3,ciclone:1,vaga:3,raio:2,explode:2,fogo:1,meteoro:3,vortice:1,pressa:1};H.x=rota(H.r=trechoA()*PASSO+4)[0];H.z=rota(H.r)[1]},50);await s('5');await go(()=>{},26);await s('6');
await go(()=>{Telas.abre('mapa')},2);await s('7');await go(()=>{Telas.fecha();saiMasm(false)},2);await p.waitForTimeout(700);await s('8');
await go(()=>{Telas.modal('');Telas.abre('trilha6')},2);await s('9');await go(()=>{Telas.fecha();Telas.abre('agora')},2);await s('10');await go(()=>{Telas.fecha();A.copias6()},2);await p.waitForTimeout(500);await s('11');await go(()=>{Telas.sub.ex6='p';A.exped6()},2);await s('12')};
