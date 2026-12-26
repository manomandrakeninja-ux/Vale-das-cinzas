// Servidor do Vale das Cinzas. Só precisa do Node.js: não instala mais nada.
'use strict';
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto'),os=require('os');
const RAIZ=__dirname,JOGO=fs.existsSync(path.join(RAIZ,'jogo'))?path.join(RAIZ,'jogo'):path.join(RAIZ,'..','jogo'),DADOS=process.env.VALE_DADOS||path.join(RAIZ,'dados');
const CONTAS=path.join(DADOS,'contas');fs.mkdirSync(CONTAS,{recursive:true});
const grava=(f,o)=>{const t=f+'.tmp';fs.writeFileSync(t,JSON.stringify(o));fs.renameSync(t,f)};
const le=(f,p)=>{try{return JSON.parse(fs.readFileSync(f,'utf8'))}catch(e){return p}};
const CFGF=path.join(DADOS,'config.json');
const cfg={porta:8080,codigo:crypto.randomBytes(3).toString('hex').toUpperCase(),maxJogadores:30,chefeCadaMin:60,chefeDuraMin:15,...le(CFGF,{})};const gravaCfg=()=>fs.writeFileSync(CFGF,JSON.stringify(cfg,null,1));gravaCfg();
if(!cfg.v7){cfg.v7=1;if(cfg.maxJogadores===30)cfg.maxJogadores=100;gravaCfg()}
const PORTA=+process.env.PORTA||cfg.porta,BANCO=require('./banco.js')(DADOS);
const log=(...a)=>console.log(new Date().toLocaleTimeString('pt-BR'),...a);

