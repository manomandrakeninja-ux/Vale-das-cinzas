module.exports=async(p,s)=>{await p.click('[data-a=comeca]');await p.evaluate(()=>{Telas.modal('');S.x.tut=99;S.hist=5;S.lvl=41;for(const k of Object.keys(PREDIOS))S.pd[k]=6;evT=1e9;S.x.dra=hoje();S.x.temp.s=tempS();S.fz.vis=1;S.fz.nv=14;S.fz.m=1e6;S.fz.lo=[0,1,2,3,4,5,6,7,8];for(let x=6;x<11;x++)for(let y=14;y<17;y++)if(cabeF('can',x,y,0)){S.fz.o.push({i:S.fz.id++,t:'can',x,y,r:0});const o=S.fz.o[S.fz.o.length-1];sujaF();semeia(o,['cenoura','trigo','milho'][y%3],agora()-(x<9?9e7:1000))}for(const t of['curral','aprisco','galinheiro'])for(let i=0;i<300;i++){const x=R()*20|0,y=R()*20|0;if(cabeF(t,x,y,0)){S.fz.o.push({i:S.fz.id++,t,x,y,r:0});sujaF();break}}for(const k of['cabra','vaca','galinha','ovelha'])for(let j=0;j<2;j++)S.fz.an.push({i:S.fz.id++,k,n:k+j,ini:1,ca:50,ct:0,pt:0});for(let i=0;i<8;i++){S.fz.o.push({i:S.fz.id++,t:'cercab',x:12+i,y:20,r:0});sujaF()}S.fz.inv.cenoura=9;A.fazenda();calc()});
let i=1;const an=async(n=6,d=.05)=>p.evaluate(([n,d])=>{for(let k=0;k<n;k++){tick(d);Mundo.quadro(d);quadroX(d)}Telas.hud();Telas.fzHud&&Mundo.vista==='fazenda'&&(Telas.fzHud(),Telas.fzBarra())},[n,d]);
const go=async(f,n=6)=>{const r=await p.evaluate(f);if(r!==undefined)console.log('LOG',i,JSON.stringify(r));await an(n);await s(''+i++)};
await go(()=>{const o=S.fz.o.find(o=>o.t==='can'&&o.x===6);Faz3.olha(Faz3.api().wx(o.x)+3,Faz3.api().wx(o.y))},40);
// arrastar com a mão
const c=await p.evaluate(()=>{const{wx,I}=Faz3.api(),q=(x,y)=>I.proje(I.X+wx(x),.2,wx(y));return[q(6,14),q(9,14),S.fz.o.filter(o=>o.t==='can'&&o.p).length]});await p.mouse.move(c[0][0],c[0][1]);await p.mouse.down();await p.mouse.move(c[1][0],c[1][1],{steps:3});await p.mouse.up();
console.log('LOG arrasta',c[2],await p.evaluate(()=>[S.fz.o.filter(o=>o.t==='can'&&o.p).length,vazios().length,Faz3.ferr]));
await go(()=>{},3);
await go(()=>{const v=vazios().length,n=replanta();return[v,n,vazios().length,primF()]},3);
await go(()=>{comecaAp('telhado');return ap5&&[ap5.t,ap5.h]},40);
await go(()=>{if(ap5){const{bix,I}=Faz3.api(),b=bix.get(''+ap5.i)||bix.get(ap5.i);Faz3.olha(b.o.position.x,b.o.position.z)}},3);
await go(()=>{const{bix,I}=Faz3.api(),b=bix.get(''+ap5.i)||bix.get(ap5.i);Mundo.quadro(.02);const q=I.proje(b.o.position.x+I.X,(b.y||0)+.7,b.o.position.z);const r=pegaAp(q[0],q[1]);for(let i=0;i<60;i++){Mundo.quadro(.05)}const f=ap5;comecaAp('roubo');return[r,f,ap5&&ap5.t]},14);
await go(()=>{const{bix}=Faz3.api(),b=bix.get(''+ap5.i)||bix.get(ap5.i);Faz3.olha(b.o.position.x,b.o.position.z)},3);
await go(()=>{fimAp();A.grp5();const l=S.fz.o.filter(o=>o.t==='cercab');for(const o of l)Faz3.grp.s.add(o.i);const r=moveGr(0,-1),a=l[0].y;Faz3.olha(Faz3.api().wx(15),Faz3.api().wx(19));return[r,a]},3);
await go(()=>{Faz3.grp=null;A.modg();const l=S.fz.o.filter(o=>o.t==='cercab');for(const o of l){o.y-=2}sujaF();const n0=S.fz.o.length,r=poeMod(S.x.mod5[0]);Telas.abre('fzmod');return[r,l[0].y,n0===S.fz.o.length]},2);
await go(()=>{Telas.fecha();Telas.sub.fzs='pl';Telas.abre('fzs')},2);
await go(()=>{Telas.fecha();const D=Date.now.bind(Date);let q=0;while(!ehNoite()&&q<900){q++;const v=q*1000;Date.now=()=>D()+v};Faz3.centro();return[q,ehNoite()]},420).catch(e=>console.log('LOG noite',e.message.slice(0,80)));
};
