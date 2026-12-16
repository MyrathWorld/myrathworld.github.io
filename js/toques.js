
(()=>{
const hero=()=>document.querySelector('.hero');
const par=()=>window.heroPar||(window.heroPar={dx:0,dy:0});
let d=null,pull=0,tgt=0,raf=0,lastGo=0,muteClickUntil=0,prog=false;
function setPull(v){if(v&&matchMedia("(prefers-reduced-motion: reduce)").matches)v=0;const h=hero();pull=v;par().pull=v;if(!h)return;
 h.style.setProperty('--pull',v.toFixed(1)+'px');h.style.setProperty('--pullFade',(1-Math.min(.55,Math.abs(v)/300)).toFixed(3))}
function settle(){raf=0;const nv=pull+(tgt-pull)*.16;if(Math.abs(nv-tgt)<.25){setPull(tgt);return}setPull(nv);raf=requestAnimationFrame(settle)}
function release(){tgt=0;if(matchMedia("(prefers-reduced-motion: reduce)").matches){setPull(0);return}if(!raf)raf=requestAnimationFrame(settle)}
function go(dir){const t=performance.now();if(t-lastGo<380)return;lastGo=t;
 const b=hero()?.querySelector(dir>0?'[aria-label="Próximo destaque"]':'[aria-label="Destaque anterior"]');prog=true;try{b?.click()}finally{prog=false}}
const skip='button,a,input,select,textarea,label,[contenteditable]';

/* arrastar: mouse, caneta e toque pelo mesmo caminho */
document.addEventListener('pointerdown',e=>{
 const h=e.target.closest?.('.hero');if(!h||!e.isPrimary||e.button!==0||e.target.closest(skip))return;
 d={x:e.clientX,y:e.clientY,id:e.pointerId,axis:null,h,s:[[e.clientX,e.timeStamp]]};
},{passive:true});
document.addEventListener('pointermove',e=>{
 if(!d||e.pointerId!==d.id)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;
 if(!d.axis){if(Math.hypot(dx,dy)<8)return;
  d.axis=Math.abs(dx)>Math.abs(dy)*1.15?'x':'y';
  if(d.axis==='y'){d=null;return}
  try{d.h.setPointerCapture(e.pointerId)}catch{}d.h.classList.add('dragging');cancelAnimationFrame(raf);raf=0;getSelection()?.removeAllRanges()}
 const W=d.h.clientWidth;setPull(Math.sign(dx)*W*.1*(1-Math.exp(-Math.abs(dx)/W*3)));
 d.s.push([e.clientX,e.timeStamp]);if(d.s.length>5)d.s.shift();
},{passive:true});
function end(e){
 if(!d||e.pointerId!==d.id)return;const D=d;d=null;D.h.classList.remove('dragging');
 if(D.axis!=='x')return;
 const dx=e.clientX-D.x,[x0,t0]=D.s[0],v=(e.clientX-x0)/Math.max(1,e.timeStamp-t0);
 release();muteClickUntil=performance.now()+350;
 if(e.type==='pointerup'&&(Math.abs(dx)>D.h.clientWidth*.12||(Math.abs(v)>.45&&Math.abs(dx)>24)))go(dx<0?1:-1);
}
document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end);
document.addEventListener('click',e=>{if(!prog&&e.detail!==0&&!e.target.closest?.(skip)&&performance.now()<muteClickUntil&&e.target.closest?.('.hero')){e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('dragstart',e=>{if(e.target.closest?.('.hero'))e.preventDefault()});

/* sentido da troca: o texto entra do lado de onde a Nythra vem */
function setDir(dir){const h=hero();if(!h)return;h.style.setProperty('--dir',dir);h.style.setProperty('--rise','0px')}
document.addEventListener('click',e=>{const b=e.target.closest?.('.hero .switch button');if(!b)return;
 if(b.matches('[aria-label="Próximo destaque"]'))setDir(1);else if(b.matches('[aria-label="Destaque anterior"]'))setDir(-1);
 else{const ds=[...b.parentElement.children],cur=ds.findIndex(x=>x.getAttribute('aria-current')==='true'),i=ds.indexOf(b);if(i!==cur&&cur>=0)setDir(i>cur?1:-1)}},true);
document.addEventListener('keydown',e=>{if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&window.heroKeys?.())setDir(e.key==='ArrowRight'?1:-1)},true);

/* Setas do destaque só mudam o livro por comando explícito. */
/* trackpad: gesto horizontal de dois dedos */
let acc=0,accT=0,lock=false,wt=0;
document.addEventListener('wheel',e=>{
 if(!e.target.closest?.('.hero')||Math.abs(e.deltaX)<=Math.abs(e.deltaY)*1.2)return;
 e.preventDefault();const t=performance.now();if(t-accT>260){acc=0;lock=false}accT=t;if(lock)return;
 acc+=e.deltaX*(e.deltaMode===1?16:1);
 cancelAnimationFrame(raf);raf=0;setPull(-Math.max(-1,Math.min(1,acc/140))*36);
 clearTimeout(wt);wt=setTimeout(release,90);
 if(Math.abs(acc)>120){go(acc>0?1:-1);lock=true;release()}
},{passive:false});

/* setas só agem quando o destaque está na tela e nada mais está com foco */
window.heroKeys=()=>{const h=hero();if(!h||document.querySelector('dialog[open]'))return false;
 const rd=document.querySelector('.reader');if(rd&&rd.getClientRects().length)return false;
 const a=document.activeElement;if(a&&a!==document.body&&!h.contains(a))return false;
 const r=h.getBoundingClientRect();return Math.min(r.bottom,innerHeight)-Math.max(r.top,0)>r.height*.5};

/* anúncio estável para leitor de tela */
const live=document.createElement('div');live.setAttribute('role','status');live.setAttribute('aria-live','polite');
live.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';
document.body.append(live);let lastBook=null;
new MutationObserver(()=>{const h=hero();if(!h)return;const id=h.dataset.book;if(id===lastBook)return;const first=lastBook===null;lastBook=id;if(first)return;
 requestAnimationFrame(()=>{const dots=[...h.querySelectorAll('.dots button')],i=dots.findIndex(b=>b.getAttribute('aria-current')==='true');
  live.textContent=`${i+1} de ${dots.length}: ${h.querySelector('h1')?.textContent||''}`})
}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['data-book']});
})();
(()=>{
 const prefers=matchMedia('(prefers-reduced-motion: reduce)');
 document.addEventListener('click',e=>{
  if(prefers.matches)return;
  const el=e.target.closest?.('.flag,.saveicon,#fmark,.detail .secondary[aria-pressed]');
  if(!el)return;
  const add=el.getAttribute('aria-pressed')!=='true';
  requestAnimationFrame(()=>{
   if(!el.isConnected||el.getAttribute('aria-pressed')!==String(add))return;
   const icon=el.querySelector('svg');
   icon?.animate(add?[{transform:'translateY(-3px) scale(.8)'},{transform:'translateY(2px) scale(1.16)'},{transform:'none'}]:[{transform:'scale(.84)'},{transform:'none'}],{duration:add?310:165,easing:'ease-out'});
   if(!add||!icon)return;
   const rect=icon.getBoundingClientRect(),base=el.getBoundingClientRect();
   for(let i=0;i<8;i++){
    const s=document.createElement('span'),a=Math.PI*(i/4+.13);
    s.setAttribute('aria-hidden','true');
    s.style.cssText='position:absolute;pointer-events:none;z-index:2;width:3px;height:3px;rotate:45deg;background:currentColor;left:'+(rect.left-base.left+rect.width/2-2)+'px;top:'+(rect.top-base.top+rect.height/2-2)+'px';
    if(getComputedStyle(el).position==='static')el.style.position='relative';
    el.append(s);
    const move=d=>'translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px)';
    const animation=s.animate([{transform:move(11),opacity:0},{transform:move(15),opacity:.95,offset:.25},{transform:move(i%2?21:26),opacity:0}],{duration:402,easing:'ease-out'});
    animation.onfinish=animation.oncancel=()=>s.remove()
   }
  })
 },true)
})();
