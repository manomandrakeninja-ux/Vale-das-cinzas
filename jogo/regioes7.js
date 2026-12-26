// Dez regiões novas e mais de cem bichos. Cada região nova usa a máquina de uma antiga ("base"), com cores, cenário, moradores, relíquias e chefe próprios.
const R7={
 outono:{base:'floresta',n:'Bosque de Outono',vn:'Vila Castanha',off:6,rec:['madeira','pele'],chefe:'folharal',req:'floresta',ovo:'O',d:'do bosque',c:'Outono',mapa:['#b0602a','#f0d090'],clima:['Vento de folhas','vel',10],tovo:1500,povo:4000,ch:['#c07a34','#a85a28','#d8a044'],tn:['#ffb070',.35],cor:[[.17,.46,.06,1.15,1.1]],rio:['#4fa0c0','#a8dce8']},
 cogumelos:{base:'selva',n:'Vale dos Cogumelos',vn:'Vila Chapéu',off:18,rec:['erva','veneno'],chefe:'fungao',req:'ruinas',ovo:'F',d:'dos cogumelos',c:'Cogumelos',mapa:['#5a4a7a','#d8b8e0'],clima:['Chuva de esporos','sorte',35],tovo:3000,povo:2e4,ch:['#6a5a88','#4f4470','#8a78a8'],tn:['#c08aff',.35],cor:[[.17,.46,.78,.75,1]],rio:['#b05ae0','#f0b0ff']},
 salina:{base:'deserto',n:'Salar Espelhado',vn:'Vila Espelho',off:22,rec:['cristal','minerio'],chefe:'salgema',req:'deserto',ovo:'L',d:'do salar',c:'Salar',mapa:['#e0b8c8','#ffffff'],clima:['Sol a pino','critd',25],tovo:3600,povo:5e4,ch:['#f0e0e4','#e0c0cc','#ffffff'],tn:['#ffd8ea',.4],cor:[[.03,.17,.94,.35,1.18]],rio:['#ff9ac0','#ffe0ec']},
 aurora:{base:'gelo',n:'Tundra da Aurora',vn:'Vila Boreal',off:29,rec:['gelo','pele'],chefe:'auror',req:'gelo',ovo:'A',d:'da tundra',c:'Aurora',mapa:['#2a6a7a','#b0f4e0'],clima:['Aurora','xp',28],tovo:4800,povo:1.2e5,ch:['#8ab8c8','#6a98b8','#b8e8e0'],tn:['#3fd0b0',.5],cor:[[.45,.7,.47,1.3,.86]],rio:['#4ae0c0','#c0fff0']},
 canion:{base:'deserto',n:'Cânion Rubro',vn:'Vila Barranco',off:34,rec:['minerio','pele'],chefe:'condor',req:'selva',ovo:'N',d:'do cânion',c:'Cânion',mapa:['#a0402a','#f0b080'],clima:['Vento quente','dano',12],tovo:5200,povo:2e5,ch:['#b8563a','#94402c','#d87a4a'],tn:['#ff8a5a',.4],cor:[[.03,.17,.025,1.25,.78]],rio:['#3f9ac0','#8fd8e6']},
 mangue:{base:'pantano',n:'Mangue das Lanternas',vn:'Vila Candeia',off:41,rec:['raiz','madeira'],chefe:'lanterna',req:'pantano',ovo:'T',d:'do mangue',c:'Mangue',mapa:['#24405a','#ffd070'],clima:['Maré de luz','rec',45],tovo:6600,povo:5e5,ch:['#3a5a62','#2a4450','#4f7a78'],tn:['#3a5a9a',.6],cor:[[.17,.5,.52,.9,.8]],rio:['#2f6a9a','#ffd070']},
 engrenagem:{base:'ruinas',n:'Cidade das Engrenagens',vn:'Vila Corda',off:46,rec:['minerio','enxofre'],chefe:'automato',req:'cemiterio',ovo:'E',d:'das engrenagens',c:'Engrenagens',mapa:['#6a5030','#f0c870'],clima:['Vapor','vel',14],tovo:7400,povo:8e5,ch:['#7a6448','#5e4a34','#9a8058'],tn:['#d8a860',.45],cor:[[0,1,.09,2.6,.92]],rio:['#c87a2a','#ffd08a']},
 cinzas:{base:'vulcao',n:'Planície das Cinzas',vn:'Vila Borralho',off:52,rec:['obsidiana','raiz'],chefe:'cinzeiro',req:'vulcao',ovo:'Z',d:'das cinzas',c:'Cinzas',mapa:['#6a6468','#d8d0cc'],clima:['Chuva de cinza','def',8],tovo:8600,povo:1.8e6,ch:['#7a7478','#5e585c','#989094'],tn:['#a8a0a4',.55],cor:[[0,1,.04,.35,1.3]],rio:['#ff7a3a','#ffd08a']},
 cristalina:{base:'cemiterio',n:'Gruta Cristalina',vn:'Vila Prisma',off:58,rec:['cristal','estrela'],chefe:'prisma',req:'mar',ovo:'X',d:'da gruta',c:'Gruta',mapa:['#3a3a7a','#a0f0ff'],clima:['Luz partida','crit',8],tovo:9600,povo:4e6,ch:['#5a5a98','#444480','#7a80c0'],tn:['#7a6aff',.55],cor:[[0,1,.62,2,1.25]],rio:['#4ad0ff','#e0b0ff']},
 vazio:{base:'ilhas',n:'Fenda do Vazio',vn:'Vila Última',off:68,rec:['estrela','obsidiana'],chefe:'semnome',req:'ilhas',ovo:'Y',d:'da fenda',c:'Vazio',mapa:['#2a1a4a','#c08aff'],clima:['Silêncio','chefe',20],tovo:12000,povo:2e7,ch:['#4a3a78','#382a60','#6a54a0'],tn:['#5a2aa0',.75],cor:[[0,1,.74,1.1,.55]],rio:['#8a3aff','#e0b0ff']}};
