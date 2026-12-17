/* Myrath · service worker da versão web.
   Instala só o essencial (páginas, código, fontes e textos dos livros).
   PDFs, artes e o leitor de PDF entram no aparelho quando alguém abre. */
const BASE='';           /* '' num domínio próprio, '/nome-do-repo' no GitHub Pages */
const VERSION='myrath-3c7b961ccb8f';
const DATA='myrath-dados';
const CORE=["/", "/offline.html", "/myrath.css", "/manifest.webmanifest", "/favicon.svg", "/icons/myrath-192.png", "/js/inicio.js", "/js/pwa.js", "/js/mundo.js", "/js/biblioteca.js", "/js/nythra.js", "/js/toques.js", "/fontes/gar-bold.woff2", "/fontes/gar-italic.woff2", "/fontes/gar.woff2", "/fontes/inter-bold.woff2", "/fontes/inter.woff2", "/textos/gaia.json", "/textos/korvus.json", "/textos/zerakhan.json", "/textos/aelar.json", "/textos/rhazkar.json", "/arte/korvus-wide.webp", "/arte/korvus.webp", "/arte/rhazkar.webp"].map(u=>BASE+u);
const EXTRA=["/arte/aelar-wide.webp", "/arte/aelar.webp", "/arte/gaia.webp", "/arte/ponte.png", "/arte/rhazkar-wide.webp", "/arte/vorath-wide.webp", "/arte/zerakhan-wide.webp", "/arte/zerakhan.webp"].map(u=>BASE+u);  /* artes: guardadas depois, sem atrasar a instalação, e só se o aparelho não estiver em economia de dados */
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(VERSION);
 await c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k!==VERSION&&k!==DATA&&k.startsWith('myrath-'))await caches.delete(k);
 await self.clients.claim();
 if(!self.navigator.connection?.saveData){
  const c=await caches.open(DATA);
  for(const u of EXTRA){if(!(await caches.match(u)))try{const r=await fetch(u);if(r.ok)await c.put(u,r)}catch{}}
 }
})()));
async function fresh(req,event){
 /* Mostra o que já está guardado e atualiza por trás. Troca de PDF ou texto chega na visita seguinte. */
 const c=await caches.open(DATA);
 const hit=await c.match(req,{ignoreSearch:true})||await caches.match(req,{ignoreSearch:true});
 const net=fetch(req).then(r=>{if(r.ok&&r.status===200)c.put(req,r.clone());return r});
 if(hit){event.waitUntil(net.catch(()=>{}));return hit}
 return net
}
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||r.headers.has('range'))return;
 const u=new URL(r.url);
 if(u.origin!==location.origin||!u.pathname.startsWith(BASE+'/')||u.pathname===BASE+'/sw.js')return;
 if(r.mode==='navigate'){
  e.respondWith((async()=>{
   try{
    const res=await fetch(r);
    if(res.ok){const c=await caches.open(DATA);c.put(u.pathname,res.clone())}
    return res
   }catch{
    const core=await caches.open(VERSION),data=await caches.open(DATA);
    return await data.match(u.pathname)||(u.pathname===BASE+'/'?await core.match(BASE+'/'):null)||await core.match(BASE+'/offline.html')
   }
  })());
  return
 }
 const key=u.pathname,rel=key.slice(BASE.length);
 if(/^\/(textos|livros)\/[^/]+\.(json|pdf)$/.test(rel)){e.respondWith(fresh(r,e));return}
 e.respondWith((async()=>{
  const core=await caches.open(VERSION);
  const hit=await core.match(key);
  return hit||fresh(r,e)
 })())
});
