// Dados do jogo: tudo que é tabela fica aqui, para equilibrar sem mexer nas regras.
const RAR=[{n:'Comum',c:'#b9c4c0',m:1,w:100},{n:'Incomum',c:'#6fd66a',m:1.3,w:46},{n:'Raro',c:'#4fb4ff',m:1.7,w:20},{n:'Épico',c:'#d07bff',m:2.3,w:5},{n:'Lendário',c:'#ff9d2e',m:3.2,w:.8},{n:'Mítico',c:'#ff4b6a',m:4.3,w:0}];
const SLOTS={arma:'Arma',elmo:'Elmo',peito:'Armadura',botas:'Botas',amuleto:'Amuleto',mao2:'Outra mão',luvas:'Luvas',anel:'Anel',cinto:'Cinto',anel2:'Segundo anel'};
// nível em que cada lugar abre, e quanto a peça pesa em [ataque, vida]
const SLV={mao2:8,luvas:12,anel:16,cinto:20,anel2:26},PESO_S={arma:[1,0],elmo:[0,3.2],peito:[0,3.2],botas:[0,3.2],amuleto:[.35,1.6],mao2:[.16,1.2],luvas:[.14,.6],anel:[.13,.3],anel2:[.13,.3],cinto:[.05,1.3]};
const NOMES={
 arma:{guerreiro:['Espada','Machado','Montante'],arqueiro:['Arco','Arco longo','Besta'],mago:['Cajado','Varinha','Orbe'],templario:['Martelo'],assassino:['Adaga'],necro:['Foice'],monge:['Bastão'],druida:['Cajado']},
 elmo:['Elmo','Capuz','Coroa'],peito:['Couraça','Túnica','Peitoral'],botas:['Botas','Grevas','Sandálias'],amuleto:['Amuleto','Anel','Talismã'],mao2:['Escudo'],luvas:['Luvas'],anel:['Anel'],cinto:['Cinto'],anel2:['Anel']};
const SUFIXO=[['de treino','de viajante','de latão'],['do vale','de ferro','do lenhador'],['da mata','do caçador','das runas'],['da tempestade','dos ancestrais','do eclipse'],['da Primeira Brasa','do Rei Esquecido','do Fim da Noite'],['do Primeiro Fogo','da Última Estrela','de Antes do Vale']];
const ATR={dano:'Dano',vida:'Vida',crit:'Chance crítica',critd:'Dano crítico',vel:'Velocidade de ataque',def:'Defesa',regen:'Regeneração',esq:'Esquiva',chefe:'Dano em chefes',ouro:'Ouro',xp:'Experiência',sorte:'Sorte com itens',rec:'Recursos',off:'Ganho offline'};
const AFIXOS={dano:[3,8],vida:[4,10],crit:[1,4],critd:[5,14],vel:[2,5],regen:[.2,.6],esq:[1,2.5],chefe:[4,10],ouro:[5,12],xp:[3,8],sorte:[4,10],rec:[5,12]};
const REC={madeira:'Madeira',erva:'Ervas',minerio:'Minério',cristal:'Cristal',pele:'Peles',gelo:'Gelo eterno',raiz:'Raízes',veneno:'Veneno',obsidiana:'Obsidiana',enxofre:'Enxofre',pluma:'Plumas',estrela:'Pó de estrela'};

