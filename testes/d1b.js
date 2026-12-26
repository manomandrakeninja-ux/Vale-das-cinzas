module.exports=async(p,s)=>{await p.click('[data-a=comeca]');await p.evaluate(()=>{Telas.modal('');S.x.tut=99;S.hist=5;S.lvl=41;for(const k of Object.keys(PREDIOS))S.pd[k]=6;for(const z of ORD){S.best[z]=S.max[z]=12}for(const q in SLOTS)if(q!=='anel2')S.eq[q]=criaItem(45,3,q);S.x.dra=hoje();S.x.temp.s=tempS();evT=1e9;calc();FX.visual();S.chave=55});
let i=1;const an=async(n=10,d=.05)=>p.evaluate(([n,d])=>{for(let k=0;k<n;k++){tick(d);Mundo.quadro(d);quadroX(d)}Telas.luta();Telas.hud()},[n,d]);
const go=async(f,n=10)=>{const r=await p.evaluate(f);if(r!==undefined)console.log('LOG',i,JSON.stringify(r));await an(n);await s(''+i++)};
await go(()=>{Telas.abre('lab')},2);
await go(()=>{const o=vaiLab();Telas.fecha();Mundo.poeVista('luta');return[o,LAB.L.cam.length]},70);
await go(()=>{},60);
// corre o labirinto inteiro, medindo se alguém fica preso ou atravessa parede
const r=await p.evaluate(async()=>{const o={salas:[],fora:0,tempo:[]};if(masm)saiMasm(false);S.x.lab={s:-1,r:0};vaiLab();let t=0,u=0,k=0,pos=[H.x,H.z],pa=0;calc();while(masm&&k++<60000){H.st.atk=1e14;H.st.hp=1e15;H.hp=H.st.hp;tick(.05);t+=.05;if(!LAB.dentro(H.x,H.z))o.fora++;const d=Math.hypot(H.x-pos[0],H.z-pos[1]);if(d>.5){pos=[H.x,H.z];pa=0}else pa+=.05;if(pa>25&&!escF){o.preso=[masm.sala,masm.tp[masm.sala],H.x,H.z,mobs.map(m=>[m.k,m.x|0,m.z|0,m.dorme,(m.hp/m.max).toFixed(2)]),montada,espera,K,need()];break}if(masm&&masm.sala!==u){o.salas.push([masm.tp[u],Math.round(t)]);u=masm.sala;t=0}if(escF){escT-=.05;if(escT<8)fechaEsc(Math.random()*2|0)}if(k===9000)o.meio=Object.keys(masm.bn).length;if(masm&&masm.sala===6&&!o.sv){o.sv=1;saiMasm(false);o.salvo=JSON.stringify(S.x.lab.sv).slice(0,200);vaiLab();calc()}}o.fim=[S.x.lab,document.getElementById('modal').innerText.slice(0,90),k];return o});console.log('LOG corrida',JSON.stringify(r));

await go(()=>{Telas.modal('');S.x.lab={s:-1,r:0};vaiLab();masm.tp=['luta','elite','tesouro'];masm.sala=2;inicioTrecho();mobs.length=0;S.x.cfg.cam=2.4;Mundo.poeVista('luta')},30);
await go(()=>{S.x.cfg.cam=1;saiMasm(false);Telas.modal('');vaiPara('selva',8);calc();H.hp=H.st.hp;const m=cria('orc',H.x+1,H.z,{g:1,dorme:0,hx:0,hz:0});m.gn='Teste';m.gnt=relogio;levaDano(H.st.hp*.6,m);levaDano(H.st.hp*3,m);return[H.morto,S.x.mort,(document.getElementById('qdp')||{}).hidden]},6);
};
