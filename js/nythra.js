
(()=>{
const TAU=Math.PI*2,sm=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
const pos=v=>v==='left'||v==='top'?0:v==='right'||v==='bottom'?1:isNaN(parseFloat(v))?.5:parseFloat(v)/100;
function sprite(stops,size=64){const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d'),q=g.createRadialGradient(size/2,size/2,0,size/2,size/2,size/2);stops.forEach(([o,col])=>q.addColorStop(o,col));g.fillStyle=q;g.fillRect(0,0,size,size);return c}

/* ===== amostragem da arte em pontos de Nythra (para a transição) =====
   pontos por importância: as áreas claras da arte recebem mais Nythra */
const store=new WeakMap();
// Mesmo recorte da capa na transição e na amostragem da Nythra.
function paintGaia54(g,img,w,h){
 const style=getComputedStyle(img),W=img.clientWidth||w,H=img.clientHeight||h;
 const offset=pos(style.objectPosition.split(/\s+/)[1]),k=Math.max(W/img.naturalWidth,H/img.naturalHeight);
 const [tx=0,ty=0]=style.translate.split(/\s+/).map(v=>parseFloat(v)||0);
 const scale=1.015,cw=W*scale,ch=H*scale,cx=w-W+(W-cw)*.5+tx,cy=(H-ch)*.5+ty;
 const sw=W/k,sh=H/k,sy=(img.naturalHeight-sh)*offset;
 g.save();g.setTransform(g.canvas.width/w,0,0,g.canvas.height/h,0,0);
 g.drawImage(img,(img.naturalWidth-sw)*.5,sy,sw,sh,cx,cy,cw,ch);
 if(W<w-1){
  const fade=g.createLinearGradient(cx,0,cx+cw*.43,0);
  fade.addColorStop(0,'rgba(0,0,0,0)');fade.addColorStop(1,'#000');
  g.globalCompositeOperation='destination-in';g.fillStyle=fade;
  g.fillRect(cx-1,cy-1,cw+2,ch+2)
 }
 g.restore()
}
window.paintGaia54=paintGaia54;

function sample(src,a,o,N,cs){
 const mob=a<=700,sw=Math.max(80,Math.round(a/4)),k=sw/a,sh=Math.max(40,Math.round(o*k));
 const c=document.createElement('canvas');c.width=sw;c.height=sh;const g=c.getContext('2d',{willReadFrequently:true});
 if(cs&&src.dataset.art==="gaia")paintGaia54(g,src,a,o);
 else if(cs){const [px,py]=cs.objectPosition.split(' ').map(pos),f=Math.max(a/src.naturalWidth,o/src.naturalHeight),w=src.naturalWidth*f,h=src.naturalHeight*f,S=1.015;
  const x=a/2+((a-w)*px-a/2)*S,y=o/2+((o-h)*py-o/2)*S;g.drawImage(src,x*k,y*k,w*S*k,h*S*k)}
 else g.drawImage(src,0,0,sw,sh);
 const d=g.getImageData(0,0,sw,sh).data,W=new Float32Array(sw*sh);let tot=0;
 for(let i=0;i<W.length;i++){const R=d[4*i],G=d[4*i+1],B=d[4*i+2],L=(R*.3+G*.59+B*.11)/255,mx=Math.max(R,G,B),mn=Math.min(R,G,B),sat=mx?(mx-mn)/mx:0;
  const v=Math.pow(L,2.2)*(.55+.45*sat)+.004;W[i]=v;tot+=v}
 const x=new Float32Array(N),y=new Float32Array(N),r=new Uint8Array(N),gg=new Uint8Array(N),b=new Uint8Array(N),lum=new Float32Array(N),th=new Float32Array(N);
 const cx=a*(mob?.5:.64),cy=o*.46,step=tot/N;let acc=Math.random()*step,n=0,cum=0;
 for(let i=0;i<W.length&&n<N;i++){cum+=W[i];while(cum>=acc&&n<N){const px=i%sw,py=(i/sw)|0;
  x[n]=(px+Math.random())/k;y[n]=(py+Math.random())/k;r[n]=d[4*i];gg[n]=d[4*i+1];b[n]=d[4*i+2];lum[n]=(d[4*i]*.3+d[4*i+1]*.59+d[4*i+2]*.11)/255;
  th[n]=Math.atan2(y[n]-cy,x[n]-cx);n++;acc+=step}}
 for(;n<N;n++){x[n]=Math.random()*a;y[n]=Math.random()*o;r[n]=gg[n]=b[n]=40;lum[n]=.15;th[n]=Math.atan2(y[n]-cy,x[n]-cx)}
 const ord=Uint32Array.from({length:N},(_,i)=>i).sort((p,q)=>th[p]-th[q]);
 return{N,x,y,r,g:gg,b,lum,th,ord,cx,cy}}
const NS=window.NythraSample={
 get(img,a,o,N){const cs=getComputedStyle(img),key=a+'x'+o+'|'+N+'|'+cs.objectPosition,e=store.get(img);if(e&&e.k===key)return e.P;const P=sample(img,a,o,N,cs);store.set(img,{k:key,P});return P},
 fromCanvas:(c,a,o,N)=>sample(c,a,o,N,null),
 offset(){const p=window.heroPar||{};return{x:(p.dx||0)+(p.pull||0)*.45,y:p.dy||0}}
};
/* 5.1 — As coordenadas das cenas acompanham a arte, inclusive com arraste e paralaxe. */
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const low=!!(navigator.connection?.saveData || (navigator.deviceMemory||8)<=3 || (navigator.hardwareConcurrency||8)<=4);
const perf=window.sceneQuality={low,strikes:0,observe(delta){
 if(this.low||delta>180||delta<4)return;
 this.strikes=Math.max(0,this.strikes+(delta>47?2:-.45));
 if(this.strikes>=16){this.low=true;return true}
}};
window.nythraCount=w=>{
 const landscape=w<=960&&window.innerHeight<=510;
 if(landscape)return perf.low?480:1060;
 return perf.low?(w<=760?570:1050):(w<=760?1280:2700)
};
let play=null;
const duration={zerakhan:3.18,gaia:2.82,korvus:3.45,rhazkar:5.05,aelar:2.5};
function trigger(root,cx,cy){
 const id=root.dataset.book,scene=root.querySelector('.scene'),r=scene.getBoundingClientRect();
 if(id==='aelar'){mirror(root,cx,cy);return}
 if(motion.matches||!duration[id]||!scene.querySelector('img.current')?.naturalWidth)return;
 const t=performance.now()/1000;
 // Uma manifestação por vez. O tempo começa quando a arte já está visível.
 if(id!=="aelar"&&play?.root===root&&id===play.id&&t-(play.start||play.created)<duration[id]-.23)return;
 play={id,root,start:0,created:t,keyboard:cx==null,u:cx==null?.49:(cx-r.left)/r.width,v:cy==null?.44:(cy-r.top)/r.height};
}
document.addEventListener('click',ev=>{
 const root=ev.target.closest?.('.hero');
 if(!root||ev.defaultPrevented||ev.target.closest('button,a,input,label,.switch,.herotext,select')||root.classList.contains('dragging'))return;
 const r=root.querySelector('.scene').getBoundingClientRect();
 if(ev.clientY>=r.top&&ev.clientY<=r.bottom)trigger(root,ev.clientX,ev.clientY)
});
window.scenePlay=e=>trigger(e.currentTarget.closest('.hero'));
window.resetPlay=()=>{play=null;stopWater();
 const active=document.querySelector('.hero');if(surface&&active?.dataset.book!=='aelar'){surface.canvas.remove();surface=null}
};
motion.addEventListener('change',window.resetPlay);
document.addEventListener('visibilitychange',()=>{if(document.hidden)window.resetPlay()});
const lilac=sprite([[0,'#f4e8ff'],[.12,'#debaff'],[.36,'#ad61ffaa'],[1,'#6d2fde00']]);
const fire=sprite([[0,'#ffecc6'],[.13,'#ffc947'],[.38,'#f64109a0'],[1,'#d3280000']]);
const pollen=sprite([[0,'#fffbea'],[.2,'#ffeabd'],[.58,'#c7e27563'],[1,'#bbdd5300']]);
const {cos,sin,PI}=Math;
const sat=v=>Math.min(1,Math.max(0,v)),fract=x=>x-Math.floor(x);
function dot(g,img,x,y,w,h,alpha){
 if(alpha<=0)return;
 g.globalAlpha=sat(alpha);g.drawImage(img,x-w*.5,y-h*.5,w,h)
}
function oval(g,x,y,rx,ry,rot,color,opacity){
 g.globalAlpha=sat(opacity);g.fillStyle=color;
 g.beginPath();g.ellipse(x,y,rx,ry,rot,0,TAU);g.fill()
}
// Névoa volumétrica simulada por oitavas de ruído contínuo, calculadas só uma vez.
let mist;
function vapor(){
 if(mist)return mist;
 const c=mist=document.createElement('canvas'),n=c.width=c.height=128;
 const ctx=c.getContext('2d'),im=ctx.createImageData(n,n),tex=im.data;
 let seed=1947;const m=Float32Array.from({length:4096},()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296));
 const mix=(x,y,u)=>x+(y-x)*u;
 function noise(x,y){const i=(x|0)+64*(y|0),a=sm(0,1,x%1),b=sm(0,1,y%1);
  return mix(mix(m[i],m[i+1],a),mix(m[i+64],m[i+65],a),b)}
 for(let i=0;i<n*n;i++){
  const x=(i%n)/n,y=(i/n|0)/n,k=i*4;
  const a=noise(4*x,4*y),b=noise(x*8+a,y*8+a),c=noise(x*16+2*b,16*y+a);
  const p=.39*a+.30*b+.175*c+.095*noise(30*x+c,y*30+b)+.04*noise(59*x,59*y);
  const d=Math.hypot(x-.5,y-.5),edge=1-sm(.035,.49,d),f=sm(.27,.77,p);
  tex[k]=75+155*f;tex[k+1]=22+164*f;tex[k+2]=185+70*f;tex[k+3]=255*edge*f;
 }
 ctx.putImageData(im,0,0);return c
}
const amber=sprite([[0,'#fffaab'],[.18,'#ffc242ed'],[.45,'#ec771563'],[1,'#f48d0800']]);
function awaken(g,{px,py,ih:H},t){
 // A mão está embaixo da capa na arte, então a névoa sai pela borda.
 const pulse=(a,b,c)=>sm(a,b,t)*(1-sm(b,c,t));
 const h=H/778,x=px(.684),y=py(.752),mist=vapor();
 const life=pulse(.03,.83,2.3),ripple=pulse(.75,1.23,2.35);
 g.save();
 // O primeiro sinal é luz no tecido onde a mão está oculta, não uma mancha no ar.
 g.globalCompositeOperation='screen';
 for(const [dx,dy,span,ang,f] of [[-10,7,48,1.14,.55],[-20,22,39,1.11,.33],[-32,29,38,.91,.28],[-5,-9,23,1.27,.48]]){
  g.save();g.translate(x+h*dx,y+h*dy);g.rotate(ang);
  dot(g,lilac,0,0,span*h,12*h,f*life);
  dot(g,lilac,0,0,span*h,26*h,f*.35*ripple);g.restore();
 }
 dot(g,lilac,x,y,23*h,21*h,.42*life);
 // Pequenas mechas da magia se separam em sequência, acompanhando primeiro a borda da capa.
 const n=perf.low?14:24;
 for(let i=0;i<n;i++){
  const k=fract((i+1)*.618),z=fract((i+1)*.819),q=fract((i+1)*.423);
  const lag=.13+.96*z+.16*(i%3);
  const u=(t-lag)/(.89+.62*q);if(u<=0||u>=1)continue;
  const peel=sm(.14,.79,u);
  const startX=5+(q-.5)*14,startY=4+(k-.5)*23;
  const dx=startX+u*(24+27*k)+peel*(19+27*z)+peel*9*sin(6*u+i*2.7);
  const dy=startY-u*(26+44*z)-peel*(18+33*k)+u*10*cos(4*u+i*1.7);
  const f=sm(0,.11,u)*(1-sm(.50,1,u)),sx=x+h*dx,sy=y+h*dy;
  const width=(24+38*u+7*q)*h,height=(15+41*u+10*z)*h;
  g.save();g.translate(sx,sy);g.rotate(-.52-.28*z+.17*sin(u*7+i));
  g.globalCompositeOperation='source-over';
  dot(g,mist,0,0,width,height,(.27+.17*k)*f);
  g.globalCompositeOperation='screen';
  dot(g,lilac,-3*h,3*h,width*.63,height*.54,(.085+.045*k)*f);
  g.restore()
 }
 // Motes de vida curta se soltam da névoa e apagam ainda próximo a Zerakhan.
 for(let i=0;i<(perf.low?14:27);i++){
  const k=fract((i+1)*.745),z=fract((i+1)*.381966),u=(t-.16-k*1.28)/(.55+.77*z);
  if(u<=0||u>=1)continue;
  const bend=sm(.20,.88,u),sx=x+h*(2+24*u+(25+54*k)*bend+9*z*sin(u*8+i));
  const sy=y+h*(7-u*(34+53*z)-bend*(12+31*k)+13*k*sin(u*5+i));
  const a=sm(0,.19,u)*(1-sm(.62,1,u))*(.37+.34*z),r=(.77+1.45*k)*h;
  dot(g,lilac,sx,sy,r*8,r*7,a*.30);
  oval(g,sx,sy,r*1.12,r*.59,-.62,'#ebd3ff',a*.75)
 }
 g.globalCompositeOperation='screen';
 // Somente um pulso refletido sobre o olho já desenhado; sem pupila artificial.
 const eye=pulse(1.12,1.77,2.81);
 if(eye>.005){
  g.save();g.translate(px(.7744),py(.3602));g.rotate(-.676);
  dot(g,amber,0,0,54*h,36*h,eye*.32);
  dot(g,amber,0,0,16*h,9*h,eye*.60);g.restore();
 }
 g.restore();
}
function growth(g,{unit:U,px,py,ih:H},t,x,y){
 const bloom=sm(0,.75,t)*(1-sm(1.46,2.82,t));
 g.globalCompositeOperation='lighter';
 dot(g,pollen,px(.26),py(.215),U*.36,U*.38,.23*bloom);
 dot(g,pollen,x,y,U*.53,U*.47,.14*bloom);
 for(let i=0;i<(perf.low?9:17);i++){
  const a=i*2.4,f=sat((t-.022*i)/(1.85+.52*fract(.69*i))),r=U*(.026+.282*f);
  const X=x+cos(a+f*.76)*r+f*U*.15,Y=y+sin(a+f*.67)*r*.51-f*f*.21*U;
  const l=(.014+.027*fract(i*.72))*U;
  g.save();g.translate(X,Y);g.rotate(a+f*3);g.globalCompositeOperation='source-over';
  g.fillStyle=i%3?'#abcd63':'#ebdc8a';g.globalAlpha=.9*sin(PI*f);
  g.scale(1,.69+.28*sin(i+f*7));g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(-l*.1,-l*.86,l,0);g.quadraticCurveTo(l*.12,l*.67,-l,0);g.fill();
  g.strokeStyle='#fbfbd2';g.lineWidth=.64;g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(0,-l*.12,l*.9,0);g.stroke();g.restore()
 }
 for(let i=0;i<(perf.low?3:5);i++){
  const a=i*2.4,p=sm(i*.136,.72+i*.136,t),alpha=p*(1-sm(1.51+i*.098,2.62,t));
  if(!alpha)continue;
  const r=U*(i?.128+.02*i:0),l=Math.min(25,U*.046)*(i?.51+.11*(i%3):1)*(.2+.8*p);
  g.save();g.translate(x+r*cos(a)*p,y+r*sin(a)*.56*p-.037*U*t);g.rotate(a-.74*(1-p)+.12*sin(t*3+i));
  dot(g,pollen,0,0,l*3.7,l*3.7,.31*alpha);
  g.globalCompositeOperation='source-over';
  for(let j=0;j<8;j++){
   g.rotate(TAU/8);oval(g,0,-.51*l,l*(.09+.145*p),l*.61,0,'#f2deb0',alpha*.94);
   oval(g,0,-.66*l,l*.153,l*.402,0,'#fffef0',alpha);
   oval(g,0,-.34*l,l*.036,l*.245,0,'#c89041',alpha)
  }
  oval(g,0,0,l*.25,l*.25,0,'#efb94b',alpha);oval(g,0,0,l*.108,l*.108,0,'#fffed0',alpha);g.restore()
 }
}
function passage(g,{px,py,ih:H,unit:U,w,h},t,x,y){
 g.globalCompositeOperation='lighter';
 const mx=px(.572),my=py(.142),rise=sm(.09,1.78,t)*(1-sm(2.35,3.45,t));
 dot(g,kHead,mx,my,H*.32,H*.35,.23*rise);
 const wells=[[.64,.861],[.79,.73],[.499,.57],[.903,.558],[.572,.53],[.755,.707],[.835,.79],[.54,.84],[.868,.51]];
 for(let i=0;i<(perf.low?12:23);i++){
  const [sx,sy]=wells[i%wells.length],z=fract(i*.61803),k=fract(i*.376),delay=i===0?0:.07+.84*z;
  const u=(t-delay)/(1.59+.86*k);
  if(u<=0||u>=1)continue;
  const A=i===0?x:Math.max(w*.057,Math.min(w*.945,px(sx)))+U*.109*(k-.5),B=i===0?y:py(sy)+U*.19*(z-.5);
  const ex=mx+U*(z-.5)*.42,ey=Math.min(B-U*.38,my+U*(k-.5)*.19);
  const alpha=sm(0,.095,u)*(1-sm(.75,1,u)),size=U*(.019+.024*k),steps=perf.low?9:17,side=i%2?1:-1;
  // Uma sequência de grãos separados, cada vez menores e mais difusos.
  for(let j=steps;j>=0;j--){
   const tail=j/steps,f=u-tail*(.114+.047*k);if(f<0)continue;
   const p=.43*f+.57*f*f*(3-2*f),drift=sin(f*PI);
   const ax=A+(ex-A)*p*p+side*U*(.077+.12*z)*drift+U*.04*(sin(f*9+i)-sin(i))*(1-p);
   const ay=B+(ey-B)*p+.015*U*drift*cos(i+7*f);
   const a=alpha*(1-tail)*(1-tail*.48),r=size*(.95-.42*p);
   if(!j){
    dot(g,kHead,ax,ay,r*2.56,r*2.56,.25*a);dot(g,kHead,ax,ay,r,r,.97*a);
    dot(g,kHead,ax,ay,r*.38,r*.38,.85*a)
   }else{
    const q=r*(.69-.44*tail);
    dot(g,kHead,ax,ay,q,q,a*(perf.low?.53:.37));
    if(j%3===0){
     const spread=r*tail*1.13,grain=r*(.16+.16*fract(j*.718+i*.321));
     dot(g,kHead,ax+spread*sin(i+j*2+f*4),ay+spread*cos(i-j+f*4),grain,grain,a*.91)
    }
   }
  }
 }
}
// Rhazkar. Os pontos acompanham as placas do pescoço, da base até a garganta.
// As medidas usam o espaço da ilustração, antes do recorte da tela.
const spine52=[
 [1751,241,73],[1736,201,75],[1714,165,78],[1682,139,82],
 [1647,121,83],[1609,112,82],[1568,113,77],[1527,119,76],
 [1486,133,74],[1447,149,72],[1409,168,72],[1374,187,64],
 [1339,206,59],[1312,226,52],[1288,242,46],[1268,260,35]
];
const copper52=sprite([[0,'#ff963f'],[.23,'#ff4d10dc'],[.56,'#fa290652'],[1,'#e9410000']],80);
const plates52=new WeakMap();
function plateLight52(img){
 if(plates52.has(img))return plates52.get(img);
 // O mapa aproveita o relevo já desenhado. Nenhuma leitura de pixels nos quadros seguintes.
 const cached=[];
 try{
  const n=perf.low?48:82;
  for(const [x,y,r] of spine52){
   const c=document.createElement('canvas');c.width=c.height=n;
   const a=c.getContext('2d',{willReadFrequently:true});
   a.drawImage(img,(x-r)*img.naturalWidth/1950,(y-r)*img.naturalHeight/807,2*r*img.naturalWidth/1950,2*r*img.naturalHeight/807,0,0,n,n);
   const data=a.getImageData(0,0,n,n),b=data.data;
   for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const p=(j*n+i)*4,red=b[p],green=b[p+1],blue=b[p+2];
    const u=(i+.5)*2/n-1,v=(j+.5)*2/n-1,fall=Math.max(0,1-u*u-v*v);
    const warmth=sm(0,90,red-blue),value=sm(18,199,red);
    const edge=sm(12,78,red-green),vein=.19+.54*value+.27*edge;
    b[p]=255;b[p+1]=46+137*value;b[p+2]=5+31*value;
    b[p+3]=Math.round(234*fall*fall*vein*(.18+.82*warmth))
   }
   a.putImageData(data,0,0);cached.push(c)
  }
 }catch{cached.length=0}
 plates52.set(img,cached);return cached
}
// O sopro usa o espaço da arte 1950 × 807. O fluxo parte entre as mandíbulas.
let plume54;
function field54(){
 if(plume54)return plume54;
 const size=256,raw=new Float32Array(size*size),cloud=new Float32Array(raw.length);
 let seed=642317;
 for(let i=0;i<raw.length;i++)raw[i]=((seed=Math.imul(seed,1664525)+1013904223>>>0)/2147483648-1);
 // Ruído contínuo e periódico. O mesmo campo alimenta as chamas e a fumaça.
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  let strength=0;
  for(let step=32,weight=.93;step>=1;step>>=1,weight*=.57){
   const x=i&-step,y=j&-step,nx=(x+step)&255,ny=(y+step)&255;
   const f=sm(0,step,i-x),v=sm(0,step,j-y);
   const q=raw[x+256*y]*(1-f)+raw[nx+256*y]*f,r=raw[x+256*ny]*(1-f)+raw[nx+256*ny]*f;
   strength+=weight*(q*(1-v)+r*v)
  }
  cloud[j*size+i]=strength
 }
 function noise(x,y){
  const u=Math.floor(x),v=Math.floor(y),p=u&255,q=(u+1)&255,a=(v&255)<<8,b=((v+1)&255)<<8;
  x-=u;y-=v;
  return (cloud[a+p]*(1-x)+cloud[a+q]*x)*(1-y)+(cloud[b+p]*(1-x)+cloud[b+q]*x)*y
 }
 const c=document.createElement('canvas'),g=c.getContext('2d');
 const smoke=document.createElement('canvas');smoke.width=smoke.height=96;
 const sg=smoke.getContext('2d'),p=sg.createImageData(96,96);
 for(let j=0;j<96;j++)for(let i=0;i<96;i++){
  const k=(j*96+i)*4,n=noise(i*1.8,j*1.8),a=sm(0,.83,1-((i-48)**2+(j-48)**2)/2200);
  p.data[k]=55+22*n;p.data[k+1]=39+18*n;p.data[k+2]=49+15*n;p.data[k+3]=197*sm(-.79,.82,n)*a
 }
 sg.putImageData(p,0,0);
 return plume54={noise,c,g,smoke,buf:null}
}
function torch54(g,s,t){
 const {c,noise,g:ctx}=s,W=perf.low?178:326,H=perf.low?94:172;
 if(c.width!==W){c.width=W;c.height=H;s.buf=ctx.createImageData(W,H)}
 const pixels=s.buf.data;pixels.fill(0);
 const advance=sm(0,.43,t),release=sm(1.04,1.67,t),surge=sm(0,.16,t)*(1-sm(1.16,1.68,t));
 const end=advance*(494+12*sin(t*16)+14*sin(7*t))+release*106,back=release*590;
 const fade=sm(0,.072,t)*(1-sm(1.21,1.73,t)),stream=t*376;
 if(fade<=0)return;
 // A frente avança e se dispersa. A cauda se separa da boca ao fim da expiração.
 for(let i=0;i<W;i++){
  const x=i*640/W-14;if(x<0||x<back-63||x>end+106)continue;
  const d=x/560,d2=d*d,dx=x-stream;
  const roll=noise(dx*.38,19+t*11),dome=sm(3,135,x);
  const core=14+63*d+37*d2;
  const radius=core*(.91+.19*surge+.19*roll*dome);
  const mid=4+61*d2+(.9+11*d)*sin(.022*x-10*t)+14*roll*dome;
  const edgeBand=18+79*d,first=Math.max(0,Math.floor((mid-1.98*radius+142)*H/338)),last=Math.min(H,Math.ceil((mid+2.1*radius+142)*H/338));
  for(let j=first;j<last;j++){
   const y=j*338/H-142,rel=(y-mid)/radius;
   const lobes=noise(dx*.308+rel*6,78+y*.81-t*22);
   const curl=noise(dx*.56+16*lobes,183+y*1.09-29*t+roll*9);
   const dust=noise(dx*1.81+lobes*22,83+y*2.21+9*curl-37*t);
   const v=lobes*.55+curl*.31+dust*.135;
   const front=sm(-.7,.77,(end-x)/edgeBand+v*1.31),root=sm(-.35,1,(x-back)/(18+34*d)+v*.39);
   const swirl=Math.abs(rel-.30*v*dome-.13*curl*dome);
   const energy=(1.36-.49*d-.255*d2-swirl*.99+v*(.16+.62*dome)+dust*.13)*front*root;
   if(energy<.008)continue;
   const k=4*((H-1-j)*W+i),white=sm(.72,1.36,energy);
   pixels[k]=222+33*sm(.04,.3,energy);
   pixels[k+1]=22+150*sm(.06,.56,energy)+78*sm(.54,.96,energy);
   pixels[k+2]=2+39*sm(.29,.72,energy)+160*white;
   pixels[k+3]=255*sm(0,.42,energy)*fade*sm(0,35,x)*(1-sm(198,263,.538*x-.843*y));
  }
 }
 ctx.putImageData(s.buf,0,0);
 g.save();g.rotate(PI-.568);
 g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(c,-14,-196,640,338);
 g.restore()
}
const fireReflection54=sprite([[0,'#ffbe71'],[.19,'#ff893484'],[.61,'#fb5c172e'],[1,'#d9320000']],112);
function release54(g,t,X,Y,L,R,burn){
 if(t<1.02||t>=5.05)return;
 const s=field54(),a=t-2.035;
 if(a<0)return;
 const hit=sm(.18,.47,a)*(1-sm(1.34,2.04,a)),pulse=.91+.063*sin(28*a)+.047*sin(19*a);
 const fadeOut=1-sm(2.12,3.015,a);
 g.save();
 // Luz rasante sobre a neve e o vale.
 g.globalCompositeOperation='lighter';
 for(const [x,y,width,height,tilt,amp] of [[974,462,872,435,-.23,.51],[880,391,432,193,-.12,.42],[1144,516,450,81,-.24,.57],[805,548,745,124,.26,.26],[1209,338,194,169,0,.31],[1352,639,638,498,.26,.11]]){
  g.save();g.translate(X(x),Y(y));g.rotate(tilt);
  dot(g,fireReflection54,0,0,width*L,height*R,(x>1200?burn:hit)*pulse*amp);g.restore()
 }
 g.translate(X(1254),Y(272));g.scale(L,R);
 // Fumaça que se eleva no vale, por trás do fogo.
 g.globalCompositeOperation='source-over';
 for(let i=0;i<(perf.low?10:18);i++){
  const z=fract(i*.618033),lag=.27+.91*fract(i*.754),u=(a-lag)/(1.32+.67*z);if(u<0||u>1)continue;
  const b=(.67+.32*z)*394+u*85,r=(90+120*z)*(.65+u*.9);
  g.save();g.translate(-b+29*sin(i+u*3),b*.50+31*cos(i)-188*u*u);g.rotate(3*i+u*(z-.5)*2.4);
  dot(g,s.smoke,0,0,r*1.4,r,sin(PI*u)*.5*fadeOut);g.restore()
 }
 g.globalCompositeOperation='lighter';
 const live=sm(0,.14,a)*(1-sm(1.18,1.74,a));
 for(let j=0;j<8;j++){
  const d=(j+.5)/8,r=(116+210*d),u=sm(d*.37-.03,d*.39+.14,a)*(1-sm(1.04+.34*d,1.35+.35*d,a));
  dot(g,fireReflection54,-427*d,257*d-47*d*d,r*1.31,r,pulse*.43*u)
 }
 if(live>0)torch54(g,s,a);
 g.globalCompositeOperation='lighter';
 g.save();g.rotate(PI-.568);
 const link=sm(0,.084,a)*(1-sm(1.02,1.25,a));
 dot(g,fire,26,1,108,46,.93*link);
 dot(g,fire,56,-2,179,51,.51*link);g.restore();
 // Fagulhas arrastadas pelas bordas da rajada.
 g.globalCompositeOperation='lighter';
 for(let i=0;i<(perf.low?31:64);i++){
  const z=fract(i*.7549),u=(a-.085-1.13*fract(i*.618))/(.41+.44*z);if(u<=0||u>=1)continue;
  const d=u*(.56+.52*z),x=-462*d,y=267*d-77*d*d+sin(i*3.72+d*7)*(13+86*d);
  const size=1.8+3.1*z,amp=sin(u*PI)*pulse;
  dot(g,fire,x,y,size*7,size*5,amp*.58);
  oval(g,x,y,size*1.6,size*.29,-.52+.34*sin(i+u*3),'#ffdb72',amp*.92)
 }
 for(let i=0;i<(perf.low?26:60);i++){
  const z=fract(i*.71412),u=(a-.37-1.21*fract(i*.618))/(.87+.68*z);if(u<=0||u>=1)continue;
  const x=-392+101*sin(i*1.2)-u*(72+z*110)+29*cos(i+u*4),y=221+30*cos(i)-u*(140+z*138)+31*sin(i*2.8+u*5);
  const b=sin(PI*u)*(.68+.29*cos(t*26+i))*fadeOut,r=1.48+z*2.2;
  dot(g,fire,x,y,r*8,r*8,b*.76);oval(g,x,y,r*.48,r,2.69,'#ffab44',b)
 }
 g.restore()
}