const CLS={
 guerreiro:{n:'Guerreiro',d:'Aguenta pancada e gira a lâmina no meio do bando.',atk:1.08,hp:1.62,int:.95,alc:1.7,cor:'#d8503f',
  sk:[{n:'Giro',d:'Acerta todos em volta',cd:7,lv:1},{n:'Salto',d:'Golpe pesado que atordoa',cd:11,lv:5},{n:'Grito',d:'Cura e aumenta o dano',cd:20,lv:12},{n:'Espada dos Titãs',d:'Uma lâmina gigante cai do céu',cd:50,lv:18}]},
 arqueiro:{n:'Arqueiro',d:'Ataca de longe, rápido e com muito crítico.',atk:1,hp:.95,int:.75,alc:6,cor:'#3f9d58',
  sk:[{n:'Chuva',d:'Flechas em todos por perto',cd:8,lv:1},{n:'Tiro certo',d:'Um disparo fortíssimo',cd:10,lv:5},{n:'Vento',d:'Atira muito mais rápido',cd:20,lv:12},{n:'Voo da Fênix',d:'Um grifo de luz varre o campo',cd:48,lv:18}]},
 mago:{n:'Mago',d:'Frágil, mas cada feitiço explode em área.',atk:1.12,hp:.9,int:1.1,alc:5.5,cor:'#6a5be0',
  sk:[{n:'Meteoro',d:'Explosão em área',cd:8,lv:1},{n:'Raio',d:'Salta entre inimigos',cd:9,lv:5},{n:'Escudo',d:'Cura e absorve golpes',cd:20,lv:12},{n:'Dragão Ancestral',d:'Um dragão de fogo incendeia tudo',cd:50,lv:18}]},
 templario:{n:'Templário',d:'Luz e martelo: castiga, cura e protege.',atk:.98,hp:1.38,int:1,alc:1.8,cor:'#f0c84a',
  sk:[{n:'Onda sagrada',d:'Fere em volta e cura um pouco',cd:7,lv:1},{n:'Martelo celeste',d:'Um martelo de luz atordoa o grupo',cd:11,lv:5},{n:'Bênção',d:'Cura muito e cria um escudo',cd:20,lv:12},{n:'Julgamento',d:'Colunas de luz caem em todos',cd:50,lv:18}]},
 assassino:{n:'Assassino',d:'Duas lâminas, muito crítico e pouca vida.',atk:.93,hp:1.36,int:.62,alc:1.7,cor:'#a03ae0',
  sk:[{n:'Leque de adagas',d:'Lâminas para todos os lados',cd:7,lv:1},{n:'Passo sombrio',d:'Surge atrás do alvo com um golpe mortal',cd:9,lv:5},{n:'Fumaça',d:'Atordoa em volta e acelera os golpes',cd:18,lv:12},{n:'Mil Cortes',d:'Sombras cortam todos de uma vez',cd:46,lv:18}]},
 monge:{n:'Monge',d:'Bastão, chute e palma: bate rápido e devolve em dobro.',atk:.92,hp:1.4,int:.66,alc:1.9,cor:'#1fa89c',sem:1,
  sk:[{n:'Palma do trovão',d:'Acerta e empurra todos em volta',cd:7,lv:1},{n:'Voadora',d:'Um chute que cruza o campo e atordoa',cd:9,lv:5},{n:'Respiração',d:'Cura e acelera os golpes',cd:19,lv:12},{n:'Palma do Céu',d:'Uma mão dourada desce das nuvens',cd:48,lv:18}]},
 druida:{n:'Druida',d:'Chama raízes, cura e vira urso quando aperta.',atk:1.02,hp:1.04,int:1.02,alc:5.5,cor:'#7fa82e',sem:1,
  sk:[{n:'Raízes',d:'Brotam do chão e prendem o bando',cd:8,lv:1},{n:'Enxame',d:'Vespas picam quatro inimigos',cd:9,lv:5},{n:'Seiva',d:'Cura agora e continua curando',cd:20,lv:12},{n:'Fúria da Mata',d:'Uma árvore antiga se levanta e esmaga tudo',cd:50,lv:18}]},
 necro:{n:'Necromante',d:'Rouba vida e põe os mortos para trabalhar.',atk:1.08,hp:.96,int:1.05,alc:5.5,cor:'#4ae08a',
  sk:[{n:'Ossos em flor',d:'Ossos brotam do chão em área',cd:8,lv:1},{n:'Dreno',d:'Puxa a vida de três inimigos',cd:9,lv:5},{n:'Servos',d:'Dois mortos lutam por 12 segundos',cd:20,lv:12},{n:'Legião',d:'Um exército de almas atravessa o campo',cd:52,lv:18}]}};
// classe parecida, usada onde só importa se luta de perto ou de longe
const BASEC={guerreiro:'guerreiro',arqueiro:'arqueiro',mago:'mago',templario:'guerreiro',assassino:'guerreiro',necro:'mago',monge:'guerreiro',druida:'mago'};

// Bichos: hp/dano/ouro são multiplicadores; "noite" deixa mais comum à noite; "a" é o bônus da carta.
const BICHOS={
 geleia:{n:'Geleia da mata',b:'floresta',f:1,hp:.8,d:.7,v:1.7,a:'vida',t:'Lenta e gulosa. Engole folhas e, às vezes, botas.'},
 javali:{n:'Javali bravo',b:'floresta',f:2,hp:1.15,d:1,v:2.4,a:'dano',t:'Corre primeiro e pensa depois.'},
 cogumelo:{n:'Goblin saqueador',b:'floresta',f:4,hp:1,d:1.1,v:1.6,a:'regen',t:'Rouba primeiro e nem pergunta depois.'},
 lobo:{n:'Lobo cinzento',b:'floresta',f:6,hp:1.1,d:1.3,v:3.1,noite:1,a:'crit',t:'Bem mais comum à noite, sempre com a família.'},
 ent:{n:'Ent ancestral',b:'floresta',chefe:1,hp:1,d:1,v:1.5,a:'vida',t:'Guardião da mata. Algo o deixou com medo do fogo.'},
 escaravelho:{n:'Escaravelho real',b:'deserto',f:1,hp:1.2,d:.8,v:1.9,a:'def',t:'Carrega o sol nas costas, ou uma bola de outra coisa.'},
 cacto:{n:'Golem de areia',b:'deserto',f:2,hp:1,d:1.1,v:1.5,a:'chefe',t:'Desmonta com o vento e volta com o vento.'},
 cobra:{n:'Naja das dunas',b:'deserto',f:4,hp:.85,d:1.35,v:2.8,a:'vel',t:'Dança conforme a música, de preferência a dela.'},
 mumia:{n:'Múmia andarilha',b:'deserto',f:6,hp:1.4,d:1.15,v:1.7,noite:1,a:'xp',t:'Levanta quando o sol se põe. Odeia vento.'},
 escorpiao:{n:'Escorpião colossal',b:'deserto',chefe:1,hp:1,d:1,v:2,a:'dano',t:'Usa uma coroa que não é dele. De quem será?'}};