// ---------- arquivos do jogo ----------
const TIPO={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',webp:'image/webp',bin:'application/octet-stream',mp3:'audio/mpeg',png:'image/png',webmanifest:'application/manifest+json',json:'application/json'};
const NAOSERVE=/^(ferramentas|\.git|README)/;
function pagina(){return fs.readFileSync(path.join(JOGO,'index.html'),'utf8').replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/three@[\d.]+\/build\/three\.min\.js/,'three.min.js').replace('<script src="three.min.js">','<script>window.ONLINE=1</script>\n<script src="three.min.js">').replace('</head>','<link rel="manifest" href="app.webmanifest"><link rel="apple-touch-icon" href="icone192.png"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"></head>')}
const srv=http.createServer((q,r)=>{
 const cab={'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
 if(q.url==='/painel')return SOC.painel(q,r);
 if(q.url.split('?')[0]==='/ranking.json'){r.writeHead(200,{...cab,'Content-Type':TIPO.json,'Access-Control-Allow-Origin':'*','Cache-Control':'max-age=15'});return r.end(JSON.stringify(SOC.S7.publico()))}
 if(q.method!=='GET'&&q.method!=='HEAD'){r.writeHead(405,cab);return r.end()}
 let u;try{u=decodeURIComponent(q.url.split('?')[0])}catch(e){r.writeHead(400,cab);return r.end()}
 if(u==='/'||u==='/index.html'){r.writeHead(200,{...cab,'Content-Type':TIPO.html,'Cache-Control':'no-cache'});return r.end(pagina())}
 const rel=path.normalize(u).replace(/^[\\/]+/,''),base=rel==='three.min.js'?(fs.existsSync(path.join(JOGO,rel))?JOGO:RAIZ):JOGO,f=path.join(base,rel),t=TIPO[path.extname(f).slice(1)];
 if(!t||!f.startsWith(base+path.sep)||NAOSERVE.test(rel)){r.writeHead(404,cab);return r.end()}
 fs.stat(f,(e,s)=>{if(e||!s.isFile()){r.writeHead(404,cab);return r.end()}const et='"'+s.size.toString(36)+'-'+(s.mtimeMs|0).toString(36)+'"';if(q.headers['if-none-match']===et){r.writeHead(304,{...cab,ETag:et});return r.end()}r.writeHead(200,{...cab,'Content-Type':t,'Content-Length':s.size,ETag:et,'Cache-Control':'no-cache'});if(q.method==='HEAD')return r.end();fs.createReadStream(f).pipe(r)})});

// ---------- WebSocket (RFC 6455) ----------
const MAXMSG=1<<20;
class Cano{
 constructor(so){this.so=so;this.b=Buffer.alloc(0);this.part=[];this.tam=0;this.vivo=true;this.aberto=true;this.msg=()=>{};this.fim=()=>{};
  so.setNoDelay(true);so.on('data',d=>{try{this.b=this.b.length?Buffer.concat([this.b,d]):d;this.le()}catch(e){this.fecha()}});so.on('close',()=>this.acaba());so.on('error',()=>this.acaba())}
 acaba(){if(!this.aberto)return;this.aberto=false;this.fim()}
 le(){for(;;){const b=this.b;if(b.length<2)return;const op=b[0]&15,fin=b[0]&128;let l=b[1]&127,o=2;if(!(b[1]&128))return this.fecha();if(l===126){if(b.length<4)return;l=b.readUInt16BE(2);o=4}else if(l===127){if(b.length<10)return;if(b.readUInt32BE(2))return this.fecha();l=b.readUInt32BE(6);o=10}
   if(l>MAXMSG)return this.fecha();if(b.length<o+4+l)return;const m=b.subarray(o,o+4),d=Buffer.from(b.subarray(o+4,o+4+l));for(let i=0;i<l;i++)d[i]^=m[i&3];this.b=b.subarray(o+4+l);
   if(op===8)return this.fecha();if(op===9){this.quadro(10,d);continue}if(op===10){this.vivo=true;continue}
   if(op>2)return this.fecha();this.part.push(d);this.tam+=l;if(this.tam>MAXMSG)return this.fecha();
   if(fin){const t=Buffer.concat(this.part).toString('utf8');this.part=[];this.tam=0;this.vivo=true;let j;try{j=JSON.parse(t)}catch(e){continue}if(j&&typeof j==='object')this.msg(j)}}}
 quadro(op,d){if(!this.aberto||this.so.destroyed)return;const l=d.length;let c;if(l<126)c=Buffer.from([128|op,l]);else if(l<65536){c=Buffer.alloc(4);c[0]=128|op;c[1]=126;c.writeUInt16BE(l,2)}else{c=Buffer.alloc(10);c[0]=128|op;c[1]=127;c.writeUInt32BE(l,6)}this.so.write(Buffer.concat([c,d]))}
 manda(o){this.quadro(1,Buffer.from(typeof o==='string'?o:JSON.stringify(o)))}
 fecha(){if(this.aberto){this.quadro(8,Buffer.alloc(0));this.so.end();setTimeout(()=>this.so.destroy(),500).unref();this.acaba()}}}
srv.on('upgrade',(q,so)=>{const k=q.headers['sec-websocket-key'];
  // a página pode vir de outro endereço (GitHub Pages); a conta só abre com senha ou chave, nunca por cookie
 if(!k||q.url!=='/ws'||canos.size>=cfg.maxJogadores*2){so.end('HTTP/1.1 400 Bad Request\r\n\r\n');return}
 so.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: '+crypto.createHash('sha1').update(k+'258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64')+'\r\n\r\n');
 const c=new Cano(so);c.ip=q.headers['cf-connecting-ip']||so.remoteAddress||'?';canos.add(c);c.bal=160;c.balT=Date.now();c.msg=m=>{const a=Date.now();c.bal=Math.min(160,c.bal+(a-c.balT)*.045);c.balT=a;if(--c.bal<0){c.ex=(c.ex||0)+1;if(c.ex===1)log('mensagens demais de',c.j?c.j.nome:c.ip);if(c.ex>400)c.fecha();return}try{recebe(c,m)}catch(e){log('erro',e.message)}};c.fim=()=>{canos.delete(c);sai(c)};setTimeout(()=>{if(!c.j)c.fecha()},12e4).unref()});

// ---------- contas ----------
const canos=new Set(),on=new Map(),contas=new Map();
for(const f of fs.readdirSync(CONTAS))if(f.endsWith('.json')){const c=le(path.join(CONTAS,f),null);if(c&&c.id)contas.set(c.id,c);else log('Conta ilegível, deixada de lado:',f)}
for(const l of BANCO.le())try{const f=path.join(CONTAS,l.id+'.json'),m=fs.existsSync(f)?fs.statSync(f).mtimeMs:0;if(!contas.has(l.id)||l.h>m+1000){const c=JSON.parse(l.j);if(c&&c.id===l.id)contas.set(c.id,c)}}catch(e){log('Linha do banco ignorada:',l.id)}
const sujas=new Set(),guarda=c=>sujas.add(c.id);
const sujasF=new Set();let bancoN=0;
function descarrega(tudo){if(BANCO.ok&&sujas.size)try{const l=[...sujas].filter(id=>contas.has(id)).map(id=>[id,JSON.stringify(contas.get(id))]);BANCO.poe(l);for(const id of sujas)sujasF.add(id);sujas.clear()}catch(e){log('O banco falhou, usando arquivos:',e.message);BANCO.ok=false}
 if(!BANCO.ok)for(const id of sujas)sujasF.add(id);if(BANCO.ok&&!tudo&&!process.env.VALE_TESTE&&++bancoN%12)return;for(const id of sujasF)try{if(contas.has(id))grava(path.join(CONTAS,id+'.json'),contas.get(id));sujasF.delete(id);sujas.delete(id)}catch(e){log('Não consegui salvar',id,e.message)}}
setInterval(descarrega,5000).unref();
const idDe=n=>n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),hashS=(s,sal)=>crypto.scryptSync(s,sal,32).toString('hex'),igual=(a,b)=>{const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&crypto.timingSafeEqual(x,y)},sha=t=>crypto.createHash('sha256').update(t).digest('hex');
const tent=new Map();const freio=ip=>{const a=Date.now(),l=(tent.get(ip)||[]).filter(t=>a-t<6e4);tent.set(ip,l);return l.length>=10};
const falha=(c,m)=>{const l=tent.get(c.ip)||[];l.push(Date.now());tent.set(c.ip,l);c.manda({t:'erro',m})};
const texto=(v,n)=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g,' ').trim().slice(0,n):'',nu=(v,a,b)=>typeof v==='number'&&isFinite(v)?Math.min(b,Math.max(a,v)):a;
function entra(c,m){if(c.j)return;if(freio(c.ip))return c.manda({t:'erro',m:'Muitas tentativas. Espere um minuto.'});if(m.recu){const k=SOC.S7.recupera(m.nome,m.cod,m.nova_);if(!k)return falha(c,'Nome ou código de recuperação errado. A senha nova precisa de 4 letras ou mais.');return c.manda({t:'recuOk',c:k})}
 let ct;if(m.token){ct=contas.get(String(m.id));if(!ct||!(ct.tokens||[]).some(t=>igual(t,sha(String(m.token)))))return falha(c,'Entre de novo com nome e senha.')}
 else{const nome=texto(m.nome,14),senha=typeof m.senha==='string'?m.senha.slice(0,100):'',id=idDe(nome);if(!/^[a-z0-9]{3,14}$/.test(id))return c.manda({t:'erro',m:'O nome precisa ter de 3 a 14 letras ou números.'});
  if(m.nova){if(texto(m.codigo,20).toUpperCase()!==String(cfg.codigo).toUpperCase()&&!SOC.S8.convite(texto(m.codigo,20)))return falha(c,'Código do servidor errado. Peça para quem abriu o jogo.');if(senha.length<4)return c.manda({t:'erro',m:'A senha precisa ter pelo menos 4 letras.'});if(contas.has(id))return falha(c,'Esse nome já existe.');
   const sal=crypto.randomBytes(16).toString('hex');ct={id,nome,sal,senha:hashS(senha,sal),tokens:[],criada:Date.now(),save:null,premios:[],cm:0};if(m.save&&typeof m.save==='object'&&m.save.cls)ct.save=m.save;contas.set(id,ct);log('Conta nova:',nome);SOC.S8.aceita(texto(m.codigo,20),ct)}
  else{ct=contas.get(id);if(!ct||!igual(ct.senha,hashS(senha,ct.sal)))return falha(c,'Nome ou senha errados.')}}
 if(ct.ban)return c.manda({t:'erro',m:'Esta conta foi bloqueada pelo dono do servidor.'});
 if(!on.has(ct.id)&&on.size>=cfg.maxJogadores)return c.manda({t:'erro',m:'Servidor cheio.'});
 const v=on.get(ct.id);if(v){v.c.j=null;v.c.manda({t:'fora',m:'Sua conta entrou em outro aparelho.'});v.c.fecha();on.delete(ct.id)}
 let token=m.token;if(!token){token=crypto.randomBytes(24).toString('hex');ct.tokens=[...(ct.tokens||[]).slice(-4),sha(token)]}guarda(ct);
 const j=c.j={c,ct,id:ct.id,nome:ct.nome,eu:null,p:null,sala:'',cp:0,un:0,tCm:Date.now()};on.set(ct.id,j);log(ct.nome,'entrou ·',on.size,'online');
 c.manda({t:'ok',id:ct.id,nome:ct.nome,token,save:ct.save,forca:ct.forca?1:0,hora:Date.now(),chat:chat.slice(-40),cm:estCm()});entregaP(j);entregaF(j);c.manda(estFe(j.id));SOC.entrou(j);gente()}