function furnace(g,{img,px,py,ih:H,iw:W,w,h},t){
 const X=n=>px(n/1950),Y=n=>py(n/807),L=W/1950,R=H/807;
 const charge=sm(.04,.44,t)*(1-sm(2.21,3.48,t));
 const throat=sm(.83,1.77,t)*(1-sm(3.05,3.56,t));
 const peak=sm(1.35,1.94,t)*(1-sm(2.99,3.35,t)),flicker=1+.034*sin(21*t)+.025*sin(37*t+.1);
 const mouthX=X(1252),mouthY=Y(273);
 const masks=plateLight52(img);
 g.globalCompositeOperation='source-over';g.globalAlpha=.14*charge+.12*peak;g.fillStyle='#14070e';g.fillRect(0,0,w,h);
 // Retração do ar antes do sopro. A distorção fica restrita à frente da boca.
 if(throat>.02&&t<2.03){
  const bands=perf.low?9:21;
  for(let i=0;i<bands;i++){
   const u=i/bands,y=247+u*122,x=1198-u*82;
   const dy=122/bands+1,sway=(sin(u*11+t*11)+.34*sin(u*18-t*7))*throat*R*4;
   g.globalAlpha=.61*throat*sin(PI*u);
   g.drawImage(img,(x-51)*img.naturalWidth/1950,y*img.naturalHeight/807,107*img.naturalWidth/1950,dy*img.naturalHeight/807,X(x-51)+sway,Y(y),107*L,dy*R)
  }
 }
 g.globalCompositeOperation='lighter';
 // A crista da onda avança continuamente. O calor acumulado só cede depois da inspiração.
 for(let i=0;i<spine52.length;i++){
  const [x,y,r]=spine52[i],q=i/(spine52.length-1),a=t-1.31*q;
  const wave=sm(-.08,.23,a)*(1-sm(.24,.79,a)),base=sm(.02,.4,a)*(1-sm(1.49+.78*q,2.46+.62*q,t));
  const level=(.83*wave+.26*base)*charge;
  if(level<.003)continue;
  dot(g,copper52,X(x),Y(y),r*3.08*L,r*2.68*R,level*.132);
  dot(g,masks[i]||copper52,X(x),Y(y),r*2*L,r*2*R,level*.85)
 }
 const look=sm(.65,1.31,t)*(1-sm(2.98,3.48,t));
 dot(g,fire,X(1253),Y(201),72*L,48*R,.61*look);
 // As brasas nascem fora da mandíbula e convergem para a garganta.
 for(let i=0;i<(perf.low?21:44);i++){
  const delay=.22+1.33*fract(i*.61803),u=(t-delay)/(.65+.49*fract(i*.8733));
  if(u<=0||u>=1||t>=2.06)continue;
  const rem=1-u*u,arc=sin(PI*u),k=fract(.3571*i),s=.94+2.75*fract(.731*i);
  const dx=-(72+243*k)*rem,dy=(.14+.86*fract(i*.407))*(.17+.83*(1-k))*192*rem;
  const x=mouthX+L*(dx-14*arc*sin(u*6+i)),y=mouthY+R*(dy+arc*(34*cos(i*.72)+13*sin(6*u+i)));
  const a=sm(0,.27,u)*(1-sm(.72,1,u))*charge*(1-sm(1.85,2.06,t));
  dot(g,fire,x,y,8*s*L,8*s*R,.84*a);oval(g,x,y,s*L*(.57+1.17*u),s*R*.54,-.5,'#ffe3ac',a)
 }
// Manter os dentes em silhueta. O calor nasce na garganta e escapa pela abertura.
 const hot=peak*flicker;
 dot(g,copper52,X(1268),Y(262),243*L,252*R,.24*throat);
 dot(g,fire,X(1266),Y(264),73*L,134*R,.25*throat*flicker);
 g.save();g.translate(mouthX,mouthY);g.scale(L,R);
 // Línguas finas ondulam com ritmos independentes. Não há projétil.
 for(let j=0;j<(perf.low?6:10);j++){
  const u=fract(j*.618+t*(.82+.17*sin(j))),f=sin(PI*u),a=(.23*throat+.77*hot)*f;
  const baseY=19*sin(j*2.41),dy=10*sin(12*t+j*5.74),len=(.34+.66*peak)*(.47+.55*u)*(33+74*fract(j*.621));
  const tipY=baseY+len*.48+dy+f*14*cos(j+9*t),tipX=9-len;
  g.save();g.beginPath();g.moveTo(17,baseY-10);
  g.bezierCurveTo(5-len*.22,baseY-10+dy,tipX+len*.36,tipY+dy-27,tipX,tipY);
  g.bezierCurveTo(tipX+len*.21,tipY-11,10-len*.31,baseY+dy+25,17,baseY+5);
  const fireLight=g.createLinearGradient(16,baseY,tipX,tipY);fireLight.addColorStop(0,'#ffac2a');
  fireLight.addColorStop(.45,'#ff6710');fireLight.addColorStop(.85,'#eb3004b2');fireLight.addColorStop(1,'#ff270000');
  g.globalAlpha=.44*a;g.fillStyle=fireLight;g.fill();
  dot(g,fire,tipX+8,tipY-3,42,32,.36*a);g.restore()
 }
 g.restore();
 // Reflexos com máscara feita do próprio relevo da armadura e do tecido.
 const burn=sm(2.035,2.22,t)*(1-sm(3.13,3.91,t));
 release54(g,t,X,Y,L,R,burn);
 const light=(.23*throat+.69*hot+.395*burn)*(.9+.07*cos(t*19)+.03*sin(42*t));
 if(light>.006){
  const glints=armorLight53(img);
  for(let i=0;i<armorAreas53.length;i++){
   const [x,y,r]=armorAreas53[i];
   dot(g,glints[i]||copper52,X(x),Y(y),r*L*2,r*R*2,light*(glints[i]?.56:.08))
  }
 }
}
const armorAreas53=[[1495,405,107],[1525,320,66],[1442,507,60],[1320,433,75],[1375,489,66],[1258,479,84],[1614,389,74]];
const glintCache53=new WeakMap();
function armorLight53(img){
 if(glintCache53.has(img))return glintCache53.get(img);
 const result=[];try{
  for(const [x,y,r] of armorAreas53){
   const c=document.createElement('canvas'),n=c.width=c.height=perf.low?68:125;
   const g=c.getContext('2d',{willReadFrequently:true});
   g.drawImage(img,(x-r)*img.naturalWidth/1950,(y-r)*img.naturalHeight/807,2*r*img.naturalWidth/1950,2*r*img.naturalHeight/807,0,0,n,n);
   const d=g.getImageData(0,0,n,n),p=d.data;
   for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const k=4*(j*n+i),u=2*i/n-1,v=2*j/n-1,f=Math.max(0,1-u*u-v*v),l=sm(14,191,p[k]*.39+p[k+1]*.61);
    const amount=Math.min(1,.07+.94*l)*f*(1-sm(70,131,p[k]-p[k+2]));
    p[k]=253;p[k+1]=87+49*l;p[k+2]=20+23*l;p[k+3]=222*amount
   }
   g.putImageData(d,0,0);result.push(c)
  }
 }catch{}
 glintCache53.set(img,result);return result
}

