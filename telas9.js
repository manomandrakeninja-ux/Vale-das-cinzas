// Pacote 9: menos telas e menos texto. Telas parecidas viram abas de um lugar só, e o que é detalhe fica dobrado até você tocar.
// [id, nome, ícone, [[tela, nome da aba, ação que abre]]]
const GR9=[
 ['masm','Lutas especiais','torre',[['raides7','Raides','raides7'],['fosso9','O Fosso','fosso9'],['lab','Labirinto','modolab'],['mt','Escalada','avmt'],['exped6','Expedição','exped6']]],
 ['bat','Batalhas','aventura',[['pvp7','Arena','pvp7'],['caca7','Procurados','caca7'],['facc7','Facções','facc7']]],
 ['temp','Temporada','mundo6',[['mundo6','Mundo','mundo6'],['temp','Passe','temp3'],['ev6','Evento','ev6'],['cal','Presença','cal3'],['arauto7','Calendário','arauto7']]],
 ['jog','Minijogos','carta',[['minis','Todos','minis'],['corr8','Corrida','corr8'],['mesa8','Mesa','mesa8'],['peix8','Maior peixe','peix8'],['esc8','Esconde','esc8']]],
 ['cam','Mais do herói','heroi',[['des','Classe','avdes'],['cons','Estrelas','avcons'],['equipe6','Outros heróis','equipe6'],['visual7','Ateliê','visual7'],['jura6','Renascer','jura6']]],
 ['ofi','Fabricar','po',[['of7','Fabricar','oficios7'],['prof','Profissões','avprof']]],
 ['cap','Capital','k_ban',[['cap7','Lugares','capm7'],['altar7','Templo','altar7'],['mentor7','Mentor','mentor7']]],
 ['com','Comprar e vender','ouro',[['merc7','Mercado','merc7'],['lojas7','Lojas','lojas7'],['encom7','Encomendas','encom7'],['rotas7','Rotas','rotas7'],['fei5','Feira','agf5']]],
 ['faz','Mais da fazenda','faz',[['fzx','Extras','fzx9'],['salao8','Restaurante','salao8'],['rara8','Planta rara','rara8'],['roca8','Roça a dois','roca8'],['fza','Visitas','fza9'],['fzm','Álbum','fzm9'],['fzmod','Modelos','fzmod9']]],
 ['vil','Vila','vila',[['obras5','Obras','obras5'],['rua','Ruas','ruas3'],['inv5','Defesa','inv59']]],
 ['ami','Amigos','coracao',[['social','Vale','social'],['online','Jogadores','online9'],['junt8','Juntos','junt8'],['clas7','Clã','clas7'],['junto6','Gincana','junto6'],['cart8','Cartas','cart8'],['conv8','Convidar','conv8'],['niver8','Aniversário','niver8']]],
 ['his','História','carta',[['hist7','Enciclopédia','hist7'],['rumo9','Decisões','rumo9'],['caps8','Capítulos','caps8'],['dia','Diário','avdia'],['segr8','Segredos','segr8'],['trilha6','Descobertas','trilha6']]],
 ['aju','Ajuda','trava',[['manual','Como jogar','man9'],['moedas8','Moedas','moedas8'],['regras7','Regras','regras7'],['rel','Relatar','rel9'],['copias6','Cópias','copias9']]]];
const TG9={};for(const g of GR9)for(const t of g[3])TG9[t[0]]=g;
// telas que não tinham ação própria
{const ab=(k,t)=>{if(!A[k])A[k]=()=>{if(Telas.aba)Telas.fecha();Telas.abre(t)}};for(const[k,t]of[['fzx9','fzx'],['fza9','fza'],['fzm9','fzm'],['fzmod9','fzmod'],['inv59','inv5'],['man9','manual'],['rel9','rel'],['copias9','copias6']])ab(k,t);A.online9=()=>{if(Rede.ok)Rede.manda({t:'rank'});if(Telas.aba)Telas.fecha();Telas.abre('online')}}
const livG9=g=>g[3].filter(t=>typeof A[t[2]]==='function'&&!trancN8(t[2])),bar9=(g,k)=>{const l=livG9(g);return l.length<2?'':tabs9(`<div class="abas gr9">${l.map(t=>`<button data-a="${t[0]===k?'ok':'g9:'+t[2]}" class="${t[0]===k?'on':''}">${t[1]}</button>`).join('')}</div>`,'g_'+g[0])};
A.g9=a=>{troca9=1;try{A[a]()}finally{troca9=0}};let troca9=0;
for(const g of GR9){for(const t of g[3]){const f=Telas['t_'+t[0]];if(!f)continue;Telas['t_'+t[0]]=function(...a){const r=f.apply(this,a);return r&&[g[1],bar9(g,t[0])+(r[0]!==t[1]&&(g[0]==='temp'&&t[0]!=='cal'&&t[0]!=='arauto7')?`<h3>${r[0]}</h3>`:'')+r[1]]}}A['g9_'+g[0]]=()=>{const l=livG9(g);if(!l.length)return;const u=l.find(t=>t[0]===Telas['ug9_'+g[0]])||l[0];A[u[2]]()}}
{const a0=Telas.abre;Telas.abre=function(t,a){a0.call(this,t,a);if(TG9[this.aba])this['ug9_'+TG9[this.aba][0]]=this.aba}}
// ---------- menu curto ----------
{const NG=[['Aventura',[['mmapa','mapa','Mapa'],'masm','bat',['avent','portal','Aventuras'],'temp','jog']],['Herói',[['aghab','s3','Poderes'],['treino8','k_alv','Treino'],'cam','ofi',['truq8','pets','Truques dos pets']]],['Cidade e casa',['cap','com',['casa7','moveis','Minha casa'],['fazenda','faz','Fazenda'],'faz']],['Amigos e história',['ami','his',['mdiar','missoes','Missões'],['mbich','pets','Bichos'],'aju']]],m0=Telas.t_menu8;
 Telas.t_menu8=function(){GM8.length=0;for(const[n,l]of NG)GM8.push([n,l.map(q=>{if(typeof q!=='string')return q;const g=GR9.find(g=>g[0]===q);return livG9(g).length?['g9_'+q,g[2],g[1]]:null}).filter(Boolean)]);return m0.call(this)}}