Object.assign(BICHOS,{
 pinguim:{n:'Coruja da neve',b:'gelo',f:1,hp:.9,d:.9,v:2.2,a:'vida',t:'Vira a cabeça toda para julgar você melhor.'},
 boneco:{n:'Elemental de gelo',b:'gelo',f:2,hp:1.3,d:.9,v:1.5,a:'def',t:'Um pedaço do inverno que resolveu andar.'},
 urso:{n:'Yeti',b:'gelo',f:4,hp:1.5,d:1.25,v:2.3,a:'dano',t:'Dorme oito meses. Você chegou no nono.'},
 espectro:{n:'Espectro da nevasca',b:'gelo',f:6,hp:.95,d:1.45,v:2.6,noite:1,a:'xp',t:'Conta histórias de quem se perdeu na neve.'},
 rei:{n:'Gigante do gelo',b:'gelo',chefe:1,hp:1,d:1,v:1.6,a:'chefe',t:'Levou a Primeira Brasa para aquecer um reino que já tinha congelado.'}});
Object.assign(BICHOS,{
 lodo:{n:'Zumbi do brejo',b:'pantano',f:1,hp:1,d:.85,v:1.6,a:'vida',t:'Já foi pescador. Sente saudade.'},
 sapao:{n:'Sapo-boi',b:'pantano',f:2,hp:1.2,d:1,v:2.2,a:'ouro',t:'Canta mal e muito alto.'},
 croco:{n:'Aranha do lodo',b:'pantano',f:4,hp:1.35,d:1.25,v:2.1,a:'dano',t:'A teia parecia só neblina.'},
 fatuo:{n:'Bruxa do pântano',b:'pantano',f:6,hp:.9,d:1.45,v:2.7,noite:1,a:'crit',t:'Siga a luz. Ou melhor, não siga.'},
 hidra:{n:'Hidra do Brejo',b:'pantano',chefe:1,hp:1,d:1,v:1.5,a:'regen',t:'Três cabeças e nenhuma concorda com a outra.'},
 fagulha:{n:'Geleia de magma',b:'vulcao',f:1,hp:.85,d:1,v:2.5,a:'vel',t:'Nasceu de uma tosse do vulcão.'},
 salam:{n:'Salamandra',b:'vulcao',f:2,hp:1.1,d:1.05,v:2.6,a:'crit',t:'Toma banho de lava aos domingos.'},
 golem:{n:'Golem de basalto',b:'vulcao',f:4,hp:1.7,d:1.15,v:1.4,a:'def',t:'Pensa uma vez por século. É hoje.'},
 morcego:{n:'Morcego de cinzas',b:'vulcao',f:6,hp:.9,d:1.4,v:3.1,noite:1,a:'xp',t:'Não enxerga. Também não erra.'},
 dragona:{n:'Mãe das Brasas',b:'vulcao',chefe:1,hp:1,d:1,v:1.9,a:'dano',t:'Toda fogueira do mundo é neta dela.'},
 nuvem:{n:'Gárgula',b:'ilhas',f:1,hp:.95,d:1,v:2,a:'esq',t:'Fica quieta até você passar por baixo.'},
 gaviao:{n:'Grifo selvagem',b:'ilhas',f:2,hp:1,d:1.15,v:3,a:'vel',t:'Mergulha antes de avisar.'},
 estatua:{n:'Guardião da fortaleza',b:'ilhas',f:4,hp:1.6,d:1.2,v:1.5,a:'def',t:'Pagou a promessa de nunca sair do posto.'},
 cadente:{n:'Djinn da tempestade',b:'ilhas',f:6,hp:1,d:1.4,v:2.6,noite:1,a:'ouro',t:'Oferece três desejos. Todos dele.'},
 tita:{n:'Cavaleiro celestial',b:'ilhas',chefe:1,hp:1,d:1,v:1.6,a:'chefe',t:'Conta as estrelas todas as noites. Falta uma.'}});
// Elementos: cada um vence o próximo (fogo > natureza > raio > gelo > fogo)
const ELEM={fogo:['Fogo','#ff8b34','natureza'],natureza:['Natureza','#7fe08a','raio'],raio:['Raio','#ffe27a','gelo'],gelo:['Gelo','#8fe8ff','fogo']};
for(const[e,l]of Object.entries({natureza:'geleia javali cogumelo ent cacto lodo sapao croco hidra',fogo:'escaravelho escorpiao mumia fagulha salam golem dragona morcego',gelo:'pinguim boneco urso espectro rei',raio:'lobo cobra fatuo nuvem gaviao estatua cadente tita'}))for(const k of l.split(' '))BICHOS[k].el=e;
const BIOMAS={
 floresta:{n:'Floresta de Musgo',vn:'Vila Musgo',off:0,rec:['madeira','erva'],pd:['serraria','herbario'],chefe:'ent'},
 deserto:{n:'Deserto Dourado',vn:'Oásis Dourado',off:10,rec:['minerio','cristal'],pd:['mina','lapidaria'],chefe:'escorpiao'},
 gelo:{n:'Picos de Gelo',vn:'Vila Floco',off:21,rec:['pele','gelo'],pd:['curtume','geleira'],chefe:'rei'},
 pantano:{n:'Pântano Sussurrante',vn:'Vila Palafita',off:32,rec:['raiz','veneno'],pd:['raizeiro','alambique'],chefe:'hidra'},
 vulcao:{n:'Garganta do Vulcão',vn:'Vila Fuligem',off:43,rec:['obsidiana','enxofre'],pd:['pedreira','fornalha'],chefe:'dragona'},
 ilhas:{n:'Ilhas Voadoras',vn:'Vila Nimbo',off:54,rec:['pluma','estrela'],pd:['ninhal','observatorio'],chefe:'tita'}};