function sai(c){const j=c.j;if(!j||on.get(j.id)!==j)return;on.delete(j.id);SOC.saiu(j);log(j.nome,'saiu ·',on.size,'online');todos({t:'sai',id:j.id});gente()}
const todos=o=>{const s=JSON.stringify(o);for(const j of on.values())j.c.manda(s)};
// quem entra recebe a lista toda; os outros, só o que mudou
let gT=0;function gente(){if(gT)return;gT=setTimeout(()=>{gT=0;const l=[...on.values()].filter(j=>j.eu),mu=[];for(const j of l){const s=JSON.stringify(j.eu);if(s!==j.euS){j.euS=s;mu.push(s)}}const cheia='{"t":"gente","l":['+l.map(j=>j.euS).join(',')+']}',so=mu.length?'{"t":"gmu","l":['+mu.join(',')+']}':'';for(const j of on.values())if(!j.cheia){j.cheia=1;j.c.manda(cheia)}else if(so)j.c.manda(so)},on.size>40?900:250)}

// ---------- mensagens ----------
const chat=le(path.join(DADOS,'chat.json'),[]).slice(-60);let chS=false;setInterval(()=>{if(chS){chS=false;try{grava(path.join(DADOS,'chat.json'),chat.slice(-60))}catch(e){}}},15e3).unref();
// Discord: avisos e conversa do canal Todos vão para o canal do dono, se ele ligar no painel
const dcF=[];let dcT=0;const discord=(n,m,s)=>{if(!cfg.discord||dcF.length>25)return;dcF.push(s?`**${m}**`:`**${n}:** ${m}`);if(!dcT)dcT=setInterval(()=>{const l=dcF.splice(0,8);if(!l.length){clearInterval(dcT);dcT=0;return}try{const u=new URL(cfg.discord),b=JSON.stringify({content:l.join('\n').slice(0,1900),username:'Vale das Cinzas',allowed_mentions:{parse:[]}}),q=require('https').request({host:u.host,path:u.pathname,method:'POST',headers:{'Content-Type':'application/json','Content-Length':Buffer.byteLength(b)},timeout:8000},r=>r.resume());q.on('error',()=>{});q.on('timeout',()=>q.destroy());q.end(b)}catch(e){}},2500)};
const fala=(n,m,s)=>{discord(n,m,s);const o={t:'chat',id:s?'':idDe(n),n,m,h:Date.now(),s:s?1:0};chat.push(o);if(chat.length>80)chat.shift();chS=true;todos(o)};
const CLSS=['guerreiro','arqueiro','mago','templario','assassino','necro','monge','druida'],ZON=['floresta','deserto','gelo','pantano','vulcao','ilhas','ruinas','selva','cemiterio','mar','outono','cogumelos','salina','aurora','canion','mangue','engrenagem','cinzas','cristalina','vazio'],chave=v=>/^[A-Za-z0-9_]{1,24}$/.test(v)?v:null;
function perfil(j,m){const eq={};for(const s of['arma','elmo','peito','botas','amuleto','mao2','luvas','anel','cinto','anel2']){const i=m.eq&&m.eq[s];if(i)eq[s]={s,r:nu(i.r,0,6)|0,vi:nu(i.vi,0,20)|0,wi:nu(i.wi,0,51)|0,nv:nu(i.nv,0,9999)|0,n:texto(i.n,40)}}
 return{id:j.id,nome:j.nome,cls:CLSS.includes(m.cls)?m.cls:'guerreiro',lvl:nu(m.lvl,1,99999)|0,poder:nu(m.poder,0,1e300),torre:nu(m.torre,0,1e6)|0,brasas:nu(m.brasas,0,1e9)|0,lug:nu(m.lug,0,9999)|0,cm:j.ct.cm||0,fn:nu(m.fn,0,999)|0,fp:nu(m.fp,0,1e12),fs:nu(m.fs,0,1e6)|0,zona:ZON.includes(m.zona)?m.zona:'floresta',monta:chave(m.monta),titulo:texto(m.titulo,24),eq,...SOC.extra(j,m)}}
