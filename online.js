// Abre o túnel para a internet e, se a pasta "pagina" for o seu repositório do GitHub, atualiza o endereço lá.
'use strict';
const{spawn,spawnSync}=require('child_process'),fs=require('fs'),path=require('path');
const PAG=path.join(__dirname,'pagina'),cfg=(()=>{try{return JSON.parse(fs.readFileSync(path.join(__dirname,'dados','config.json'),'utf8'))}catch(e){return{porta:8080}}})();
// a página do GitHub é uma cópia da pasta "jogo", já avisada de que o servidor fica em outro lugar
function monta(){const J=path.join(__dirname,'jogo');fs.cpSync(J,PAG,{recursive:true});let h=fs.readFileSync(path.join(J,'index.html'),'utf8');h=h.replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/three@[\d.]+\/build\/three\.min\.js/,'three.min.js').replace('<script src="three.min.js">','<script>window.ONLINE=1;window.PAGINA=1</script>\n<script src="three.min.js">').replace('</head>','<link rel="manifest" href="app.webmanifest"><link rel="apple-touch-icon" href="icone192.png"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"></head>');fs.writeFileSync(path.join(PAG,'index.html'),h);fs.writeFileSync(path.join(PAG,'.nojekyll'),'');if(!fs.existsSync(path.join(PAG,'servidor.json')))fs.writeFileSync(path.join(PAG,'servidor.json'),'{"s":""}')}
monta();if(process.argv[2]==='pagina'){console.log('  Pasta "pagina" pronta.');process.exit(0)}
const git=(...a)=>spawnSync('git',['-C',PAG,...a],{encoding:'utf8'});
function publica(h){fs.writeFileSync(path.join(PAG,'servidor.json'),JSON.stringify({s:h}));if(!fs.existsSync(path.join(PAG,'.git'))){console.log('\n  A pasta "pagina" ainda não está ligada ao GitHub. Veja o LEIA-ME.\n');return}
 if(git('fetch','origin','main').status===0)git('reset','--soft','FETCH_HEAD');git('add','-A');git('commit','-m','atualiza jogo e endereco do servidor');const r=git('push','origin','HEAD:main');if(r.status===0)console.log('\n  Endereço atualizado no GitHub. A página leva cerca de 1 minuto para perceber.\n');else console.log('\n  Não consegui enviar para o GitHub:\n  '+(r.stderr||r.error||'').toString().trim()+'\n')}
let achou=false;const t=spawn('cloudflared',['tunnel','--url','http://localhost:'+(cfg.porta||8080)]);
const le=d=>{const m=!achou&&String(d).match(/https:\/\/([a-z0-9-]+\.trycloudflare\.com)/);if(m){achou=true;console.log('\n  LINK DIRETO DO SERVIDOR: https://'+m[1]+'\n  Deixe esta janela aberta enquanto jogam.\n');publica(m[1])}};
t.stdout.on('data',le);t.stderr.on('data',le);
t.on('error',()=>{console.log('\n  Falta instalar o cloudflared. Abra o Terminal do Windows e rode:\n\n    winget install --id Cloudflare.cloudflared\n\n  Depois feche esta janela e abra de novo.\n');process.exitCode=1});
t.on('exit',()=>{if(achou)console.log('  O túnel fechou. Abra este arquivo de novo.')});