const ORD=Object.keys(BIOMAS);
const NOVO_OVO={floresta:'ovo',deserto:'ovoD',gelo:'ovoG',pantano:'ovoP',vulcao:'ovoV',ilhas:'ovoI'},DO={floresta:'da floresta',deserto:'do deserto',gelo:'do gelo',pantano:'do pântano',vulcao:'do vulcão',ilhas:'das ilhas'};
const CURTO={floresta:'Floresta',deserto:'Deserto',gelo:'Gelo',pantano:'Pântano',vulcao:'Vulcão',ilhas:'Ilhas',evento:'Evento'},CORMAPA={floresta:['#4f9a48','#d9bb8c'],deserto:['#d9a25a','#fbe6b8'],gelo:['#8fb8d0','#f4fbff'],pantano:['#4d6a4a','#b8a878'],vulcao:['#5a3a3a','#ffab6a'],ilhas:['#6fb0e0','#f0f8e0']};
const VALREC={madeira:2,erva:3,minerio:8,cristal:14,pele:34,gelo:52,raiz:120,veneno:180,obsidiana:420,enxofre:600,pluma:1500,estrela:2200},TOVO={floresta:600,deserto:1800,gelo:3600,pantano:5400,vulcao:7200,ilhas:10800},PRECOVO={floresta:600,deserto:3500,gelo:30000,pantano:160000,vulcao:8e5,ilhas:4e6};
// Clima por bioma: muda a cada 8 minutos
const CLIMA={floresta:['Chuva','rec',40],deserto:['Tempestade de areia','sorte',30],gelo:['Nevasca','xp',25],pantano:['Névoa verde','esq',12],vulcao:['Chuva de cinzas','dano',15],ilhas:['Chuva de estrelas','ouro',40]};
const climaDe=z=>{const k=Math.floor(Date.now()/48e4)+ORD.indexOf(z);return(k*7919%97)%5<2?CLIMA[z]:null};
const MONT={
 bode:{n:'Cabra montada',v:1.45,a:'ouro',b:12,c:{},fz:'cabra'},
 cavalo:{n:'Cavalo da vila',v:1.2,a:'vel',b:4,c:{ouro:300,madeira:25}},
 javali:{n:'Javali de carga',v:1.3,a:'rec',b:8,c:{ouro:900,madeira:60}},
 camelo:{n:'Camelo veloz',v:1.5,a:'ouro',b:12,c:{ouro:12000,minerio:80},z:'deserto'},
 lobo:{n:'Lobo das trilhas',v:1.65,a:'dano',b:8,c:{ouro:45000,erva:300,cristal:150},z:'deserto'},
 urso:{n:'Urso-geada manso',v:1.8,a:'vida',b:14,c:{ouro:160000,pele:220,gelo:120},z:'gelo'},
 grifo:{n:'Grifo (voa)',v:2.1,a:'ouro',b:25,c:{ouro:6e6,obsidiana:200,enxofre:120},z:'vulcao'},
 dragao:{n:'Dragão das nuvens (voa)',v:2.5,a:'dano',b:18,c:{ouro:4e7,pluma:300,estrela:200},z:'ilhas'}};
// Relíquias só saem das masmorras; repetidas sobem de nível
const RELIQ={
 semente:{n:'Semente do Ent',z:'floresta',a:'vida',v:6,d:'Pulsa devagar, como se respirasse.'},
 sino:{n:'Sino de musgo',z:'floresta',a:'ouro',v:9,d:'Toca sozinho quando há moedas por perto.'},
 lanterna:{n:'Lanterna de vaga-lumes',z:'floresta',a:'xp',v:6,d:'Os vaga-lumes nunca foram embora.'},
 ampulheta:{n:'Ampulheta sem fim',z:'deserto',a:'off',v:12,d:'A areia sobe. Ninguém sabe por quê.'},
 olho:{n:'Olho da rainha',z:'deserto',a:'crit',v:2,d:'Pisca, se você não estiver olhando.'},
 ferrao:{n:'Ferrão dourado',z:'deserto',a:'dano',v:6,d:'Ainda quente ao toque.'},
 floco:{n:'Floco que não derrete',z:'gelo',a:'def',v:3,d:'Já passou por três fogueiras.'},
 chifre:{n:'Chifre da nevasca',z:'gelo',a:'chefe',v:10,d:'O som faz os grandes hesitarem.'},
 brasa:{n:'Lasca da Primeira Brasa',z:'gelo',a:'dano',v:9,d:'Pequena, mas reconhece a sua vila.'},
 lampiao:{n:'Lampião do brejo',z:'pantano',a:'esq',v:3,d:'Só ilumina o que você esqueceu.'},frasco:{n:'Frasco da hidra',z:'pantano',a:'regen',v:.6,d:'Enche sozinho, um pouco por noite.'},
 coracao:{n:'Coração de basalto',z:'vulcao',a:'vida',v:14,d:'Bate uma vez por hora.'},garra:{n:'Garra de brasa',z:'vulcao',a:'critd',v:18,d:'Risca até pedra.'},
 pena:{n:'Pena do primeiro voo',z:'ilhas',a:'vel',v:6,d:'Nunca toca o chão.'},astro:{n:'A estrela que faltava',z:'ilhas',a:'dano',v:16,d:'O Guardião chorou quando você a encontrou.'}};
