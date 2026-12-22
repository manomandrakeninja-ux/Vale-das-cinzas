// Guarda o jogo no aparelho para abrir mais rápido e jogar solo sem internet.
const C='vale-67fb75e2',PESADO=/\/(p|i|s)\/|three\.min\.js$/;
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin&&!/fonts\.g|jsdelivr/.test(u.host)||/servidor\.json|\/painel|\/ws/.test(u.pathname))return;
 const rede=()=>fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(C).then(k=>k.put(q,c))}return r});
 e.respondWith(PESADO.test(u.pathname)?caches.match(q).then(r=>r||rede()):rede().catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||Response.error())))});
// na página do GitHub, baixa o resto dos modelos com calma para o modo sem internet
self.addEventListener('message',e=>{if(e.data!=='tudo')return;e.waitUntil((async()=>{const l=await(await fetch('lista.json')).json(),c=await caches.open(C);for(const f of l)if(!await c.match(f))try{const r=await fetch(f);if(r.ok)await c.put(f,r)}catch(x){return}})())});

// avisos com o jogo fechado
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}e.waitUntil(self.registration.showNotification(d.t||'Vale das Cinzas',{body:d.m||'',icon:'icone192.png',badge:'icone192.png',tag:d.tp||'vale',lang:'pt-BR'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():self.clients.openWindow('./')))});
