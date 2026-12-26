const sv=JSON.parse(require('fs').readFileSync(__dirname+'/saves.json'));
module.exports=async(p,s)=>{await p.click('[data-a=comeca]');for(const c of['g','m']){console.log('BAL',c,await p.evaluate(async sv=>{const r={sec:[],lab:[]};
const ini=()=>{S=migra(JSON.parse(sv));S.x.tut=99;for(const z of ORD)S.x.sec[z]=2;S.x.poi5={d:hoje(),f:{}};masm=null;mobs=[];H.sk=[0,0,0,0];H.morto=0;H.inv=0;H.dash=null;calc();H.hp=H.st.hp;inicioTrecho()};
ini();r.i=[S.lvl,forte(),Math.round(H.st.poder)];
for(let q=0;q<4;q++){let v=0,t=0;for(let i=0;i<4;i++){ini();S.fase[S.zona]=S.max[S.zona];if(!vaiSecr(q)&&!masm){r.nao=(r.nao||0)+1;continue}let k=0;while(masm&&k++<9000)tick(.05);t+=k*.05;v+=S.x.sch[SECR[q][0]]?1:0;await new Promise(r=>setTimeout(r,0))}r.sec.push(v+'/4 '+Math.round(t/4)+'s')}
for(let i=0;i<3;i++){ini();S.x.lab={r:0,s:-1};let a=0,q=[];for(;a<4;a++){vaiLab();let k=0;while(masm&&k++<40000){tick(.05);if(k%20===0){const b=document.querySelector('#evc button');if(b)b.click()}}q.push(Math.round(k*.05));if(!S.x.lab.sv||S.x.lab.s===semanaF())break}r.lab.push([S.x.lab.r,a,q]);await new Promise(r=>setTimeout(r,0))}
return JSON.stringify(r)},sv[c]))}};
