/* Myrath · versão web. Roda antes da biblioteca: prepara o leitor de PDF, os botões de fechar e os links diretos. */
(()=>{
 const total={"gaia": 70, "korvus": 102, "zerakhan": 300, "aelar": 244, "rhazkar": 128},base='';
 let pdf;
 window.myPDFReady=()=>pdf??=import(base+'/leitor/viewer.mjs').then(api=>{
  api.GlobalWorkerOptions.workerSrc=new URL(base+'/leitor/worker.mjs',location.origin).href;
 }).catch(err=>{pdf=undefined;throw err});

 /* Botões de fechar dos diálogos (antes eram onclick no HTML, que a política de segurança bloqueia). */
 document.addEventListener('click',e=>{
  const b=e.target.closest?.('[data-close]');if(b)b.closest('dialog')?.close()
 });

 /* Link direto para um livro: ?ler=gaia ou ?ler=gaia&p=12 */
 const q=new URLSearchParams(location.search),id=q.get('ler');
 if(id&&Object.hasOwn(total,id)){
  const p=Math.max(0,Math.min(total[id],parseInt(q.get('p'),10)||0));
  const t0=Date.now();
  const go=()=>{
   if(typeof window.enterStory==='function'){
    history.replaceState(null,'',location.pathname);
    setTimeout(()=>window.enterStory(id,p),400);return
   }
   if(Date.now()-t0<20000)setTimeout(go,150)
  };
  addEventListener('DOMContentLoaded',go,{once:true})
 }
})();