const NOV7=Object.keys(R7),bz=b=>R7[b]?R7[b].base:b;
for(const z of NOV7){const r=R7[z];BIOMAS[z]={n:r.n,vn:r.vn,off:r.off,rec:r.rec,pd:[],chefe:r.chefe,req:r.req,base:r.base};NOVO_OVO[z]='ovo'+r.ovo;DO[z]=r.d;CURTO[z]=r.c;CORMAPA[z]=r.mapa;CLIMA[z]=r.clima;TOVO[z]=r.tovo;PRECOVO[z]=r.povo}
ORD.push(...NOV7);LATERAL.push(...NOV7);
// ---------- bichos: chave da região > "nome|modelo|cor|fase|elemento|bônus|texto" ("!" no fim: comum à noite) ----------
const BI7={
 floresta:`Geleia de mel|geleia|#e0a030|3|natureza|ouro|Gruda na bota e no bom humor.
Porco-do-mato|javali|#4a4a58|5|natureza|vida|Primo do javali. Não se falam.
Goblin lenhador|cogumelo|#b0663a|7|fogo|rec|Cobra por árvore e derruba a errada.
Lobo das folhas|lobo|#5a9a3a|8|natureza|vel|Você só vê quando a moita pisca.
Geleia real|geleia|#b04ad0|9|raio|xp|Exige ser chamada de Vossa Moleza.
Javali de presa dourada|javali|#e0b040|11|fogo|ouro|As presas são de verdade. O orgulho também.
Goblin feiticeiro|cogumelo|#6a4ac0|12|raio|crit|Aprendeu magia pela metade. A outra metade explode.
Lobo da lua|lobo|#a8c0f0|14|gelo|critd|Uiva afinado.!`,
 deserto:`Escaravelho de jade|escaravelho|#3fb07a|3|natureza|def|Um colecionador pagaria caro. Ele sabe.
Golem de sal|cacto|#e8e4dc|5|gelo|vida|Não chora. Derreteria.
Cascavel|cobra|#b8603a|7|fogo|vel|Avisa antes. É a parte educada dela.
Múmia do escriba|mumia|#6a8ac0|8|raio|xp|Ainda procura um erro na linha doze.
Escaravelho solar|escaravelho|#ffc23d|9|fogo|sorte|Empurra um sol de estimação.
Golem de vidro|cacto|#7ac8d8|11|raio|esq|Bonito, frágil e muito bravo com isso.
Naja real|cobra|#7a3ac0|12|natureza|chefe|A coroa vem de nascença.
Sacerdote enfaixado|mumia|#d04a3a|14|fogo|critd|Reza ao contrário.!`,
 gelo:`Coruja da aurora|pinguim|#5ad0b0|3|raio|xp|As penas mudam de cor quando ela mente.
Elemental de granizo|boneco|#c8d8f0|5|gelo|dano|Cai em cima de quem reclama do tempo.
Yeti velho|urso|#b8a8a0|7|gelo|vida|Conta que era maior. Todos concordam.
Espectro do náufrago|espectro|#5a8ae0|8|gelo|off|O barco congelou no meio da frase.
Coruja-rainha|pinguim|#e0b0f0|9|raio|sorte|Julga em última instância.
Elemental azul|boneco|#3a6ae0|11|gelo|def|O frio que o próprio frio evita.
Yeti xamã|urso|#d06a4a|12|fogo|regen|Dança para o sol aparecer. Nunca deu certo.
Dama da nevasca|espectro|#f0f4ff|14|gelo|critd|Convida todos para entrar. Ninguém sai.!`,
 pantano:`Zumbi coberto de limo|lodo|#5aa04a|3|natureza|regen|O limo está vivo. Ele, nem tanto.
Sapo venenoso|sapao|#e04a7a|5|natureza|crit|Essa cor quer dizer "não".
Aranha-tecelã|croco|#8a5ac0|7|natureza|sorte|Faz redes sob encomenda.
Bruxa dos sapos|fatuo|#6ab04a|8|natureza|xp|Os sapos são ex-namorados.
Zumbi pescador|lodo|#4a7ab0|9|gelo|rec|Pescou a própria bota.
Sapo-rei|sapao|#f0c040|11|raio|ouro|Espera um beijo. Vai esperar sentado.
Aranha de cristal|croco|#6ad0e0|12|gelo|esq|A teia toca música quando venta.
Bruxa da meia-noite|fatuo|#4a3a8a|14|raio|critd|Só atende com hora marcada.!`,
 vulcao:`Geleia de carvão|fagulha|#5a4e54|3|fogo|rec|Suja tudo que abraça.
Salamandra azul|salam|#3a8af0|5|fogo|dano|A chama azul é a mais quente. Ela conta isso para todos.
Golem de brasa|golem|#f06a2a|7|fogo|vida|Bom para assar castanha. De longe.
Morcego de fogo|morcego|#ff8a2a|8|fogo|vel|Apaga quando fica triste.
Geleia de enxofre|fagulha|#e0d040|9|natureza|def|Você sente o cheiro antes.
Salamandra anciã|salam|#a03a6a|11|fogo|xp|Lembra de quando o vulcão era morro.
Golem de obsidiana|golem|#5a3a8a|12|raio|chefe|Corta quem encosta.
Morcego das profundezas|morcego|#8a2a3a|14|fogo|crit|Dorme na garganta do vulcão.!`,
 ilhas:`Gárgula de mármore|nuvem|#f0ece4|3|raio|def|Posou para uma estátua e gostou.
Grifo da aurora|gaviao|#f0a0c0|5|raio|vel|Só voa de manhã cedo.
Guardião de bronze|estatua|#c08a4a|7|raio|vida|Terceiro lugar. Ainda dói.
Djinn da brisa|cadente|#7ae0c0|8|natureza|esq|Os desejos dele vêm com letra miúda.
Gárgula rosada|nuvem|#e08aa0|9|raio|sorte|Pegou sol demais.
Grifo do trovão|gaviao|#5a6ae0|11|raio|dano|Chega antes do barulho.
Guardião de ouro|estatua|#f0c030|12|raio|ouro|Primeiro lugar. Lembra você disso.
Djinn do eclipse|cadente|#5a3a8a|14|raio|critd|Aparece quando a luz pisca.!`,
 ruinas:`Rato de armadura|rato|#8a9ab0|3|natureza|def|A armadura era de um dedal.
Saqueadora mascarada|ladrao|#b04a6a|5|fogo|sorte|Rouba e deixa recibo.
Orc de guerra|orc|#a04a2a|7|fogo|dano|Tem um plano. O plano é bater.
Cavaleiro sem nome|corrompido|#4a5a7a|8|raio|vida|Perdeu o nome numa aposta.
Rei dos ratos|rato|#d0a030|9|natureza|ouro|A corte cabe numa gaveta.
Assassino da coroa|ladrao|#4a4a5e|11|raio|crit|Foi contratado. Não lembra por quem.
Orc xamã|orc|#5a9a5a|12|natureza|regen|Os espíritos respondem com atraso.
Cavaleiro da lua negra|corrompido|#5a3a9a|14|raio|critd|Só luta quando a lua não vê.!`,
 selva:`Jiboia coral|jiboia|#e0503a|3|natureza|crit|Faixa vermelha com preta. Corra.
Caçadora da névoa|cacador|#6a9ac0|5|natureza|esq|Você ouviu? Tarde demais.
Urso de óculos|ursopardo|#5a4a4a|7|natureza|xp|Lê pegadas em voz alta.
Fênix verde|fenixm|#4ad07a|8|natureza|regen|Renasce em forma de broto.
Jiboia dourada|jiboia|#e0b83a|9|natureza|ouro|Guarda um tesouro e o digere devagar.
Caçador das sombras|cacador|#6a4a9a|11|raio|dano|A flecha chega antes do arco.
Urso da montanha|ursopardo|#b0a090|12|gelo|vida|Desceu para reclamar do barulho.
Fênix azul|fenixm|#4a8af0|14|raio|critd|O fogo dela é gelado.!`,
 cemiterio:`Esqueleto coveiro|esqueleto|#b0a080|3|gelo|rec|Enterrou a si mesmo. Serviço bem feito.
Cão de três donos|caoabismo|#9a6a6a|5|fogo|vel|Volta para casa. Só não sabe qual.
Ceifador aprendiz|ceifador|#6a8a9a|7|gelo|xp|Está em período de experiência.
Lobisomem cinzento|lobisomem|#a0a0b0|8|raio|vida|Aposentado. Faz bico em noite de lua.
Esqueleto de ouro|esqueleto|#f0c850|9|gelo|ouro|Morreu rico.
Cão espectral|caoabismo|#5ae0c0|11|gelo|esq|Atravessa a parede e esquece a coleira.
Ceifador rubro|ceifador|#c03a4a|12|fogo|chefe|Trabalha por comissão.
Lobisomem alfa|lobisomem|#4a4a58|14|raio|critd|A lua pede licença a ele.!`,
 mar:`Caranguejo-violinista|caranguejo|#f08a5a|3|gelo|sorte|Toca mal, mas com sentimento.
Pirata de água doce|piratam|#5aa07a|5|natureza|ouro|Enjoa em mar aberto.
Guardião do recife|guardamar|#f07a9a|7|gelo|vida|Regula a visita aos corais.
Sombra luminosa|abissal|#4af0e0|8|raio|xp|Uma contradição que morde.
Caranguejo-rei|caranguejo|#d03a3a|9|gelo|def|Anda de lado, mas com pompa.
Contramestre afogado|piratam|#4a5ab0|11|raio|dano|Ainda dá ordens à tripulação de bolhas.
Guardião das profundezas|guardamar|#3a5aa8|12|gelo|chefe|O peso do mar inteiro em cada soco.
Abissal ancestral|abissal|#8a3ac0|14|raio|critd|Viu o fundo. O fundo viu de volta.!`,
 outono:`Geleia de caqui|geleia|#f07a2a|1|natureza|vida|Doce por fora, brava por dentro.
Javali malhado|javali|#a05a3a|2|natureza|dano|As manchas são de lama. Quase todas.
Goblin espantalho|cogumelo|#e0b84a|4|fogo|sorte|Os corvos riem dele.
Lobo ruivo|lobo|#d0602a|6|fogo|vel|Some no tapete de folhas.
Urso do mel|ursopardo|#c08030|8|natureza|regen|Está estocando para o inverno. Você serve.
Espantalho vivo|mumia|#d0a050|10|fogo|critd|Alguém lhe deu um coração. Por engano.!
*folharal|Rei das Folhas|antigo|#e0662a|natureza|vida|Cada folha que cai é um dia que ele esquece.`,
 cogumelos:`Geleia de esporo|geleia|#b05ae0|1|natureza|regen|Espirra e vira duas.
Sapo-cogumelo|sapao|#e04a5a|2|natureza|vida|Nem sapo nem cogumelo. Pergunte e ele chora.
Goblin chapeleiro|cogumelo|#d03a4a|4|fogo|sorte|Faz chapéus com os vizinhos.
Aranha-micélio|croco|#e8e0d0|6|natureza|crit|A teia dela liga a floresta toda.
Golem de trufa|golem|#8a6a5a|8|natureza|ouro|Vale uma fortuna por quilo.
Fada carnívora|fatuo|#ff8ae0|10|raio|critd|Linda. Não chegue perto.!
*fungao|Mãe dos Esporos|coracao|#c04ae0|natureza|regen|Tudo aqui nasceu dela, e tudo volta para ela.`,
 salina:`Caranguejo de sal|caranguejo|#f4f0ec|1|gelo|def|Já vem temperado.
Múmia salgada|mumia|#e8e0e8|2|gelo|vida|Bem conservada.
Golem de quartzo|cacto|#f0b8d0|4|raio|esq|Emite um zumbido. É vaidade.
Naja branca|cobra|#f8f4f0|6|raio|vel|No espelho do chão, parecem duas.
Elemental de salmoura|boneco|#f0a0c0|8|gelo|rec|Dá sede só de olhar.
Miragem|espectro|#ffd0e8|10|raio|critd|Você tem certeza de que ela está aí?!
*salgema|Rainha do Sal|escorpiao|#ffe0ec|gelo|critd|O céu e o chão são dela. Você está no meio.`,
 aurora:`Coruja boreal|pinguim|#6af0c0|1|raio|xp|Pousa nas luzes do céu.
Lobo da aurora|lobo|#6ae0d0|2|gelo|vel|Caça o próprio reflexo.
Yeti das luzes|urso|#8a9af0|4|gelo|vida|Dança quando acha que ninguém vê.
Cristal andante|boneco|#50f0b0|6|raio|def|Uma pedra com lugar para ir.
Grifo polar|gaviao|#d0f0ff|8|gelo|esq|Troca de penas e de humor no mesmo dia.
Valquíria fria|espectro|#b08aff|10|raio|critd|Escolhe quem cai. Hoje, você.!
*auror|Mamute da Aurora|mamute|#5ae0c8|gelo|xp|As luzes do céu nascem do bafo dele.`,
 canion:`Rato do cânion|rato|#c0603a|1|fogo|esq|Conhece todos os atalhos. Não conta.
Bandoleiro|ladrao|#a0402a|2|fogo|ouro|A bolsa ou a vida. Ele aceita parcelado.
Orc mineiro|orc|#c07a4a|4|fogo|rec|Cava desde ontem de um século atrás.
Águia-ruiva|gaviao|#c04a2a|6|raio|vel|O eco avisa. Sempre atrasado.
Golem de arenito|cacto|#e06a3a|8|natureza|vida|Perde um pedaço por passo.
Coiote fantasma|caoabismo|#f0a070|10|fogo|critd|Ri da piada que você ainda não contou.!
*condor|Serpe do Cânion|serpeosso|#e0562a|fogo|dano|O vento do cânion é a respiração dela.`,
 mangue:`Caranguejo-lanterna|caranguejo|#ffc060|1|fogo|sorte|Ilumina o próprio jantar.
Zumbi canoeiro|lodo|#5a7a9a|2|gelo|off|Leva passageiros. Só de ida.
Jiboia-d'água|jiboia|#3a8ab0|4|gelo|regen|O tronco que você ia pisar.
Sapo-lampião|sapao|#ffd050|6|fogo|xp|Engoliu uma vela em criança.
Guardião do mangue|guardamar|#4a9a7a|8|natureza|vida|Raiz por raiz, segura a maré.
Vaga-lume gigante|cadente|#ffe060|10|raio|critd|A luz pisca em código. É um palavrão.!
*lanterna|Hidra das Lanternas|hidra|#3a7ae0|gelo|rec|Cada cabeça carrega uma luz. Siga a errada.`,
 engrenagem:`Rato de corda|rato|#c89a50|1|raio|vel|Para no meio da mordida.
Sentinela de latão|estatua|#d0a040|2|raio|def|Pergunta a senha desde a inauguração.
Morcego a vapor|morcego|#a87a50|4|fogo|esq|Assobia quando esquenta.
Soldado de engrenagens|corrompido|#c0803a|6|raio|dano|Marcha certinho. Para o lado errado.
Golem-caldeira|golem|#d07a3a|8|fogo|vida|Não aumente a pressão.
Autômato defeituoso|esqueleto|#e0b060|10|raio|critd|Repete a mesma frase. A mesma frase.!
*automato|Regente de Latão|vaelen|#e0a840|raio|def|O rei morreu. O relógio dele continua governando.`,
 cinzas:`Geleia de cinza|fagulha|#a8a0a4|1|fogo|vida|O que sobrou de uma geleia de magma.
Cão de cinza|caoabismo|#b0a8a8|2|fogo|vel|Espera o dono voltar da erupção.
Zumbi calcinado|lodo|#7a6460|4|fogo|dano|Passou do ponto.
Fênix apagada|fenixm|#a09898|6|gelo|regen|Procura um fósforo.
Gárgula queimada|nuvem|#8a7470|8|fogo|def|Rachou, mas não caiu.
Ceifador das cinzas|ceifador|#c0b8b8|10|gelo|critd|Chegou tarde. Já não havia ninguém.!
*cinzeiro|Dragão de Cinzas|dragona|#b0a8ac|fogo|chefe|Queimou tanto que virou o que queimava.`,
 cristalina:`Escaravelho prisma|escaravelho|#5ae0f0|1|raio|sorte|Divide a luz e a paciência.
Aranha de safira|croco|#4a6af0|2|gelo|ouro|Oito olhos e nenhum quilate a menos.
Elemental de ametista|boneco|#b05af0|4|raio|xp|Canta uma nota só, a certa.
Morcego de cristal|morcego|#7af0e0|6|raio|esq|Quebra ao pousar. Pousa pouco.
Guardião de diamante|estatua|#d8f4ff|8|gelo|def|Nada risca. Ele tentou.
Eco|abissal|#ff7ae0|10|raio|critd|Repete o seu último golpe.!
*prisma|Colosso de Prisma|rei|#ff8ae8|raio|crit|Dentro dele há sete colossos menores.`,
 vazio:`Geleia do vazio|geleia|#7a4ad0|1|raio|vida|Ocupa menos espaço do que devia.
Olho caído|cadente|#9a4af0|2|raio|xp|Caiu do céu e continua olhando.
Cavaleiro oco|corrompido|#5a3a9a|4|raio|def|A armadura anda sozinha.
Cão do nada|caoabismo|#8a4af0|6|raio|vel|Late para trás.
Grifo sem luz|gaviao|#5a4a9a|8|gelo|dano|As asas batem. O vento não vem.
Sombra de você|abissal|#b07aff|10|raio|critd|Ela treinou mais.!
*semnome|O Sem-Nome|dragaovazio|#d04af0|raio|dano|Quem disse o nome dele não terminou a frase.`};
const COR7={};{let n=0;for(const z in BI7)BI7[z].split('\n').forEach((l,i)=>{if(l[0]==='*'){const[k,nm,m,c,el,a,t]=l.slice(1).split('|');BICHOS[k]={n:nm,b:z,chefe:1,hp:1,d:1,v:BICHOS[m].v,a,el,t,m,cor:c};COR7[k]=c;return}
 const nt=l.endsWith('!')&&l.split('|')[3]>=10,[nm,m,c,f,el,a,t]=(nt?l.slice(0,-1):l).split('|'),B=BICHOS[m],k=z.slice(0,4)+'_'+(i+1),q=.94+(n++*37%13)/100;BICHOS[k]={n:nm,b:z,f:+f,hp:+(B.hp*q*(f>8?1.08:1)).toFixed(2),d:+(B.d*(2-q)).toFixed(2),v:B.v,a,el,t,m,cor:c,...(nt?{noite:1}:{})};COR7[k]=c})}
