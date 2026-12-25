// Modo online: conversa com o servidor que roda no PC. Na versão solo, Rede.on fica falso e nada disto age.
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const PRE_CM=l=>l.v?{chave:2,runa:1,po:60+(l.pos===1?60:0),item:3}:{chave:1,po:20};
const limpaEnd=h=>String(h).trim().replace(/^\w+:\/\//,'').replace(/\/.*$/,'').slice(0,120);
const Rede={festaOn(){return!!(this.festa&&this.festa.ok)},on:!!window.ONLINE,ok:false,id:null,nome:'',ws:null,gente:[],pos:new Map(),chat:[],lidas:0,rk:null,cm:{k:null,prox:0},dano:0,tP:0,tS:0,tE:0,tD:0,ec:'',balao:new Map(),iniciou:false,parou:false,
 manda(o){if(this.ok&&this.ws.readyState===1)this.ws.send(JSON.stringify(o))},
 mem(k,v){try{if(v===undefined)return localStorage.getItem('vale-'+k);v===null?localStorage.removeItem('vale-'+k):localStorage.setItem('vale-'+k,v)}catch(e){return null}},
 end(){const h=this.srv||location.host;return(location.protocol==='https:'||/trycloudflare|ngrok|\.com|\.app|\.dev|\.net/.test(h)?'wss://':'ws://')+h+'/ws'},
 // página fora do servidor (GitHub): o endereço vem do link (?s=...) ou do arquivo servidor.json
 async acha(){if(!window.PAGINA)return;const q=new URLSearchParams(location.search).get('s');let h=q;if(!h)try{h=(await(await fetch('servidor.json?'+Date.now(),{cache:'no-store'})).json()).s}catch(e){}this.srv=limpaEnd(h||this.mem('srv')||'')},
 async inicia(){await this.acha();if(window.PAGINA&&!this.srv)return this.porta('O servidor está fechado agora. Você pode jogar solo.');const id=this.mem('id'),tk=this.mem('token');if(id&&tk)this.liga({id,token:tk});else this.porta()},
 liga(cr){this.cr=cr;const w=this.ws=new WebSocket(this.end());w.onopen=()=>w.send(JSON.stringify({t:'entra',...cr}));w.onmessage=e=>{if(w!==this.ws)return;let m;try{m=JSON.parse(e.data)}catch(_){return}const f=this['r_'+m.t];f&&f.call(this,m)};
  w.onclose=()=>{if(w!==this.ws)return;const era=this.ok;this.ok=false;this.gente=[];this.pos.clear();if(this.parou)return;if(!this.iniciou&&!this.cr.token){this.erro('Não consegui falar com o servidor.');return}if(!this.iniciou)$('carga')&&($('carga').textContent='O servidor está fechado. Tentando de novo…');else if(era)aviso('Sem servidor. Seu progresso continua guardado aqui.','portal');clearTimeout(this.rt);this.rt=setTimeout(async()=>{await this.acha();this.liga({id:this.id||cr.id,token:this.mem('token')})},4000)}},
 // ---------- porta de entrada ----------
 porta(m=''){const n=this.nova,v=k=>{const e=$(k);return e?esc(e.value):''},a=[v('rn'),v('rc')];$('modal').style.background='linear-gradient(rgba(14,10,10,.5),rgba(14,10,10,.96))';$('modal').innerHTML=`<form class="cx porta" id="rf"><h2>Vale das Cinzas</h2><div class="abas"><button type="button" id="ra" class="${n?'':'on'}">Entrar</button><button type="button" id="rb1" class="${n?'on':''}">Criar conta</button></div><label>Nome<input id="rn" value="${a[0]}" maxlength="14" autocomplete="username" autocapitalize="off" required></label><label>Senha<input id="rs" type="password" maxlength="100" autocomplete="${n?'new-password':'current-password'}" required></label>${n?`<label>Código do servidor<input id="rc" value="${a[1]}" maxlength="20" autocapitalize="characters" required></label><label>Progresso da versão solo (opcional)<textarea id="ri" rows="2" placeholder="Cole aqui o texto copiado em Ajustes"></textarea></label>`:''}<p id="re" role="alert">${esc(m)}</p><button class="bt w">${n?'Criar e jogar':'Entrar'}</button>${n?'':'<button type="button" class="lk7b" id="resq">Esqueci a senha</button>'}${window.PAGINA?'<button type="button" class="bt s w" id="rsolo" style="margin-top:8px">Jogar solo, sem internet</button>':''}</form>`;if($('rsolo'))$('rsolo').onclick=()=>{this.on=false;$('modal').style.background='';boot(null)};
  if($('resq'))$('resq').onclick=()=>this.portaR();$('ra').onclick=()=>{this.nova=false;this.porta()};$('rb1').onclick=()=>{this.nova=true;this.porta()};
  $('rf').onsubmit=async e=>{e.preventDefault();const c={nome:$('rn').value.trim(),senha:$('rs').value};if(this.nova){c.nova=1;c.codigo=$('rc').value.trim();const t=$('ri').value.trim();if(t){try{c.save=deCodigo(t)}catch(x){return this.erro('Esse progresso não está completo. Copie de novo.')}}}this.erro('Entrando…');if(window.PAGINA){await this.acha();if(!this.srv)return this.erro('O servidor está fechado agora.')}this.liga(c)}},
 erro(m){if($('re'))$('re').textContent=m;else this.porta(m)},
 r_erro(m){if(this.cr.token){this.mem('token',null);if(this.iniciou){this.parou=true;location.reload();return}const w=this.ws;this.ws=null;w.close();this.porta(m.m);return}const w=this.ws;this.ws=null;w.close();this.erro(m.m)},
 r_ok(m){this.ok=true;this.id=m.id;this.nome=m.nome;this.mem('id',m.id);this.mem('token',m.token);difHora=m.hora-Date.now();this.chat=m.chat;if(!this.iniciou)this.lidas=m.chat.length;this.r_cm(m.cm);
  if(!this.iniciou){this.iniciou=true;Salvo.k='vale-online-'+m.id;if(m.forca)try{localStorage.removeItem(Salvo.k)}catch(e){}boot(m.save||novo());$('rbt').hidden=false}
  else if(m.save&&m.save.ts>S.ts+6e4)carrega(m.save);else Salvo.sujo=true;this.ec='';this.fala()},
 r_fora(m){this.parou=true;Telas.modal(`<div class="cx"><h2>Desconectado</h2><p>${esc(m.m)}</p><button class="bt w" onclick="location.reload()">Entrar aqui</button></div>`);window.PARADO=true},
 r_aviso(m){aviso(m.m)},
 r_gente(m){const n=this.bonus();this.gente=m.l;if(S&&S.cls&&n!==this.bonus())calc();this.fala()},
 r_gmu(m){for(const p of m.l){const i=this.gente.findIndex(q=>q.id===p.id);i<0?this.gente.push(p):this.gente[i]=p}this.r_gente({l:this.gente})},
 r_sai(m){this.pos.delete(m.id);this.gente=this.gente.filter(p=>p.id!==m.id);this.fala()},
 r_pos(m){const t=performance.now();for(const p of m.l)if(p[0]!==this.id)this.pos.set(p[0],{s:m.s,t,x:p[1],z:p[2],a:p[3],an:p[4],g:p[5],mt:p[6],hp:p[7],m:p[8]})},
 r_chat(m){this.chat.push(m);if(this.chat.length>80){this.chat.shift();this.lidas=Math.max(0,this.lidas-1)}if(m.id)this.balao.set(m.id,{m:m.m,t:performance.now()});if(!$('chat').hidden)this.lidas=this.chat.length;this.pintaChat();this.fala();const d=document.createElement('div');d.textContent=(m.s?'':m.n+': ')+m.m;if(m.s)d.className='s';$('falas').append(d);while($('falas').children.length>3)$('falas').firstChild.remove();setTimeout(()=>d.remove(),9000)},
 r_rank(m){this.rk=m.l;Telas.folha()},
 r_premio(m){for(const l of m.l){premia(PRE_CM(l));som('nivel');const h=`<div class="cx"><h2>${l.v?BICHOS[l.k].n+' caiu!':'O chefe foi embora'}</h2><p>${l.v?`Você ficou em ${l.pos}º de ${l.n} e causou ${l.pc}% do dano.`:'Faltou pouco. Este é o prêmio por ajudar.'}</p>${premio(PRE_CM(l)).replace('custo"','custo" style="justify-content:center"')}<button class="bt w" data-a="ok">Receber</button></div>`;setTimeout(()=>Telas.modal(h),700)}},
 r_cm(m){const tinha=this.cm.k;this.cm=m;if(masm&&masm.mundial){if(!m.k||m.k!==masm.k)saiMundial();else if(chefao&&chefao.mundial)chefao.hp=Math.max(1,chefao.max*m.f)}else if(m.k&&!tinha&&this.iniciou)som('carga');this.fala();if(Telas.aba==='online')Telas.folha()},
 // ---------- fazenda ----------
 acaoF(o){const m=cresF(o.p)>=1?'roubo':'agua';this.manda({t:'fzA',id:vsF.id,o:o.i,ini:o.p.ini,a:m})},
 r_fzV(m){if(!m.f){aviso('Essa fazenda ainda não abriu','faz');return}vsF={id:m.id,nome:m.nome,f:m.f};mapF=null;if(Telas.aba)Telas.fecha();if(Mundo.vista!=='fazenda')Mundo.poeVista('fazenda');else Faz3.entra();Faz3.centro();Telas.hud()},
 r_fzR(m){if(m.m)aviso(m.m,'faz');if(!m.ok)return;if(m.a==='roubo'){poeF(m.k,1);som('moeda')}else{S.fz.m+=6+S.fz.nv;xpF(3);som2('agua')}if(vsF){const o=vsF.f.o.find(q=>q.i===m.o);if(o&&o.p){if(m.a==='roubo')o.p.rb=(o.p.rb||0)+1;else o.p.w=2;Faz3.suja();const[x,z]=Faz3.pos(o);Mundo.int.texto(x,1.5,z,m.a==='roubo'?'+1 '+nomeF(m.k).toLowerCase():'+'+(6+S.fz.nv)+' moedas','#ffd24a')}}},
 r_fzPr(m){if(!m.ok&&this.pend)poeF(this.pend.k,this.pend.q);this.pend=null;aviso(m.m,'famg')},
 r_fze(m){for(const e of m.l)eventoF(e)},r_mk(m){this.mk=m.l;if(Telas.aba==='fza')Telas.folha()},r_mkOk(m){S.fz.m-=m.p;poeF(m.k,m.q);som('moeda');aviso(`Comprou ${m.q} ${nomeF(m.k)}`,'fven');salva()},
 r_fe(m){this.festa={ok:m.ok,eu:m.eu,t:m.T,m:m.M};if(Telas.aba==='fza')Telas.folha()},
 // ---------- estado ----------
 sala(){return masm?masm.cap7?masm.sl7||'cap':masm.mundial?'cm':'x'+this.id:S.zona+(S.sombra?'*':'')},
 bonus(){return this.on?Math.min(4,this.gente.filter(p=>p.id!==this.id&&p.zona===S.zona).length)*5:0},
 perto(){const t=performance.now(),s=this.sala(),l=[];for(const p of this.gente){const q=this.pos.get(p.id);if(p.id!==this.id&&q&&q.s===s&&t-q.t<4000)l.push([p,q])}return l},
 tick(dt){if(!this.ok||!S||!S.cls)return;this.tP+=dt;this.tS+=dt;this.tE+=dt;this.tD+=dt;
  if(this.tP>.25){this.tP=0;const r=v=>Math.round(v*100)/100;this.manda({t:'p',s:this.sala(),x:r(H.x),z:r(H.z),a:r(H.ang),an:H.anda>0?1:0,g:H.gesto>0?1:0,mt:H.mt>.5?1:0,hp:H.morto>0?0:r(H.hp/H.st.hp),k:this.skn*10+this.ski,m:this.gp&&(this.lider()||this.seg())?[]:mobs.filter(m=>!m.dorme&&!m.mundial).slice(0,6).map(m=>[m.id,m.k,r(m.x),r(m.z),r(m.ang),r(m.tam),r(m.hp/m.max)])})}
  if(this.tE>2){this.tE=0;const eq={};for(const s in S.eq){const i=S.eq[s];if(i)eq[s]={r:i.r,vi:i.vi||0,wi:i.wi||0,nv:i.nv,n:i.n}}const e={t:'eu',cls:S.cls,lvl:S.lvl,poder:Math.round(H.st.poder),torre:S.torre,brasas:S.brasas||0,lug:Object.values(S.lug).reduce((a,l)=>a+l.length,0),zona:S.zona,monta:S.monta,fn:S.pd.fazenda?S.fz.nv:0,fp:S.fz.sem===semanaF()?Math.round(S.fz.pts):0,fs:semanaF(),titulo:S.titulo||'',eq,st:{atk:Math.round(H.st.atk),hp:Math.round(H.st.hp),int:+H.st.int.toFixed(2),crit:Math.round(H.st.b.crit),critd:Math.round(H.st.b.critd),def:Math.round(H.st.b.def)}},k=JSON.stringify(e);if(k!==this.ec){this.ec=k;this.manda(e)}}
  if(this.tD>1){this.tD=0;if(this.dano>0&&masm&&masm.mundial)this.manda({t:'cmD',d:this.dano});this.dano=0}
  if(this.tS>10)this.sobe()},
 sobe(){this.tS=0;if(this.ok&&Salvo.sujo&&S.cls){Salvo.sujo=false;this.manda({t:'save',s:S})}},
 fala(){const b=$('rbt'),n=this.chat.length-this.lidas;if(!b)return;const h=`${ic('missoes')}<b>${this.ok?this.gente.length:'–'}</b>`;if(b.dataset.h!==h){b.dataset.h=h;b.innerHTML=h}b.classList.toggle('novo',n>0||!!this.cm.k)},
 noMapa(X,Y){return this.on?this.perto().map(([p,q])=>`<circle cx="${X(q.x)}" cy="${Y(q.z)}" r="6" fill="#6fd0ff" stroke="#fff" stroke-width="2"/>`).join(''):''},
 // ---------- bate-papo ----------
 abreChat(){Telas.fecha();$('chat').hidden=false;this.lidas=this.chat.length;this.pintaChat();this.fala()},
 pintaChat(){const l=$('chl');if($('chat').hidden)return;l.innerHTML=this.chat.map(m=>m.s?`<p class="s">${esc(m.m)}</p>`:`<p class="${m.id===this.id?'eu':''}"><b>${esc(m.n)}</b>${esc(m.m)}<time>${new Date(m.h).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</time></p>`).join('')||'<p class="s">Ninguém falou nada ainda.</p>';l.scrollTop=l.scrollHeight}};
// ---------- levar o progresso da versão solo ----------
const emCodigo=o=>{const b=new TextEncoder().encode(JSON.stringify(o));let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return'VALE1:'+btoa(s)};
const deCodigo=t=>{t=t.replace(/\s+/g,'');if(!t.startsWith('VALE1:'))throw 1;const s=atob(t.slice(6)),o=JSON.parse(new TextDecoder().decode(Uint8Array.from(s,c=>c.charCodeAt(0))));if(!o.cls||!o.eq||!o.c)throw 1;return o};
// ---------- chefe mundial ----------
function entraMundial(){const c=Rede.cm;if(!c.k||masm)return false;Rede.manda({t:'cmE'});abreEsp({port:1,mundial:1,k:c.k,z:c.z,regra:'mundial',t0:c.l,nv:Math.max(1,S.lvl>>1)});return true}
function saiMundial(){limpaTrecho();masm=null;K=0;fila=[];H.morto=0;Rede.dano=0;calc();H.hp=H.st.hp;espera=.4;inicioTrecho();Mundo.poeVista('luta');FX.salto();salva()}
REGRA.mundial={n:'Chefe mundial',d:''};