const SALAS=5;

const PREDIOS={
 ferreiro:{n:'Ferreiro',d:'Refina cada parte do seu equipamento.',c:{ouro:40,madeira:6}},
 fazenda:{n:'Fazenda',d:'Mais canteiros e plantas que crescem mais rápido.',c:{ouro:70,madeira:10}},
 viveiro:{n:'Viveiro',d:'Choca ovos e treina os pets.',c:{ouro:110,madeira:14,erva:6}},
 guilda:{n:'Guilda',d:'Missões com recompensas melhores.',c:{ouro:220,madeira:22,erva:12}},
 mercado:{n:'Mercado',d:'Compra, vende e rende mais ouro.',c:{ouro:320,madeira:30,erva:20}},
 portal:{n:'Portal',d:'Leva a outros biomas e aumenta a experiência.',c:{ouro:550,madeira:42,erva:32}},
 serraria:{n:'Serraria',b:'floresta',r:'madeira',d:'Corta madeira sozinha.',c:{ouro:260,madeira:20}},
 herbario:{n:'Herbário',b:'floresta',r:'erva',d:'Cultiva ervas sozinho.',c:{ouro:260,erva:20}},
 mina:{n:'Mina',b:'deserto',r:'minerio',d:'Extrai minério sozinha.',c:{ouro:1800,madeira:80,minerio:20}},
 lapidaria:{n:'Lapidaria',b:'deserto',r:'cristal',d:'Lapida cristais sozinha.',c:{ouro:1800,madeira:80,cristal:15}}};
Object.assign(PREDIOS,{
 curtume:{n:'Curtume',b:'gelo',r:'pele',d:'Prepara peles sozinho.',c:{ouro:14000,minerio:200,pele:25}},
 geleira:{n:'Geleira',b:'gelo',r:'gelo',d:'Corta gelo eterno sozinha.',c:{ouro:14000,cristal:140,gelo:18}}});
Object.assign(PREDIOS,{
 raizeiro:{n:'Raizeiro',b:'pantano',r:'raiz',d:'Colhe raízes sozinho.',c:{ouro:9e4,pele:300,raiz:25}},alambique:{n:'Alambique',b:'pantano',r:'veneno',d:'Destila veneno sozinho.',c:{ouro:9e4,gelo:200,veneno:18}},
 pedreira:{n:'Pedreira',b:'vulcao',r:'obsidiana',d:'Quebra obsidiana sozinha.',c:{ouro:6e5,raiz:300,obsidiana:25}},fornalha:{n:'Fornalha',b:'vulcao',r:'enxofre',d:'Purifica enxofre sozinha.',c:{ouro:6e5,veneno:200,enxofre:18}},
 ninhal:{n:'Ninhal',b:'ilhas',r:'pluma',d:'Junta plumas sozinho.',c:{ouro:4e6,obsidiana:300,pluma:25}},observatorio:{n:'Observatório',b:'ilhas',r:'estrela',d:'Recolhe pó de estrela sozinho.',c:{ouro:4e6,enxofre:200,estrela:18}},
 doca:{n:'Lago',x:'fazenda',d:'Pesque no lago. Cada nível traz peixes melhores e mais iscas.',c:{ouro:160,madeira:24}},
 cozinha:{n:'Cozinha',x:'fazenda',d:'Pratos com efeito longo, feitos com a colheita, o quintal e o lago.',c:{ouro:260,madeira:30,erva:15}},
 alquimia:{n:'Alquimia',x:'guilda',d:'Poções que somam com a comida.',c:{ouro:600,madeira:40,erva:60}},
 casa:{n:'Casa do herói',x:'mercado',d:'Seu canto. Cada móvel dá um bônus pequeno, para sempre.',c:{ouro:900,madeira:90}},
 museu:{n:'Museu',x:'portal',d:'Expõe tudo o que você já encontrou.',c:{ouro:2500,madeira:120,minerio:20}}});
const NV_MAX=10;

const PETS={
 raposa:{n:'Raposa',o:'floresta',r:0,a:'dano',v:6},ourico:{n:'Ouriço',o:'floresta',r:0,a:'vida',v:8},
 sapo:{n:'Sapo',o:'floresta',r:1,a:'ouro',v:12},coruja:{n:'Coruja',o:'floresta',r:2,a:'xp',v:12},
 suricato:{n:'Suricato',o:'deserto',r:0,a:'rec',v:14},tartaruga:{n:'Tartaruga',o:'deserto',r:1,a:'def',v:8},
 besouro:{n:'Besouro-joia',o:'deserto',r:2,a:'sorte',v:18},dragao:{n:'Dragãozinho',o:'deserto',r:3,a:'dano',v:18}};
