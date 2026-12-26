// Motor das raides e dos campos de batalha. O mesmo arquivo roda no servidor (que decide vida, dano e saque) e no celular (modo solo, com parceiros).
// Tudo em unidades: 1 = um golpe comum. Assim, amigos de níveis diferentes lutam juntos.
(function(R_){
const R=Math.random,rnd=(a,b)=>a+R()*(b-a),pick=l=>l[R()*l.length|0],clamp=(v,a,b)=>v<a?a:v>b?b:v,di=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),r2=v=>Math.round(v*100)/100;
const CLA={guerreiro:[1,.72,3],arqueiro:[1,1.12,9],mago:[1,1.15,9],templario:[.95,.8,3],assassino:[1.08,.96,3],necro:[1,1.1,9],monge:[1.02,.88,3],druida:[.98,1.02,8]}; // dano dado, dano levado, alcance
const RAID=[
 {k:'fornalha',n:'Fornalha do Dragão',ar:'raideA',b:[['golem','Vigia da Fornalha',['areas','foco','cristais']],['orc','General Tição',['marcas','sopro','foco']],['dragona','Ignar, a Primeira Brasa',['areas','marcas','elo','sopro','onda']]]},
 {k:'inverno',n:'Trono do Inverno',ar:'raideB',b:[['urso','Avó das Neves',['onda','foco','maldicao']],['boneco','Os Espelhos de Gelo',['cristais','elo','areas']],['rei','Halvor, o Rei Sem Sono',['marcas','maldicao','onda','cristais','foco']]]},
 {k:'olho',n:'Olho do Vazio',ar:'raideC',b:[['corrompido','Porteiro do Nada',['foco','elo','marcas']],['cadente','Coro das Estrelas Mortas',['cristais','areas','onda','maldicao']],['dragaovazio','Nox, o que Resta',['marcas','elo','maldicao','areas','cristais','onda']]]}];
// raide da temporada: troca a cada 28 dias, igual no servidor e no celular
const TEMP8=[
 {n:'Ninho da Meia-Noite',cor:['#1c2038','#2a3054','#8fa8ff','#141830'],b:[['morcego','Enxame sem Lua',['bombas','areas']],['lobo','Matilha Cinzenta',['elo','foco','gira']],['fenris','Fenris, o que Engoliu a Lua',['gira','bombas','marcas','onda']]]},
 {n:'Raiz do Mundo',cor:['#24402c','#34583c','#8aff9a','#1c3022'],b:[['cogumelo','Rei Bolor',['areas','cristais']],['jiboia','Cipó Faminto',['gira','elo']],['ent','Yggra, a Árvore Órfã',['abrigo','cristais','maldicao','gira']]]},
 {n:'Forno de Areia',cor:['#7a5a34','#94703f','#ffd070','#5a4026'],b:[['escaravelho','Colônia Dourada',['areas','bombas']],['mumia','O Faraó Sem Rosto',['maldicao','marcas']],['escorpiao','Sekhar, o Sol Enterrado',['gira','areas','foco','abrigo']]]},
 {n:'Abismo Cantante',cor:['#16384a','#205064','#6ad8ff','#102838'],b:[['abissal','Voz Sem Dono',['onda','elo']],['guardamar','Guarda da Última Porta',['foco','cristais']],['hidra','As Três Irmãs',['sopro','bombas','maldicao','abrigo']]]},
 {n:'Cemitério de Sinos',cor:['#3a3648','#4c4860','#c8b0ff','#282436'],b:[['esqueleto','Coro de Ossos',['cristais','areas']],['ceifador','O Sineiro',['marcas','gira']],['serpeosso','Morrigar, o Último Dobre',['onda','bombas','elo','gira']]]},
 {n:'Cidadela do Vento',cor:['#8a90b0','#a4aacb','#fff0b0','#6a7094'],b:[['gaviao','Grifo de Guerra',['sopro','areas']],['estatua','Sentinela Oca',['foco','marcas']],['tita','Aurélio, o Sol Negro',['abrigo','gira','foco','marcas']]]},
 {n:'Geleira Viva',cor:['#7fa8c4','#a0c6de','#e0f8ff','#5a86a4'],b:[['espectro','Nevasca com Dentes',['onda','maldicao']],['boneco','Coração Partido',['cristais','bombas']],['mamute','Tundra, a Primeira Mãe',['abrigo','onda','foco','bombas']]]},
 {n:'Relógio Quebrado',cor:['#4a3c2c','#64523c','#ffb84a','#362a1e'],b:[['orc','Zelador das Horas',['foco','areas']],['corrompido','O Ponteiro',['gira','marcas']],['antigo','Kairos, o Dia que Não Acabou',['gira','abrigo','marcas','elo','bombas']]]},/*raid9*/
 {n:'Mina que Respira',cor:['#3a2a20','#4e3a2c','#ffb04a','#281c14'],b:[['rato','Capataz de Mil Dentes',['areas','bombas']],['golem','Coluna Mestra',['foco','cristais','gira']],['escorpiao','Grisu, o Último Suspiro',['bombas','areas','elo','abrigo']]]},
 {n:'Teatro Vazio',cor:['#4a1c28','#5e2634','#ffd070','#30121a'],b:[['ladrao','O Ponto',['marcas','elo']],['fatuo','Atriz sem Rosto',['cristais','maldicao']],['vaelen','O Diretor',['gira','marcas','foco','abrigo']]]},
 {n:'Jardim de Vidro',cor:['#4a7a8a','#5e94a4','#d0fff4','#34606e'],b:[['cobra','Hera Transparente',['elo','areas']],['estatua','Jardineira Parada',['foco','cristais']],['ent','Estufa, a que Guarda o Calor',['cristais','abrigo','gira','bombas']]]},
 {n:'Navio de Neblina',cor:['#2a3a44','#384c58','#a8d8e8','#1c2830'],b:[['caranguejo','Âncora com Patas',['onda','foco']],['piratam','Tripulação do Nunca',['bombas','marcas']],['capitao','Capitã Bruma',['abrigo','onda','elo','maldicao']]]},
 {n:'Torre dos Espelhos',cor:['#5a5a78','#70708f','#f0e8ff','#44445c'],b:[['boneco','Reflexo Torto',['cristais','elo']],['espectro','Quem Você Quase Foi',['maldicao','marcas']],['tita','A Moldura',['gira','cristais','foco','abrigo']]]},
 {n:'Pântano Suspenso',cor:['#2c4434','#3c5a46','#c8ff8a','#1e3024'],b:[['sapao','Coral das Gordas',['onda','areas']],['croco','Tronco que Pisca',['sopro','foco']],['hidra','Mãe-Lodo',['bombas','maldicao','sopro','abrigo']]]},
 {n:'Coração do Relâmpago',cor:['#2c2c54','#3c3c6e','#fff07a','#1e1e3c'],b:[['nuvem','Rebanho Elétrico',['areas','elo']],['gaviao','Asa que Estala',['sopro','gira']],['dragona','Zura, a Que Chega Antes do Som',['marcas','gira','abrigo','bombas']]]},
 {n:'Biblioteca Afogada',cor:['#24404a','#325660','#ffd9a0','#182c34'],b:[['abissal','Traça das Profundezas',['foco','bombas']],['mumia','O Último Leitor',['maldicao','cristais']],['antigo','Index, o Livro que Lê Você',['marcas','maldicao','gira','elo','abrigo']]]}/*fim9*/];
const tem8=()=>Math.floor((Date.now()/864e5+3)/28);Object.defineProperty(RAID,3,{enumerable:true,configurable:true,get(){const s=tem8(),t=TEMP8[((s%TEMP8.length)+TEMP8.length)%TEMP8.length];return{k:'temp'+s,n:t.n,ar:'raideD',cor:t.cor,b:t.b}}});
const REGS=[{k:'sede',n:'Sede',d:'O chefe se cura quando derruba alguém.'},{k:'chao',n:'Chão quente',d:'Mais áreas no chão.'},{k:'pressa',n:'Pressa',d:'O chefe age 25% mais rápido. O saque vem em dobro.'},{k:'lacos',n:'Laços',d:'As ligações entre heróis aparecem mais.'},{k:'vidro',n:'Vidro',d:'Cristais a mais, com menos vida.'},{k:'seca',n:'Seca',d:'As curas valem 25% menos.'}];
const PECAS=['brasacorona','manoplas','couraca7','passo7','colar7','anel7','laminas7','olho7','cinto7'];
const uni=(p,i=0,t=0)=>({id:p.id,n:p.n||p.nome||'?',cls:CLA[p.cls]?p.cls:'guerreiro',pap:p.pap||'dano',lvl:p.lvl||1,bot:p.bot?1:0,x:0,z:0,a:0,hp:1,t,mt:0,rev:0,cd:rnd(.3,1),cap:6,ca:.5,gd:0,rl:0,cdr:0,am:0,dn:0,cu:0,pr:0,mo:0,ab:0,an:0,g:0,mal:0,wx:0,wz:0});
class Base{
 constructor(ps){this.u=new Map();this.T=0;this.ev=[];this.hz=[];this.hi=1;this.fim=null;ps.forEach((p,i)=>this.u.set(p.id,uni(p,i,p.t||0)))}
 vivosT(t){let n=0;for(const u of this.u.values())if(u.t===t)n++;return n}
 vivos(t){const l=[];for(const u of this.u.values())if(u.hp>0&&(t===undefined||u.t===t))l.push(u);return l}
 diz(k,o={}){this.ev.push([k,o]);if(this.ev.length>40)this.ev.shift()}
 // vem do aparelho: posição, defesa, rolamento. O alcance e o ritmo são conferidos aqui
 poe(id,m){const u=this.u.get(id);if(!u||u.bot)return;const L=this.R;let x=+m.x,z=+m.z;if(isFinite(x)&&isFinite(z)){const d=Math.hypot(x,z);if(d>L){x*=L/d;z*=L/d}const v=Math.hypot(x-u.x,z-u.z),mx=Math.max(3.5,(this.T-(u.tp||0))*13);if(v>mx){x=u.x+(x-u.x)/v*mx;z=u.z+(z-u.z)/v*mx}u.x=x;u.z=z}u.tp=this.T;if(isFinite(+m.a))u.a=+m.a;u.an=m.an?1:0;u.g=m.g?1:0;if(m.gd)u.gd=this.T+.45;if(m.rl&&this.T>u.cdr){u.rl=this.T+.55;u.cdr=this.T+1.5}u.on=this.T}
 orc(u,q,teto,rit){u.cap=Math.min(teto,u.cap+(this.T-(u.cT||0))*rit);u.cT=this.T;const v=Math.min(u.cap,q);u.cap-=v;return v}
 cura(u,q,al){if(!(q>0)||u.hp<=0)return 0;u.ca=Math.min(.9,u.ca+(this.T-(u.kT||0))*(u.pap==='cura'?.11:.035));u.kT=this.T;q=Math.min(q,u.ca)*(this.seca||1);u.ca-=q;let s=0;const l=al?this.vivos(u.t).filter(o=>o===u||di(o,u)<11):[u];for(const o of l){const f=o===u?1:u.pap==='cura'?.8:.35,v=Math.min(1-o.hp,q*f);o.hp+=v;s+=v;if(o.mal&&u.pap==='cura')o.mal=0}u.cu+=s;return s}
 anda(u,x,z,v,dt){const dx=x-u.x,dz=z-u.z,d=Math.hypot(dx,dz);if(d<.25){u.an=0;return true}const p=Math.min(d,v*dt);u.x+=dx/d*p;u.z+=dz/d*p;u.a=Math.atan2(dx,dz);u.an=1;return d<.5}
 dentro(h,u){const dx=u.x-h.x,dz=u.z-h.z,d=Math.hypot(dx,dz);if(h.tp==='c')return d<h.r;if(h.tp==='anel')return d>h.r2&&d<h.r;const s=Math.sin(h.a),c=Math.cos(h.a),l=dx*s+dz*c,w=dx*c-dz*s;return h.tp==='linha'?l>-.3&&l<h.r&&Math.abs(w)<h.w:d<h.r&&Math.abs(Math.atan2(w,l))<h.w}
 perigo(o){const h={id:this.hi++,r2:0,w:.6,a:0,cor:'#ff5a3a',...o,t0:o.t};this.hz.push(h);this.diz('hz',{i:h.id,tp:h.tp,x:r2(h.x),z:r2(h.z),r:h.r,r2:h.r2,w:h.w,a:r2(h.a),t:h.t,cor:h.cor});return h}
 foge(u){const ab=this.hz.find(h=>h.f==='Tempestade'&&h.t<3.9);if(ab&&Math.hypot(u.x-ab.x,u.z-ab.z)>2.6)return{x:ab.x,z:ab.z};const l=this.hz.filter(h=>h.t<1.5&&!h.mk&&this.dentro(h,u));if(!l.length)return null;for(let i=0;i<14;i++){const a=i*.45+u.x,q=1.6+i%4*1.1,p={x:u.x+Math.sin(a)*q,z:u.z+Math.cos(a)*q};if(Math.hypot(p.x,p.z)<this.R&&!l.some(h=>this.dentro(h,p)))return p}return null}
 est(){const u=[];for(const o of this.u.values())u.push([o.id,r2(o.x),r2(o.z),r2(o.a),Math.round(o.hp*1000)/1000,(o.an?1:0)|(o.g?2:0)|(o.gd>this.T?4:0)|(o.mal?8:0)|(o.bot?16:0),o.hp<=0?Math.ceil(o.mt):0]);const e=this.ev;this.ev=[];return{T:r2(this.T),u,ev:e}}
 medidor(){return[...this.u.values()].map(o=>({id:o.id,n:o.n,cls:o.cls,pap:o.pap,t:o.t,bot:o.bot,dn:Math.round(o.dn),cu:Math.round(o.cu*100),pr:Math.round(o.pr*100),mo:o.mo,ab:o.ab})).sort((a,b)=>b.dn-a.dn)}
}
// ---------- raide ----------
class Raide extends Base{
 constructor(o){super(o.ps);this.k='raide';this.o=o;this.rd=RAID[o.r|0];this.reg=REGS[(o.reg|0)%REGS.length];this.dif=o.dif|0;this.R=17;this.i=o.i|0;this.tent=0;this.seca=this.reg.k==='seca'?.75:1;this.comeca()}
 comeca(){const n=this.u.size,d=this.dif;let s=0;for(const u of this.u.values()){s+=(u.bot?1.55:2.5)*(u.pap==='dano'?1:.75);u.hp=1;u.mt=0;u.rev=0;u.mal=0;u.am=0;const a=[...this.u.keys()].indexOf(u.id)/n*2.4-1.2;u.x=Math.sin(a)*8;u.z=8+Math.cos(a)*2}
  const[mk,nm,mc]=this.rd.b[this.i];this.b={k:mk,n:nm,mc,x:0,z:-4,a:0,max:s*(52+this.i*14)*(1+d*.45),al:null,cd:2,mc_:9,st:0,cj:0,esc:0,f:0,uc:-1};this.b.hp=this.b.max;this.ad=[];this.elo=null;this.bom=null;this.hz=[];this.espera=3.5;this.t0=this.T;this.pul=13;this.fase='luta';this.diz('chefe',{k:mk,n:nm,i:this.i,q:this.rd.b.length})}
 bate(id,al,q){const u=this.u.get(id),b=this.b;if(!u||u.hp<=0||this.fase!=='luta'||this.espera>0||!(q>0))return;q=this.orc(u,q,16,5.4)*CLA[u.cls][0]*(1+Math.min(.45,u.lvl/220));if(!(q>0))return;if(al!=='b'){const a=this.ad.find(x=>x.id===al);if(!a||a.hp<=0||di(a,u)>12)return;a.hp-=q;u.dn+=q;if(a.hp<=0){this.diz('cri',{i:a.id,x:r2(a.x),z:r2(a.z),n:u.n});u.ab++}return}
  if(di(b,u)>13)return;const f=b.st>0?1.5:1,s=this.ad.some(a=>a.hp>0)?.25:1;q*=f*s;b.hp-=q;u.dn+=q;u.am+=q*(u.pap==='tanque'?4.5:1)}
 fere(u,d,fonte,tq){if(u.hp<=0||u.rl>this.T)return u.rl>this.T&&this.diz('esq',{i:u.id}),0;let f=CLA[u.cls][1]*(u.pap==='tanque'?.55:1)*(1+this.dif*.22);if(u.gd>this.T){u.pr+=d*f*.65;f*=.35}d*=f;u.hp-=d;this.diz('dor',{i:u.id,d:r2(d)});if(u.hp<=0){u.hp=0;u.mo++;u.mt=u.rev<2?14:999;u.rev++;u.mal=0;this.diz('caiu',{i:u.id,n:u.n,f:fonte});if(this.reg.k==='sede')this.b.hp=Math.min(this.b.max,this.b.hp+this.b.max*.03)}return d}
 mec(k){const b=this.b,v=this.vivos(),n=v.length,mais=this.reg.k,sh=v.slice().sort(()=>R()-.5);if(!n)return;
  if(k==='areas'){const q=Math.min(8,2+Math.ceil(n*.6))+(mais==='chao'?3:0);for(let i=0;i<q;i++){const u=sh[i%n],s=i<n?0:3;this.perigo({tp:'c',x:clamp(u.x+rnd(-s,s),-15,15),z:clamp(u.z+rnd(-s,s),-15,15),r:2.3,t:1.9+i*.1,d:.34,f:'Chuva de fogo'})}this.diz('msg',{m:'Saia dos círculos!'})}
  else if(k==='onda'){this.perigo({tp:'anel',x:b.x,z:b.z,r2:4,r:20,t:2.6,d:.42,f:'Onda'});this.diz('msg',{m:'Cole no chefe!'})}
  else if(k==='sopro'){const u=this.u.get(b.al)||sh[0];b.a=Math.atan2(u.x-b.x,u.z-b.z);this.perigo({tp:'cone',x:b.x,z:b.z,a:b.a,w:.62,r:14,t:2.1,d:.5,f:'Sopro'});this.diz('msg',{m:'Saia da frente do chefe!'})}
  else if(k==='marcas'){const q=clamp(Math.ceil(n*.4),1,5),a0=R()*6.28;for(let i=0;i<q;i++){const a=a0+i*6.283/q,h=this.perigo({tp:'c',x:Math.sin(a)*8,z:Math.cos(a)*8,r:2.1,t:6,d:0,cor:'#5ac8ff'});h.mk=1;h.dono=sh[i%n].id;this.diz('fun',{i:h.dono,m:'Você segura uma marca azul!',x:r2(h.x),z:r2(h.z)})}this.diz('msg',{m:'Uma pessoa em cada marca azul'})}
  else if(k==='elo'&&n>1){this.elo={a:sh[0].id,b:sh[1].id,t:5.5};this.diz('fun',{i:sh[0].id,m:`Afaste-se de ${sh[1].n}!`});this.diz('fun',{i:sh[1].id,m:`Afaste-se de ${sh[0].n}!`});this.diz('elo',{a:sh[0].id,b:sh[1].id,t:5.5})}
  else if(k==='cristais'){const q=(n>9?4:n>4?3:2)+(mais==='vidro'?2:0),a0=R()*6;for(let i=0;i<q;i++){const a=a0+i*6.283/q;this.ad.push({id:'a'+this.hi++,x:Math.sin(a)*10.5,z:Math.cos(a)*10.5,hp:(n*4.4+6)*(mais==='vidro'?.6:1)*(1+this.dif*.3),max:(n*4.4+6)*(mais==='vidro'?.6:1)*(1+this.dif*.3)})}this.diz('msg',{m:'O chefe está protegido: quebrem os cristais!'})}
  else if(k==='foco'){const u=this.u.get(b.al)||sh[0];this.foco={i:u.id,t:2.6};this.diz('fun',{i:u.id,m:'Golpe pesado em você: defenda!'});this.diz('foco',{i:u.id,t:2.6})}
  else if(k==='bombas'){const q=n>7?3:n>3?2:1;for(let i=0;i<q;i++){const u=sh[i];(this.bom=this.bom||[]).push({i:u.id,t:3.2});this.diz('fun',{i:u.id,m:'Uma bomba vai cair em você! Corra para longe do grupo.'})}this.diz('msg',{m:'Longe de quem tem a bomba!'})}
  else if(k==='gira'){const a0=R()*6.28,s=R()<.5?1:-1;for(let i=0;i<9;i++)for(const o of[0,3.1416])this.perigo({tp:'linha',x:b.x,z:b.z,a:a0+o+i*.35*s,w:1.05,r:22,t:1.7+i*.46,d:.3,f:'Feixe',cor:'#ffb04a'});this.diz('msg',{m:'Gire junto com os feixes!'})}
  else if(k==='abrigo'){const a=R()*6.28,q=rnd(4,10);this.perigo({tp:'anel',x:Math.sin(a)*q,z:Math.cos(a)*q,r2:3.7,r:44,t:4.2,d:.55,f:'Tempestade',cor:'#ff6a8a'});this.diz('msg',{m:'Corram para o círculo seguro!'})}
  else if(k==='maldicao'){const u=sh.find(x=>x.pap!=='cura')||sh[0];u.mal=1;u.malT=0;this.diz('fun',{i:u.id,m:'Amaldiçoado! Corra até quem cura.'});for(const h of v)if(h.pap==='cura')this.diz('fun',{i:h.id,m:`Cure ${u.n}!`})}
 }
 tick(dt){this.T+=dt;const b=this.b;if(this.fase!=='luta')return;if(this.espera>0){this.espera-=dt;return}const vel=this.reg.k==='pressa'?1.25:1;
  for(const u of this.u.values()){if(u.hp<=0){if(u.mt<900&&(u.mt-=dt)<=0){u.hp=.5;u.mt=0;this.diz('volta',{i:u.id})}continue}if(!u.bot&&this.T-(u.on||this.T)>12){u.hp=Math.max(.05,u.hp)}if(u.mal){u.malT+=dt;u.hp-=.045*dt*(1+this.dif*.2);if(this.vivos().some(o=>o!==u&&o.pap==='cura'&&di(o,u)<3.2)&&(u.malC=(u.malC||0)+dt)>1){u.mal=0;u.malC=0;this.diz('limpo',{i:u.id})}if(u.malT>14)u.mal=0;if(u.hp<=0){u.hp=.01;this.fere(u,1,'Maldição')}}}
  const v=this.vivos();if(!v.length){this.fase='fim';this.tent++;this.diz('derrota',{t:this.tent});this.fim={v:0};return}
  // chefe: vai em quem mais ameaça
  let al=v[0];for(const u of v){u.am*=1-.03*dt;if(u.am+(u.pap==='tanque'?3:0)>al.am+(al.pap==='tanque'?3:0))al=u}b.al=al.id;if(b.st>0)b.st-=dt;else{const d=di(b,al);if(!this.foco||1){if(d>2.6){const p=Math.min(d-2.4,3.1*vel*dt);b.x+=(al.x-b.x)/d*p;b.z+=(al.z-b.z)/d*p;b.an=1}else b.an=0;b.a=Math.atan2(al.x-b.x,al.z-b.z)}if((b.cd-=dt*vel)<=0&&d<3.6){b.cd=1.7;b.g=.4;this.fere(al,.105,'Golpe do chefe')}}
  if(b.g>0)b.g-=dt;if((this.pul-=dt)<=0){this.pul=15;for(const u of v)this.fere(u,.11,'Pulso');this.diz('pulso')}
  if(this.foco&&(this.foco.t-=dt)<=0){const u=this.u.get(this.foco.i);this.foco=null;if(u&&u.hp>0){this.diz('pou',{x:r2(u.x),z:r2(u.z)});this.fere(u,u.pap==='tanque'?.85:.8,'Golpe pesado')}}
  if(this.bom)for(const q of this.bom.slice())if((q.t-=dt)<=0){this.bom.splice(this.bom.indexOf(q),1);const u=this.u.get(q.i);if(u&&u.hp>0)this.perigo({tp:'c',x:u.x,z:u.z,r:4.4,t:1.15,d:.4,f:'Bomba',cor:'#ffd24a'})}
  if(this.elo&&(this.elo.t-=dt)<=0){const p=this.u.get(this.elo.a),q=this.u.get(this.elo.b);this.elo=null;if(p&&q&&p.hp>0&&q.hp>0&&di(p,q)<7){this.fere(p,.45,'Laço');this.fere(q,.45,'Laço')}else this.diz('bom',{m:'Laço desfeito'})}
  for(const h of this.hz.slice()){h.t-=dt;if(h.t>0)continue;this.hz.splice(this.hz.indexOf(h),1);if(h.mk){const u=v.find(u=>this.dentro(h,u));if(u){u.ab++;this.fere(u,.12,'Marca')}else{this.diz('falha',{x:r2(h.x),z:r2(h.z)});for(const u of v)this.fere(u,.24,'Marca vazia')}}else for(const u of v)if(this.dentro(h,u))this.fere(u,h.d,h.f)}
  this.ad=this.ad.filter(a=>a.hp>0);const fr=b.hp/b.max,f=fr<.3?2:fr<.65?1:0;if(f>b.f){b.f=f;b.st=5;this.diz('fase',{f})}
  if((b.mc_-=dt*vel)<=0&&b.st<=0&&!this.ad.length){let i=R()*b.mc.length|0;if(i===b.uc)i=(i+1)%b.mc.length;b.uc=i;let k=b.mc[i];if(this.reg.k==='lacos'&&R()<.35)k='elo';this.mec(k);b.mc_=(k==='marcas'?13:11.5)-b.f*1.8}
  if(this.T-this.t0>270&&!b.furia){b.furia=1;this.diz('msg',{m:'O chefe enlouqueceu!'})}if(b.furia)for(const u of v)u.hp-=.035*dt;
  for(const u of v)if(u.bot)this.bot(u,dt,v);
  if(b.hp<=0){b.hp=0;this.fase='saque';this.hz=[];this.ad=[];this.elo=null;this.foco=null;this.diz('vitoria',{i:this.i,n:b.n,t:Math.round(this.T-this.t0)});this.fim={v:1,ult:this.i>=this.rd.b.length-1}}}
 bot(u,dt,v){const b=this.b,al=this.ad.filter(a=>a.hp>0).sort((x,y)=>di(x,u)-di(y,u))[0],f=this.foge(u),alc=CLA[u.cls][2];u.g=0;
  if(f){this.anda(u,f.x,f.z,6,dt);return}
  if(this.elo&&(this.elo.a===u.id||this.elo.b===u.id)){const o=this.u.get(this.elo.a===u.id?this.elo.b:this.elo.a);if(o&&di(o,u)<8.5){const d=di(o,u)||1;this.anda(u,clamp(u.x+(u.x-o.x)/d*5,-15,15),clamp(u.z+(u.z-o.z)/d*5,-15,15),5.6,dt);return}}
  const mk=this.hz.find(h=>h.mk&&h.t<4.6&&(h.bt===u.id||!h.bt&&!v.some(o=>this.dentro(h,o))));if(mk&&!v.some(o=>o!==u&&!o.bot&&this.dentro(mk,o))){mk.bt=u.id;this.anda(u,mk.x,mk.z,6,dt);return}
  if(u.mal){const h=v.find(o=>o!==u&&o.pap==='cura');if(h&&di(h,u)>2.4){this.anda(u,h.x,h.z,5.6,dt);return}}
  if(this.foco&&this.foco.i===u.id&&this.foco.t<.5)u.gd=this.T+.4;
  const m=u.pap==='cura'?v.find(o=>o.mal):null;if(m&&di(m,u)>2.4){this.anda(u,m.x,m.z,5.6,dt);return}
  const t=al&&u.pap!=='tanque'?al:b,d=di(t,u);if(d>alc*.85){this.anda(u,t.x,t.z,5,dt);return}u.an=0;u.a=Math.atan2(t.x-u.x,t.z-u.z);
  if(u.pap==='cura'){const h=v.filter(o=>o.hp<.86).sort((x,y)=>x.hp-y.hp)[0];if(h&&(u.cdh=(u.cdh||0)-dt)<=0){u.cdh=1.1;const q=Math.min(1-h.hp,.12*this.seca);h.hp+=q;u.cu+=q;u.g=1;this.diz('luz',{i:h.id})}}
  if((u.cd-=dt)<=0){u.cd=1;u.g=1;const q=(u.pap==='dano'?1.75:1.05)*rnd(.85,1.15);u.cap=6;this.bate(u.id,t===b?'b':t.id,q/(CLA[u.cls][0]*(1+Math.min(.45,u.lvl/220))))}}
 est(){const e=super.est(),b=this.b;return{...e,k:'raide',b:[r2(b.x),r2(b.z),r2(b.a),Math.round(b.hp/b.max*1e4)/1e4,b.al,(b.an?1:0)|(b.g>0?2:0)|(b.st>0?4:0)|(b.furia?8:0)],ad:this.ad.map(a=>[a.id,r2(a.x),r2(a.z),Math.round(a.hp/a.max*1000)/1000]),i:this.i,es:r2(this.espera),fs:this.fase}}
 ini(){return{k:'raide',r:this.o.r|0,ar:this.rd.ar,reg:REGS.indexOf(this.reg),dif:this.dif,R:this.R,i:this.i,q:this.rd.b.length,b:[this.b.k,this.b.n]}}
 prox(){this.i++;this.fim=null;this.comeca()}
 dnv(){this.fim=null;this.comeca()}
}
// ---------- campo de batalha, castelo e duelo do torneio ----------
class Campo extends Base{
 constructor(o){super(o.ps);this.k='campo';this.m=o.m||'campo';this.o=o;this.R=this.m==='duelo'?11:21;this.p=[0,0];this.dur=this.m==='duelo'?75:this.m==='castelo'?300:270;this.espera=5;this.gr=Math.max(this.vivosT(0),this.vivosT(1));this.meta=this.gr>5?400:200;
  this.bd=this.m==='campo'?[[-13,0],[0,0],[13,0],...(this.gr>5?[[-9,10],[9,-10]]:[])].map(([x,z])=>({x,z,d:-1,v:0})):this.m==='castelo'?[{x:0,z:-14,d:1,v:0}]:[];this.por=this.m==='castelo'?{x:0,z:-3,hp:1,max:this.vivos(0).length*16+10}:null;for(const u of this.u.values())this.nasce(u)}
 nasce(u){const s=u.t?-1:1;u.hp=1;u.mt=0;const z=this.m==='duelo'?5:this.m==='castelo'?u.t?-10:17:17;u.x=this.m==='duelo'?0:rnd(-5,5);u.z=s*z*(this.m==='castelo'?1:1);if(this.m==='castelo'&&u.t)u.z=-18+rnd(0,2);u.tp=this.T-9;u.a=s>0?Math.PI:0;u.rl=this.T+1.5;this.diz('volta',{i:u.id,x:r2(u.x),z:r2(u.z)})}
 bate(id,al,q){const u=this.u.get(id);if(!u||u.hp<=0||this.espera>0||this.fim||!(q>0))return;q=this.orc(u,q,9,4.6)*CLA[u.cls][0];if(al==='p'){const p=this.por;if(!p||p.hp<=0||u.t||di(p,u)>12.5)return;p.hp-=q/p.max;u.dn+=q;if(p.hp<=0){p.hp=0;this.diz('msg',{m:'O portão caiu! Tomem o trono!'});this.diz('porta')}return}
  const o=this.u.get(al);if(!o||o.hp<=0||o.t===u.t||di(o,u)>13)return;if(o.rl>this.T)return this.diz('esq',{i:o.id});let d=q*.047*CLA[o.cls][1]*(o.pap==='tanque'?.7:1);if(o.gd>this.T){o.pr+=d*.6;d*=.4;if(R()<.2)this.diz('esq',{i:o.id})}o.hp-=d;u.dn+=q;o.ul=u.id;this.diz('gol',{d:u.id,p:o.id,f:r2(d)});if(o.hp<=0){o.hp=0;o.mo++;o.mt=this.m==='duelo'?99:this.m==='castelo'?(o.t?8:5):7;u.ab++;this.p[u.t]+=this.m==='campo'?4:0;this.diz('caiu',{i:o.id,n:o.n,f:u.n,q:u.id})}}
 tick(dt){if(this.fim)return;this.T+=dt;if(this.espera>0){this.espera-=dt;for(const u of this.u.values())u.rl=this.T+.3;return}for(const u of this.u.values()){if(u.hp<=0){if((u.mt-=dt)<=0)this.nasce(u);continue}if(!this.vivos(1-u.t).some(o=>di(o,u)<9))u.hp=Math.min(1,u.hp+.03*dt)}
  for(const f of this.bd){if(this.por&&this.por.hp>0)break;const q=[0,0];for(const u of this.vivos())if(di(u,f)<3.4)q[u.t]++;const s=this.m==='castelo'?.1:.2;if(q[0]!==q[1]){const t=q[0]>q[1]?0:1;if(this.m==='castelo'){f.v=clamp(f.v+(t?-1:1)*s*Math.min(3,Math.abs(q[0]-q[1]))*dt*(t?.35:.9),0,1);if(f.v>=1)return this.acaba(0)}else if(f.d!==t){f.c=t;f.v+=s*Math.min(3,Math.abs(q[0]-q[1]))*dt;if(f.v>=1){f.v=0;f.d=t;this.p[t]+=5;for(const u of this.vivos(t))if(di(u,f)<3.4)u.ab++;this.diz('band',{t,i:this.bd.indexOf(f)})}}else f.v=Math.max(0,f.v-s*dt)}else if(f.d>=0||!q[0])f.v=Math.max(0,f.v-(this.m==='castelo'?0:.1)*dt)}
  if(this.m==='campo'){for(const f of this.bd)if(f.d>=0)this.p[f.d]+=dt*.62;if(this.p[0]>=this.meta||this.p[1]>=this.meta)return this.acaba(this.p[0]>this.p[1]?0:1)}
  if(this.m==='duelo'){const a=this.vivos(0).length,b=this.vivos(1).length;if(!a||!b)return this.acaba(a?0:1)}
  for(const u of this.u.values())if(u.bot&&u.hp>0)this.bot(u,dt);
  if(this.T>this.dur){const s=t=>this.m==='duelo'?this.vivos(t).reduce((a,u)=>a+u.hp,0):this.p[t];this.acaba(this.m==='castelo'?1:s(0)===s(1)?2:s(0)>s(1)?0:1)}}
 bot(u,dt){const in_=this.vivos(1-u.t).sort((a,b)=>di(a,u)-di(b,u)),e=in_[0],alc=CLA[u.cls][2];u.g=0;let g=null;if(this.m==='campo'){const l=this.bd.filter(f=>f.d!==u.t).sort((a,b)=>di(a,u)-di(b,u)+((u.n.charCodeAt(0)+this.bd.indexOf(a))%3-(u.n.charCodeAt(0)+this.bd.indexOf(b))%3)*5);g=l[0]||this.bd[u.n.length%3]}else if(this.m==='castelo')g=this.por&&this.por.hp>0?u.t?{x:u.n.length%5*2-4,z:-7}:this.por:this.bd[0];
  if(e&&di(e,u)<(g?8:99)){const d=di(e,u);if(d>alc*.8)this.anda(u,e.x,e.z,4.9,dt);else{u.an=0;u.a=Math.atan2(e.x-u.x,e.z-u.z);if((u.lt=(u.lt||0)-dt)<0){u.lt=rnd(.8,2);u.ld=R()<.5?-1:1}const a=u.a+1.57*u.ld;u.x+=Math.sin(a)*1.7*dt;u.z+=Math.cos(a)*1.7*dt;const L=Math.hypot(u.x,u.z);if(L>this.R){u.x*=this.R/L;u.z*=this.R/L}}if(d<alc+.4&&(u.cd-=dt)<=0){u.cd=1;u.g=1;u.cap=6;this.bate(u.id,e.id,rnd(1,2.1))}if(u.hp<.35&&this.T>u.cdr&&R()<dt){u.rl=this.T+.5;u.cdr=this.T+4}if(u.hp<.5&&(u.cdh=(u.cdh||0)-dt)<0){u.cdh=14;u.hp=Math.min(1,u.hp+(u.pap==='cura'?.3:.18))}return}
  if(g===this.por&&g){if(di(g,u)>alc*.8)this.anda(u,g.x,g.z+2,4.9,dt);else{u.an=0;if((u.cd-=dt)<=0){u.cd=1;u.g=1;u.cap=6;this.bate(u.id,'p',1.5)}}return}
  if(g&&di(g,u)>1.6+u.n.length%3*.5)this.anda(u,g.x,g.z,5,dt);else u.an=0}
 acaba(v){if(this.fim)return;this.fim={v,p:this.p.map(Math.round)};this.diz('fimc',{v})}
 est(){const e=super.est();return{...e,k:'campo',m:this.m,p:this.p.map(v=>Math.round(v)),bd:this.bd.map(f=>[f.d,r2(f.v),f.c===undefined?-1:f.c]),po:this.por?r2(this.por.hp):null,es:r2(this.espera),rs:Math.max(0,Math.round(this.dur-this.T))}}
 ini(){return{k:'campo',m:this.m,ar:this.m==='castelo'?'campoB':this.m==='duelo'?'campoC':'campoA',R:this.R,bd:this.bd.map(f=>[f.x,f.z]),dur:this.dur,meta:this.meta}}
}
R_.Motor7={Raide,Campo,RAID,REGS,PECAS,CLA};if(typeof module!=='undefined'&&module.exports)module.exports=R_.Motor7;
})(typeof window!=='undefined'?window:globalThis);