// Reflexo de Asterion. As duas vistas compartilham o recorte e a paralaxe da cena.
let surface=null,reflection=null,ticket=0;
const waterShader=`
precision highp float;
varying vec2 uv;
uniform sampler2D day,night;
uniform vec4 boxA,boxB;
uniform vec2 extent,origin;
uniform float reach,elapsed,lengthS,reverseSide,fixedSide;
void main(){
 vec2 p=uv*extent,rel=p-origin;
 float size=min(extent.x,extent.y),t=elapsed/lengthS;
 vec2 d=rel/size;
 float r=length(d);
 vec2 dir=d/max(.002,r);
 float progress=1.-pow(max(0.,1.-min(1.,t/(fixedSide>.5?.98:.51))),1.68);
 float front=progress*(reach+.21)-.055;
 // Crista, depressão e ondas secundárias.
 float q=front-r;
 float life=smoothstep(0.,.045,t)*(1.-smoothstep(fixedSide>.5?.72:.52,1.,t));
 float shimmer=sin(d.x*12.+d.y*7.-elapsed*3.9)*sin(d.y*14.+elapsed*2.1);
 float u=q+.0038*shimmer;
 float phase=u*67.-.35;
 float wake=exp(-max(0.,u)*5.4)*smoothstep(-.06,.012,u)*life;
 float crease=exp(-pow(abs(u+.004)*32.,2.))*life;
 float slope=sin(phase)*wake+.14*sin(phase*1.98)*wake-crease*.52;
 float flutter=sin(r*42.-elapsed*9.5+shimmer*.3)*.0025;
 float pool=smoothstep(-.033,.095,u)*(1.-smoothstep(.1,1.65,u));
 float appear=smoothstep(-.03,.077,u)*smoothstep(0.,.046,t);
 float stay=mix((1.-smoothstep(.615,1.,t))*.966,1.,fixedSide);
 vec2 offset=dir*size*(slope*.025+flutter*pool*life);
 offset.x+=life*pool*size*.0017*sin(d.y*95.+elapsed*4.);
 vec2 pos=p+offset;
 vec3 a=texture2D(day,(pos-boxA.xy)/boxA.zw).rgb;
 vec3 b=texture2D(night,(pos-boxB.xy)/boxB.zw).rgb;
 vec3 reflected=mix(a,b,mix(appear*stay,1.-appear*stay,reverseSide));
 vec3 light=mix(vec3(.53,.88,1.),vec3(1.,.85,.53),reverseSide);
 float gleam=pow(max(0.,cos(phase+.85)),9.)*wake;
 float shine=(.26*gleam+.115*crease)*(.83+.32*shimmer+.24*dot(dir,vec2(-.7,-.7)));
 reflected*=1.+.14*cos(phase)*wake-.12*crease;
 gl_FragColor=vec4(reflected+light*shine,1.);
}`;
function waterGpu(c,day,night){
 const gl=c.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'low-power'});
 if(!gl)return null;
 const program=gl.createProgram();
 function attach(type,src){
  const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
  gl.attachShader(program,sh);gl.deleteShader(sh)
 }
 attach(gl.VERTEX_SHADER,'attribute vec2 xy;varying vec2 uv;void main(){uv=vec2(.5+xy.x*.5,.5-xy.y*.5);gl_Position=vec4(xy,0.,1.);}');
 attach(gl.FRAGMENT_SHADER,waterShader);gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
 gl.useProgram(program);
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const attr=gl.getAttribLocation(program,'xy');gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
 const uniforms={};for(const key of ['day','night','boxA','boxB','extent','origin','reach','elapsed','lengthS','reverseSide','fixedSide'])uniforms[key]=gl.getUniformLocation(program,key);
 for(const [j,img] of [day,night].entries()){
  gl.activeTexture(gl.TEXTURE0+j);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
  gl.uniform1i(j?uniforms.night:uniforms.day,j)
 }
 if(gl.getError()!==gl.NO_ERROR)return null;
 return (state,age,A,B)=>{
  const {w,h,x,y,radius,nightOn,fixed,seconds}=state;
  gl.viewport(0,0,c.width,c.height);
  gl.uniform2f(uniforms.extent,w,h);gl.uniform2f(uniforms.origin,x,y);
  gl.uniform4fv(uniforms.boxA,A);gl.uniform4fv(uniforms.boxB,B);
  gl.uniform1f(uniforms.reach,radius/Math.min(w,h));gl.uniform1f(uniforms.elapsed,age);
  gl.uniform1f(uniforms.lengthS,seconds);gl.uniform1f(uniforms.reverseSide,+nightOn);gl.uniform1f(uniforms.fixedSide,+fixed);
  gl.drawArrays(gl.TRIANGLES,0,3);
 }
}
// Canvas 2D para dispositivos sem WebGL. Cada faixa amostra uma região deslocada.
function waterSoft(c,day,night){
 const g=c.getContext('2d');
 return (s,age,A,B)=>{
  const {x,y,w,h,radius,nightOn,fixed,seconds}=s,t=age/seconds;
  const bg=nightOn?night:day,fg=nightOn?day:night,b=nightOn?B:A,a=nightOn?A:B;
  const U=Math.min(w,h),r=(radius+U*.16)*(1-Math.pow(1-sat(t/(fixed?.98:.51)),1.68));
  const alpha=sm(0,.045,t)*(fixed?1:.96*(1-sm(.615,1,t)));
  g.setTransform(c.width/w,0,0,c.height/h,0,0);
  g.globalAlpha=1;g.drawImage(bg,...b);
  g.save();g.beginPath();g.arc(x,y,r,0,TAU);g.clip();
  g.globalAlpha=alpha;g.drawImage(fg,...a);g.restore();
  for(let j=0;j<(perf.low?12:20);j++){
   const dr=r-U*.015*j;if(dr<=.5)break;
   const e=alpha*Math.exp(-j*.092)*(1-sm(.56,.96,t)),f=sin(j*1.16-.62)*e;
   if(e<.008)continue;
   g.save();g.beginPath();g.arc(x,y,dr,0,TAU);g.arc(x,y,Math.max(.1,dr-.016*U),0,TAU,true);g.clip();
   g.translate(x,y);const k=Math.min(.19,.032*U/Math.max(.05*U,dr));g.scale(1+k*f,1+1.18*k*f);g.translate(-x,-y);
   g.globalAlpha=e;g.drawImage(fg,...a);
   g.globalAlpha=e*(j%6===1?.26:.062);g.fillStyle=j%6<3?'#c5edff':'#052436';g.fillRect(-20,-20,w+40,h+40);g.restore()
  }
  const life=alpha*(1-sm(.62,.95,t));
  for(let j=0;j<4&&life>.01;j++){
   const rr=r-(j*.093+.016)*U;if(rr<1)break;
   const fade=life*Math.exp(-j*.45);
   const spec=g.createLinearGradient(x-rr,y-rr*.3,x+rr,y+rr*.74);
   spec.addColorStop(0,'#d6faff');spec.addColorStop(.26,'#86d2ff58');spec.addColorStop(.44,'#cef6ff06');spec.addColorStop(.71,'#fff9e7cd');spec.addColorStop(1,'#b8fcff2a');
   g.save();g.globalAlpha=.31*fade;g.strokeStyle='#0b1c32';g.lineWidth=U*.017;
   g.beginPath();g.arc(x,y,rr,0,TAU);g.stroke();
   g.globalAlpha=.93*fade;g.strokeStyle=spec;g.lineWidth=Math.max(.85,U*.0045);
   g.beginPath();g.arc(x,y,rr+U*.008,0,TAU);g.stroke();g.restore()
  }
 }
}
function artwork(img,scene){
 const b=img.getBoundingClientRect(),[u,v]=getComputedStyle(img).objectPosition.split(/\s+/).map(pos);
 const z=Math.max(b.width/img.naturalWidth,b.height/img.naturalHeight);
 const w=z*img.naturalWidth,h=z*img.naturalHeight;
 return [b.left-scene.left+(b.width-w)*u,b.top-scene.top+(b.height-h)*v,w,h]
}
function stopWater(){
 ticket++;if(!reflection)return;
 cancelAnimationFrame(reflection.frame);if(reflection.canvas)reflection.canvas.hidden=true;
 reflection.root.removeAttribute('data-reflection');reflection=null
}
function selectSide(root,night){
 const button=root.querySelector('.twilight');
 root.toggleAttribute('data-night',night);
 if(button){button.textContent=night?'Revelar Aelar':'Revelar Vorath';button.setAttribute('aria-pressed',String(night))}
}
function mirror(root,cx,cy,fixed=false){
 const scene=root.querySelector('.scene'),day=scene?.querySelector('img.current'),night=scene?.querySelector('img.echo53');
 if(!night||!day||root.dataset.book!=='aelar')return;
 const curtain=scene.querySelector('.nythra');
 if(!curtain.hidden||scene.hasAttribute('aria-busy')){
  const next=++ticket,until=performance.now()+3000;
  const resume=()=>{
   if(ticket!==next||root.dataset.book!=='aelar'||!root.isConnected||performance.now()>until||document.hidden)return;
   if(!curtain.hidden||scene.hasAttribute('aria-busy'))requestAnimationFrame(resume);
   else mirror(root,cx,cy,fixed)
  };
  requestAnimationFrame(resume);return
 }
 stopWater();
 const stamp=ticket,nightOn=root.hasAttribute('data-night');
 function launch(){
  if(stamp!==ticket||root.dataset.book!=='aelar'||!root.isConnected||!day.naturalWidth||!night.naturalWidth)return;
  const rect=scene.getBoundingClientRect(),w=rect.width,h=rect.height;
  if(!w||!h)return;
  if(motion.matches){
   if(fixed){selectSide(root,!nightOn);return}
   root.setAttribute('data-reflection','simples');
   const state=reflection={root,frame:0},now=performance.now();
   state.frame=requestAnimationFrame(function end(t){if(state!==reflection)return;if(t-now>2500)return stopWater();state.frame=requestAnimationFrame(end)});
   return
  }
  if(!surface||surface.night!==night){
   const canvas=document.createElement('canvas');canvas.className='water53';canvas.hidden=true;canvas.setAttribute('aria-hidden','true');
   let draw;
   try{draw=waterGpu(canvas,day,night)}catch{}
   const c=draw?canvas:canvas.cloneNode(false);
   if(!draw)draw=waterSoft(c,day,night);
   c.addEventListener('webglcontextlost',()=>{if(surface?.canvas===c){stopWater();surface=null}c.remove()});
   scene.insertBefore(c,scene.querySelector('.nythra'));surface={draw,canvas:c,night};
  }
  const {canvas,draw}=surface;
  const low=perf.low,scale=Math.min(devicePixelRatio||1,low?1:1.55,Math.sqrt((low?750000:1650000)/(w*h)));
  if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)){canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale)}
  const d=artwork(day,rect);
  const x=fixed?d[0]+d[2]*.84:cx-rect.left,y=fixed?d[1]+d[3]*.17:cy-rect.top;
  const radius=Math.hypot(Math.max(w-x,x),Math.max(h-y,y));
  const state=reflection={x,y,w,h,radius,nightOn,fixed,seconds:fixed?1.16:2.5,frame:0,canvas,root};
  root.setAttribute('data-reflection',fixed?'troca':'reflexo');
  const now=performance.now();let last=-80;
  function render(t){
   if(state!==reflection)return;
   const age=Math.max(0,t-now)/1000;
   if(age>=state.seconds||!root.isConnected||root.dataset.book!=='aelar'||root.classList.contains('dragging')||document.querySelector('dialog[open]')||Math.abs(scene.clientWidth-w)>1||Math.abs(scene.clientHeight-h)>1){stopWater();return}
   if(t-last>=(low?31:14)){
    const bounds=scene.getBoundingClientRect();
    draw(state,age,artwork(day,bounds),artwork(night,bounds));last=t
   }
   state.frame=requestAnimationFrame(render)
  }
  render(now);
  if(reflection!==state)return;
  canvas.hidden=false;if(fixed)selectSide(root,!nightOn)
 }
 if(day.complete&&night.complete)launch();
 else Promise.all([day.decode(),night.decode()]).then(launch).catch(()=>{})
}
window.swapAsterion=e=>mirror(e.currentTarget.closest('.hero'),null,null,true);