function recebe(c,m){if(m.t==='entra')return entra(c,m);const j=c.j;if(!j)return;const a=Date.now();if(m.t==='ping7')return c.manda({t:'ping7',h:nu(m.h,0,1e16)});
 if(m.t==='p'){if(j.p&&j.sala===texto(m.s,30)){const v=Math.hypot(nu(m.x,-900,900)-j.p[1],nu(m.z,-900,900)-j.p[2])/Math.max(.2,(a-(j.pT||0))/1000);if(v>48&&a-(j.pT||0)<1500){j.vz=(j.vz||0)+1;if(j.vz===40&&!j.ct.susp){j.ct.susp={m:'anda rápido demais no mapa',h:a};guarda(j.ct)}}}j.pT=a;j.p=[j.id,nu(m.x,-900,900),nu(m.z,-900,900),nu(m.a,-20,20),m.an?1:0,m.g?1:0,m.mt?1:0,nu(m.hp,0,1),Array.isArray(m.m)?m.m.slice(0,6).filter(Array.isArray).map(q=>[nu(q[0],0,1e9)|0,chave(q[1])||'geleia',nu(q[2],-400,400),nu(q[3],-500,500),nu(q[4],-20,20),nu(q[5],.3,3),nu(q[6],0,1)]):[],nu(m.k,0,1e6)|0];j.sala=texto(m.s,30);j.novo=1}
 else if(m.t==='eu'){const p=perfil(j,m);SOC.perfil(j,p);const{st,...ge}=p;j.eu=ge;const{eq,...r}=ge;j.ct.rk=r;guarda(j.ct);gente()}
 else if(m.t==='save'){const s=m.s;if(!s||typeof s!=='object'||!s.cls||typeof s.ts!=='number')return;if(j.ct.save&&j.ct.save.ts>s.ts+6e4&&!m.f)return;if(j.trava)return;if(SOC.confere(j.ct,s,a))return c.manda({t:'aviso',m:'O servidor recusou um progresso inválido.'});s.ts=Math.min(s.ts,a);j.ct.save=s;j.ct.forca=0;guarda(j.ct)}
 else if(m.t==='chat'){const t=texto(m.m,160);if(!t)return;if(j.ct.mudo>a)return c.manda({t:'aviso',m:'Você está sem falar por um tempo.'});j.falas=(j.falas||[]).filter(x=>a-x<1e4);if(j.falas.length>=5)return c.manda({t:'aviso',m:'Calma! Espere um pouquinho para falar.'});j.falas.push(a);fala(j.nome,t)}
 else if(m.t==='rank')c.manda({t:'rank',l:[...contas.values()].filter(x=>x.rk&&!x.susp&&!x.ban).map(x=>({...x.rk,cm:x.cm||0,on:on.has(x.id)?1:0}))});
 else if(typeof m.t==='string'&&Object.prototype.hasOwnProperty.call(SOC.M,m.t))SOC.M[m.t](c,j,m,a);
 else if(/^(fz|mk|fe)/.test(m.t))fazendaMsg(c,j,m,a);
 else if(m.t==='cmE'){if(!cm)return;const p=cm.part;if(!p.has(j.id)){p.set(j.id,{n:j.nome,d:0});if(p.size>1){const f=cm.hp/cm.max;cm.max+=HPJ;cm.hp=cm.max*f}}j.un=0;j.tCm=a;c.manda(estCm())}
 else if(m.t==='cmD'&&cm&&cm.part.has(j.id)){const dt=Math.min(5,(a-j.tCm)/1000);j.tCm=a;const d=nu(m.d,0,90*dt+20);cm.part.get(j.id).d+=d;cm.hp-=d;if(cm.hp<=0)fimCm(true)}}