Object.assign(PETS,{
 lebre:{n:'Lebre-da-neve',o:'gelo',r:0,a:'vel',v:7},foca:{n:'Foca',o:'gelo',r:1,a:'ouro',v:24},
 alce:{n:'Alcezinho',o:'gelo',r:2,a:'vida',v:24},fenix:{n:'Fênix de gelo',o:'gelo',r:3,a:'dano',v:26}});
Object.assign(PETS,{
 axolote:{n:'Axolote',o:'pantano',r:1,a:'regen',v:1},libelula:{n:'Libélula',o:'pantano',r:2,a:'vel',v:13},
 lagarta:{n:'Lagartixa de brasa',o:'vulcao',r:1,a:'crit',v:7},fenixf:{n:'Fênix',o:'vulcao',r:3,a:'dano',v:36},
 nuvinha:{n:'Nuvenzinha',o:'ilhas',r:1,a:'off',v:40},grifinho:{n:'Grifinho',o:'ilhas',r:3,a:'dano',v:44},
 rena:{n:'Rena',o:'evento',r:2,a:'ouro',v:20},abobrinha:{n:'Abóbora viva',o:'evento',r:2,a:'sorte',v:20},galo:{n:'Galo de São João',o:'evento',r:2,a:'xp',v:20}});
const PESO_PET=[50,28,14,6];
const PERS={bravo:{n:'Bravo',a:'dano',v:5,d:'ataca com mais força'},preguicoso:{n:'Preguiçoso',a:'off',v:20,d:'rende mais enquanto você está fora'},curioso:{n:'Curioso',a:'sorte',v:10,d:'acha itens melhores'},guloso:{n:'Guloso',a:'ouro',v:10,d:'acha moedas em todo canto'},protetor:{n:'Protetor',a:'vida',v:7,d:'fica na sua frente'},esperto:{n:'Esperto',a:'xp',v:8,d:'aprende e ensina rápido'}};

const PLANTAS={
 trigo:{n:'Trigo',t:60,c:10,q:3,xp:4,v:7,b:'vida',bv:12},
 cenoura:{n:'Cenoura',t:600,c:45,q:5,xp:11,v:20,b:'vel',bv:10},
 abobora:{n:'Abóbora',t:2700,c:160,q:7,xp:32,v:55,b:'dano',bv:15},
 flor:{n:'Flor solar',t:10800,c:500,q:9,xp:95,v:150,b:'xp',bv:25,z:'deserto'},
 pimenta:{n:'Pimenta-de-gelo',t:18000,c:4000,q:10,xp:260,v:900,b:'critd',bv:40,z:'gelo'},
 lotus:{n:'Lótus da lua',t:28800,c:30000,q:12,xp:700,v:6000,b:'sorte',bv:60,z:'pantano'}};

const TAL={
 furia:{n:'Fúria',i:'arma',t:[['forca','Força','dano',4],['mira','Olho vivo','crit',1.5],['ritmo','Ritmo','vel',2],['carrasco','Carrasco','chefe',6]]},
 pedra:{n:'Pedra',i:'peito',t:[['vigor','Vigor','vida',5],['casca','Casca grossa','def',2],['seiva','Seiva','regen',.25],['vulto','Vulto','esq',1]]},
 trilha:{n:'Trilha',i:'amuleto',t:[['bolso','Bolso fundo','ouro',6],['estudo','Estudo','xp',5],['faro','Faro','sorte',5],['sonho','Sonho lúcido','off',6]]}};
const TAL_MAX=8;