function playScene(g,o){
 const {root,id,t,h,w,px,py,unit}=o;
 if(id==='aelar')return;
 if(!play||play.id!==id||play.root!==root)return;
 if(!play.start)play.start=t;
 const age=t-play.start;if(age>duration[id]){play=null;return}
 const run={gaia:growth,korvus:passage,zerakhan:awaken,rhazkar:furnace}[id];
 if(run){
  const flowers=id==='gaia'&&play.keyboard;
  run(g,o,age,flowers?px(.267):play.u*w,flowers?Math.max(65,py(.213)):play.v*h)
 }
}

// Usa a posição da capa tocada para iniciar a transição até a ficha.
window.shelfPick51=b=>{
 if(!b||motion.matches||!b.animate)return;
 const cover=b.querySelector('.cover');if(!cover)return;
 const start=cover.getBoundingClientRect();
 let retries=5;
 function show(){
  const tome=document.querySelector('dialog.info[open] .tome');
  if(!tome){if(--retries)requestAnimationFrame(show);return}
  const box=tome.getBoundingClientRect();if(!box.width||!start.width)return;
  const dx=start.left+start.width/2-box.left-box.width/2,dy=start.top+start.height/2-box.top-box.height/2;
  const scale=Math.min(1.28,Math.max(.56,start.width/box.width));
  tome.animate([
   {transform:'perspective(880px) translate3d('+dx*.73+'px,'+dy*.73+'px,0) rotateY(-13deg) scale('+scale+')',opacity:.22},
   {transform:'perspective(880px) translate3d(0,-2px,14px) rotateY(2deg) scale(1.014)',opacity:1,offset:.8},
   {transform:'perspective(880px) translate3d(0,0,0) rotateY(0) scale(1)',opacity:1}
  ],{duration:412,easing:'cubic-bezier(.19,.76,.26,1)'})
 }
 requestAnimationFrame(show)
};