// ---------- fazenda: visitas, presentes, mercado, concurso e festa ----------
const dia=()=>Math.floor(Date.now()/864e5),semana=()=>Math.floor((Date.now()/864e5+3)/7),ITEM=/^[a-z]{2,16}$/;
const evF=(id,e)=>{const ct=contas.get(id);if(!ct)return;(ct.fzev=ct.fzev||[]).push(e);if(ct.fzev.length>60)ct.fzev.shift();guarda(ct);const j=on.get(id);if(j)entregaF(j)};
function entregaF(j){const l=j.ct.fzev||[];if(l.length){j.ct.fzev=[];guarda(j.ct);j.c.manda({t:'fze',l})}}
const limite=(ct,k,n)=>{const d=dia();if(!ct.lim||ct.lim.d!==d)ct.lim={d};if((ct.lim[k]||0)>=n)return false;ct.lim[k]=(ct.lim[k]||0)+1;guarda(ct);return true};
const fzDe=ct=>ct&&ct.save&&ct.save.fz&&Array.isArray(ct.save.fz.o)?ct.save.fz:null;
const F_VER=['nv','lo','o','an','cao','gato','fe'];
const mkF=path.join(DADOS,'mercado.json');let mercado=le(mkF,{i:1,l:[]}),feF=path.join(DADOS,'festa.json'),festa=le(feF,{d:0,t:0,m:1,don:{},ok:0}),conc=le(path.join(DADOS,'concurso.json'),{s:semana()});
const gMk=()=>{grava(mkF,mercado);todos(estMk())},estMk=()=>({t:'mk',l:mercado.l.slice(-60)}),estFe=id=>({t:'fe',ok:festa.ok&&dia()<=festa.ok?1:0,eu:festa.don[id]||0,T:festa.t,M:festa.m});
function novaFesta(){if(festa.d===dia())return;const at=Math.max(1,[...contas.values()].filter(c=>c.rk&&c.rk.fn&&c.save&&Date.now()-c.save.ts<3*864e5).length);festa={d:dia(),t:0,m:1500*at,don:{},ok:festa.ok};grava(feF,festa)}
function viraSemana(){if(conc.s===semana())return;const l=[...contas.values()].filter(c=>c.rk&&c.rk.fs===conc.s&&c.rk.fp>0).sort((a,b)=>b.rk.fp-a.rk.fp).slice(0,3);l.forEach((c,i)=>evF(c.id,{t:'concurso',pos:i+1}));if(l.length)fala('Vale',`Concurso da semana: ${l.map((c,i)=>`${i+1}º ${c.nome}`).join(', ')}.`,1);conc={s:semana()};grava(path.join(DADOS,'concurso.json'),conc)}
setInterval(()=>{viraSemana();novaFesta();const a=Date.now(),v=mercado.l.filter(m=>a-m.h>48*36e5);if(v.length){mercado.l=mercado.l.filter(m=>a-m.h<=48*36e5);v.forEach(m=>evF(m.de,{t:'volta',k:m.k,q:m.q}));gMk()}},6e4).unref();novaFesta();
function fazendaMsg(c,j,m,a){const ct=contas.get(String(m.id||''));
 if(m.t==='fzV'){const f=fzDe(ct);if(!f||!ct.rk||!ct.rk.fn)return c.manda({t:'fzV',f:null});const v={};for(const k of F_VER)v[k]=f[k];const r=ct.fzr||{};v.o=f.o.map(o=>o.p?{...o,p:{...o.p,rb:Math.max(o.p.rb||0,((r[o.i+':'+o.p.ini]||{}).r||[]).length)}}:o);return c.manda({t:'fzV',id:ct.id,nome:ct.nome,f:v})}
 if(m.t==='fzA'){const f=fzDe(ct);if(!f||ct.id===j.id)return;const o=f.o.find(q=>q&&q.i===m.o),p=o&&o.p;if(!p||p.ini!==m.ini)return c.manda({t:'fzR',ok:0,m:'Essa planta já mudou. Visite de novo.'});
  const r=ct.fzr=ct.fzr||{},k=o.i+':'+p.ini,x=r[k]=r[k]||{r:[],a:[]};for(const q of Object.keys(r)){if(!f.o.some(z=>z&&z.p&&z.i+':'+z.p.ini===q))delete r[q]}if(!r[k])r[k]=x;
  const pr=a>=p.ini+p.d*1000;if(m.a==='roubo'){if(!pr)return c.manda({t:'fzR',ok:0,m:'Ainda não está maduro.'});if(x.r.includes(j.id))return c.manda({t:'fzR',ok:0,m:'Você já pegou desse canteiro.'});if(x.r.length>=2)return c.manda({t:'fzR',ok:0,m:'Já pegaram demais daqui.'});if(!limite(j.ct,'roubo',25))return c.manda({t:'fzR',ok:0,m:'Chega por hoje!'});
    if(f.cao&&f.cao.fo>a&&Math.random()<.7){return c.manda({t:'fzR',ok:0,m:'O cachorro correu atrás de você!'})}x.r.push(j.id);guarda(ct);evF(ct.id,{t:'roubo',de:j.nome,k:p.k,i:o.i,ini:p.ini});return c.manda({t:'fzR',ok:1,a:'roubo',k:p.k,o:o.i})}
  if(pr)return;if(x.a.length)return c.manda({t:'fzR',ok:0,m:'Já está regado.'});if(!limite(j.ct,'agua',40))return c.manda({t:'fzR',ok:0,m:'Você já ajudou bastante hoje.'});x.a.push(j.id);guarda(ct);evF(ct.id,{t:'agua',de:j.nome,i:o.i});return c.manda({t:'fzR',ok:1,a:'agua',o:o.i})}
 if(m.t==='fzP'){const q=nu(m.q,1,10)|0;if(!ct||ct.id===j.id||!ITEM.test(m.k)||!limite(j.ct,'pres',15))return c.manda({t:'fzPr',ok:0,m:'Não deu para mandar. O limite é de 15 presentes por dia.'});evF(ct.id,{t:'presente',de:j.nome,k:m.k,q});return c.manda({t:'fzPr',ok:1,m:'Presente enviado para '+ct.nome})}
 if(m.t==='mk')return c.manda(estMk());
 if(m.t==='mkA'){const q=nu(m.q,1,50)|0,p=nu(m.p,1,1e6)|0;if(!ITEM.test(m.k)||mercado.l.filter(x=>x.de===j.id).length>=6){evF(j.id,{t:'volta',k:ITEM.test(m.k)?m.k:'trigo',q});return c.manda({t:'aviso',m:'Você já tem 6 anúncios.'})}mercado.l.push({i:mercado.i++,de:j.id,n:j.nome,k:m.k,q,p,h:a});return gMk()}
 const x=mercado.l.find(q=>q.i===m.i);if(m.t==='mkC'&&x&&x.de!==j.id){mercado.l.splice(mercado.l.indexOf(x),1);c.manda({t:'mkOk',k:x.k,q:x.q,p:x.p});evF(x.de,{t:'venda',de:j.nome,k:x.k,q:x.q,p:x.p});return gMk()}
 if(m.t==='mkX'&&x&&x.de===j.id){mercado.l.splice(mercado.l.indexOf(x),1);evF(j.id,{t:'volta',k:x.k,q:x.q});return gMk()}
 if(m.t==='fe')return c.manda(estFe(j.id));
 if(m.t==='feD'){novaFesta();if(festa.ok===dia()+1)return;const v=nu(m.v,0,5e4);festa.t+=v;festa.don[j.id]=(festa.don[j.id]||0)+v;if(festa.t>=festa.m){festa.ok=dia()+1;for(const id of Object.keys(festa.don))evF(id,{t:'festa'});fala('Vale','Festa da colheita! A meta do dia foi batida.',1)}grava(feF,festa);for(const o of on.values())o.c.manda(estFe(o.id))}}

