/* Registra o service worker. Avisa a biblioteca quando os livros já podem ser lidos offline. */
if('serviceWorker' in navigator&&isSecureContext&&window.top===window.self){
 const ready=()=>window.dispatchEvent(new Event('myrath-ready'));
 window.addEventListener('load',async()=>{
  try{
   await navigator.serviceWorker.register('/sw.js',{scope:'/',updateViaCache:'none'});
   const sw=await navigator.serviceWorker.ready;
   if(sw.active)ready()
  }catch(error){console.warn('Não foi possível guardar a biblioteca para uso offline.',error)}
 },{once:true})
}
