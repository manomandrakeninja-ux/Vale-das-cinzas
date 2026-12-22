// Último arquivo: inicia o jogo.
if(window.ONLINE&&'serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>{const n=navigator.connection;if(window.PAGINA&&!(n&&(n.saveData||n.type==='cellular')))setTimeout(()=>r.active&&r.active.postMessage('tudo'),4e4)}).catch(()=>{});
if(Rede.on)Rede.inicia();else try{const h=window.claude&&claude.hot;if(h&&h.snapshot)h.snapshot(()=>{Salvo.grava();return JSON.parse(JSON.stringify(S))});h&&h.ready?h.ready(boot):boot(h&&h.data)}catch(e){boot(null)}