// História principal. p() devolve [atual, total]; serve também de tutorial.
const HIST=[
 {t:'Primeira faísca',h:'A vila queimou em uma noite. Você acordou sozinho entre as cinzas, e a mata está inquieta.',o:'Derrote 6 bichos',p:s=>[s.c.mortes,6],r:{ouro:60,item:1}},
 {t:'Mãos à obra',h:'Entre as cinzas, algo ainda corta.',o:'Vista a sua arma nova',p:s=>[Object.values(s.eq).filter(Boolean).length,1],r:{ouro:30,madeira:6}},
 {t:'O fogo que serve',h:'Tomé, o ferreiro, voltou da mata. Só pede um teto para a bigorna.',o:'Reconstrua o Ferreiro',p:s=>[s.pd.ferreiro,1],r:{ouro:70,madeira:10},v:'ferreiro'},
 {t:'Trilha adentro',h:'Tomé diz que ouviu a floresta chorar naquela noite.',o:'Chegue à fase 3 da floresta',p:s=>[s.best.floresta,3],r:{ouro:60,madeira:12}},
 {t:'Terra boa',h:'Cinza também é adubo.',o:'Reconstrua a Fazenda',p:s=>[s.pd.fazenda,1],r:{trigo:3,ouro:50},v:'fazenda'},
 {t:'Primeira colheita',h:'Dona Cida planta trigo e cantarola. Faz tempo que ninguém cantava aqui.',o:'Colha 2 plantas',p:s=>[s.c.colheitas,2],r:{madeira:14,erva:8},v:'fazenda'},
 {t:'Algo se mexe no ninho',h:'Há ovos na mata, sem mãe por perto. Alguém precisa cuidar deles.',o:'Reconstrua o Viveiro',p:s=>[s.pd.viveiro,1],r:{ovo:1},v:'viveiro'},
 {t:'Companhia',h:'Fique perto. Eles se apegam ao primeiro rosto.',o:'Choque um ovo',p:s=>[s.c.ovos,1],r:{trigo:8,ouro:100},a:'pets'},
 {t:'Do seu jeito',h:'Lutar é fácil. Difícil é decidir como.',o:'Gaste 2 pontos de talento',p:s=>[Object.values(s.tal).reduce((a,b)=>a+b,0),2],r:{po:20},a:'heroi'},
 {t:'O maior do bando',h:'Um bicho enorme guarda a trilha.',o:'Vença a fase 5 da floresta',p:s=>[s.best.floresta-1,5],r:{ouro:200,madeira:32,erva:14}},
 {t:'Gente de novo',h:'Viajantes viram a fumaça da chaminé e pararam para perguntar.',o:'Reconstrua a Guilda',p:s=>[s.pd.guilda,1],r:{ouro:150,po:20},v:'guilda'},
 {t:'Vizinhos',h:'A Vila Musgo também perdeu muito. Comece pela serraria deles.',o:'Construa a Serraria na Vila Musgo',p:s=>[s.pd.serraria,1],r:{madeira:30,ovo:1},m:1},
 {t:'Moeda na praça',h:'Onde há pão, há quem venda pão.',o:'Reconstrua o Mercado',p:s=>[s.pd.mercado,1],r:{ouro:250,erva:20},v:'mercado'},
 {t:'O guardião com medo',h:'O Ent ancestral não protege a mata. Ele está se escondendo de alguém.',o:'Vença o Ent, na fase 10',p:s=>[s.best.floresta-1,10],r:{ouro:600,item:2,ovo:1,madeira:30}},
 {t:'Pedra que canta',h:'No tronco do Ent havia uma runa de areia. O portal reconhece o símbolo.',o:'Reconstrua o Portal',p:s=>[s.pd.portal,1],r:{ouro:400,ovoD:1},v:'portal'},
 {t:'Areia nos sapatos',h:'Do outro lado, calor, silêncio e pegadas grandes demais.',o:'Chegue à fase 3 do deserto',p:s=>[s.best.deserto,3],r:{minerio:20,cristal:10},m:1},
 {t:'Fundo da mina',h:'Os mineiros do Oásis viram quem levou o fogo. Só falam depois de voltar ao trabalho.',o:'Construa a Mina no Oásis Dourado',p:s=>[s.pd.mina,1],r:{minerio:30,ovoD:1},m:1},
 {t:'A coroa roubada',h:'"Tinha uma coroa de brasa e ferrões." O Escorpião-Rei sabe o nome de quem deu a ordem.',o:'Vença o Escorpião-Rei, na fase 10 do deserto',p:s=>[s.best.deserto-1,10],r:{ouro:5000,item:3,ovoD:2}},
 {t:'O que há embaixo',h:'"Quem mandou queimar a vila dorme no gelo." O portal só aceita quem já desceu às cavernas.',o:'Vença uma masmorra',p:s=>[s.c.masm||0,1],r:{chave:2,po:80},m:1},
 {t:'Frio na praça',h:'A runa de gelo acendeu sozinha. Do outro lado, alguém sopra uma fogueira apagada.',o:'Viaje aos Picos de Gelo',p:s=>[s.zona==='gelo'||s.best.gelo>1?1:0,1],r:{ouro:9000,ovoG:1},m:1},
 {t:'Vila Floco',h:'Eles queimam móveis para passar a noite. "O Rei prometeu trazer fogo", dizem. "E trouxe. O seu."',o:'Construa o Curtume na Vila Floco',p:s=>[s.pd.curtume,1],r:{pele:60,gelo:30},m:1},
 {t:'Sela e coragem',h:'As trilhas são longas demais a pé. Tomé forjou estribos.',o:'Consiga uma montaria',p:s=>[Object.keys(s.montas).length,1],r:{ouro:12000,chave:1},a:'heroi'},
 {t:'A Primeira Brasa',h:'O Rei do Inverno não queria a sua vila. Queria o que ardia no meio dela.',o:'Vença o Rei do Inverno, na fase 10 do gelo',p:s=>[s.best.gelo-1,10],r:{ouro:80000,item:4,ovoG:2}},
 {t:'Água que lembra',h:'A Brasa voltou, mas queima baixo. No pântano, a água guarda a memória de como ela nasceu.',o:'Vença a Hidra, na fase 10 do pântano',p:s=>[s.best.pantano-1,10],r:{ouro:6e5,item:4,ovoP:2}},
 {t:'De onde vem o fogo',h:'A água mostrou um vulcão e um par de olhos dourados. "Minha neta", disse uma voz, "está com frio."',o:'Vença a Mãe das Brasas, na fase 10 do vulcão',p:s=>[s.best.vulcao-1,10],r:{ouro:4e6,item:4,ovoV:2}},
 {t:'Asas',h:'Ela riu ao perder. "Agora suba. A primeira faísca não veio da terra."',o:'Consiga uma montaria que voa',p:s=>[s.montas.grifo||s.montas.dragao?1:0,1],r:{chave:3,po:400},a:'heroi'},
 {t:'A estrela que faltava',h:'Lá em cima, alguém conta as estrelas em voz alta e sempre para no mesmo número.',o:'Vença o Guardião das Estrelas, na fase 10 das ilhas',p:s=>[s.best.ilhas-1,10],r:{ouro:3e7,item:4,ovoI:3}}];