const trocaSenha=(ct,s)=>{ct.sal=crypto.randomBytes(16).toString('hex');ct.senha=hashS(s,ct.sal);guarda(ct)},copiaJa=n=>{try{fs.mkdirSync(path.join(DADOS,'copias'),{recursive:true});grava(path.join(DADOS,'copias',n+'.json'),[...contas.values()])}catch(e){log('Cópia falhou:',e.message)}};
const SOC=require('./social.js')({contas,on,guarda,texto,nu,chave,DADOS,CONTAS,le,grava,log,cfg,gravaCfg,fala,todos,gente,semana,dia,limite,idDe,hashS,igual,sha,trocaSenha,copiaJa,JOGO,teste:!!process.env.VALE_TESTE});
// ---------- chefe mundial ----------
const HPJ=2600,CHEFES=[['ent','floresta','Ent ancestral'],['escorpiao','deserto','Escorpião-Rei'],['rei','gelo','Rei do Inverno'],['hidra','pantano','Hidra do Brejo'],['dragona','vulcao','Mãe das Brasas'],['tita','ilhas','Guardião das Estrelas']];
let cm=null,prox=0;const passoCm=()=>Math.max(2,cfg.chefeCadaMin)*6e4;const marca=()=>{prox=(Math.floor(Date.now()/passoCm())+1)*passoCm()};marca();
const estCm=()=>cm?{t:'cm',k:cm.k,z:cm.z,l:cm.l,f:Math.max(0,cm.hp/cm.max),fim:cm.fim,part:[...cm.part.values()].map(p=>[p.n,Math.round(p.d)]).sort((a,b)=>b[1]-a[1]).slice(0,10)}:{t:'cm',k:null,prox};
function abreCm(){const[k,z,n]=CHEFES[Math.floor(Date.now()/passoCm())%6];cm={k,z,n,l:Math.floor(Math.random()*36),max:HPJ,hp:HPJ,fim:Date.now()+cfg.chefeDuraMin*6e4,part:new Map()};marca();log('Chefe mundial:',n);SOC.S2.chefe(n);if(on.size)fala('Vale',`${n} apareceu! Abra o menu Amigos para enfrentar.`,1);todos(estCm())}
function fimCm(v){const c=cm;cm=null;const l=[...c.part.entries()].filter(x=>x[1].d>=20).sort((a,b)=>b[1].d-a[1].d),tot=l.reduce((a,x)=>a+x[1].d,0)||1;log(c.n,v?'caiu.':'foi embora.',l.length,'participantes');
 l.forEach(([id,p],i)=>{const ct=contas.get(id);if(!ct)return;if(v)ct.cm=(ct.cm||0)+1;(ct.premios=ct.premios||[]).push({k:c.k,v:v?1:0,pos:i+1,n:l.length,pc:Math.round(p.d/tot*100)});guarda(ct);const j=on.get(id);if(j){if(j.eu)j.eu.cm=ct.cm;entregaP(j)}});
 if(l.length)fala('Vale',v?`${c.n} caiu! ${l[0][1].n} causou mais dano.`:`${c.n} foi embora. Na próxima ele cai.`,1);todos(estCm());gente()}