/* Korvus. Origens de Nythra entre as lápides, a clareira e o penhasco. */
const WELLS53=[[.46,.64],[.495,.89],[.566,.78],[.671,.737],[.529,.82],[.684,.794],[.732,.613],[.917,.564],[.423,.598],[.86,.518],[.793,.824],[.542,.562],[.472,.691],[.62,.568],[.69,.834],[.814,.763],[.51,.664],[.584,.758],[.938,.453],[.73,.619],[.56,.74],[.483,.53],[.88,.613],[.64,.735],[.61,.596],[.81,.694],[.934,.822],[.721,.931]];
const kHead=sprite([[0,'#f2ffff'],[.22,'rgba(160,245,255,.85)'],[.6,'rgba(80,200,255,.2)'],[1,'rgba(60,180,255,0)']],32);
const K={m:[],lt:0,acc:0,breath:WELLS53.filter((_,i)=>i%9===0)};
function korvus(g,o){
 const{px,py,w,h,t,x,y,unit,mobile}=o,dt=K.lt&&t>K.lt?Math.min(.05,t-K.lt):1/60;K.lt=t;
 const mx=px(.573),my=py(.143),mr=unit*.12,max=perf.low?13:mobile?34:62,hov=x>0&&y>0;
 K.acc=Math.min(2,K.acc+dt*(perf.low?2:mobile?4:7));
 const spawn=(near)=>{let p;if(near){for(let tries=0;tries<12;tries++){const c=WELLS53[(Math.random()*WELLS53.length)|0];if(Math.hypot(px(c[0])-x,py(c[1])-y)<unit*.26){p=c;break}}if(!p)return}
  else p=WELLS53[(Math.random()*WELLS53.length)|0];
  const a=Math.random()*TAU,rr=Math.sqrt(Math.random())*.55;
  K.m.push({sx:p[0],sy:p[1],tx:.573+Math.cos(a)*rr*.06,ty:.143+Math.sin(a)*rr*.13,u:0,dur:3+Math.random()*2.4,side:(Math.random()-.5),ph:Math.random()*TAU,px:null,py:null})};
 while(K.acc>=1&&K.m.length<max){K.acc-=1;spawn(false)}
 if(hov&&K.m.length<max&&Math.random()<dt*14)spawn(true);
 g.save();g.globalCompositeOperation='lighter';
 /* pulso discreto da Nythra no bosque */
 for(let i=0;i<K.breath.length;i++){const c=K.breath[i],a=.07+.07*Math.sin(t*1.3+i*1.7);if(a<=.02)continue;const s=unit*.045;g.globalAlpha=a;g.drawImage(kHead,px(c[0])-s/2,py(c[1])-s/2,s,s)}
 const sz=mobile?10:15;
 for(let i=K.m.length-1;i>=0;i--){const q=K.m[i];q.u+=dt/q.dur;if(q.u>=1){K.m.splice(i,1);continue}
  const sx=px(q.sx),sy=py(q.sy),ex=px(q.tx),ey=py(q.ty),cx=sx+(ex-sx)*.15+q.side*unit*.35,cy=sy-(sy-ey)*.75,al=sm(0,.12,q.u)*(1-sm(.82,1,q.u));if(al<=0)continue;
  /* partículas com rastro difuso */
  for(let j=5;j>=0;j--){const uu=Math.max(0,q.u-j*.011),e=uu<.5?2*uu*uu:1-Math.pow(-2*uu+2,2)/2,m=1-e,wob=Math.sin(uu*8+q.ph)*unit*.012*(1-uu),
   X=m*m*sx+2*m*e*cx+e*e*ex+wob,Y=m*m*sy+2*m*e*cy+e*e*ey,f=1-j/6,s=sz*(.35+.65*f);
   g.globalAlpha=al*f*f*(j?.55:1);g.drawImage(kHead,X-s/2,Y-s/2,s,s)}}
 g.restore()}