// ---------- relíquias, pets e lugares ----------
Object.assign(RELIQ,Object.fromEntries(`folhaeterna|Folha que não cai|outono|regen|.8|Presa ao galho por teimosia.
chapeu|Chapéu do primeiro cogumelo|cogumelos|sorte|15|Cabe em qualquer cabeça, menos na sua.
espelho7|Lasca do céu|salina|critd|14|Reflete um dia que ainda não veio.
sinoau|Sino da aurora|aurora|xp|13|Toca quando a luz muda.
ferradura|Ferradura do bandoleiro|canion|ouro|24|Deu sorte até o último dia.
candeia|Candeia sem óleo|mangue|off|18|Ninguém viu acender. Está sempre acesa.
mola|Mola-mestra|engrenagem|vel|5|Ainda tem corda para cem anos.
urna|Urna morna|cinzas|vida|13|Guarda o calor de uma vila inteira.
prisma7|Coração de prisma|cristalina|crit|4|Bate em sete cores.
pagina|Página em branco|vazio|dano|14|Estava escrita ontem.`.split('\n').map(l=>{const[k,n,z,a,v,d]=l.split('|');return[k,{n,z,a,v:+v,d}]})));
Object.assign(PETS,Object.fromEntries(`esquilinho|Esquilo-castanha|outono|0|rec|22|#d0702a|#ffe0b0|o:p,r:g
cogulu|Cogulu|cogumelos|1|regen|.5|#d04a5a|#fff0e0|o:olho,L:.08,g:1
salzinho|Salamandra de sal|salina|1|critd|15|#f8d8e4|#ffffff|o:olho,L:.09
raposaz|Raposa da aurora|aurora|3|xp|24|#6af0d0|#ffffff|o:p,r:g
tatu|Tatu do cânion|canion|1|def|8|#b8603a|#f0c8a0|o:r,L:.1,g:1
lontra|Lontra-candeia|mangue|2|off|38|#4a6a8a|#ffd890|o:r,L:.12
ratoc|Ratinho de corda|engrenagem|1|vel|13|#d8a848|#8a5a2a|o:r,r:f,L:.12
gatoz|Gato-borralho|cinzas|2|dano|16|#8a8488|#e8e0dc|o:p,r:f
cristalo|Cristalino|cristalina|3|crit|9|#8ae8ff|#e0b0ff|o:l,r:b,L:.1
vaziinho|Vaziinho|vazio|3|chefe|30|#5a3a9a|#d08aff|o:ch,r:f,x:asa`.split('\n').map(l=>{const[k,n,o,r,a,v,c,b,x]=l.split('|');PT2[k]=[c,b,Object.fromEntries(x.split(',').map(q=>{const[u,w]=q.split(':');return[u,isNaN(w)?w:+w]}))];return[k,{n,o,r:+r,a,v:+v}]})));
{const N={outono:['Clareira|Alameda|Celeiro|Ponte|Moinho|Pomar|Colina|Toca|Cerca|Lagoa|Fogueira|Trilha|Mirante','das castanhas|do espantalho|dos corvos|da colheita|do vento|das abóboras|do mel|da neblina|do lenhador|das maçãs|do esquilo|da despedida|sem folhas'],cogumelos:['Chapéu|Clareira|Raiz|Gruta|Poça|Anel|Ladeira|Toca|Jardim|Escada|Praça|Copa|Vala','das fadas|do espirro|da chuva roxa|dos sapos|da soneca|do chapeleiro|luminoso|das mil portas|do riso|do micélio|da lua|dos esporos|do bolor'],salina:['Espelho|Duna|Poço|Ilha|Pilha|Tenda|Fenda|Mirante|Forno|Trilha|Placa|Lagoa|Muro','do céu|do sal|da miragem|das botas|do silêncio|dos flamingos|da sede|do reflexo|sem sombra|do meio-dia|da rainha|dos cristais|do horizonte'],aurora:['Campo|Geleira|Cabana|Totem|Fenda|Lago|Mirante|Arco|Gruta|Ponte|Acampamento|Pedra|Colina','das luzes|do uivo|do xamã|verde|dos mamutes|da rena|da noite longa|do trenó|do eco|da valquíria|dos ventos|da estrela|do norte'],canion:['Mina|Garganta|Ponte|Forte|Arco|Trilho|Barranco|Saloon|Torre|Poço|Curva|Mirante|Toca','do bandoleiro|do eco|da corda bamba|do trem|do cacto|do pôr do sol|do coiote|da pepita|dos abutres|da dinamite|do vento|sem volta|do xerife'],mangue:['Palafita|Raiz|Trapiche|Ilhota|Canoa|Farol|Poça|Ponte|Toca|Rede|Clareira|Barraca|Curva','das lanternas|dos vaga-lumes|do canoeiro|da maré|do caranguejo|da vela|do sussurro|da serpente|da lua|do pescador|dos sapos|do nó|da neblina'],engrenagem:['Oficina|Praça|Torre|Caldeira|Ponte|Relógio|Fundição|Portão|Esteira|Elevador|Museu|Chaminé|Estação','do ponteiro|do vapor|da mola|dos autômatos|da meia-noite|do parafuso|do apito|da graxa|do regente|das rodas|do minuto perdido|do latão|da corda'],cinzas:['Vila|Colina|Poço|Estrada|Fogueira|Torre|Capela|Campo|Forno|Muralha|Ponte|Celeiro|Portão','soterrada|do borralho|das brasas|do último dia|da fumaça|sem cor|do sino mudo|das sombras|da espera|do dragão|dos passos|do carvão|da brasa'],cristalina:['Salão|Geodo|Corredor|Lago|Agulha|Altar|Ponte|Coro|Jardim|Escada|Fenda|Trono|Espelho','de ametista|das sete cores|do eco|da nota longa|de safira|do prisma|dos reflexos|da luz presa|do diamante|sussurrante|do arco|das agulhas|sem fundo'],vazio:['Borda|Escada|Porta|Ilha|Torre|Ponte|Relógio|Trono|Janela|Poço|Estrada|Sala|Coluna','sem chão|do olho|que não abre|do esquecido|do avesso|das vozes|da última luz|do nada|parado|do cometa morto|que volta|do nome|do fim']};
 for(const b in N){const[a,e]=N[b].map(s=>s.split('|'));NLUG[b]=[];for(let i=0;i<36;i++)NLUG[b].push(a[i%13]+' '+e[(i*5+(i/13|0)*4)%13])}}