function entregaP(j){const l=j.ct.premios||[];if(l.length){j.ct.premios=[];guarda(j.ct);j.c.manda({t:'premio',l})}}

// ---------- relógio do servidor ----------
setInterval(()=>{const s={};for(const j of on.values())if(j.p&&j.sala)(s[j.sala]=s[j.sala]||[]).push(j);for(const k in s){const l=s[k];if(l.length>1&&l.some(j=>j.novo)){const t=JSON.stringify({t:'pos',s:k,l:l.map(j=>j.p)});for(const j of l)j.c.manda(t)}l.forEach(j=>j.novo=0)}},200).unref();
setInterval(()=>{const a=Date.now();if(cm){if(a>cm.fim)fimCm(false);else if(cm.part.size){const s=JSON.stringify(estCm());for(const id of cm.part.keys()){const j=on.get(id);j&&j.c.manda(s)}}}else if(a>=prox)abreCm()},1000).unref();
setInterval(()=>{for(const c of canos){if(!c.vivo){c.fecha();continue}c.vivo=false;c.quadro(9,Buffer.alloc(0))}const a=Date.now();for(const[k,l]of tent)if(!l.some(t=>a-t<6e4))tent.delete(k)},25e3).unref();
// cópia de segurança: uma por dia, guarda as últimas 7
function copia(){try{const d=path.join(DADOS,'copias'),h=new Date().toISOString().slice(0,10);fs.mkdirSync(d,{recursive:true});if(contas.size&&!fs.existsSync(path.join(d,h+'.json')))grava(path.join(d,h+'.json'),[...contas.values()]);const l=fs.readdirSync(d).filter(f=>/^\d{4}-\d\d-\d\d\.json$/.test(f)).sort();while(l.length>7)fs.unlinkSync(path.join(d,l.shift()))}catch(e){log('Cópia de segurança falhou:',e.message)}}copia();setInterval(copia,36e5).unref();
let saindo=false;const encerra=()=>{if(saindo)return;saindo=true;descarrega(1);SOC.descarrega(1);BANCO.fecha();log('Tudo salvo. Até mais!');process.exit(0)};for(const s of['SIGINT','SIGTERM','SIGHUP'])process.on(s,encerra);process.on('uncaughtException',e=>log('erro',e.stack));
srv.on('error',e=>{console.log(e.code==='EADDRINUSE'?`\n  A porta ${PORTA} já está em uso. O servidor já está aberto em outra janela?\n`:e.message);process.exit(1)});
srv.listen(PORTA,()=>{const ips=Object.values(os.networkInterfaces()).flat().filter(i=>i&&i.family==='IPv4'&&!i.internal).map(i=>i.address);
 console.log(`\n  VALE DAS CINZAS · servidor aberto\n\n  Neste PC:          http://localhost:${PORTA}\n${ips.map(i=>`  No mesmo Wi-Fi:    http://${i}:${PORTA}`).join('\n')}\n\n  Código para criar conta: ${cfg.codigo}\n  Painel do dono:    http://localhost:${PORTA}/painel   (senha: ${cfg.dono})\n  ${contas.size} conta(s). Deixe esta janela aberta. Para fechar: Ctrl + C.\n`)});
module.exports={abreCm};if(process.env.VALE_TESTE)process.on('message',m=>{if(m==='chefe')abreCm();if(m==='semana')SOC.vira();if(m==='temporada')SOC.viraT()});