/* ===== Rhazkar: os irmãos Noctis =====
   Vath (capa vermelha): a Nythra dele responde como movimento, vento sem calor, que o contorna no sentido da capa.
   Guildor (capa azul): a Nythra condensa em frio, cristais que se formam e giram devagar ao redor dele. */
const fHalo=sprite([[0,'rgba(220,245,255,.9)'],[.3,'rgba(150,215,255,.35)'],[1,'rgba(120,200,255,0)']],32);
const fMist=sprite([[0,'rgba(170,225,255,.5)'],[.5,'rgba(140,205,255,.12)'],[1,'rgba(120,190,255,0)']]);
const RZ={lt:0,ice:[]};
const airFog=sprite([[0,'#c2b3b4a0'],[.35,'#bfb0ba5c'],[.7,'#c4b7c32a'],[1,'#c4b7c300']],64);
const airEdge=sprite([[0,'#ffebd6cc'],[.24,'#fae6d4aa'],[.72,'#ede0de22'],[1,'#ede0de00']],24);
function rhazkar(g,o){
 const{px,py,w,h,t,x,y,unit,mobile}=o,dt=RZ.lt&&t>RZ.lt?Math.min(.05,t-RZ.lt):1/60;RZ.lt=t;
 if(!RZ.ice.length)RZ.ice=Array.from({length:perf.low?6:mobile?12:23},()=>({a:Math.random()*TAU,sp:(.15+Math.random()*.25)*(Math.random()<.5?-1:1),rr:.35+Math.random()*.75,h:Math.random(),tw:Math.random()*TAU,s:3.4+Math.random()*3.8}));
 const vx=px(.68),vy=py(.73),gx=px(.814),gy=py(.72),near=(X,Y)=>x>0?Math.max(0,1-Math.hypot(x-X,y-Y)/(unit*.35)):0,nV=near(vx,vy),nG=near(gx,gy);
 g.save();g.globalCompositeOperation='lighter';g.lineCap='round';
 /* Rajada alinhada à capa e ao relevo. Só se vê o material arrastado, sem arcos. */
 const drift=(v)=>v-Math.floor(v),gust=sm(.04,.83,.5+.5*Math.sin(t*1.45-1.2)),boost=.65+.24*gust+.30*nV;
 for(let i=1;i<=(perf.low?9:mobile?12:19);i++){
  const u=drift(t*(.24+.085*drift(i*.519))+i*.618),k=drift(i*.414),p=drift(i*.713);
  const X=px(.688-(.14+.087*p)*u+(.035*k-.016));
  const Y=py(.708+.102*k+.046*u-.023*Math.sin(u*4.5+p*TAU));
  const alpha=sm(0,.18,u)*(1-sm(.62,1,u))*boost*(.07+.14*k);
  const length=unit*(.12+.13*u+.036*p),thick=unit*(.019+.037*k);
  g.save();g.translate(X,Y);g.rotate(-.12+.07*p);
  g.globalCompositeOperation='screen';g.globalAlpha=alpha;
  g.drawImage(airFog,-length*.5,-thick*.5,length,thick);g.restore()
 }
 for(let i=1;i<=(perf.low?19:mobile?24:39);i++){
  const k=drift(i*.61803),p=drift(i*.743),q=drift(i*.407);
  const v=drift(t*(.29+.37*k)+i*.75487);
  const d=(.12+.125*p)*v;
  const X=px(.684+.028*p-d),Y=py(.625+.235*q+.077*v-.044*Math.sin(v*4+q*3));
  const opacity=sm(0,.18,v)*(1-sm(.62,1,v))*(.17+.29*k)*boost;
  const f=(mobile?.72:1)*(.48+q*1.23);
  g.globalCompositeOperation='screen';g.globalAlpha=opacity;
  g.drawImage(airEdge,X-f*2,Y-f,4*f,2*f)
 }
 /* gelo */
 g.globalCompositeOperation='lighter';
 g.globalAlpha=.1+.12*nG;g.drawImage(fMist,gx-unit*.2,py(.86)-unit*.09,unit*.4,unit*.18);
 for(const q of RZ.ice){q.a+=dt*q.sp*(1+nG*1.2);q.h=(q.h+dt*.05)%1;
  const rr=unit*.14*q.rr*(1-.35*nG),X=gx+Math.cos(q.a)*rr,Y=gy+Math.sin(q.a)*rr*.45-q.h*unit*.12,
   tw=.5+.5*Math.sin(t*2.3+q.tw),al=Math.sin(Math.PI*q.h)*(.35+.4*tw)*(.7+.6*nG),s=q.s*(mobile?.8:1);
  g.globalAlpha=al*.6;g.drawImage(fHalo,X-s*1.6,Y-s*1.6,s*3.2,s*3.2);
  g.globalAlpha=Math.min(1,al*1.3);g.strokeStyle='#f0faff';g.lineWidth=1;g.beginPath();
  for(let i=0;i<3;i++){const an=i*Math.PI/3+q.tw+t*.4;g.moveTo(X-Math.cos(an)*s,Y-Math.sin(an)*s);g.lineTo(X+Math.cos(an)*s,Y+Math.sin(an)*s)}g.stroke()}
 g.restore()}
function drawingIn(root,t){
 if(play?.root!==root||play.id!=='rhazkar'||!play.start)return 0;
 const a=t-play.start;return sm(0,.4,a)*(1-sm(3.69,4.98,a))
}
window.NythraFX={playScene,korvus,rhazkar,drawingIn};
})();