// ---------- seções que dobram ----------
const DB9={'heroi:eq':['Vestir para','Mochila'],'heroi:hab':['Especialista?'],pets:['Ninho','Mandar pet','Coleção'],'missoes:m':['Tarefas do dia','Missões da Guilda'],des:['Desafios','Sua arma'],agora:[],social:null},ab9=new Map();
A.sec9=k=>{ab9.set(k,!abS9(k,k.split('~')[1]));Telas.ult.f=''};
const abS9=(k,t)=>{if(ab9.has(k))return ab9.get(k);const l=DB9[k.split('~')[0]]||[];return l.some(x=>t.startsWith(x))};
function dobra9(id,h){const ps=h.split(/(?=<h3[ >])/);if(ps.length<3&&id!=='agora')return h;return ps.map((p,i)=>{if(!p.startsWith('<h3'))return p;const e=p.indexOf('</h3>'),t=p.slice(p.indexOf('>')+1,e).replace(/<[^>]*>/g,'').trim(),b=p.slice(e+5),k=id+'~'+t.replace(/[\d:/.,"'&<>]+.*$/,'').trim();if(b.length<100)return p;const on=abS9(k,t)||id==='heroi:hab'&&/^Especialista/.test(t)&&/Escolha um caminho/.test(b);return`<button class="sec9${on?' on':''}" data-a="sec9:${k}" aria-expanded="${on}"><span>${t}</span><i></i></button>${on?b:''}`}).join('')}
const pod9=h=>{const f=[],o=[];let em=-1;for(const x of h.split(/(?=<div class="card)/)){if(/^<div class="card sk7 (?!na)/.test(x)){if(em<0)em=o.length;f.push(x)}else o.push(x)}if(f.length<2)return h;const k='heroi:hab~Outros poderes',on=ab9.get(k);o.splice(em,0,`<button class="sec9${on?' on':''}" data-a="sec9:${k}" aria-expanded="${!!on}"><span>Outros poderes · ${f.length}</span><i></i></button>${on?f.join(''):''}`);return o.join('')};
for(const t of['heroi','pets','missoes','des','agora']){const f=Telas['t_'+t];Telas['t_'+t]=function(...a){const r=f.apply(this,a);if(!r||!S||S.lvl<6)return r;const s={heroi:'heroi',missoes:'mis'}[t],id=t+(s?':'+(this.sub[s]||(t==='heroi'?'eq':'m')):'');if(s&&!DB9[id])return r;let h=r[1];if(id==='heroi:hab')h=pod9(h);return[r[0],dobra9(id,h)]}}
// "Classe e armas" não abria: o botão de desafiar jogador tinha o mesmo nome por dentro
{const a0=A.avdes;A.avdes=id=>id===undefined?Telas.abre('des'):a0(id)}
// ---------- baixar tudo: antes o iPhone baixava sozinho, até no 4G ----------
A.baixa9=()=>{if(!window.BAIXA9)return;BAIXA9();S.x.bx9=1;aviso('Baixando com calma. Pode continuar jogando.','ok')};
{const a0=Telas.ajustesX;Telas.ajustesX=function(){return a0.call(this)+(window.PAGINA&&window.BAIXA9?`<div class="card"><b>Jogar sem internet</b><small>Baixa todos os modelos e músicas, uns 60 MB. Use no Wi-Fi.</small>${botao('baixa9','Baixar tudo',true,'s')}</div>`:'')}}
// ---------- vender tudo de uma vez, com um tempo para voltar atrás ----------
let dz9=null;const ganhoF9=(k,n)=>Math.max(1,Math.round(valF(k)*.8*n));
const vendeu9=(t,volta)=>{dz9={t,volta,h:performance.now()};if(S)salva()};
const faixa9=()=>dz9&&performance.now()-dz9.h<2e4?`<div class="card h dz9"><div class="m"><b>${dz9.t}</b></div><button class="bt s" data-a="desf9">Desfazer</button></div>`:'';
A.desf9=()=>{if(!dz9)return;const e=dz9.volta();dz9=null;if(e)return aviso(e,'trava');som('equipa');salva()};