// ---------- pintura: troca as cores do cenário da região de base ----------
function pinta7(b,G){const r=R7[b];if(!r)return;const me9=new Map();const f=new Set(),c=new T.Color(),h={},cx=new T.Color();G.traverse(o=>{const a=o.geometry&&o.geometry.attributes.color;if(!a||f.has(a)||o.userData.chao7)return;f.add(a);const A=a.array;for(let i=0;i<A.length;i+=3){const k9=(A[i]*255|0)<<16|(A[i+1]*255|0)<<8|A[i+2]*255|0,v9=me9.get(k9);if(v9){A[i]=v9[0];A[i+1]=v9[1];A[i+2]=v9[2];continue}c.setRGB(A[i],A[i+1],A[i+2]).getHSL(h);for(const[h0,h1,hn,s,l]of r.cor)if(h.h>=h0&&h.h<=h1&&(h.s>.06||h1-h0>.9)){c.setHSL((hn+(h.h-(h0+h1)/2)*.22+1)%1,clamp(h.s*s,0,1),clamp(h.l*l,0,.96));break}me9.set(k9,[A[i]=c.r,A[i+1]=c.g,A[i+2]=c.b])}a.needsUpdate=true})}
// bicho de outra cor: mesma forma, geometria pintada uma vez só
const tint7={};function tinta7(G,k){const c=COR7[k];if(!c)return G;const C1=new T.Color(c),h9={};C1.getHSL(h9);const C2=new T.Color().setHSL((h9.h+.93)%1,Math.min(1,h9.s*1.05),h9.l*.8),C3=new T.Color().setHSL((h9.h+.05)%1,h9.s*.7,Math.min(.95,h9.l*1.18+.06));let i=0;G.traverse(o=>{if(!o.isMesh)return;const id=k+'#'+i++;let g=tint7[id];if(!g){const a=o.geometry.attributes.color;if(!a)return;g=new T.BufferGeometry();for(const n in o.geometry.attributes)g.setAttribute(n,o.geometry.attributes[n]);g.setIndex(o.geometry.index);g.groups=o.geometry.groups;g.morphAttributes=o.geometry.morphAttributes;const n=a.count,q=new Uint8Array(n*3);for(let j=0;j<n;j++){const r=a.getX(j),e=a.getY(j),b=a.getZ(j),l=r*.35+e*.5+b*.15,s=Math.max(r,e,b)-Math.min(r,e,b),m=l<.1?.25:s<.08&&l>.75?.35:l<.3?.55:.66,L=.28+l*1.35,C=l<.34?C2:l>.7?C3:C1;q[j*3]=255*clamp(r*(1-m)+C.r*L*m,0,1);q[j*3+1]=255*clamp(e*(1-m)+C.g*L*m,0,1);q[j*3+2]=255*clamp(b*(1-m)+C.b*L*m,0,1)}g.setAttribute('color',new T.BufferAttribute(q,3,true));g.boundingSphere=o.geometry.boundingSphere;tint7[id]=g}o.geometry=g});return G}
const mod7=k=>BICHOS[k]&&BICHOS[k].m||k;
