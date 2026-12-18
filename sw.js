/* Myrath · service worker da versão web.
   Instala só o essencial (páginas, código, fontes, capas e textos dos livros).
   PDFs, artes extras e o leitor de PDF são guardados conforme o uso. */
const BASE='';           /* '' num domínio próprio, '/nome-do-repo' no GitHub Pages */
const VERSION='myrath-offline-20261218-1';
const DATA='myrath-dados';
const CORE=["/", "/offline.html", "/myrath.css", "/manifest.webmanifest", "/favicon.svg", "/icons/myrath-192.png", "/js/inicio.js", "/js/pwa.js", "/js/mundo.js", "/js/biblioteca.js", "/js/nythra.js", "/js/toques.js", "/fontes/gar-bold.woff2", "/fontes/gar-italic.woff2", "/fontes/gar.woff2", "/fontes/inter-bold.woff2", "/fontes/inter.woff2", "/textos/gaia.json", "/textos/korvus.json", "/textos/zerakhan.json", "/textos/aelar.json", "/textos/rhazkar.json", "/arte/korvus-wide.webp", "/arte/korvus.webp", "/arte/rhazkar.webp", "/arte/aelar.webp", "/arte/gaia.webp", "/arte/zerakhan.webp"].map(u=>BASE+u);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(VERSION);
 await c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k!==VERSION&&k!==DATA&&k.startsWith('myrath-'))await caches.delete(k);
 await self.clients.claim();
})()));
async function fresh(req,event){
 /* Mostra o que já está guardado e atualiza por trás. Troca de PDF ou texto chega na visita seguinte. */
 const c=await caches.open(DATA);
 const hit=await c.match(req,{ignoreSearch:true})||await caches.match(req,{ignoreSearch:true});
 const net=fetch(req).then(r=>{if(r.ok&&r.status===200)c.put(req,r.clone());return r});
 if(hit){event.waitUntil(net.catch(()=>{}));return hit}
 return net
}
async function navigate(req,path){
 const core=await caches.open(VERSION),data=await caches.open(DATA);
 // A URL instalada usa /?origem=app. O pathname aponta para o mesmo HTML.
 const shell=path===BASE+'/'||path===BASE+'/index.html';
 const saved=shell?await core.match(BASE+'/'):await data.match(path);
 const fallback=()=>saved||core.match(BASE+'/offline.html');
 // Com uma cópia pronta, conexão fraca não pode segurar a tela de abertura.
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),saved?1200:5000);
 try{
  const res=await fetch(req,{signal:controller.signal});
  if(!res.ok&&res.status>=500)return fallback();
  if(shell&&saved&&res.ok){
   // Só libera a abertura quando o HTML inteiro chegou, não só os cabeçalhos.
   await res.clone().arrayBuffer();
  }
  if(res.ok&&!shell){
   // Cache é opcional; falta de espaço não deve impedir a página online.
   await data.put(path,res.clone()).catch(()=>{});
  }
  return res
 }catch{return fallback()}finally{clearTimeout(timer)}
}
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||r.headers.has('range'))return;
 const u=new URL(r.url);
 if(u.origin!==location.origin||!u.pathname.startsWith(BASE+'/')||u.pathname===BASE+'/sw.js')return;
 if(r.mode==='navigate'){
  e.respondWith(navigate(r,u.pathname));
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