const MISS=[
 {k:'mortes',o:n=>`Derrote ${n} bichos`,q:l=>40+l*3},{k:'colheitas',o:n=>`Colha ${n} canteiros`,q:()=>4,pr:'fazenda'},
 {k:'itens',o:n=>`Encontre ${n} equipamentos`,q:l=>8+(l>>2)},{k:'chefes',o:n=>`Vença ${n} chefes de fase`,q:()=>2},
 {k:'recic',o:n=>`Recicle ${n} equipamentos`,q:()=>8},{k:'refino',o:n=>`Refine ${n} vezes no ferreiro`,q:()=>4,pr:'ferreiro'},
 {k:'toques',o:n=>`Acerte ${n} toques nos bichos`,q:()=>40},{k:'dourados',o:n=>`Pegue ${n} bicho dourado`,q:()=>1},
 {k:'comida',o:n=>`Alimente os pets ${n} vezes`,q:()=>5,pr:'viveiro'}];
const CARTA_NV=[1,3,7,15,30], CARTA_V={critd:3,sorte:3,rec:3,off:4,ouro:3,esq:.5,dano:1.5,vida:2,regen:.1,crit:.6,def:.8,chefe:2,vel:.8,xp:2};

// Os 10 primeiros lugares de cada bioma, com marco próprio; o traçado e os demais nomes ficam em mapa.js.
const NLUG={floresta:['Acampamento velho','Pedras em círculo','Lago dos sapos','Toco gigante','Roda de cogumelos','Arco esquecido','Carroça quebrada','Tronco oco','Campo das flores','Estátua do guardião'],
 deserto:['Acampamento de areia','Obelisco','Olho-d\'água','Colunas caídas','Costelas do gigante','Arco do sol','Caravana perdida','Jardim de cristais','Vasos da rainha','Estátua sem rosto'],
 gelo:['Acampamento nevado','Círculo de gelo','Lago congelado','Navio encalhado','Árvore de cristal','Arco de gelo','Trenó perdido','Iglu vazio','Fontes quentes','Trono do inverno'],
 pantano:['Palafita vazia','Pedras do sussurro','Poço verde','Toco oco','Roda de lampiões','Portão afundado','Bote furado','Tronco dormente','Jardim de lótus','Ídolo de lodo'],
 vulcao:['Acampamento de fuligem','Dentes de basalto','Lago de lava','Forja antiga','Ossos da fera','Arco de brasa','Carroça de minério','Cristais de enxofre','Chaminés','Trono de cinzas'],
 ilhas:['Pouso das nuvens','Círculo de vento','Espelho do céu','Colunas do templo','Jardim suspenso','Arco do amanhecer','Barco voador','Cristais de estrela','Campo de cata-ventos','Relógio das estrelas']};

// Pedidos dos moradores: entregam ouro e reputação da vila; a reputação dá um bônus permanente
const GENTE=['Tomé, o ferreiro','Dona Cida','Bento, o vendedor','Lia, a caçadora','Seu Nico','Iara do viveiro'];
const FALA=['Preciso disto até o fim do dia.','Se puder ajudar, a vila agradece.','É para a festa da fogueira.','Meu avô fazia muito com isso.','Não conte a ninguém, é surpresa.','Prometi aos vizinhos.'];
const REPN=[0,4,10,20,35,55,80,110];
// Conquistas: v() devolve o valor atual; cada degrau rende pó e chave
const CONQ=[
 {n:'Caçador',v:s=>s.c.mortes,g:[100,1000,5000,25000],d:'bichos vencidos'},{n:'Derruba-gigantes',v:s=>s.c.chefes,g:[5,25,100,400],d:'chefes vencidos'},
 {n:'Viajante',v:s=>Object.values(s.lug).reduce((a,l)=>a+l.length,0),g:[5,30,90,200],d:'lugares descobertos'},{n:'Mãos na terra',v:s=>s.c.colheitas,g:[20,100,500,2000],d:'canteiros colhidos'},
 {n:'Amigo dos bichos',v:s=>Object.keys(s.pets).length,g:[2,5,9,12],d:'pets na coleção'},{n:'Das profundezas',v:s=>s.c.masm,g:[1,10,30,100],d:'masmorras vencidas'},
 {n:'Alpinista',v:s=>s.torre,g:[5,15,40,100],d:'andares da torre'},{n:'Construtor',v:s=>Object.values(s.pd).reduce((a,b)=>a+b,0),g:[6,25,60,120],d:'níveis de prédios'},
 {n:'Dedo de ouro',v:s=>s.c.dourados,g:[1,10,50,200],d:'bichos dourados'},{n:'Boa vizinhança',v:s=>s.rep,g:[3,15,50,110],d:'pedidos entregues'}];
