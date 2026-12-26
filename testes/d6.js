module.exports=async(p,s)=>{await p.click('[data-a=comeca]');await p.evaluate(()=>{Telas.modal('');S.x.tut=99;S.hist=5;S.lvl=41;for(const k of Object.keys(PREDIOS))S.pd[k]=5;for(const z of ORD)S.best[z]=S.max[z]=12;evT=1e9;S.x.dra=hoje();for(const q in SLOTS)if(q!=='anel2')S.eq[q]=criaItem(38,2,q);calc();FX.visual()});
let i=1;const an=async(n=6,d=.05)=>p.evaluate(([n,d])=>{for(let k=0;k<n;k++){tick(d);H.hp=H.st.hp;Mundo.quadro(d);quadroX(d)}Telas.luta();Telas.hud();const c=$('cheg');if(c)c.className=''},[n,d]);
for(const[z,k]of[['floresta',7],['deserto',2],['vulcao',12],['selva',17]]){await p.evaluate(([z,k])=>{S.zona='x';vaiPara(z,9);S.trecho=k;inicioTrecho();const r=MAPA[z].rota[k*PASSO+4];tick(.05);limpaTrecho();H.x=r[0];H.z=r[1];H.r=k*PASSO+4;montada=true;K=0},[z,k]);await an(22);await s(''+i++)}
await p.evaluate(()=>{const D=Date.now.bind(Date);let q=0;while((!ehNoite()||!climaDe('floresta'))&&q<9000){q++;const v=q*10000;Date.now=()=>D()+v}vaiPara('floresta',9);S.lvl=41});await an(90);console.log('LOG',await p.evaluate(()=>[mobs.filter(m=>m.som5).length,mobs.length,climaL(),S.x.som5,DPS.Clima]));await s(''+i++);
console.log('LOG',await p.evaluate(()=>{for(let k=0;k<4000;k++){tick(.05);H.hp=H.st.hp}return[S.x.som5,Math.round(DPS.Clima||0),Math.round(DPS.Golpe||0),S.c.mortes]}));
// custo do quadro
await p.evaluate(()=>{});
};
