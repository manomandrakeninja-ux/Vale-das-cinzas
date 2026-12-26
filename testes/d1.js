module.exports=async(p,s)=>{await p.click('[data-a=comeca]');await p.evaluate(()=>{Telas.modal('');S.x.tut=99;S.hist=5;S.lvl=41;for(const k of Object.keys(PREDIOS))S.pd[k]=6;for(const z of ORD){S.best[z]=S.max[z]=12}for(const q in SLOTS)if(q!=='anel2')S.eq[q]=criaItem(45,3,q);S.x.dra=hoje();S.x.temp.s=tempS();evT=1e9;calc();FX.visual();S.chave=55});
let i=1;const an=async(n=10,d=.05)=>p.evaluate(([n,d])=>{for(let k=0;k<n;k++){tick(d);Mundo.quadro(d);quadroX(d)}Telas.luta();Telas.hud()},[n,d]);
const go=async(f,n=10)=>{const r=await p.evaluate(f);if(r!==undefined)console.log('LOG',i,JSON.stringify(r));await an(n);await s(''+i++)};
await go(()=>{Telas.abre('lab')},2);
await go(()=>{const o=vaiLab();Telas.fecha();Mundo.poeVista('luta');return[o,LAB.L.cam.length]},70);
await go(()=>{},60);
// corre o labirinto inteiro, medindo se alguém fica preso ou atravessa parede
const r=await p.evaluate(async()=>{const o={salas:[],fora:0,tempo:[]};let t=0,u=0,k=0,pos=[H.x,H.z],pa=0;calc();while(masm&&k++<60000){if(k%4===0){H.st.atk=Math.max(H.st.atk,1);H.hp=H.st.hp}tick(.05);t+=.05;if(!LAB.dentro(H.x,H.z))o.fora++;const d=Math.hypot(H.x-pos[0],H.z-pos[1]);if(d>.5){pos=[H.x,H.z];pa=0}else pa+=.05;if(pa>25&&!escF){o.preso=[masm.sala,masm.tp[masm.sala],H.x,H.z,mobs.map(m=>[m.k,m.x|0,m.z|0,m.dorme,(m.hp/m.max).toFixed(2)]),montada,espera,K,need()];break}if(masm&&masm.sala!==u){o.salas.push([masm.tp[u],Math.round(t)]);u=masm.sala;t=0}if(escF){escT-=.05;if(escT<8)fechaEsc(Math.random()*2|0)}if(k===9000)o.meio=Object.keys(masm.bn).length;if(masm&&masm.sala===6&&!o.sv){o.sv=1;saiMasm(false);o.salvo=JSON.stringify(S.x.lab.sv).slice(0,200);vaiLab();calc()}}o.fim=[S.x.lab,document.getElementById('modal').innerText.slice(0,90),k];return o});console.log('LOG corrida',JSON.stringify(r));
await go(()=>{Telas.modal('');S.x.lab={s:-1,r:0};vaiLab();masm.tp=['luta','elite','tesouro','luta','chefe'];masm.sala=2;for(const q of[1,2,5])poeBenc(BENC[q]);inicioTrecho();escF=null;Mundo.poeVista('luta')},45);
await go(()=>{Telas.abre('mapa')},2);
await go(()=>{Telas.fecha();masm.tp[9]='mino';masm.sala=9;inicioTrecho();H.st.hp*=30;H.hp=H.st.hp},110);
await go(()=>{const m=chefao;if(m){m.dorme=0;H.x=m.x+2;H.z=m.z+1;LAB.prende(H,1)}},30);
await go(()=>{saiMasm(false);Telas.modal('');S.fase.floresta=4;vaiPara('selva',8);mobs.length=0;for(let k=0;k<11;k++){const a=k*.57;cria(['orc','cacador','ursopardo','jiboia'][k%4],H.x+Math.sin(a)*2.4,H.z+Math.cos(a)*2.4,{g:1,dorme:0,hx:0,hz:0})}for(const m of mobs)m.hp=m.max=1e12;H.st.hp=H.hp=1e12;montada=true},60);
await go(()=>{Telas.abre('masm5','gelo');Telas.nch=5;Telas.folha()},2);
await go(()=>{Telas.fecha();calc();H.hp=1;for(const m of mobs)m.d=1e9},30);
await go(()=>{Telas.sub.heroi='hab';Telas.abre('heroi')},2);
};
