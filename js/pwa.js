/* Carrega via defer. Prepara a leitura offline sem esperar imagens e mídia. */
if('serviceWorker' in navigator&&isSecureContext&&window.top===window.self){
 const domReady=new Promise(resolve=>document.addEventListener('DOMContentLoaded',resolve,{once:true}));
 (async()=>{
  try{
   await navigator.serviceWorker.register('/sw.js',{scope:'/',updateViaCache:'none'});
   await Promise.all([navigator.serviceWorker.ready,domReady]);
   window.dispatchEvent(new Event('myrath-ready'))
  }catch(error){console.warn('Não foi possível guardar a biblioteca para uso offline.',error)}
 })()
}
