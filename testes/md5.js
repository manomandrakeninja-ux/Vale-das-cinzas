// conta nova: o que o jogador vê e quando, com o herói lutando sozinho e o jogador só gastando o básico
module.exports=async(p,s)=>{await p.click('[data-a=comeca]');await p.waitForTimeout(500);
console.log('NOVO',await p.evaluate(async()=>{S.x.tut=99;gui=null;escF=null;const mar=[5,10,15,20,25,30,35,40],o={};let t=0,tel=[];const L0=performance.now();let ult=0;while(t<3600*10&&performance.now()-L0<240000){tick(.1);t+=.1;if((t*10|0)%50===0){if(gui)gui=null;if(escF){const b=document.querySelector('#evc button');if(b)b.click()}if($('modal').firstChild)Telas.modal('');
if((t|0)%60===0&&t-ult>50){ult=t;try{for(const i of S.bolsa||S.inv||[]){}}catch(e){}if(typeof vesteMelhor==='function')vesteMelhor();else if(A.melhor)try{A.melhor()}catch(e){}if(A.subtudo)try{A.subtudo()}catch(e){}}}
for(const m of mar)if(S.lvl>=m&&!o[m])o[m]=(t/60).toFixed(1)+'min';if((t*10|0)%6000===0)await new Promise(r=>setTimeout(r,0))}return JSON.stringify({horas:(t/3600).toFixed(1),nivel:S.lvl,fase:S.fase,o})}))};
