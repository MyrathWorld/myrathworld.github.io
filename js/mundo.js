(()=>{
const myToc=window.chapterSet={"zerakhan": [["", "O rio e as duas margens", 4], ["I", "A cova sob a chuva", 5], ["II", "A pele dos filhos", 17], ["III", "O que Maeron prometeu", 27], ["IV", "Três à mesa", 32], ["V", "As rondas", 37], ["VI", "A passagem entre as raízes", 45], ["VII", "A voz sob as raízes", 51], ["VIII", "O caminho pelas raízes", 61], ["IX", "O pacto", 64], ["X", "A escada", 67], ["XI", "Nenhuma alma partirá sozinha", 74], ["XII", "O anel de cobre", 81], ["XIII", "A panela de lentilhas", 88], ["XIV", "O lugar para sentar", 94], ["XV", "O barco no dedo", 101], ["XVI", "Os dias escritos na porta", 108], ["XVII", "O rapaz da balança", 120], ["XVIII", "Terra de empréstimo", 129], ["XIX", "O cemitério alto", 137], ["XX", "A irmã no muro", 147], ["XXI", "A primeira badalada", 154], ["XXII", "O nome atrás da balança", 161], ["XXIII", "A balsa de serviço", 168], ["XXIV", "O fundo do armazém", 172], ["XXV", "A oficina das tampas", 178], ["XXVI", "A tarifa dos mortos", 183], ["XXVII", "Pelas casas de zinco", 192], ["XXVIII", "O cais partido", 202], ["XXIX", "Quatro mãos na água", 209], ["XXX", "A ponta do cabo", 219], ["XXXI", "A sala mais alta", 230], ["XXXII", "O peso que ficou", 240], ["XXXIII", "O número no verso", 247], ["XXXIV", "A conta de quem voltou", 253], ["XXXV", "A pedra sem escoramento", 265], ["XXXVI", "As noites repartidas", 272], ["XXXVII", "O turno da manhã", 284], ["", "Perguntas ao leitor", 298]], "aelar": [["I", "A casa antes da guerra", 4], ["II", "A viajante no fundo da sala", 17], ["III", "O menino de Caldris", 29], ["IV", "O lugar à mesa", 44], ["V", "O que não se empresta", 54], ["VI", "As luzes sobre o rio", 64], ["VII", "Oito anos", 72], ["VIII", "O lugar errado", 80], ["IX", "A resposta do rei", 88], ["X", "Na fronteira", 97], ["XI", "O sexto ano", 104], ["XII", "O homem da patrulha", 118], ["XIII", "A camisa remendada", 124], ["XIV", "O reino que continuava vencendo", 130], ["XV", "O golpe que não fechava", 138], ["XVI", "Seis semanas", 145], ["XVII", "Debaixo da cidade", 149], ["XVIII", "O corredor da ponte", 156], ["XIX", "O arco de Saelwen", 162], ["XX", "O último escudo", 168], ["XXI", "O que permaneceu", 175], ["XXII", "A primeira corrente", 178], ["XXIII", "O nome que atravessou a fronteira", 183], ["XXIV", "Onde está sua magia", 188], ["XXV", "A morte que ele esperava", 194], ["XXVI", "A cidade sem dono", 199], ["XXVII", "Onde começamos", 205], ["XXVIII", "A viajante volta", 212], ["XXIX", "Uma noite inteira", 217], ["XXX", "O caminho do bosque", 223], ["XXXI", "Anos de uma única pedra", 228], ["XXXII", "O nome dela", 233], ["", "Perguntas ao leitor", 243]], "gaia": [["Prólogo", "O primeiro suspiro", 3], ["I", "A primeira despedida", 12], ["II", "O Bosque do Adeus", 28], ["III", "A guardiã invisível", 35], ["IV", "O coração do mundo", 43], ["V", "A voz que o mundo não escuta", 48], ["VI", "A Grande Guerra", 52], ["VII", "Asterion", 57], ["VIII", "O arquimago imortal", 60], ["IX", "O último Morthis", 64], ["Epílogo", "O que permanece", 68], ["", "Perguntas ao leitor", 69]], "korvus": [["Prólogo", "O primeiro olhar", 3], ["I", "O nome que ficou", 8], ["II", "A família da balsa", 17], ["III", "O que fica do lado de cá", 39], ["IV", "A mão de Gaia", 55], ["V", "Até o próximo reencontro", 62], ["VI", "O lugar a que ele voltava", 67], ["VII", "O que Maeron guardou", 83], ["VIII", "Alguém ainda escuta", 92], ["IX", "A voz que voltou", 98]], "rhazkar": [["I", "Sob a montanha", 3], ["II", "Uma ordem sem retorno", 14], ["III", "O homem que deveria morrer no frio", 22], ["IV", "Os últimos homens do rei", 29], ["V", "O Escudo Glacial", 40], ["VI", "O desconhecido", 49], ["VII", "As condições", 58], ["VIII", "O peso emprestado", 67], ["IX", "O que ficou depois da vitória", 74], ["X", "Um lugar para ficar", 88], ["XI", "O primeiro inverno", 96], ["XII", "Os portões abertos", 104], ["XIII", "A última passagem", 116], ["", "Perguntas ao leitor", 127]]};
const allTitles={gaia:"Gaia",korvus:"Korvus",zerakhan:"Zerakhan",rhazkar:"Rhazkar",aelar:"Aelar e Vorath"};
const bookArts={},bookCovers={};
const resources=window.myAssets=JSON.parse(document.getElementById('resources').textContent);
for(const name in allTitles){bookArts[name]=resources['/arte/'+name+(name==='gaia'?'.webp':'-wide.webp')];bookCovers[name]=resources['/arte/'+name+'.webp']}
window.fx=decorate;
window.nightMode=e=>{
 const b=e.currentTarget;
 b.setAttribute('aria-pressed',String(b.closest('div.reader').classList.toggle('night')))
};
window.morph=e=>window.swapAsterion?.(e);
function decorate(g,root,w,full,t,x,y,scroll) {
 const scene=root.querySelector('.scene'),id=root.dataset.book, img=scene.querySelector('img.current');
 if(!img?.naturalWidth || !scene.querySelector('.nythra').hidden)return;
 const h=scene.clientHeight,mobile=w<=700,low=window.sceneQuality?.low;
 const box=img.getBoundingClientRect(),sky=g.canvas.getBoundingClientRect();
 if(!(box.width&&box.height&&sky.width&&sky.height))return;
 const objectPos=getComputedStyle(img).objectPosition.split(/\s+/).map(s=>s==='center'?.5:parseFloat(s)/100);
 const scale=Math.max(box.width/img.naturalWidth,box.height/img.naturalHeight),iw=img.naturalWidth*scale,ih=img.naturalHeight*scale;
 const dx=box.left-sky.left+(box.width-iw)*objectPos[0],dy=box.top-sky.top+(box.height-ih)*objectPos[1];
 const px=n=>dx+iw*n,py=n=>dy+ih*n;
 const unit=Math.min(h,w);
 const glow=(x,y,r,c,a)=>{
  const grad=g.createRadialGradient(x,y,0,x,y,r);
  grad.addColorStop(0,c);grad.addColorStop(1,c+'00');g.globalAlpha=a;g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2)
 }
 g.save();g.beginPath();g.rect(0,0,w,h);g.clip();g.globalCompositeOperation='lighter';
 const tau=2*Math.PI;
 if(id==='gaia'){
  for(let i=0;i<(low?9:mobile?18:31);i++){
    const z=i*23.41,f=(t*(.048+.009*(i%6))+z)%1,r=2+(i%7)*1.08;
    const xc=w*((.37+i*.317)%1)+Math.cos(t*.84+z)*w*.064-f*w*.17, yc=f*(h+50)-25;
    g.save();g.translate(xc,yc);g.rotate(Math.sin(t*1.3+z)*1.6+z);g.scale(1,.68+.32*Math.sin(t*3+i));
    g.globalAlpha=(.41+.29*Math.cos(z+t*.85))*Math.min(1,xc/w*2);
    g.fillStyle=i%4===0?'#8ad67f':'#f6cd66';g.beginPath();g.moveTo(-r,0);g.quadraticCurveTo(0,-r*.94,r,0);g.quadraticCurveTo(0,r*.56,-r,0);g.fill();g.restore()
  }
  glow(px(.254),py(.212),unit*.121,'#f5dc84',.15+.13*Math.sin(t*2.5))
 } else if(id==='korvus'){
  const ox=px(.6664),oy=py(.285);
  for(let i=0;i<7;i++){
    g.save();g.translate(w*(.3+.14*i)+Math.cos(t*.25+i)*95,h*(.73+.11*Math.sin(t*.65+i)));g.scale(2.4,.41);
    glow(0,0,unit*.36,'#72c6f9',.107);g.restore()
  }
  const power=x>0?Math.max(0,1-Math.hypot(ox-x,oy-y)/unit):0;
  glow(ox,oy,unit*.049,'#ffb03d',.22+power*.49+.08*Math.sin(t*2));
  glow(ox+(x>0?(x/w-.5)*4:0),oy,unit*.009,'#ffdf85',.51+power*.4);window.NythraFX&&NythraFX.korvus(g,{px,py,w,h,t,x,y,unit,mobile,root});
 } else if(id==='rhazkar'){
  const drawIn=window.NythraFX?.drawingIn(root,t)||0;
  glow(px(.587),py(.493),unit*.31,'#f8a34c',(.094+.016*Math.cos(t*.81))*(1-drawIn));
  for(let i=0;i<(low?14:mobile?29:58);i++){
   const z=i*14.312,f=(z+t*(.1+.035*(i%6)))%1,r=1+i%5;
   const a=w*(.18+((i*.781)%1)*.85)+Math.sin(z+t*1.8)*22+f*108,b=h*(1.09-f*1.2);
   g.globalAlpha=(1-f)*.76*(1-drawIn);g.strokeStyle=i%4?'#ff682b':'#ffd790';g.lineWidth=.5+r*.27;
   g.beginPath();g.moveTo(a,b);g.lineTo(a+r*.6,b-r*1.5);g.stroke()
  }
  window.NythraFX&&NythraFX.rhazkar(g,{px,py,w,h,t,x,y,unit,mobile,root})
 } else if(id==='aelar'&&!root.hasAttribute('data-reflection')){
  const panel=img.naturalWidth*Math.max(w/img.naturalWidth,h/img.naturalHeight);
  const center=w<=700?.75:w<=880?.62:.65;
  const runeX=(w-panel)*center+panel*.61;
  g.translate((runeX-w/2)*1.015+w/2+(window.heroPar?.dx||0)+(window.heroPar?.pull||0)*.45,py(.42));g.rotate(t*.08);
  g.lineWidth=.8;g.globalAlpha=.55;g.strokeStyle=root.hasAttribute('data-night')?'#8edcff':'#ffdb8a';
  for(const r of [.17,.213,.222]){
   g.beginPath();g.arc(0,0,unit*r,0,tau);g.stroke()
  }
  for(let i=0;i<48;i++){
   g.rotate(tau/48);g.beginPath();g.moveTo(0,unit*.212);g.lineTo(0,unit*(i%4===0?.177:.2));g.stroke()
  }
  g.rotate(-t*.2);g.beginPath();
  for(let j=0;j<=7;j++)g.lineTo(Math.cos(j*3*tau/7)*unit*.17,Math.sin(j*3*tau/7)*unit*.17);
  g.stroke()
 }
 g.restore();
 if(window.NythraFX){
  g.save();g.beginPath();g.rect(0,0,w,h);g.clip();
  window.NythraFX.playScene(g,{px,py,w,h,t,x,y,unit,mobile,root,id,img,iw,ih});
  g.restore()
 }
}
// Regiões do globo. Geografia provisória (posições, distâncias e relevo ainda a confirmar pelo autor).
// Removidos do protótipo: territórios inventados "em breve" e a camada de rotas, que não têm base nos textos.
                                                                                      
                      
                                                                      
                                                                    
                                                             
                                   
  

const regionList           = [
  {
    key: 'arvore', name: 'Grande Árvore', lat: 0.08, lon: 0.0, nythra: 1.0, hasCondensation: true, hasGuardian: true, auraColor: '90, 240, 179',
    tag: 'Marco zero · Condensação principal de Nythra', title: 'A Grande Árvore', guardian: 'Guardiã: Gaia',
    desc: 'Um coração silencioso no centro do mundo. Suas raízes atravessam a pedra; sob seus galhos, Gaia deu o primeiro suspiro e os povos élficos aprenderam a viver sem ferir o fluxo da vida.',
    image: '/assets/hero-bosque-grande-arvore.webp',
    stories: [
      { meta: 'Gaia · Prólogo', title: 'O Primeiro Suspiro', url: '/leitura/gaia/prologo/' },
      { meta: 'Gaia · Capítulo I', title: 'A Primeira Despedida', url: '/leitura/gaia/capitulo-1/' },
      { meta: 'Gaia · Capítulo IV', title: 'O Coração do Mundo', url: '/leitura/gaia/capitulo-4/' },
    ],
  },
  {
    key: 'bosque', name: 'Bosque do Adeus', lat: -0.22, lon: 1.55, nythra: 0.85, hasCondensation: true, hasGuardian: true, auraColor: '245, 189, 88',
    tag: 'Ponto de condensação · Onde a morte recebe beleza', title: 'O Bosque do Adeus', guardian: 'Guardião: Korvus',
    desc: 'Um lugar onde a morte recebe beleza. Famílias chegam para uma última despedida, os Morthis preservam os túmulos e Korvus garante que nenhuma alma seja transformada em instrumento.',
    image: '/assets/gaia-korvus-oficial.webp',
    stories: [
      { meta: 'O Bosque do Adeus · Prólogo', title: 'O Último Abraço', url: '/leitura/bosque/prologo/' },
      { meta: 'O Bosque do Adeus · Capítulo I', title: 'Aqueles que vieram roubar os mortos', url: '/leitura/bosque/capitulo-1/' },
      { meta: 'Gaia · Capítulo II', title: 'O Bosque do Adeus', url: '/leitura/gaia/capitulo-2/' },
    ],
  },
  {
    key: 'asterion', name: 'Asterion', lat: 0.58, lon: -1.65, nythra: 0.9, hasCondensation: true, hasGuardian: false, auraColor: '255, 140, 82',
    tag: 'Alta concentração · Sem Guardião', title: 'Reino de Asterion', guardian: 'Reino de academias e jardins',
    desc: 'Um reino de academias, jardins e estudo disciplinado da Nythra. A queda de Asterion transforma Aelar — professor, pai e arquimago — em Vorath, uma existência marcada pela perda, pela absorção de almas e pelo dever de guardar as ruínas.',
    stories: [
      { meta: 'Gaia · Capítulo VII', title: 'Asterion', url: '/leitura/gaia/capitulo-7/' },
      { meta: 'Gaia · Capítulo VIII', title: 'O Arquimago Imortal', url: '/leitura/gaia/capitulo-8/' },
      { meta: 'Aelar e Vorath', title: 'A casa antes da guerra' },
    ],
  },
  {
    key: 'caldris', name: 'Caldris', lat: 0.42, lon: -2.18, nythra: 0.42, hasCondensation: false, hasGuardian: false, auraColor: '245, 189, 88',
    tag: 'Fronteira oeste', title: 'Caldris', guardian: 'Terras a oeste de Asterion',
    desc: 'Terras a oeste de Asterion que aparecem em Aelar e Vorath. Sua história chega ao blog com os próximos livros.',
    stories: [{ meta: 'Aelar e Vorath · Capítulo 3', title: 'O menino de Caldris' }],
  },
  {
    key: 'saelwen', name: 'Passagem do vale', lat: 0.22, lon: -1.18, nythra: 0.55, hasCondensation: false, hasGuardian: false, auraColor: '90, 240, 179',
    tag: 'Entre a Grande Árvore e Asterion', title: 'Passagem do vale', guardian: 'Aelar e Vorath',
    desc: 'Um marco no caminho de Asterion, presente em Aelar e Vorath. Sua história chega ao blog com os próximos livros.',
    stories: [{ meta: 'Aelar e Vorath · Capítulo 19', title: 'O arco de Saelwen' }],
  },
  {
    key: 'candeia', name: 'Candeia', lat: -0.35, lon: 1.98, nythra: 0.35, hasCondensation: false, hasGuardian: false, auraColor: '90, 240, 179',
    tag: 'Margem oposta ao Bosque', title: 'Candeia', guardian: 'Portador do Núcleo: Zerakhan',
    desc: 'Do outro lado do rio, diante do Bosque do Adeus. É por aqui que Zerakhan carrega o legado dos Morthis — e o Núcleo de Korvus.',
    image: '/assets/zerakhan-16.webp',
    stories: [
      { meta: 'O Bosque do Adeus · Capítulo IV', title: 'O pacto', url: '/leitura/bosque/capitulo-4/' },
      { meta: 'Gaia · Capítulo IX', title: 'O Último Morthis', url: '/leitura/gaia/capitulo-9/' },
      { meta: 'Zerakhan · Capítulo 1', title: 'As mãos que ficaram' },
    ],
  },
  {
    key: 'rhazkar', name: 'Montanha de Rhazkar', lat: -0.58, lon: -0.95, nythra: 0.92, hasCondensation: true, hasGuardian: true, auraColor: '245, 189, 88',
    tag: 'Ponto de condensação · Domínio do dragão vermelho', title: 'Montanha de Rhazkar', guardian: 'Guardião: Rhazkar',
    desc: 'O dragão vermelho, Guardião da Vontade, não conhece descanso. Na região sob sua montanha, gerações carregam a marca do lugar — e a sombra de Rhazkar.',
    stories: [
      { meta: 'Rhazkar · Capítulo I', title: 'Sob a montanha' },
      { meta: 'Rhazkar · Capítulo II', title: 'Uma ordem sem retorno' },
    ],
  },
  {
    key: 'coliseu', name: 'Coliseu', lat: -0.78, lon: -0.66, nythra: 0.32, hasCondensation: false, hasGuardian: false, auraColor: '242, 175, 109',
    tag: 'Arena dos irmãos Noctis', title: 'Coliseu', guardian: 'Rhazkar — Os Irmãos Noctis',
    desc: 'Na cidade sob a montanha, o caminho do palácio passa pelo coliseu. Guildor atravessa a passagem dos condenados e entra na arena sob os olhos de Vath.',
    stories: [{ meta: 'Rhazkar · Capítulo V', title: 'O Escudo Glacial' },{ meta: 'Rhazkar · Capítulo VI', title: 'O desconhecido' },{ meta: 'Rhazkar · Capítulo XIII', title: 'A última passagem' }],
  },
];


/* Myrath – geometria das miniaturas, em espaços locais. Eixo Y para cima. */
const Terras=(()=>{
const PI=Math.PI,TAU=PI*2,{sin,cos,sqrt,min,max,abs,floor}=Math;
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,w)=>[a[0]*w,a[1]*w,a[2]*w],len=a=>Math.hypot(...a),norm=a=>mul(a,1/(len(a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],lerp=(a,b,t)=>plus(mul(a,1-t),mul(b,t));
let seed,mesh,lamps,xf;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const pick=c=>c[~~(rnd()*c.length)],mix=(a,b,f)=>a+(b-a)*f;
const clamp=x=>max(0,min(255,~~x));
function tint(c,n){return (clamp((c>>16)*n)<<16)+(clamp(((c>>8)&255)*n)<<8)+clamp((c&255)*n)}
const pt=(x,y,z)=>[x,y,z],rad=(p,r,a,h=0,rz=r)=>[p[0]+r*cos(a),p[1]+h,p[2]+rz*sin(a)];
const turn=(v,a)=>[v[0]*cos(a)+v[2]*sin(a),v[1],v[2]*cos(a)-v[0]*sin(a)];
function group(p,s,yaw,fn){let save=xf;xf=v=>save(plus(p,mul(turn(v,yaw),s)));fn();xf=save}
function tri(a,b,c,col,shine=0){
 a=xf(a);b=xf(b);c=xf(c);
 let n=cross(sub(b,a),sub(c,a));let d=len(n);if(d<1e-8)return;n=mul(n,1/d);
 mesh.push(...a,...b,...c,...n,col,shine)
}
function quad(a,b,c,d,col,l=0){tri(a,b,c,col,l);tri(a,c,d,col,l)}
function light(v,c,r=.1){lamps.push([...xf(v),c,len(sub(xf([r,0,0]),xf([0,0,0])))])}
function join(a,b,color,j=.032,lum=0){
 for(let i=0;i<a.length;i++){const k=(i+1)%a.length;quad(a[i],b[i],b[k],a[k],tint(color,1+(rnd()-.5)*j*2),lum)}
}
function cap(R,p,c,rev=false,l=0){R.forEach((v,i)=>{let b=R[(i+1)%R.length];if(rev)tri(p,v,b,c,l);else tri(p,b,v,c,l)})}
function ring(p,r,n=10,rz=r,rot=0,j=0){
 return Array.from({length:n},(_,i)=>{let a=rot+i*TAU/n,q=1+(rnd()-.5)*j;return rad(p,r*q,a,0,rz*q)})
}
function lathe(p,rings,n=12,rot=0){
 let prev;for(let [y,r,col,d=r,x=0,z=0,l=0] of rings){
  let ctr=plus(p,[x,y,z]),a=ring(ctr,r,n,d,rot);
  if(!prev)cap(a,ctr,col,true,l);else join(prev,a,col,.044,l);
  prev=a
 }
 let b=rings.at(-1);cap(prev,plus(p,[b[4]||0,b[0],b[5]||0]),b[2],false,b[6])
}
function cyl(p,r,top,h,c,n=12,l=0,rot=0){lathe(p,[[0,r,c],[h,top,c,top,0,0,l]],n,rot)}
function ball(p,r,c,n=8,h=5,j=0,lum=0){
 if(typeof r==='number')r=[r,r,r];let prev;
 for(let k=0;k<=h;k++){
  let a=k/h*PI,t=ring(plus(p,[0,-r[1]*cos(a),0]),r[0]*sin(a),n,r[2]*sin(a),(k%2)*PI/n,j);
  if(prev)join(prev,t,c,.055+j*.24,lum);prev=t
 }
}
function path(P,R,col,n=7,lum=0,oval=1){
 let prev,axis;
 for(let i=0;i<P.length;i++){
  const tangent=norm(sub(P[min(P.length-1,i+1)],P[max(0,i-1)]));
  if(!axis)axis=abs(tangent[0])>.88?[0,0,1]:[1,0,0];
  let side=norm(cross(tangent,axis));axis=norm(cross(side,tangent));
  const r=Array.isArray(R)?R[i]:R,c=Array.isArray(col)?col[i]:col;
  let pts=Array.from({length:n},(_,k)=>plus(P[i],plus(mul(axis,r*cos(TAU*k/n)),mul(side,r*oval*sin(TAU*k/n)))));
  if(prev)join(pts,prev,c,.035,lum);else cap(pts,P[0],c,false,lum);
  prev=pts;if(i===P.length-1)cap(pts,P[i],c,true,lum)
 }
}
function rod(a,b,r,c,t=r,n=6,l=0){path([a,b],[r,t],c,n,l)}
function box(p,w,h,d,c,a=0,l=0){
 const row=y=>[[-w/2,y,-d/2],[w/2,y,-d/2],[w/2,y,d/2],[-w/2,y,d/2]].map(v=>plus(p,turn(v,a)));
 let A=row(0),B=row(h);join(A,B,c,.01,l);quad(...A,c,l);quad(...B.reverse(),c,l)
}
const gold=0xe2ad59,gold2=0xffdc83,ivory=0xffedc7,rock=0x424157,ink=0x1a2337,bark=0x6f4232;
function crystal(p,h,r,c,g=.32,x=.012,z=0){
 const a=ring(p,r,5),b=ring(plus(p,[x*.73,h*.73,z*.73]),r*.75,5);
 join(a,b,c,.14,g);cap(b,plus(p,[x,h,z]),tint(c,1.25),false,g)
}
function shade(x,z,r,d,y=.024,c=0x233036){ball([x,y,z],[r,.018,d],c,10,2,0)}
function pillar(p,h,r,c){cyl(p,r,r*.89,h,c,8);for(let y of [0,h-.06])cyl(plus(p,[0,y,0]),r*1.3,r*1.3,.07,gold,8)}
function orbitBand(p,r,z,c,n=38){const a=ring(p,r,n);path([...a,a[0]],z,c,5,.25)}
const tones={
 arvore:[0x5a9d51,0x335d50,0x254048,0xcfde6e],bosque:[0x3c6665,0x28475a,0x1d2842,0x92e0ed],
 asterion:[0x799964,0x7b766d,0x43465f,0xffdf87],caldris:[0xc3a558,0x865e4c,0x444055,0xf8c15e],
 saelwen:[0x739457,0x726446,0x314858,0xf8d899],candeia:[0x388c98,0x326d78,0x273e56,0xe5acfa],
 rhazkar:[0x564447,0x5a3032,0x322936,0xff6238],coliseu:[0x8c7661,0x995844,0x453033,0xefbd64]
};

const sat=x=>max(0,min(1,x)),sm=(a,b,t)=>{let z=sat((t-a)/(b-a));return z*z*(3-2*z)};
let cold,autumn;
function ridgeStone(p,r,h,c,w=.83){
 let a=ring(p,r,7,r*w,.1,.44),b=ring(plus(p,[.023,h*.63,.014]),r*.92,7,r*w*.87,0,.53),d=ring(plus(p,[.01,h,0]),r*.51,7,r*w*.48,.17,.69);
 for(let item of d)item[1]+=h*(rnd()-.5)*.32;
 join(a,b,c,.24);join(b,d,tint(c,1.11),.225);cap(d,plus(p,[0,h*1.04,0]),tint(c,1.19))
}
function ground(k,water=false){
 let ice=false,vol=k==='rhazkar',city=k==='asterion',c=water?0x265061:ice?0x9eb2b8:vol?0x372933:cold?0x334347:autumn?0x706044:0x53563c;
 if(!city&&!water&&!vol&&!ice)c=cold?0x313a3d:0x41492d;
 let p=[0,-.041,0];cyl([0,-.56,0],3.07,3.15,.554,c,56);
 let bank=k==='candeia'||k==='saelwen';
 for(let j=0;j<80;j++){
  let a=j*TAU/80,d=2.94+.24*rnd(),waterway=bank&&(k==='candeia'?sin(a)>-.16:abs(cos(a))<.28);
  if(waterway)continue;
  let q=rad(p,d,a,-.74-.32*rnd());
  let h=-q[1]+.11*rnd()+(sin(a)<-.37?.41*rnd():.07);
  ridgeStone(q,.13+rnd()*.31,h,tint(ice?0x87949d:vol?0x3b2d34:0x524c45,.65+.54*rnd()));
 }
 for(let j=0;j<108;j++){
  let a=j*2.399,d=sqrt(rnd())*3.08;
  if(bank&&(k==='candeia'?sin(a)*d>-.23:abs(cos(a)*d)<1.14))continue;
  ridgeStone(rad(p,d,a),.036+rnd()*.13,.058+rnd()*.07,pick([tint(c,.8),tint(c,1.09),ice?0x98a9b9:0x645a53]))
 }
 if(bank)for(let i=0;i<380;i++){
  let x=(rnd()-.5)*5.9,z=(rnd()-.5)*5.9;
  if(x*x+z*z>9.4)continue;
  let r=.03+rnd()*.29;
  tri([x-r,.004,z],[x,.004,z+.02*rnd()],[x+r,.003,z],pick([0x42656b,0x648a85,0x689393,0x234858,0x244a57]),.22)
 }
}
function fir(x,y,z,h,c=0x263b31,snow=false){
 for(let i=0;i<6;i++){
  let base=[x,y+h*(i*.123+.064),z],r=h*(.223-i*.029);
  let a=ring(base,r,8,r,i*.43,.79),b=plus(base,[0,h*.32,0]);
  for(let u=0;u<a.length;u++)a[u][1]-=rnd()*h*.093;
  cap(a,b,tint(c,.66+i*.105),false,-.125);
  if(snow){let d=a.map(v=>lerp(v,b,.14+rnd()*.27));cap(d,plus(b,[0,.018,0]),0xc7d7e1)}
 }
}
function leaves(p,r,col,num=77){
 // Broken, overlapping patches in separate planes to keep fine edges at any angle.
 for(let j=0;j<num;j++){
  let a=TAU*rnd(),h=rnd()*2-1,d=r*Math.cbrt(rnd()),c=rad(p,d*sqrt(1-h*h),a,h*d*.66),s=.075*r+rnd()*.182*r;
  let l=tint(col,(.89+.52*(c[1]-p[1])/r)*(.62+rnd()*.7));
  let u=rad(c,s,a+.9,.48*s),v=rad(c,s,a-1,-.4*s),q=rad(c,s,a+3,.8*s),t=rad(c,s*.7,a+1.9,-s);
  tri(q,u,v,l,-.1);tri(q,v,t,tint(l,.72),-.1);if(rnd()<.62)tri(rad(c,s*.66,a+.06,-s),rad(c,s*.45,a+1.4,.16*s),rad(c,s*1.4,a+.39,.94*s),tint(l,1.22),-.1)
 }
}
function little(x,y,z,h){
 if(rnd()<.54){fir(x,y,z,h,pick([0x1c322d,0x38503d,0x2c3a2b,0x363e2e]));return}
 rod([x,y,z],[x,y+h*.61,z],.027,0x45362e,.012,4);
 leaves([x,y+h*.64,z],h*.445,autumn?pick([0xc27131,0x8c4730,0xbaa046]):pick([0x4e6839,0x758347,0x617041]),72)
}
function obelisk(p,h,r,wall,roof,detail=1){
 let m=detail?10:7,v=h*.645,trim=0x908372;
 lathe(p,[[0,r*1.22,wall],[h*.11,r,wall],[v-.11*h,r*.94,tint(wall,.9)],[v-.096*h,r*1.1,trim],[v-.078*h,r,wall],[v-.014*h,r,wall],[v,r*1.28,trim],[v+.025*h,r*1.33,roof],[v+.089*h,r*.85,roof],[h-.048*h,r*.12,tint(roof,1.23)],[h,r*.004,0xcdac6d]],m);
 if(!detail)return;
 for(let i=0;i<8;i++){
  let a=TAU*i/8;
  for(let j=0;j<3;j++){
   let q=rad(p,r*.966,a,v-(.21+.13*j)*h);
   let t=r*.156,lighted=rnd()>.59;
   quad(rad(q,t,a+PI*.5),rad(q,t,a-PI*.5),rad(q,t,a-PI*.5,.072*h),rad(q,t,a+PI*.5,.072*h),lighted?0xf8c17d:0x463f39,lighted?.7:0)
  }
  if(i%2===0){let q=rad(p,r*1.02,a+.29,h*.19);cyl(q,r*.23,r*.124,h*.464,wall,4);cyl(plus(q,[0,h*.459,0]),r*.148,0,h*.11,roof,4)}
 }
 if(h>1.1){
  let q=plus(p,[0,h-.033,0]);
  rod(q,plus(q,[0,.172,0]),.008,0xe1be79,.003,4);
  quad(plus(q,[0,.16,0]),plus(q,[.14,.135,.029]),plus(q,[.13,.069,.019]),plus(q,[0,.081,0]),autumn?0x88271b:0xcaa662)
 }
}
function home(x,y,z,s,theta=0,wall=0xbaac93,roof=0x4c4140){
 group([x,y,z],s,theta,()=>{
  box([0,0,0],.8,.96,.95,wall);
  for(let k of [-1,1]){
   quad([.49*k,.92,-.55],[.49*k,.92,.55],[0,1.49,.55],[0,1.49,-.55],roof);
   tri([-.4,.96,k*.475],[.4,.96,k*.475],[0,1.48,k*.475],tint(wall,.73));
   for(let f of [-1,1]){
    let lamp=rnd()<.64;
    box([.204*f,.555,k*.48],.118,.21,.019,lamp?0xffb162:0x3e4444,0,lamp?.82:.02);
    box([.402*k,.535,.218*f],.018,.23,.113,0xdda067,0,lamp?.68:.07)
   }
  }
  box([-.19,1.07,-.256],.11,.45,.117,0x736454)
 })
}
function ford(p,q,rise,width,n=7){
 let D=len(sub(q,p)),ang=-Math.atan2(q[2]-p[2],q[0]-p[0]),stone=0xa6a093;
 group(p,1,ang,()=>{
  box([D/2,rise-.12,0],D,.125,width,stone);
  for(let s of [-1,1])box([D/2,rise,s*(width-.052)*.5],D,.062,.05,stone);
  for(let j=0;j<=n;j++){
   let x=D*j/n;box([x,-.1,0],.155,rise+.15,width+.074,stone);
   if(j<n)for(let s of [-1,1]){
    let z=s*width*.49;
    for(let l=0;l<7;l++){
     let a=l*PI/7,b=(l+1)*PI/7,r=D/(2*n),X=x+r;
     quad([X+r*cos(a),rise-.11,z],[X+r*cos(a),rise-.12-r*.82+r*.82*sin(a),z],[X+r*cos(b),rise-.12-r*.82+r*.82*sin(b),z],[X+r*cos(b),rise-.11,z],0x83776a)
    }
   }
  }
 })
}
function city(white){
 let stone=white?0xd1c7b4:0xb69374,roof=white?0x43515e:0x763a2d;
 let center=[-.21,white?2.05:.96,-.62];
 if(white){
  let a=ring(plus(center,[0,-.12,0]),.95,20,.84,0,.11),b=ring(plus(center,[0,-.45,0]),.59,20,.56,0,.38);
  join(a,b,0x605955,.19);cap(b,plus(center,[-.07,-.82,0]),0x4c4844);
  for(let i=0;i<25;i++){let d=rad(center,.46+rnd()*.33,i*2.4,-.23);path([d,plus(d,[0,-.17,0]),plus(d,[-.08,-.25-rnd()*.28,.04])],[.148,.09,0],pick([0x485558,0x827568,0x706458]),5)}
  light(plus(center,[0,-.87,0]),0x88ebef,.65);
  for(let j=0;j<14;j++){let p=rad(center,.59+rnd()*.31,j*2.4,-.31);rod(p,plus(p,[.022,-rnd()*.38,0]),.013,0xa8f6fb,.004,3,.85)}
 }else{
  for(let i=0;i<12;i++)ridgeStone(rad([-.21,-.09,-.62],.75,i*2.4),.41,.92,0x736253);
  cyl([-.21,.36,-.62],1.09,1.01,.61,stone,19)
 }
 cyl(plus(center,[0,-.125,0]),.985,1,.14,stone,20);
 cyl(center,1.014,1.014,.05,0x8d7a63,20);
 for(let i=0;i<9;i++){
  const p=rad(center,.84,i*TAU/9,.05);
  obelisk(p,.57+.53*rnd(),.111+rnd()*.05,stone,roof,i%2);
  let x=rad(center,.68,i*TAU/9+.32,.05);home(...x,.249,.44-i*TAU/9,stone,roof);
 }
 box(plus(center,[0,.048,-.11]),.84,1.01,.76,stone);
 for(let i=0;i<5;i++)obelisk(rad(center,.421,TAU*i/5,.21),1.04+rnd()*.69,.158,stone,roof);
 obelisk(plus(center,[-.028,.9,-.129]),1.305,.215,stone,roof);
 for(let j=0;j<59;j++){
  let a=j*2.4,r=1.91*sqrt((j+2)/61),x=cos(a)*r,z=sin(a)*r;
  if(abs(x)<.42&&z>.4||!white&&r<1.04)continue;
  let s=.17+rnd()*.28;
  home(x,0,z,s,-a+.47,tint(stone,.68+rnd()*.38),tint(roof,.77+rnd()*.48))
 }
 for(let i=0;i<38;i++){
  let a=TAU*i/38;if(abs(cos(a))<.115&&sin(a)>0)continue;
  let [x,y,z]=rad([0,0,-.15],2.035,a);
  box([x,0,z],.365,.37,.117,stone,PI/2-a);
  box([x,.365,z],.369,.04,.137,0x756558,PI/2-a);
  for(let j=0;j<4;j++)box(rad([0,.39,-.15],2.035,a-.075+.044*j),.046,.065,.114,stone,PI/2-a);
  if(i%5===0)obelisk([x,0,z],.94+rnd()*.43,.139,stone,roof,0)
 }
 for(let k of [-1,1]){
  obelisk([k*.359,0,1.861],1.208,.164,stone,roof);
  obelisk([k*1.428,0,.36],1.606,.172,stone,roof);
  for(let i=0;i<23;i++){let a=rnd()*PI;little(k*(.39+2.082*sin(a)),0,2.543*cos(a),.136+rnd()*.414)}
  light([k*.197,.34,1.974],0xf8c463,.174)
 }
 box([0,.52,1.85],.61,.164,.368,stone);
 box([0,.03,1.794],.534,.49,.08,0x362d2c);
 ford([0,0,1.79],[0,0,3.16],.287,.438,4);
}
function oldTree(dark){
 const base=[0,0,-.39],wood=dark?0x463737:0x5e4933;
 let arm=([x,y,z],r,a,length,l)=>{
  let b=a+.94*(rnd()-.5),v=rad([x,y,z],length,a,length*(.32+rnd()*.45)),q=rad([x,y,z],length*.5,b,length*(.12+rnd()*.35));
  path([[x,y,z],q,v],[r,r*.76,r*.55],tint(wood,.74+.42*rnd()),l===2?7:4);
  if(l>0){for(let i of [-1,1])arm(v,r*.53,a+i*(.32+rnd()),length*(.54+.13*rnd()),l-1);return}
  let pal=dark?[0x2e4851,0x364558,0x324e5b,0x364459]:[0x4e652f,0x617936,0x89923d,0xa5a53d,0x777c29];
  if(!dark||rnd()>.4)leaves(v,.42+rnd()*.33,pick(pal),156);
  if(rnd()<.5){
   let end=plus(v,[.075,-.54-rnd()*.89,.1]);
   path([v,plus(lerp(v,end,.45),[-.1,0,.043]),end],[.01,.017,.004],dark?0x4c465c:0x62703d,3);
   if(!dark||rnd()<.42){ball(end,.017,0xffdf84,4,2,0,.77);light(end,dark?0x9dccff:0xe6db79,.143)}
  }
 };
 let trunk=[[0,0,-.39],[.03,.41,-.39],[-.099,.92,-.44],[.076,1.44,-.37],[-.086,1.97,-.32],[.125,2.28,-.42],[.03,2.75,-.38]];
 path(trunk,[.693,.543,.372,.314,.249,.19,.121],wood,13);
 for(let i=0;i<23;i++){
  let a=i*2.399,t=rad(base,1.22+rnd()*1.35,a+.21,-.06);
  path([t,rad(base,1.07,a-.16,.145),rad(base,.626,a,.33),rad(trunk[2],.33,a+.21),rad(trunk[3],.283,a+.42),rad(trunk[4],.201,a+.055),rad(trunk[5],.174,a+.43)],[.026,.09,.143,.109,.088,.059,.017],tint(wood,.52+rnd()*.82),5);
 }
 for(let j=0;j<17;j++)arm(trunk[3+floor(j/5)],.16-.0067*j,j*2.399,(1.19-.041*j)*(.77+rnd()*.3),2);
 for(let j=0;j<49;j++){let v=rad(base,1.91+rnd()*.77,j*2.398);if(abs(v[0])<.57&&v[2]>0)continue;
  if(v[2]<-.5||!dark){little(v[0],0,v[2],.33+rnd()*(v[2]<0?1.24:.27));continue}
  group(v,.65+.49*rnd(),rnd()*.8-.4,()=>{
   box([0,0,0],.206,.067,.174,0x6d706c);
   box([0,.035,0],.151,.29,.074,0xadb6ad);ball([0,.318,0],[.077,.067,.039],0x9b9c9b,6,3);
   for(let j=0;j<4;j++)box([0,.189+j*.022,.038],.061+rnd()*.036,.008,.004,0x393941)
  })
 }
 for(let i=0;i<12;i++){
  let z=2.877-i*.201;
  box([.064*sin(i),.014+i*.007,z],.69+.13*rnd(),.038,.222,dark?0x747782:0xb5a583);
  if(i%3===0)for(let h of [-1,1]){
   let p=[h*.48,.15+i*.008,z];
   cyl(p,.062,.048,.123,0xffde9d,5,.61);
   box(plus(p,[0,-.173,0]),.155,.187,.128,0x5b574d);light(plus(p,[0,.052,.021]),0xffbb5a,.245)
  }
 }
 if(dark){let p=[0,.96,-.088];crystal(p,.191,.027,0xe1c2ff,.95);light(plus(p,[0,.1,.049]),0xc77aff,.46)}
}
function fordTown(pass){
 for(let k of [-1,1]){
  for(let j=0;j<(pass?2:1);j++){
   let x=pass?k*(1.89+j*.31):-.06,z=pass?-j*1.15:-1.35,r=pass?1.018:2.71;
   if(!pass&&k<0)continue;
   let h=pass?.71+.18*j:.186;
   cyl([x,-.2,z],r,r*.967,h+.2,0x495537,14);
   for(let i=0;i<18;i++) {
    let a=TAU*i/18,p=rad([x,-.1,z],r*.903,a);
    if(!pass)p[2]=z+(p[2]-z)*.423;
    ridgeStone(p,.245+rnd()*.37,h+.2+rnd()*.24,0x625b53)
   }
   for(let i=0;i<33;i++){
    let a=rnd()*TAU,p=rad([x,h,z],sqrt(rnd())*r*.94,a);
    if(!pass&&p[2]>-1.82||pass&&p[2]>.08&&abs(p[0])<1.61)continue;
    if(!pass&&p[2]<-2.61)continue;fir(p[0],p[1],p[2],.54+rnd()*1.53,pick([0x24382d,0x304330,0x485034]))
   }
  }
 }
}
function town(){
 // Terraced riverbank with houses descending towards the jetty.
 for(let i=0;i<43;i++){
  let x=(i%15-7)*.376,z=-.36-floor(i/15)*.78;
  if(x*x+z*z>7.5)continue;
  let h=.15+.15*floor(i/15);
  ridgeStone([x,-.26,z],.49,h+.188+rnd()*.158,0x665747);
  if(i>28||i%5===0){little(x,h-.08,z,.63+rnd()*1.2);continue}
  if(i%2&&i<15)continue;
  home(x,h-.079,z,.436+rnd()*.284,rnd()*.83-.41,pick([0xd4ab76,0x9d7555,0x9f856d]),pick([0x713d2c,0x483637,0x414349,0x804635]))
 }
 for(let i=0;i<27;i++){
  let z=-.36+.079*i;box([-.82,.122,z],.413+.036*rnd(),.039,.073,tint(0x75523c,.65+.64*rnd()));
  if(!(i%6))for(let k of [-1,1])cyl([-.82+k*.193,.001,z],.034,.028,.23,0x433329,6)
 }
 for(let i=0;i<3;i++){
  let p=[i*1.211-1.63,.001,.016];
  cyl(p,.025,.016,.748,0x735441,5);cyl(plus(p,[0,.744,0]),.07,.047,.106,0xffbc6d,7,.9);light(plus(p,[0,.79,.04]),0xffaf47,.38);
  for(let j=0;j<39;j++){
    let x=p[0]+(rnd()-.5)*.21,z=.16+rnd()*1.91;
    tri([x-.063,.021,z],[x+.061,.021,z],[x,.021,z+.031],pick([0xffb957,0xc58337,0x997953]),.56)
   }
 }
 group([.536,.03,1.563],1,.312,()=>{
   const hull=[[-.97,.15],[-.673,.05],[0,.01],[.65,.049],[.95,.172]];
   for(let s of [-1,1])for(let j=0;j<4;j++){
    let a=hull[j],b=hull[j+1],r=s*(j===0?.018:.232),t=s*(j===3?.018:.232);
    quad([a[0],0,.66*r],[b[0],0,.66*t],[b[0],b[1]+.096,t],[a[0],a[1]+.096,r],0x523521);
    rod([a[0],a[1]+.096,r],[b[0],b[1]+.096,t],.016,0xac8b5c,.016,4)
   }
   for(let j=0;j<5;j++)box([-.55+j*.273,.071,0],.14,.032,.423,0x7c5336);
   box([.31,.101,0],.43,.23,.304,0x664f36);rod([.652,.14,0],[.652,.783,0],.026,0x7e582e,.019,4);
   cyl([.652,.761,0],.062,.045,.088,0xffd993,6,.97);light([.652,.808,.04],0xffc766,.286)
 })
}
function ravine(){
 fordTown(true);ford([-1.69,0,.04],[1.69,0,.04],.924,.569,3);
 for(let k of [-1,1]){
  for(let j=0;j<5;j++){let x=k*(1.74+.63*rnd()),z=.932+j*.248;ridgeStone([x,-.1,z],.43,1.23-.211*j,0x656354);little(x,1.046-.21*j,z,.283+.81*rnd())}
  for(let i=0;i<2;i++){
   let p=[1.061*k,.953,.22*(i?1:-1)];
   cyl(p,.076,.036,.422,0x91836d,8);cyl(plus(p,[0,.414,0]),.061,.04,.12,0xffcf6c,6,.73);
   light(plus(p,[0,.48,.027]),0xffb958,.298)
  }
 }
 for(let i=0;i<37;i++){
  let x=rnd()*1.43-.76,z=2.97-x*x*.17;
  let p=[x,.015,z];path([plus(p,[0,.001,-.3*rnd()]),p,plus(p,[.018,-.184,.078]),plus(p,[.016,-.61-rnd()*.42,.16])],[.014,.035,.029,.014],tint(0x90afa9,.54+.47*rnd()),4,.17)
 }
}
function mountains(ice){
 let base=[-.26,0,-.68];
 function rise(p,h,r,fire=false){
  let phase=rnd()*TAU,n=56,prev,off=rnd()*.46;
  for(let i=0;i<=21;i++){
   let u=i/21,q=plus(p,[off*u,h*u,.123*u]);
   let A=Array.from({length:n},(_,j)=>{
    let a=TAU*j/n,v=u+(rnd()-.5)*.086*sin(PI*u),w=.96+.164*sin(9*a+phase)+.137*cos(16*a-phase-u*1.6)+rnd()*.164;
    let d=(fire?.177:.009)+(fire?.863:1)*Math.pow(1-v,1.53)*w;
    return rad(q,r*d,a+.089*sin(u*4+phase),(v-u)*h+rnd()*.073)
   });
   if(prev)for(let j=0;j<n;j++){
    let col=ice?(u>.824||sin(13*(j/n)*TAU+phase+u*2)+2*u+rnd()*.9>1.74?0xc4d5de:pick([0x6a7480,0x8c9ca7,0x546375])):pick([0x42343a,0x4d3d3d,0x362935]);
    let l=(j+1)%n;tri(prev[j],A[j],A[l],tint(col,.72+.43*rnd()));tri(prev[j],A[l],prev[l],col)
   }
   if(i===21){
    cap(A,q,fire?0xffc153:ice?0xe0f7fa:rock,false,fire?.96:0);
    if(fire){
     light(plus(q,[0,.16,0]),0xff7423,1.031);
     for(let j=0;j<14;j++){
      let a=TAU*j/14,P=[],R=[];
      for(let l=0;l<16;l++){let w=l/15;P.push(rad(plus(q,[-off*w,.025-w*h,-.123*w]),r*(.184+.95*Math.pow(w,1.53)),a+.086*sin(l*2.32+j)));R.push(.011+rnd()*.033)}
      path(P,R,pick([0xfc5821,0xff6b1b,0xf3961e]),4,.83)
     }
     for(let k=0;k<45;k++){let w=rad(q,.54*rnd(),TAU*rnd(),.356*rnd());ball(w,.007+rnd()*.012,0xffbd46,4,2,0,.82)}
    }
   }
   prev=A
  }
 }
 rise(base,ice?3.49:3.2,2.378,!ice);
 for(let j=0;j<9;j++){let v=rad([0,0,-.137],1.76,TAU*j/9);rise(v,(v[2]>.22?.52:1)*(.925+rnd()*1.94),1.108)}
 if(ice)for(let i=0;i<79;i++){let v=rad([0,0,0],1.75+rnd()*1.16,rnd()*PI);fir(v[0],0,v[2],.24+rnd()*.59,0x324242,true)}
 else for(let j=0;j<7;j++){let x=(rnd()-.5)*1.3;for(let i=0;i<25;i++){
  let z=i*.121;box([x+.181*sin(z*4+j),.047,z],.032+rnd()*.07,.03,.159,tint(0xff641f,.64+rnd()*.4),rnd()-.5,.697)
 }}
}
// Coliseu dos capítulos V e VI. Interpretação visual da arena, das arquibancadas e da passagem dos condenados.
function coliseum52(){
 const stone=0xb0886b,pale=0xd2aa7f,shadow=0x664751,iron=0x313042,base=[0,0,0],N=32,da=TAU/N;
 const pt=(r,a,h)=>rad(base,r,a,h,r*.927);
 function course(i,y,t,r,s,color){
  const a=i*da,b=a+da,A=pt(r,a,y),B=pt(r,b,y),C=pt(s,b,y),D=pt(s,a,y);
  const U=pt(r,a,t),V=pt(r,b,t),W=pt(s,b,t),Z=pt(s,a,t);
  quad(A,B,V,U,tint(color,.81));quad(C,D,Z,W,tint(color,.93));quad(U,V,W,Z,color)
 }
 const belt=(lo,hi,r,s,color)=>{for(let i=0;i<N;i++)course(i,lo,hi,r,s,tint(color,.94+rnd()*.12))};
 lathe(base,[[.03,2.8,shadow,2.64],[.15,2.8,stone,2.64],[.22,2.75,0xc39565,2.57]],64);
 belt(.21,.38,1.52,2.66,stone);belt(.38,.42,1.49,1.58,pale);
 // Arquibancadas em setores separados por escadas.
 for(let i=0;i<N;i++){
  let steps=i%4===0?14:7;
  for(let j=0;j<steps;j++){
   const u=j/steps,v=(j+1)/steps;
   course(i,.38+.78*u,.38+.78*v,1.58+.88*u,1.58+.88*v,i%4?tint(0xd7ac7d,.86+rnd()*.16):0x80675a)
  }
 }
 belt(.22,1.14,2.46,2.62,0x725048);belt(.22,.32,2.57,2.72,pale);
 belt(1.12,1.23,2.38,2.74,stone);belt(1.21,1.26,2.36,2.77,pale);
 // Dois níveis de arcos. A abertura na parte superior permite ver a arena.
 function arcade(i,r,h,baseY,wide,inside){
  const a=(i+.5)*da,p=pt(r,a,baseY),g=wide/2;
  group(p,1,PI/2-a,()=>{
   const dark=inside?0x2e2830:0x422f31;
   let color=tint(stone,.95+.12*rnd()),spring=h-g;
   box([0,0,-.075],wide+.022,h,.116,color);
   box([0,0,.006],wide-.055,spring,.026,dark);
   for(let j=0;j<8;j++){
    const u=j*PI/8,v=(j+1)*PI/8;
    const f=(angle,R,z)=>[R*cos(angle),spring+R*sin(angle),z];
    const A=f(u,g-.024,.026),B=f(v,g-.024,.026);
    tri([0,spring,.026],A,B,dark);
    const top=j===3||j===4?g+.079:g+.049;
    quad(A,B,f(v,top,.087),f(u,top,.087),tint(pale,.91+.19*rnd()))
   }
   const side=wide*.5+.055;
   box([-side,0,.008],.12,h,.16,color);box([-side,.004,.018],.18,.1,.24,pale);
   box([-side,spring-.053,.018],.17,.065,.2,pale);
   if(!inside&&i%4===1){
    box([-.018,.4*h,.036],.118,.11,.04,0xffaa3e,0,.68);
    light([0,.46*h,.15],0xff963a,.19)
   }
  })
 }
 for(let i=0;i<N;i++){
  arcade(i,2.637,.765,.323,.39,false);
  if(i<1||i>14){
   arcade(i,2.56,.646,1.253,.383,true);
   course(i,1.88,1.962,2.405,2.7,stone);course(i,1.956,1.991,2.395,2.72,pale)
  }else course(i,1.25,1.34,2.48,2.63,stone)
 }
 function standard(a,hi,banner){
  const p=pt(2.51,a,hi);
  cyl(p,.022,.018,.86,0x90502a,5);ball(plus(p,[0,.89,0]),.042,gold2,5,3);
  for(let j=0;j<4;j++){
   const corner=(n,b)=>plus(p,[n*.096,.81-b*.236+sin(n*.96)*.04-b*(n===4?.057:0),.06*sin(n*1.32)]);
   quad(corner(j,0),corner(j+1,0),corner(j+1,1),corner(j,1),tint(banner,j===2?.68:1))
  }
 }
 for(const side of [-1,1]){
  const col=side===1?0x206297:0x982537;
  for(let x of [.39,1.25,2.05]){
   const a=PI*1.5+side*x;
   standard(a,x>1.98?1.32:1.98,col)
  }
 }
 for(const a of [PI/2,PI*1.5]){
  const back=sin(a)<0;
  group(pt(2.55,a,0),1,PI/2-a,()=>{
   const H=back?2.16:1.56;
   box([0,.2,0],1.05,H-.22,.52,stone);
   box([0,.22,.269],.61,.77,.07,iron);
   for(let j=-2;j<=2;j++)box([j*.106,.22,.316],.03,.76,.025,0x735047);
   for(const side of [-1,1]){
    pillar([side*.43,.23,.29],H-.22,.085,pale);
    box([side*.389,1.075,.41],.163,.36,.024,side>0?0x135680:0xae2431);
    light([side*.372,.76,.51],0xff9e37,.22);
    if(back)box([side*.34,1.36,-.276],.13,.57,.04,0x6a252d)
   }
   box([0,1,.29],1.163,.084,.31,pale);
   box([0,H-.034,0],1.25,.126,.82,0xb79265);
   lathe([0,H+.079,0],[[0,.887,0x6e2633,.62],[.23,.51,0x9f3630,.15],[.265,.536,gold,.151]],4,PI/4);
   if(back)for(const side of [-1,1])light([side*.27,1.67,-.41],0xffae51,.24)
  })
 }
 for(let i=0;i<82;i++){
  const a=rnd()*TAU,d=1.47*sqrt(rnd());
  ball(pt(d,a,.221),[.011+rnd()*.032,.004,.012],pick([0xa67853,0xe5bf89,0xc4a171]),4,2)
 }
 for(let i=0;i<70;i++){
  const a=rnd()*TAU;if(abs(cos(a))<.28)continue;
  const p=pt(2.83+rnd()*.22,a,.035);
  ridgeStone(p,.06+rnd()*.14,.09+rnd()*.22,pick([0x8c7661,0x554c49,0xb39468]))
 }
}

function landscape(k){
 cold=k==='bosque';autumn=k==='caldris'||k==='candeia';
 ground(k,k==='candeia'||k==='saelwen');
 if(k==='arvore'||k==='bosque')oldTree(k==='bosque');
 else if(k==='asterion'||k==='caldris')city(k==='asterion');
 else if(k==='candeia')town();
 else if(k==='saelwen')ravine();
 else if(k==='coliseu')coliseum52();else mountains(false)
}

const proofURI={"bosque":"/atlas/bosque.webp","asterion":"/atlas/asterion.webp","rhazkar":"/atlas/rhazkar.webp","caldris":"/atlas/caldris.webp","saelwen":"/atlas/saelwen.webp","coliseu":"/atlas/coliseu.webp","arvore":"/atlas/arvore.webp","candeia":"/atlas/candeia.webp"},pendingThumbs=new Map();
function preview(key,fn){
 let code=key,img=pendingThumbs.get(code);
 if(!img){
  img=new Image();img.src=proofURI[code];pendingThumbs.set(code,img)
 }
 if(img.complete&&img.naturalWidth)fn(img);
 else img.addEventListener('load',()=>fn(img),{once:true})
}

const keys=Object.keys(tones),cache=new Map();
const defs={
 arvore:['Gaia',0x79e5a2,-.38],bosque:['Korvus',0x88beff,.32],asterion:['Aelar',0xffd594,-.39],caldris:['Aslan',0xffb26c,.42],
 saelwen:['Lioren',0xbedd81,-.29],candeia:['Zerakhan',0xcc9fff,-.26],rhazkar:['Rhazkar',0xff6937,.49],coliseu:['Irmãos Noctis',0xf4ac68,-.285]
};
function pose(k){
 return [defs[k][2],k==='coliseu'?.562:k==='candeia'?.384:k==='saelwen'?.301:.226]
}
function get(k){
 if(cache.has(k))return cache.get(k);
 mesh=[];lamps=[];seed=12090+keys.indexOf(k)*991;xf=v=>v;landscape(k);
 const item={m:new Float32Array(mesh),lamps,k};mesh=null;
 item.shadow=new Float32Array(SH*SH);item.shadow.fill(-1e5);
 project(item,SH,az,alt,SH/9,SH/2,item.shadow,null);
 if(cache.size>4)cache.delete(cache.keys().next().value);
 cache.set(k,item);return item
}
let depth,pixels,emission;
// A seamless, multiscale height field for stone, ripples, and fine foliage.
const strata=(()=>{
 let field=new Float32Array(65536),seed=654;
 for(let octave=0;octave<6;octave++){
  let span=1<<octave,size=256/span,gr=new Float32Array(size*size);
  for(let j=0;j<gr.length;j++)gr[j]=(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296-.5;
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){
   let x0=(x/span)|0,x1=(x0+1)%size,y0=((y/span)|0)*size,y1=(y0+size)%gr.length,u=x%span/span,v=y%span/span;
   field[x+y*256]+=mix(mix(gr[y0+x0],gr[y0+x1],u),mix(gr[y1+x0],gr[y1+x1],u),v)*(.76+.065*octave)
  }
 }
 return field
})();
const SH=560,az=.947,alt=.875;
const climate={
 arvore:[1.51,7.13,0xf9dd9b,0x39503d],bosque:[1.47,7.13,0xbbdffc,0x394767],
 asterion:[1.63,7.55,0xffd9a0,0x656378],caldris:[1.05,7.09,0xffd28a,0x88584b],
 saelwen:[.77,6.48,0xffe7b2,0x4f5e54],candeia:[.61,6.26,0xffba79,0x42516a],
 rhazkar:[1.17,7.24,0xff946b,0x654044],coliseu:[.68,6.93,0xffe3bc,0x594248]
};
function project(item,N,yaw,pitch,sz,AY,depth,data){
 const {m:M,k}=item,c=cos(yaw),s=sin(yaw),u=cos(pitch),v=sin(pitch),half=N/2;
 const Lx=-cos(alt)*sin(az),Ly=sin(alt),Lz=cos(alt)*cos(az);
 for(let j=0;j<M.length;j+=14){
  const p0=M[j],p1=M[j+1],p2=M[j+2],p3=M[j+3],p4=M[j+4],p5=M[j+5],p6=M[j+6],p7=M[j+7],p8=M[j+8],
   x0=half+(p0*c+p2*s)*sz,x1=half+(p3*c+p5*s)*sz,x2=half+(p6*c+p8*s)*sz,
   w0=p2*c-p0*s,w1=p5*c-p3*s,w2=p8*c-p6*s,
   y0=AY+(w0*v-p1*u)*sz,y1=AY+(w1*v-p4*u)*sz,y2=AY+(w2*v-p7*u)*sz,
   a=x1-x0,b=x2-x0,d=y1-y0,e=y2-y0,det=a*e-b*d;
  if(abs(det)<.009)continue;
  const low=max(0,Math.ceil(min(x0,x1,x2))),high=min(N-1,floor(max(x0,x1,x2))),top=max(0,Math.ceil(min(y0,y1,y2))),bot=min(N-1,floor(max(y0,y1,y2)));
  if(high<low||bot<top)continue;
  let col=0,light=0;
  if(data){
   let nx=M[j+9],ny=M[j+10],nz=M[j+11],L=abs(Lx*nx+Ly*ny+Lz*nz),lum=M[j+13],C=M[j+12]|0;
   let bright=.57+.75*L+.068*abs(ny);bright=lum<0?bright:bright*(1-lum)+lum*1.45;
   col=(255<<24)|(clamp((C&255)*bright)<<16)|(clamp((C>>8&255)*bright)<<8)|clamp((C>>16)*bright);
   light=lum<0?255:lum*250
  }
  const z0=w0*u+p1*v,dz1=(w1*u+p4*v-z0),dz2=(w2*u+p7*v-z0),ie=e/det,id=-d/det,ib=-b/det,ia=a/det;
  for(let y=top;y<=bot;y++){
   let U=(low-x0)*ie+(y-y0)*ib,V=(low-x0)*id+(y-y0)*ia,idx=y*N+low;
   for(let x=low;x<=high;x++,U+=ie,V+=id,idx++){
    if(U<-.0001||V<-.0001||U+V>1.0001)continue;
    const z=z0+U*dz1+V*dz2;if(z>depth[idx]){depth[idx]=z;if(data){data[idx]=col;emission[idx]=light}}
   }
  }
 }
}
function paint(g,item,N,yaw,pitch,zoom=1,quality=1,flow=false){
 const {lamps,k,shadow}=item;
 if(!depth||depth.length!==N*N){depth=new Float32Array(N*N);pixels=g.createImageData(N,N)}
 if(!emission||emission.length!==N*N)emission=new Uint8Array(N*N);
 let [offset,field,col,mist]=climate[k];
 const D=pixels.data,buf=new Uint32Array(D.buffer);buf.fill(0);depth.fill(-1e5);
 const c=cos(yaw),s=sin(yaw),u=cos(pitch),v=sin(pitch),sz=N*zoom/field,half=N*.5,AY=half+offset*sz*u;
 project(item,N,yaw,pitch,sz,AY,depth,buf);
 const C=cos(az),S=sin(az),A=cos(alt),B=sin(alt),sr=SH/9,
  R=(col>>16)/255,G=(col>>8&255)/255,F=(col&255)/255,fr=mist>>16,fg=mist>>8&255,fb=mist&255,low=N<450;
 const lake=k==='saelwen'||k==='candeia',crag=k==='rhazkar';
 const dx=max(1,floor(N*.004)),dy=dx*N,jx=dx*3,jy=dy*3;
 let seed0=17467;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  let l=y*N+x,j=l*4,z=depth[l];if(z<-99)continue;
  let X=(x-half)/sz,Y=(AY-y)/sz,V=z*u-Y*v,H=Y*u+z*v,W=X*c-V*s,Z=V*c+X*s;
  let r=Z*C-W*S,bx=(SH*.5+(W*C+Z*S)*sr)|0,by=(SH*.5+(r*B-H*A)*sr)|0,bz=r*A+H*B+.029;
  let m=by*SH+bx,leaf=emission[l]===255,E=leaf?0:emission[l]/255,shade=shadow[m]>bz?.61:.0;
  if(!low)shade+=((shadow[m+1]>bz+.01)+(shadow[m+SH]>bz+.01)+(shadow[m+SH+1]>bz+.018)-3*(shade>0))*.115;
  let occlusion=0;
  if(!low){
    let edge=z+.045;
    occlusion=(depth[l+dx]>edge)+(depth[l+dy]>edge)+(depth[l-dx]>edge)+(depth[l-dy]>edge);
    edge+=.1;occlusion+=(depth[l+jx]>edge)+(depth[l-jx]>edge)+(depth[l+jy]>edge)+(depth[l-jy]>edge)
  }
  let grain=(seed0=(Math.imul(seed0,1664525)+1013904223)>>>0)/4294967296;
  let n=((W*141.6)|0)^((H*139.2)|0)*2357^((Z*163.7)|0)*93;
  n=(Math.imul(n^(n>>>16),0x4ad3bcfd)>>>0)/4294967296;
  let surface=strata[((W*144+Z*78)&255)+(((H*152+Z*96)&255)<<8)],dust=strata[((W*327+H*83)&255)+(((Z*251+H*318)&255)<<8)];
  if(lake&&H<.008&&H>-.012){
    let ripple=strata[((W*48+Z*6)&255)+(((Z*338)&255)<<8)];
    let refl=.36+.57*sm(.14,.82,ripple)+.48*sm(.2,1.43,Z);
    D[j]=42*refl;D[j+1]=79*refl;D[j+2]=90*refl;
    if(k==='candeia'){let d=abs(((W+5.868+ripple*.24)%1.211)-.6055);if(d<.196){let a=sm(.188,0,d)*sm(2.24,.21,Z)*(.41+ripple);D[j]+=212*a;D[j+1]+=103*a;D[j+2]+=24*a}}
  }
  let rough=leaf?.52:crag?.42:.185;
  let b=(1+rough*(surface*.63+dust*.49))*(1-shade*(1-E))*(1-.068*occlusion*(1-E))*(.807+grain*.162+n*.21);
  let f=sat(.076-.059*z+.092*(1-sm(-.3,.48,H))+.17*shade)*(1-.86*E);
  let warm=(1-E)*(1-shade),speck=E*E*56;
  let mistLevel=sm(-1.1,-.15,H)*sm(3.24,2.71,sqrt(W*W+Z*Z));
  let fade=sm(.497,.414,Math.hypot(x-half,y-half)/N);
  let haze=f*(1.05-.35*E);
  D[j]=D[j]*b*(1+(R-.88)*warm)*(1-f)+fr*haze+speck;
  D[j+1]=D[j+1]*b*(1+(G-.976)*warm)*(1-f)+fg*haze+speck*.65;
  D[j+2]=D[j+2]*b*(1+(F-1)*warm+.31*shade)*(1-f)+fb*haze+5+speck*.13;
  D[j+3]=255*mistLevel*fade*(leaf?sm(-1.04,-.63,dust):1)
 }
 g.putImageData(pixels,0,0);g.save();g.globalCompositeOperation='lighter';
 for(let [x,y,z,C,r] of lamps){
  let l=z*c-x*s,X=half+(x*c+z*s)*sz,Y=AY+(l*v-y*u)*sz;
  if(X<0||Y<0||X>=N||Y>=N||depth[(Y|0)*N+(X|0)]>l*u+y*v+r*.67)continue;
  let grad=g.createRadialGradient(X,Y,0,X,Y,r*sz);let color='#'+C.toString(16).padStart(6,'0');
  grad.addColorStop(0,color+'bd');grad.addColorStop(.3,color+'4a');grad.addColorStop(1,color+'00');g.fillStyle=grad;g.fillRect(X-r*sz,Y-r*sz,2*r*sz,2*r*sz)
 }
 g.restore()
}
return {keys,defs,get,paint,pose,preview};
})();






const byId=id=>document.getElementById(id);
const worldDialog=byId("atlas"),tocDialog=byId("chapters");
const land={gaia:'arvore',korvus:'bosque',zerakhan:'candeia',aelar:'asterion',rhazkar:'rhazkar'};
const places={
 arvore:[['gaia',3],['gaia',43]], bosque:[['korvus',3],['gaia',28],['zerakhan',5]],
 asterion:[['aelar',4],['gaia',57]],caldris:[['aelar',29]],saelwen:[['aelar',162]],
 candeia:[['zerakhan',4],['korvus',17]],rhazkar:[['rhazkar',3],['rhazkar',14]],coliseu:[['rhazkar',40],['rhazkar',49],['rhazkar',116]]};
const clean={
 asterion:'Academias e jardins dividem espaço entre as muralhas de Asterion. É aqui que começa a história de Aelar, antes da guerra.',
 caldris:'A oeste de Asterion fica Caldris, o reino de Cassian. Quando o rei viaja com o filho, leva ao arquimago uma pergunta sobre a reserva de Nythra do menino.',
 saelwen:'Além da ponte, o caminho desce pelo barranco até a passagem do vale. Lioren carrega ali uma lembrança de Saelwen.',
 candeia:'Na margem leste, a vida de Candeia acompanha o movimento do rio e de suas balsas.'
};
function item(prefix,title,page,go){
 const btn=document.createElement('button');
 for(const [tag,str] of [['small',prefix],['b',title],['span','p. '+page]]){
  const el=document.createElement(tag);el.textContent=str;btn.appendChild(el)
 }
 btn.onclick=go;return btn
}
window.showIndex=(id,page,go)=>{
 const box=byId('entries');box.replaceChildren();byId('tocFilter').value='';byId('tocEmpty').hidden=true;
 const list=[['','Capa',1],...myToc[id]];
 for(const [j,[key,title,p]] of list.entries()){
  const btn=item(key?' '+key:'◆',title,p,()=>{tocDialog.close();go(p)});
  if(page>=p&&(!list[j+1]||list[j+1][2]>page))btn.setAttribute('aria-current','true');
  box.appendChild(btn)
 }
 prepareIndex55(id,page,go);tocDialog.showModal();
 const here=box.querySelector('[aria-current]');
 if(here){
  const head=tocDialog.querySelector('.tocTop').offsetHeight;
  tocDialog.scrollTop=here.offsetTop-head-Math.max(0,(tocDialog.clientHeight-head-here.offsetHeight)/2)
 }
}
for(const d of [tocDialog,worldDialog])d.addEventListener('click',e=>{if(e.target===d)d.close()});
const regionSelector=byId('place');
regionList.forEach((r,i)=>regionSelector.add(new Option((i+1)+' / '+regionList.length+'   ·   '+r.name,r.key)));
let showPlace,readPage;
window.worldOpen=(id,open)=>{
 readPage=open;worldDialog.showModal();worldDialog.scrollTop=0;
 if(!showPlace)showPlace=createWorld();
 showPlace(land[id]||'arvore')
}
function createWorld(){
 function renderStories(key){
  regionSelector.value=key;
  const bookId=places[key][0][0];
  bannerImg.classList.toggle('gaia54',bookId==='gaia');bannerImg.src=bookArts[bookId];
  if(clean[key])descEl.textContent=clean[key];
  storiesEl.replaceChildren();enrich(key);
  for(const [id,page] of places[key]){
   const title=myToc[id].find(a=>a[2]===page)[1];
   const book=allTitles[id];
   storiesEl.append(item(book,title,page,()=>{
     worldDialog.close();readPage(id,page)
   }))
  }
  setPlaceProgress(key)
 }
 const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const regions                         = Object.fromEntries(regionList.map((r) => [r.key, r]));
const keys = regionList.map((r) => r.key);

const canvas = document.getElementById('myrath-globe')                     ;
const ctx = canvas.getContext('2d') ;
const wrap = document.getElementById('globe-wrap') ;
const pinsContainer = document.getElementById('globe-pins') ;
const tagEl = document.getElementById('region-tag') ;
const titleEl = document.getElementById('region-title') ;
const guardianEl = document.getElementById('region-guardian') ;
const descEl = document.getElementById('region-desc') ;
const bannerImg = document.getElementById('region-banner-img')                    ;
const storiesEl = document.getElementById('region-stories') ;


const tau=2*Math.PI,clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const surface=document.createElement('canvas'),sg=surface.getContext('2d');
const stars=document.createElement('canvas'),sky=stars.getContext('2d');
let rotLon=0,rotLat=0,zoom=1,active,spin=false,magic=false,target=null,velocity=0,vertical=0;
let size=0,mid=0,radius=0,texture,tw,th,baseKey='',frame=0,prevFrame=0,lastDraw=0,buf;
const fingers=new Map(),pins=new Map();
const img=new Image();
img.onload=()=>{
 const tmp=document.createElement('canvas');tw=tmp.width=img.width;th=tmp.height=img.height;
 const c=tmp.getContext('2d');c.drawImage(img,0,0);texture=c.getImageData(0,0,tw,th).data;
 tmp.width=tmp.height=0;baseKey='';request()
};
img.src='/atlas/mundo.webp';
const unit=p=>[Math.cos(p.lat)*Math.sin(p.lon),Math.sin(p.lat),Math.cos(p.lat)*Math.cos(p.lon)];
const points=regionList.map(unit);
const streams=[[0,1],[0,4],[4,2],[2,3],[2,6],[4,6],[6,7],[7,0],[1,5],[5,3],[5,7],[0,6]].map(([i,j],k)=>{
 const a=points[i],b=points[j],dot=a.reduce((v,x,n)=>v+x*b[n],0),ang=Math.acos(clamp(dot,-1,1)),sin=Math.sin(ang);
 const cross=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 return Array.from({length:71},(_,n)=>{
   const u=n/70,turn=.039*Math.sin(u*Math.PI)*(Math.cos(u*10+k)+.3*Math.sin(u*26+k));
   const v=a.map((x,m)=>(x*Math.sin(ang*(1-u))+b[m]*Math.sin(ang*u)+cross[m]*turn)/sin);
   const l=Math.hypot(...v);return v.map(x=>x/l)
 })
});
for(const d of regionList){
 const p=document.createElement('button'),label=document.createElement('span');
 p.className='placePin';p.type='button';p.setAttribute('aria-label',d.name);
 label.textContent=d.name;p.append(label);p.style.setProperty('--aura',d.auraColor);
 p.onclick=()=>{if(active===d.key)view(1);else select(d.key)};pinsContainer.append(p);pins.set(d.key,p)
}
function request(){
 if(!frame&&worldDialog.open&&!document.hidden)frame=requestAnimationFrame(render)
}
function resize(){
 const n=wrap.clientWidth;if(!n||size===n)return;
 size=n;mid=size/2;
 const px=Math.round(size*Math.min(2,window.devicePixelRatio||1));
 canvas.width=canvas.height=stars.width=stars.height=px;
 sky.setTransform(px/size,0,0,px/size,0,0);
 ctx.setTransform(px/size,0,0,px/size,0,0);
 for(let n=1;n<340;n++){
  const x=size*((.75487766*n)%1),y=size*((.56984029*n)%1);
  sky.fillStyle='rgba(204,227,238,'+(.14+.51*((n*.3232)%1))+')';
  const r=n%16?.82:1.46;sky.fillRect(x,y,r,r)
 }
 baseKey='';request()
}
function paintSurface(dynamic){
 if(!texture)return;
 const n=dynamic?Math.min(window.sceneQuality?.low?208:320,Math.round(size*.8)):Math.min(window.sceneQuality?.low?520:835,Math.round(Math.max(1.6,devicePixelRatio||1)*size));
 const hash=[rotLat,rotLon,n,zoom,magic].join('/');
 if(baseKey!==hash){
  baseKey=hash;
  if(surface.width!==n){surface.width=surface.height=n;buf=sg.createImageData(n,n)}
  const data=buf.data,c=Math.cos(rotLat),s=Math.sin(rotLat),f=1/(.423*n*zoom);
  const hw=tw/tau,hh=th/Math.PI,shift=(.5-rotLon/tau)*tw;
  for(let y=0,at=0;y<n;y++){
   const yn=(n*.5-y-.5)*f,a=1-yn*yn;
   for(let x=0;x<n;x++,at+=4){
    const xn=(x+.5-n*.5)*f,b=a-xn*xn;
    if(b<=0){data[at+3]=0;continue}
    const zn=Math.sqrt(b),u=(shift+Math.atan2(xn,zn*c-yn*s)*hw+tw)%tw;
    const v=clamp(th*.5-Math.asin(yn*c+zn*s)*hh,0,th-1);
    const p=4*((v|0)*tw+(u|0)),light=-.435*xn+.475*yn+.745*zn;
    const fall=clamp(.46+light*.73,.21,1.115),m=1-zn,rim=m*m*m*(.68+.46*light);
    const R=texture[p],G=texture[p+1],B=texture[p+2];
    if(magic){
     data[at]=5+R*fall*.24+113*rim;
     data[at+1]=5+G*fall*.51+110*rim;
     data[at+2]=23+(G*.28+B*.49)*fall+199*rim
    }else{
     data[at]=R*fall+82*rim;
     data[at+1]=G*fall+4+165*rim;
     data[at+2]=B*fall+8+208*rim
    }
    data[at+3]=Math.min(255,b*105*n*zoom)
   }
  }
  sg.putImageData(buf,0,0)
 }
 ctx.drawImage(surface,0,0,size,size)
}
function halo(x,y,r,c,alpha){
 let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+c+','+alpha+')');g.addColorStop(1,'rgba('+c+',0)');
 ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
}
function draw(time,dynamic){
 if(!size)return;
 radius=size*.423*zoom;
 const si=Math.sin(rotLon),co=Math.cos(rotLon),c=Math.cos(rotLat),s=Math.sin(rotLat);
 function project([x,y,z]){
  const zr=z*co-x*si;return {x:mid+(x*co+z*si)*radius,y:mid-(y*c-zr*s)*radius,z:y*s+zr*c}
 }
 ctx.clearRect(0,0,size,size);ctx.drawImage(stars,0,0,size,size);
 if(zoom<=1.3){
  ctx.save();ctx.translate(mid,mid);ctx.globalAlpha=clamp((1.13-zoom)*8,0,1);
  ctx.strokeStyle='#ddc09765';ctx.lineWidth=.7;
  ctx.beginPath();ctx.arc(0,0,size*.462,0,tau);ctx.stroke();
  for(let j=0;j<120;j++){
   ctx.beginPath();ctx.moveTo(0,-size*.462);ctx.lineTo(0,-size*(j%5?.467:j%30?.473:.486));ctx.stroke();ctx.rotate(tau/120)
  }
  ctx.restore()
 }
 const skyColor=magic?'150,124,255':'96,200,218';
 ctx.save();ctx.lineWidth=2;ctx.strokeStyle='rgba('+skyColor+',.8)';ctx.shadowColor='rgb('+skyColor+')';ctx.shadowBlur=size*.045;
 ctx.beginPath();ctx.arc(mid,mid,radius-.9,0,tau);ctx.stroke();ctx.stroke();ctx.restore();
 paintSurface(dynamic);
 const pos=points.map(project);
 if(magic){
  ctx.save();ctx.globalCompositeOperation='lighter';
  streams.forEach((line,k)=>{
   let pen=false;const samples=line.map(project);ctx.beginPath();
   for(const p of samples){if(p.z<=0){pen=false;continue}
    if(pen)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y);pen=true}
   ctx.lineWidth=4;ctx.strokeStyle='rgba(86,136,255,.22)';ctx.stroke();
   ctx.lineWidth=1.2;ctx.strokeStyle='rgba(120,230,244,.78)';ctx.stroke();
   const f=(k*23.3+(reduce?0:time*.014))%70,i=f|0,p=samples[i],q=samples[i+1];
   if(p.z>.01){
    let x=p.x+(q.x-p.x)*(f-i),y=p.y+(q.y-p.y)*(f-i);
    halo(x,y,7,'183,204,255',.9);ctx.beginPath();ctx.arc(x,y,1.65,0,tau);ctx.fillStyle='#fff';ctx.fill()
   }
  });
  regionList.forEach((d,i)=>{let p=pos[i];if(p.z>0)halo(p.x,p.y,size*(.05+.106*d.nythra),d.auraColor,(.43+.11*Math.sin(i+time*.002))*Math.min(1,p.z*5))});
  ctx.restore()
 }
 if(pinsContainer.hidden)return;
 const order=keys.map((key,i)=>({...pos[i],key})).sort((a,b)=>a.key===active?-1:b.key===active?1:b.z-a.z);
 const labels=[],dots=[];
 for(const {key,x,y,z} of order){
  const pin=pins.get(key),selected=key===active;
  pin.hidden=z<.041||x<11||x>size-11||y<11||y>size-11||dots.some(p=>Math.hypot(p.x-x,p.y-y)<25);
  if(pin.hidden)continue;
  dots.push({x,y});pin.style.transform='translate3d('+(x-20)+'px,'+(y-20)+'px,0)';
  const label=pin.firstChild;label.hidden=true;
  if(!selected&&z<.22)continue;
  const w=regions[key].name.length*(selected?7.3:6.35)+18,l=clamp(x-w/2,2,size-w-2);
  for(const dy of [-43,18]){
   const t=y+dy;
   if(t<2||t>size-25||labels.some(p=>p.l<l+w+3&&p.r>l-3&&p.y>t-26&&p.y<t+26))continue;
   if(!selected&&order.some(p=>p.z>0&&p.x>l-12&&p.x<l+w+12&&p.y>t-12&&p.y<t+35))continue;
   labels.push({l,r:l+w,y:t});label.hidden=false;label.style.left=(20+l+w/2-x)+'px';label.style.top=(20+dy)+'px';break
  }
 }
}
let poster=null,posterTag='',drawCost=0;
byId('restoreAngle').onclick=()=>{if(goal>=1.35){goal=zoom=2;setSpin(false);resetAngle();state();request()}else focusRegion(active)};
let travel51=null;
let goal=1,yaw=0,pitch=.25,turnSpeed=0,pivot=0;
const btns=[...worldDialog.querySelectorAll('[data-view]')],hint=byId('mapHint'),flux=byId('flux');
const pane3=document.createElement('canvas'),g3=pane3.getContext('2d');

function state(){
 const detail=goal>=1.99,preview=goal>=1.35,idx=detail?1:0;
 const [actor,tone]=Terras.defs[active],place=regions[active];
 worldDialog.style.setProperty('--hue','#'+tone.toString(16).padStart(6,'0'));
 byId('restoreAngle').hidden=idx===0;
 const tag=active;
 if(goal>1.21&&tag!==posterTag){
  posterTag=tag;poster=null;
  Terras.preview(tag,image=>{if(posterTag===tag){poster=image;request()}});
 }
 worldDialog.dataset.level=String(idx);
 btns.forEach((b,i)=>b.setAttribute('aria-pressed',i===idx));
 byId('zoom-label').textContent=goal.toFixed(1).replace('.',',')+'×';
 byId('zoom-out-btn').disabled=goal<=1.001;byId('zoom-in-btn').disabled=goal>=3.499;
 const homeBtn=byId('homeglobe');homeBtn.title=goal>1?'Voltar ao globo':'Recentrar no lugar selecionado';homeBtn.setAttribute('aria-label',homeBtn.title);
 hint.textContent=detail?(matchMedia('(pointer: coarse), (max-width: 700px)').matches?'Arraste para girar · Afaste dois dedos para ampliar':'Arraste para girar · Use a roda do mouse para ampliar'):preview?'Aproxime mais para entrar na região':'Arraste o globo · Aproxime para revelar o lugar';
 canvas.setAttribute('aria-label',detail?'Modelo 3D de '+place.name:'Globo interativo de Myrath');
 pinsContainer.hidden=preview;
 titleEl.textContent=place.title;
 descEl.textContent=clean[active]||place.desc;
 guardianEl.textContent=actor+' na enciclopédia';
}
function model(time,dynamic,alpha){
 const n=dynamic?Math.round(Math.min(window.sceneQuality?.low?242:drawCost>25?278:366,size*1.26)):Math.round(Math.min(window.sceneQuality?.low?600:926,size*2.33));
 const hex=Terras.defs[active][1];
 const color='#'+hex.toString(16).padStart(6,'0'),t=reduce?0:time/1000;
 ctx.save();ctx.globalAlpha=alpha;
 let grad=ctx.createRadialGradient(mid,mid,1,mid,mid,size*.65);
 grad.addColorStop(0,color+'4d');grad.addColorStop(.54,color+'1a');grad.addColorStop(1,'#08121500');
 if(alpha>=.999){ctx.clearRect(0,0,size,size);ctx.drawImage(stars,0,0,size,size)}
 else{ctx.fillStyle='rgba(4,13,16,.88)';ctx.fillRect(0,0,size,size)}
 ctx.fillStyle=grad;ctx.fillRect(0,0,size,size);
 ctx.save();ctx.translate(mid,mid);ctx.rotate(yaw*.3);
 ctx.strokeStyle=color+'36';ctx.lineWidth=.85;
 for(let i of [.456,.475]){ctx.beginPath();ctx.arc(0,0,i*size,0,tau);ctx.stroke()}
 ctx.beginPath();for(let i=0;i<96;i++){ctx.rotate(tau/96);ctx.moveTo(0,size*.469);ctx.lineTo(0,size*(i%8?.476:.49))}ctx.stroke();ctx.restore();
 const scale=1+Math.max(0,zoom-2)*.59;
 const key=active,ready=zoom>=1.992;
 const hash=[n,yaw,pitch,scale,key,magic].join('|');
 if(ready&&pane3.last!==hash){
  if(pane3.width!==n)pane3.width=pane3.height=n;
  let scene=Terras.get(key),start=performance.now();
  Terras.paint(g3,scene,n,yaw,pitch,scale,1,magic);pane3.last=hash;
  if(dynamic)drawCost=drawCost*.78+(performance.now()-start)*.22
 }
 const w=size*(.23+.77*alpha);
 ctx.globalAlpha=Math.min(1,alpha*1.34);if(ready||poster)ctx.drawImage(ready?pane3:poster,(size-w)/2,(size-w)/2,w,w);
 if(magic){
  ctx.globalCompositeOperation='lighter';
  for(let i=0;i<(window.sceneQuality?.low?40:104);i++){
   const a=i*2.398+yaw+t*.29,up=(i*.618+t*.086)%1,z=Math.cos(a);
   let x=mid+size*(.32+.109*Math.cos(i*3.22))*Math.sin(a),y=size*(.88-up*.72+.079*z);
   if(z<0&&Math.abs(x-mid)<size*.335)continue;
   const radius=(i%6?.94:1.86)*Math.sin(up*Math.PI);
   ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,radius,0,tau);ctx.fill();
   if(i%5===0)halo(x,y,9,regions[active].auraColor,.4)
  }
 }
 ctx.restore()
}
function render(t){
 frame=0;if(!worldDialog.open||document.hidden)return;
 if(prevFrame&&t-lastDraw<30&&!fingers.size&&(target||spin||magic||velocity||vertical||turnSpeed)){request();return}
 const dt=Math.min(48,t-prevFrame||16);prevFrame=lastDraw=t;
 if(zoom!==goal){
  if(!travel51||travel51.to!==goal){
   const dist=absDiff(goal,zoom);
   travel51={from:zoom,to:goal,start:t,duration:dist>.74?740:Math.min(435,180+dist*385)}
  }
  const z=travel51;z.elapsed=t-z.start;
  const u=clamp(z.elapsed/z.duration,0,1);
  zoom=z.from+(goal-z.from)*u*u*(3-2*u);
  if(reduce||u>=1){zoom=goal;travel51=null}
 }else travel51=null;
 const detail=zoom>=1.998;
 if(target){
  const dx=Math.atan2(Math.sin(target.x-rotLon),Math.cos(target.x-rotLon)),dy=target.y-rotLat,a=1-Math.exp(-dt/102);
  if(Math.abs(dx)+Math.abs(dy)<.004||reduce){rotLon=target.x;rotLat=target.y;target=null}
  else{rotLon+=dx*a;rotLat+=dy*a}
 }
 if(spin){if(detail)yaw+=dt*.00047;else rotLon+=.000174*dt}
 else if(!fingers.size){
  const decay=Math.exp(-dt/151);
  if(velocity||vertical){rotLon+=velocity*dt;rotLat=clamp(rotLat+vertical*dt,-1.53,1.53);velocity*=decay;vertical*=decay;
   if(Math.abs(velocity)+Math.abs(vertical)<.000065)velocity=vertical=0}
  if(turnSpeed){yaw+=turnSpeed*dt;turnSpeed*=decay;if(Math.abs(turnSpeed)<.00005)turnSpeed=0}
 }
 rotLon=rotLon%tau;
 const moving=!!(target||spin||velocity||vertical||turnSpeed||fingers.size||zoom!==goal);
 if(!detail)draw(reduce?0:t,moving);
 if(zoom>1.21){const u=clamp((zoom-1.21)/.784,0,1);model(t,moving,u*u*(3-2*u))}
 if((moving&&!fingers.size)||(magic&&!reduce)||goal!==zoom)request()
}
const absDiff=(a,b)=>Math.abs(a-b);
function setSpin(on){
 spin=on;target=null;velocity=vertical=turnSpeed=0;
 byId('toggle-spin-btn').setAttribute('aria-pressed',String(spin));byId('spin-label').textContent=spin?'Pausar':'Girar';request()
}
function focusRegion(key,instant=false){
 const d=regions[key];setSpin(false);
 if(instant){rotLon=-d.lon;rotLat=d.lat}else target={x:-d.lon,y:d.lat};
 request()
}
function resetAngle(){[yaw,pitch]=Terras.pose(active);turnSpeed=0}
function select(key,instant=false){
 const d=regions[key];if(!d)return;
 worldDialog.scrollTop=0;active=key;tagEl.textContent=d.tag;renderStories(key);resetAngle();focusRegion(key,instant||goal>=2);
 for(const [id,pin] of pins)pin.setAttribute('aria-pressed',String(key===id));
 state()
}
function nearest(){
 let best=-1,key=active;
 for(let d of regionList){
  const n=Math.cos(d.lon+rotLon)*Math.cos(rotLat)*Math.cos(d.lat)+Math.sin(d.lat)*Math.sin(rotLat);
  if(n>best){best=n;key=d.key}
 }
 return key
}
function magnify(value,user=false){
 const old=goal;value=clamp(value,1,3.5);
 if(value>=1.95&&value<2.05)value=2;
 if(user&&old<1.35&&value>=1.35&&!target)select(nearest());
 if(old<1.35&&value>=1.35)focusRegion(active);
 if(old>=1.35&&value<1.35)focusRegion(active);

 goal=value;if(fingers.size>1||reduce){travel51=null;zoom=goal}
 if(old!==goal)state();if(worldDialog.scrollTop>6)worldDialog.scrollTop=0;request()
}
function view(idx,instant=false){
 worldDialog.scrollTop=0;
 setSpin(false);resetAngle();
 const v=idx===0?1:2;goal=v;
 travel51=null;if(instant||reduce)zoom=goal;
 focusRegion(active,instant||reduce);state();request();

}
btns.forEach((b,i)=>b.onclick=()=>view(i));
guardianEl.onclick=()=>{worldDialog.close();openProfile(Terras.defs[active][0])};
function mode(on){
 magic=on;wrap.classList.toggle('flowing',on);
 flux.setAttribute('aria-pressed',String(on));request()
}
flux.onclick=()=>{mode(!magic);worldDialog.scrollTop=0};
byId('toggle-spin-btn').onclick=()=>{
 if(goal>1&&goal<2)view(1);
 setSpin(!spin)
};
byId('homeglobe').onclick=()=>view(0);
const step=dir=>magnify((dir>0?Math.floor(goal*2+.01)+1:Math.ceil(goal*2-.01)-1)/2,true);
byId('zoom-in-btn').onclick=()=>step(1);byId('zoom-out-btn').onclick=()=>step(-1);
const distance=()=>{const [a,b]=fingers.values();return Math.hypot(a.x-b.x,a.y-b.y)||1};
let pairDist,pairZoom,swiped=false,startX,startY;
wrap.onpointerdown=e=>{
 if(e.button!==0||fingers.size>=2||e.target.closest('#restoreAngle'))return;
 setSpin(false);startX=e.clientX;startY=e.clientY;swiped=false;
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.timeStamp});
 if(fingers.size===2){pairDist=distance();pairZoom=goal;swiped=true}
 if(!e.target.closest('button'))wrap.setPointerCapture(e.pointerId)
};
wrap.onpointermove=e=>{
 const p=fingers.get(e.pointerId);if(!p)return;
 const dx=e.clientX-p.x,dy=e.clientY-p.y,dt=Math.max(10,e.timeStamp-p.t);
 p.x=e.clientX;p.y=e.clientY;p.t=e.timeStamp;
 if(!swiped&&Math.hypot(p.x-startX,p.y-startY)>4){swiped=true;try{wrap.setPointerCapture(e.pointerId)}catch{}}
 if(fingers.size===2){magnify(pairZoom*distance()/pairDist,true);return}
 if(!swiped)return;
 if(goal>=1.35){
  if(goal<2)view(1);
  yaw+=dx/size*4.41;pitch=clamp(pitch+dy/size*1.69,.008,1.15);turnSpeed=clamp(dx/size*4.4/dt,-.006,.006)
 }else{
  const f=1/(.423*size*zoom);rotLon+=dx*f;rotLat=clamp(rotLat+dy*f,-1.53,1.53);
  velocity=clamp(dx*f/dt,-.006,.006);vertical=clamp(dy*f/dt,-.005,.005)
 }
 request()
};
wrap.onlostpointercapture=wrap.onpointercancel=wrap.onpointerup=e=>{
 const p=fingers.get(e.pointerId);if(!p)return;
 if(reduce||fingers.size>1||e.type!=='pointerup'||e.timeStamp-p.t>80)velocity=vertical=turnSpeed=0;
 if(fingers.size===2&&goal<2)magnify(goal<1.32?1:2);
 fingers.delete(e.pointerId);request()
};
wrap.addEventListener('click',e=>{if(e.detail&&swiped&&e.target.closest('.placePin')){e.stopPropagation();e.preventDefault()}},true);
wrap.ondblclick=e=>{if(!swiped&&!e.target.closest('button'))view(goal>=2?0:1)};
canvas.addEventListener('wheel',e=>{
 if(e.ctrlKey||Math.abs(e.deltaY)<2||(goal<=1&&e.deltaY>0)||(goal>=3.5&&e.deltaY<0))return;
 e.preventDefault();if(performance.now()-pivot<110)return;pivot=performance.now();step(-Math.sign(e.deltaY))
},{passive:false});
regionSelector.onchange=()=>select(regionSelector.value);
const shift=n=>select(keys[(keys.indexOf(active)+keys.length+n)%keys.length]);
byId('nextreg').onclick=()=>shift(1);byId('prevreg').onclick=()=>shift(-1);
worldDialog.addEventListener('keydown',e=>{
 e.stopPropagation();if(e.target===regionSelector)return;
 const amount=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if(amount&&e.target===canvas&&goal>=2){yaw+=amount*.275;setSpin(false)}
 else if(e.target===canvas&&goal>=2&&['ArrowUp','ArrowDown'].includes(e.key)){pitch=clamp(pitch+(e.key==='ArrowUp'?-.137:.137),.008,1.15);setSpin(false)}
 else if(amount)shift(amount);
 else if(['+','=','-'].includes(e.key))step(e.key==='-'?-1:1);
 else if(e.key==='Home')view(0);else return;e.preventDefault()
});
worldDialog.addEventListener('close',()=>{cancelAnimationFrame(frame);frame=0;fingers.clear();velocity=vertical=turnSpeed=0;spin=false;prevFrame=0});
document.addEventListener('visibilitychange',request);new ResizeObserver(resize).observe(wrap);
return (key,which=0)=>{resize();mode(false);zoom=goal=1;select(key,true);view(which===1?1:0,which!==1)}
}

tocDialog.addEventListener('keydown',e=>e.stopPropagation());

const libraryText={},waiting=new Map();
function fetchBook(id){
 if(libraryText[id])return Promise.resolve();
 if(!waiting.has(id)){
  const req=fetch('/textos/'+id+'.json').then(response=>{
   if(!response.ok)throw Error('Livro indisponível');return response.json()
  }).then(data=>{if(!Array.isArray(data)||data.length!==myToc[id].length)throw Error('Livro incompleto');libraryText[id]=data}).finally(()=>waiting.delete(id));
  waiting.set(id,req)
 }
 return waiting.get(id)
}
function openRead(book,...params){
 if(libraryText[book.id])return renderRead(book,...params);
 const overlay=byId('shelfWait'),status=byId('waitStatus'),retry=byId('waitRetry');
 const load=()=>{
   status.textContent='Abrindo '+book.title+'…';retry.hidden=true;
   if(!overlay.open)overlay.showModal();
   const token=overlay.dataset.token=String(performance.now());
   fetchBook(book.id).then(()=>{
     if(overlay.open&&overlay.dataset.token===token){overlay.close();renderRead(book,...params)}
   },()=>{
     if(overlay.dataset.token!==token)return;
     status.textContent='Não foi possível carregar o livro. Confira sua conexão.';retry.hidden=false
   })
 };
 retry.onclick=load;load()
}
const river="/arte/ponte.png";
const $=byId, q=(s,el=document)=>el.querySelector(s);
const shapes={
 home5:'M3 10 12 2.8 21 10v9.4q0 1.6-1.6 1.6h-5v-7h-4.8v7h-5Q3 21 3 19.4Z',
 shelf5:'M3 4h4v16H3zM7 6h4v14H7zM13 5l3.7-1 4.4 15-3.7 1.1zM3 8h4M7 16h4M16.6 16.6l3.5-1',
 saved5:'M5.5 4.5A1.5 1.5 0 017 3h10a1.5 1.5 0 011.5 1.5v17L12 17l-6.5 4.5Z',
 phone5:'M7 2.5h10q1.5 0 1.5 1.5v16q0 1.5-1.5 1.5H7q-1.5 0-1.5-1.5V4q0-1.5 1.5-1.5ZM11 18.4h2',
 plus5:'M4 12h16M12 4v16',
 dots5:'M5 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2M12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2M19 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2',
 compass:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM16 8l-2.6 5.4L8 16l2.6-5.4L16 8Z',
 transfer:'M4 7h16l-4-4m4 14H4l4 4M20 7l-4 4M4 17l4-4',
 back:'M20 12H4m7-7-7 7 7 7',left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',x:'M6 6l12 12M6 18 18 6',
 mark:'M6 3h12v18l-6-4-6 4z',list:'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5',
 pen:'M13 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M10 11l9-9 3 3-9 9-4 1z',
 headset:'M3 16v-4a9 9 0 1 1 18 0v4M3 14a2 2 0 0 1 2-2h2v9H5a2 2 0 0 1-2-2zM21 14a2 2 0 0 0-2-2h-2v9h2a2 2 0 0 0 2-2z',
 play:'M6 4 20 12 6 20Z',pause:'M6 4h3v16H6zM15 4h3v16h-3z',rew:'M5 5v14M19 5 8 12 19 19z',fwd:'M19 5v14M5 5 16 12 5 19z',
 music:'M9 17V5l12-3v13M9 9l12-3M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M21 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0',
 search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 16l5 5',
 book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
 rune:'M12 1 3 12l9 11 9-11zM12 1v22M6 8l6 6 6-6M5 15h14',
 wave:'M2 10v4M6 6v12M10 3v18M14 8v8M18 5v14M22 10v4'
};
function svg(icon){return '<svg width="21" height="21" viewBox="0 0 24 24" fill="'+(['play','pause'].includes(icon)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+shapes[icon]+'"/></svg>'}
for(const b of document.querySelectorAll('[data-ico]'))b.innerHTML=svg(b.dataset.ico);
const mk=(tag,cls='',text='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=text;return el};
function btn(label,action,cls=''){const b=mk('button',cls,label);b.onclick=action;return b}
function get(k,d){try{return JSON.parse(localStorage.getItem('myrath:3:'+k))??d}catch{return d}}
let persistent=true;
function set(k,v){try{localStorage.setItem('myrath:3:'+k,JSON.stringify(v))}catch{if(persistent){persistent=false;flash('O navegador só permite salvar nesta sessão.')}}}
const saved=get('reading',{}),sounds=get('audio',{}),seen=get('seen',{}),notes=get('notes',{}),prefs=get('prefs',{font:22,line:1.6,family:'Gar',theme:'musgo',rate:1,voice:'',vol:28});
const reader=$('folio'),leaf=$('leaf'),scrollbox=$('scrollarea'),drawer=$('drawer'),opts=$('options'),lex=$('lex');
let current,bookId,idx,page,units=[],markers=[],writeProgress,toPDF,flashtimer,shown=0,ratio=0,active=null;
function flash(str){clearTimeout(flashtimer);$('fstatus').textContent=str;flashtimer=setTimeout(()=>$('fstatus').textContent='',4300)}
function remember(id){
 const disk=get('reading',{});
 for(const [k,v] of Object.entries(disk))if(k!==id&&myToc[k]&&v?.time>(saved[k]?.time||0))saved[k]=v;
 set('reading',saved)
}
const entryAt=(id,p)=>Math.max(0,myToc[id].findLastIndex(e=>e[2]<=p));
function pane(name){opts.classList.remove('storyGuide');$('dname').textContent=name;opts.replaceChildren();if(!drawer.open)drawer.showModal();drawer.scrollTop=0}
function prefsApply(){
 reader.dataset.theme=prefs.theme;reader.style.setProperty('--face',prefs.family+',serif');reader.style.setProperty('--size',prefs.font+'px');reader.style.setProperty('--leading',prefs.line);set('prefs',prefs)
}
function discover(id,p){if(!myToc[id])return;const key=id+'/'+entryAt(id,p);if(p>=myToc[id][0][2]&&!seen[key]){seen[key]=true;set('seen',seen)}}
window.pdfMark=(id,p)=>{
 if(!myToc[id])return;discover(id,p);
 if(saved[id]?.p!==p){saved[id]={idx:entryAt(id,p),p,time:Date.now()};remember(id)}
};
let directEnd55=false;
function nowReading(){
 if(!reader.open)return;
 if(!markers.length){
  page=myToc[bookId][idx][2];shown=0;ratio=-2;progress48();
  saved[bookId]={idx,p:page,shown,ratio,time:Date.now()};remember(bookId);discover(bookId,page);
  if(active!==bookId||$('position').dataset.pg!==String(page)){active=bookId;writeProgress(page)}
  $('position').dataset.pg=page;$('position').textContent='Pág. '+page+' / '+current.pages;
  $('fmark').setAttribute('aria-pressed',!!notes[bookId]?.[page]);q('#rangebar i').style.width=page/current.pages*100+'%';return
 }
 $('position').dataset.pg='';
 const top=scrollbox.getBoundingClientRect().top, edge=top+Math.min(75,scrollbox.clientHeight*.13);
 let low=0,high=markers.length-1;
 while(low<high){const mid=Math.ceil((low+high)/2);if(markers[mid].getBoundingClientRect().top<=edge)low=mid;else high=mid-1}
 shown=low;let node=markers[shown],r=node.getBoundingClientRect();
 ratio=scrollbox.scrollTop<=1?-2:Math.max(-1,Math.min(1,(top-r.top)/Math.max(1,r.height)));
 const bottom55=scrollbox.scrollTop+scrollbox.clientHeight>=scrollbox.scrollHeight-3;
 if(!bottom55)directEnd55=false;
 const end=bottom55&&!directEnd55;
 page=+(bottom55?markers.at(-1):node).dataset.page;progress48();
 const old=saved[bookId]?.p,oldEnd=saved[bookId]?.end;
 saved[bookId]={idx,p:page,shown,ratio,end,time:Date.now(),
  shift:top-r.top,height:r.height,at:scrollbox.scrollTop,width:scrollbox.clientWidth};
 remember(bookId);discover(bookId,page);
 if(page!==old||active!==bookId||(page===current.pages&&oldEnd!==end)){active=bookId;writeProgress(page)}
 $('position').textContent='Pág. '+page+' / '+current.pages;
 $('fmark').setAttribute('aria-pressed',!!notes[bookId]?.[page]);
 q('#rangebar i').style.width=((page-1+(end?1:Math.max(0,ratio)))/current.pages*100)+'%';
}
function restore55(pos){
 const node=markers[pos.shown];if(!node||pos.ratio===-2)return;
 const box=node.getBoundingClientRect();
 if(Number.isFinite(pos.shift)&&pos.height>0){
  if(pos.width===scrollbox.clientWidth&&Math.abs(pos.height-box.height)<1&&Number.isFinite(pos.at)){
    scrollbox.scrollTop=pos.at;
    if(Math.abs(node.getBoundingClientRect().top+pos.shift-scrollbox.getBoundingClientRect().top)<1.5)return
  }
  const dy=pos.shift<0?Math.max(pos.shift,-scrollbox.clientHeight*.32):box.height*pos.shift/pos.height;
  scrollbox.scrollTop+=node.getBoundingClientRect().top-scrollbox.getBoundingClientRect().top+dy
 }else locate(node,pos.ratio)
}
function locate(node,frac=0){
 const r=node.getBoundingClientRect();scrollbox.scrollTop+=r.top-scrollbox.getBoundingClientRect().top+frac*r.height
}
function goAt(n,p=0,pos=null,keep=false){
 if(!myToc[bookId][n])return;
 const change=keep||!leaf.childElementCount||current.id!==leaf.dataset.book?0:Math.sign(n-idx);
 directEnd55=!pos?.end&&(p===current.pages||myToc[bookId][n][2]===current.pages);
 clearFound55();leaf.dataset.book=current.id;
 leaf.getAnimations().forEach(x=>x.cancel());
 if(!keep&&kind!=='file')quiet();
 idx=n;updateMix51();const [label,title,start]=myToc[bookId][idx], [pre,paras]=libraryText[bookId][idx];
 leaf.replaceChildren();units=[];markers=[];
 const scene=mk('div',bookId==='gaia'?'chapterart gaia54':'chapterart');
 scene.style.backgroundImage='linear-gradient(0deg,var(--pagebg),transparent 63%),url('+bookArts[bookId]+')';
 const piece=mk('div','piece');
 piece.append(mk('div','eyeline',pre||current.subtitle),mk('h2','',title),mk('div','fleck','────  ✧  ────'));
 leaf.append(scene,piece);
 $('ftitle').textContent=current.title+(label?'  ·  '+label:'');
 $('fprev').disabled=!idx;$('fnext').disabled=idx===myToc[bookId].length-1;
 let para;
 if(!paras.length){const image=mk('img','river');image.src=river;image.alt='Ponte Alta entre as duas margens. O Armazém da Passagem e a Comporta ficam a oeste. O Bosque do Adeus, a Estrada Baixa e Candeia ficam a leste.';image.dataset.page=start;markers.push(image);piece.append(image)}
 for(const [pg,str,continues] of paras){
  if(!continues){para=mk('p',str==='* * *'?'breakmark':str.startsWith('—')?'dialogue':'');piece.append(para)}
  else para.append(' ');
  const span=mk('span','',str);span.dataset.page=pg;markers.push(span);para.append(span);
  if(str==='* * *')continue;
  const match=/[^.!?…]+(?:[.!?…]+[”»"’]*\s*|$)|[.!?…]+\s*/gu;
  for(const m of str.matchAll(match)){
   let offset=m.index,text=m[0];
   while(text.length>0){
    const part=text.length<=128?text.length:(text.lastIndexOf(' ',126)+1||126);
    const count=part;
    if(/[\p{L}\p{N}]/u.test(text.slice(0,count)))units.push({node:span,text:text.slice(0,count),offset,pg});
    offset+=count;text=text.slice(count)
   }
  }
 }
 const next=myToc[bookId][idx+1];
 const minutes=chapterTime(bookId,idx);if(minutes)piece.querySelector('.fleck').before(mk('div','readTime','Cerca de '+minutes+' min de leitura'));
 const tail=btn('',()=>{if(next)goAt(idx+1);else{directEnd55=false;scrollbox.scrollTop=scrollbox.scrollHeight;nowReading();reader.close()}},'tail');
 tail.append(mk('small','',next?'A seguir':'Fim do livro'),mk('b','',next?next[1]+'  ›':'Concluir e voltar à estante'));
 linkPlace(piece,bookId,start);piece.append(tail);
 scrollbox.scrollTop=0;
 if(pos?.end)scrollbox.scrollTop=scrollbox.scrollHeight;
 else if(pos&&markers[pos.shown])restore55(pos);
 else if(p>start&&markers.length)locate(markers.find(a=>+a.dataset.page>=p)||markers.at(-1));
 if(!keep&&!matchMedia('(prefers-reduced-motion: reduce)').matches)leaf.animate(
  [{opacity:.55,transform:'translate('+change*13+'px,0px)'},{opacity:1,transform:'none'}],{duration:235,easing:'ease-out'});
 nowReading();scrollbox.focus({preventScroll:true})
}
function renderRead(book,pg,mode,write,pdf){
 const returning5=join5(book.id);
 const disk55=get('reading',{})[book.id];
 if(disk55?.time>(saved[book.id]?.time||0))saved[book.id]=disk55;mobileSession5=returning5||compact.matches;
 current=book;bookId=book.id;writeProgress=write;toPDF=pdf;active=null;
 const s=saved[bookId],a=sounds[bookId];
 $('fmusic').setAttribute('aria-label',atmospheres[book.id].name+' · trilha ambiente');
 $('fmusic').setAttribute('aria-pressed','false');
 prefsApply();reader.showModal();if(mobileSession5)mobile5.pin?.(bookId);$('fstatus').textContent='';
 const voice=mode==='hear'||mode==='listen';
 
 let legacy=0;
 try{legacy=Number(JSON.parse(localStorage.getItem('myrath:paginas')||'{}')?.[bookId])}catch{}
 const p=pg||s?.p||(Number.isInteger(legacy)&&legacy>0&&legacy<=book.pages?legacy:0)||(bookId==='zerakhan'?5:myToc[bookId][0][2]);
 goAt(entryAt(bookId,p),p,pg?null:s);
 if(returning5&&mode==='listen'){if(!running)playFile()}
 else if(mode==='speech')audioPanel();
 else if(voice){if(mode==='listen'&&a?.kind==='file')restoreTrack(a);else audioPanel()}
 if(mobileSession5&&persistent&&!get('touchHint',false)){
  flash('Toque no centro para ocultar os controles. Deslize para os lados para mudar de capítulo.');set('touchHint',true)
 }
 if(!persistent)flash('Permita o armazenamento no navegador para retomar após fechar.')
}
window.openRead=openRead;
$('fclose').onclick=()=>{nowReading();reader.close()};
 reader.addEventListener('keydown',e=>{if(e.key==='Escape'&&!reader.classList.contains('readingOnly'))nowReading()});
$('findex').onclick=()=>{nowReading();pauseAll();window.showIndex(bookId,page,p=>{if(p<myToc[bookId][0][2]){reader.close();toPDF(p)}else goAt(entryAt(bookId,p),p)})};
$('fprev').onclick=()=>goAt(idx-1);$('fnext').onclick=()=>goAt(idx+1);
$('position').onclick=()=>{nowReading();
 pane('Ir para página');const line=mk('div','optline'),input=mk('input');
 input.type='number';input.min=1;input.max=current.pages;input.value=page;input.setAttribute('aria-label','Número da página');
 const go=()=>{if(!input.value||!input.reportValidity())return;const p=Number(input.value);drawer.close();if(p<myToc[bookId][0][2]){reader.close();toPDF(p)}else goAt(entryAt(bookId,p),p)};
 line.append(input,mk('span','','de '+current.pages),btn('Ir',go,'choose'));opts.append(line);
 input.onkeydown=e=>{if(e.key==='Enter')go()};input.select()
};
let readTimer;
scrollbox.addEventListener('scroll',()=>{clearTimeout(readTimer);readTimer=setTimeout(nowReading,145)},{passive:true});
reader.addEventListener('cancel',nowReading);
reader.onclose=leaveReader5;
reader.addEventListener('keydown',e=>{if(e.target.closest('input,select,textarea')||e.altKey||e.metaKey)return;if(e.key==='ArrowRight')$('fnext').click();if(e.key==='ArrowLeft')$('fprev').click()});
function answer(){const log=notes[bookId]??={};return log}
$('fmark').onclick=()=>{nowReading();
 const log=answer();if(log[page]?.note)return journal();
 if(log[page])delete log[page];else log[page]={note:'',pos:{...saved[bookId]}};
 set('notes',notes);nowReading();flash(log[page]?'Página marcada':'Marcador removido')
};
function journal(){
 pauseAll();pane('Caderno de leitura');const log=answer(),p=page;
 const memo=mk('textarea');memo.maxLength=5000;memo.placeholder='Escreva uma lembrança desta página…';memo.value=log[p]?.note||'';
 opts.append(mk('div','eyeline',current.title+' · p. '+p),memo,btn('Salvar anotação',()=>{log[p]={note:memo.value.trim(),pos:{...saved[bookId]}};set('notes',notes);drawer.close();nowReading();flash('Anotação salva na página '+p)},'choose'));
 const sorted=Object.keys(log).sort((a,b)=>a-b);
 opts.append(mk('h3','',sorted.length?'Marcadores e notas':'Nenhuma página marcada'));
 for(const key of sorted){
  const line=mk('div','optline');
  line.append(btn('p. '+key+'  ·  '+(log[key].note||myToc[bookId][entryAt(bookId,key)][1]),()=>{drawer.close();goAt(entryAt(bookId,key),+key,log[key].pos)},'noteitem'),btn('Excluir',()=>{if(confirm('Excluir o marcador e a anotação da página '+key+'?')){delete log[key];set('notes',notes);nowReading();journal()}},'delnote'));opts.append(line)
 }
 if(sorted.length){const exp=mk('a','choose','Exportar caderno');exp.download=current.title+' - notas.txt';exp.href='data:text/plain;charset=utf-8,'+encodeURIComponent(current.title+'\n\n'+sorted.map(k=>'Página '+k+' · '+myToc[bookId][entryAt(bookId,k)][1]+'\n'+log[k].note).join('\n\n'));opts.append(exp)}
}
$('fnotes').onclick=journal;

const synth=window.speechSynthesis,track=$('track'),seek=$('seek');
let line=0,offset=0,running=false,generation=0,markNode,oldContent,kind='',blobURL='',aTimer,astate=null;
const voices=()=>synth?synth.getVoices().filter(v=>/^pt([-_]|$)/i.test(v.lang)).sort((a,b)=>(Number(b.localService)-Number(a.localService))*2+Number(/br/i.test(b.lang))-Number(/br/i.test(a.lang))):[];
voices();
const timecode=t=>[Math.floor(t/3600),Math.floor(t/60)%60,Math.floor(t)%60].map(z=>String(z||0).padStart(2,'0')).join(':');
function storeAudio(){
 if(!kind)return;
 if(kind==='tts'&&units[line]){
  const u=units[line];spoken[bookId]={kind,idx,unit:line,char:offset,pg:u.pg,time:Date.now()};set('spoken',spoken);return
 }else if(kind==='file'&&astate&&track.readyState){
  sounds[bookId]={...astate,kind,t:track.currentTime,dur:track.duration,time:Date.now()}
 }else return;
 set('audio',sounds)
}
function paintPlay(){
 updatePlay5();
 $('playline').innerHTML=svg(running?'pause':'play');$('playline').setAttribute('aria-label',running?'Pausar':'Reproduzir');
 $('listenline').hidden=!kind;seek.hidden=kind!=='file';$('speed').textContent=Number(prefs.rate.toFixed(2))+'×';
 $('fhear').innerHTML=svg('headset')+'Áudio'
}
function clearWord(){if(markNode){markNode.textContent=oldContent;markNode=null}}
function highlight(length,follow){
 const u=units[line];if(!u)return;
 clearWord();markNode=u.node;oldContent=u.node.textContent;
 const start=offset+u.offset,end=start+(length||u.text.length-offset);
 const mark=mk('mark','',oldContent.slice(start,end));markNode.replaceChildren(oldContent.slice(0,start),mark,oldContent.slice(end));
 if(follow){const rect=mark.getBoundingClientRect(),box=scrollbox.getBoundingClientRect();
 if(rect.bottom>box.bottom-36||rect.top<box.top+6)scrollbox.scrollTop+=rect.top-box.top-box.height*.26}
 $('phrase').textContent=u.text.trim()
}
function pauseAll(){
 if(!kind)return;
 if(running)storeAudio();
 generation++;running=false;clearTimeout(aTimer);clearTimeout(beat);
 if(kind==='tts')synth?.cancel();if(kind==='file'){track.pause();storeAudio()}
 paintPlay()
}
function quiet(){pauseAll();kind='';clearWord();paintPlay()}
function whereToSpeak(){
 const top=scrollbox.getBoundingClientRect().top+6;
 const p=units.findIndex(u=>u.node.getBoundingClientRect().bottom>top);
 return p>=0?p:Math.max(0,units.length-1)
}
function startSpeech(at=0,ch=0){
 quiet();
 if(!units.length){if(myToc[bookId][idx+1])goAt(idx+1);else return}
 line=Math.min(Math.max(0,at||0),units.length-1);offset=Math.max(0,Math.min(ch||0,units[line].text.length-1));
 if(!synth||typeof SpeechSynthesisUtterance==='undefined'){audioPanel('A narração do sistema não está disponível neste navegador.');return}
 if(voices().length&&!selectedVoice()){audioPanel('Só encontrei vozes online em português. Escolha uma delas se quiser enviar os trechos para o serviço de voz.');return}
 if(!voices().length){audioPanel('Ative uma voz em português no aparelho ou escolha um arquivo de áudio.');return}
 $('rew').setAttribute('aria-label','Trecho anterior');$('fwd').setAttribute('aria-label','Próximo trecho');
 kind='tts';running=true;paintPlay();speak()
}
function speak(){
 const u=units[line];if(!u||!running)return;
 const ticket=++generation,base=offset,text=u.text.slice(base);
 const speech=new SpeechSynthesisUtterance(text),v=selectedVoice();
 if(!v){quiet();audioPanel('Escolha uma voz em português para continuar.');return}
 if(v)speech.voice=v;speech.lang=v.lang||'pt-BR';tune(speech,u);
 $('speaker').textContent='Narração · p. '+u.pg;highlight(0,true);
 const fail=msg=>{if(ticket!==generation)return;running=false;quiet();if(reader.open)audioPanel(msg)};
 aTimer=setTimeout(()=>fail('A voz demorou a responder. Confira a voz em português do aparelho ou use seu audiolivro.'),8500);
 speech.onstart=()=>{if(ticket!==generation)return;clearTimeout(aTimer);storeAudio()};
 speech.onboundary=e=>{
  if(ticket!==generation||e.name==='sentence'||e.charIndex<0||e.charIndex>=text.length)return;
  offset=base+e.charIndex;const len=e.charLength||text.slice(e.charIndex).match(/^\S+/u)?.[0]?.length||1;
  highlight(len,true);storeAudio()
 };
 speech.onerror=e=>fail('Não consegui reproduzir a voz. Se estiver offline, use uma voz local em português ou carregue um áudio.');
 speech.onend=()=>{
  if(ticket!==generation)return;clearTimeout(aTimer);
  if(checkSleep())return;
  if(line+1<units.length){
   const other=units[line+1],punct=u.text.trim().slice(-1),para=other.node.parentElement!==u.node.parentElement;
   const rest=prefs.express===false?0:(para?205:0)+(punct==='…'?230:punct==='?'?90:0);
   line++;offset=0;
   if(rest)beat=setTimeout(()=>{if(ticket===generation&&running)speak()},rest);else speak()
  }
  else if(myToc[bookId][idx+1]&&myToc[bookId][idx+1][1]!=='Perguntas ao leitor'){
   goAt(idx+1,0,null,true);line=0;offset=0;speak()
  }else{quiet();delete spoken[bookId];set('spoken',spoken);flash('Fim da narração')}
 };
 try{synth.speak(speech)}catch{fail('Voz indisponível neste navegador.')}
}
function moveAudio(d){
 if(kind==='file'){if(!track.readyState)return;track.currentTime=Math.max(0,Math.min(track.duration,track.currentTime+d*15));storeAudio();return}
 const run=running;pauseAll();offset=0;line=Math.max(0,Math.min(units.length-1,line+d));highlight(0,true);storeAudio();
 $('speaker').textContent='Narração · p. '+units[line].pg;
 if(run){running=true;paintPlay();speak()}
}
$('rew').onclick=()=>moveAudio(-1);$('fwd').onclick=()=>moveAudio(1);
$('playline').onclick=()=>{if(running)pauseAll();else if(kind==='tts')startSpeech(line,offset);else playFile()};
$('stopline').onclick=()=>quiet();
$('speed').onclick=()=>{
 const speeds=[.8,1,1.15,1.3,1.5,1.75,2],run=running;
 if(kind==='tts')pauseAll();prefs.rate=speeds[(speeds.indexOf(prefs.rate)+1)%speeds.length];set('prefs',prefs);track.playbackRate=prefs.rate;
 if(kind==='tts'&&run)startSpeech(line,offset);paintPlay()
};
let demo=null,sleepUntil=0,sleepHandle=0,beat=0,updateSleepPanel=null;
function cancelSample(){
 if(!demo)return;
 const prior=demo;demo=null;prior.cleanup();synth?.cancel()
}
function cancelSleep(){
 clearTimeout(sleepHandle);sleepUntil=0;timerLabel()
}
function timerLabel(){
 const time=sleepUntil?'Pausa em '+Math.max(1,Math.ceil((sleepUntil-Date.now())/60000))+' min':'Tempo de reprodução';
 $('fhear').classList.toggle('timed',!!sleepUntil);
 if($('fhear').title!==time){$('fhear').title=time;updateSleepPanel?.()}
}
function checkSleep(){
 if(!sleepUntil)return false;
 const left=sleepUntil-Date.now();timerLabel();
 if(left>0){
  clearTimeout(sleepHandle);sleepHandle=setTimeout(checkSleep,Math.min(30000,left));return false
 }
 cancelSleep();cancelSample();pauseAll();stopMusic();flash('Tempo encerrado. Seu ponto ficou salvo.');return true
}
function timerControls(){
 const line=mk('div','optline');
 const note=mk('p','muted48');
 updateSleepPanel=()=>{
  if(!line.isConnected)return;
  for(const b of line.children)b.setAttribute('aria-pressed',String(+b.dataset.mins===(prefs.sleepMins||0)&&!!sleepUntil||(!+b.dataset.mins&&!sleepUntil)));
  note.textContent=sleepUntil?$('fhear').title+' · áudio e trilha.':'O tempo começa quando você escolhe a duração.'
 }
 for(const min of [0,10,20,30]){
  const b=btn(min?min+' min':'Sem limite',()=>{
   cancelSleep();
   if(min){prefs.sleepMins=min;sleepUntil=Date.now()+min*60000;checkSleep()}
   timerLabel();updateSleepPanel()
  },'opt');
  b.dataset.mins=min;line.append(b)
 }
 opts.append(mk('h3','','Pausar após'),line,note);timerLabel();updateSleepPanel()
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkSleep()});
function selectedVoice(){
 const local=voices().find(v=>v.localService);
 return voices().find(v=>v.voiceURI===prefs.voice)||local
}
function tune(speech,unit){
 const dialogue=unit?.node.closest('p')?.classList.contains('dialogue');
 speech.rate=Math.max(.5,Math.min(2,prefs.rate*(prefs.express!==false&&dialogue ? .96 : 1)));
 if(prefs.express!==false){
  speech.pitch=/\?\s*$/.test(speech.text)?1.045:dialogue?1.01:.97;
  if(/[…]\s*$/.test(speech.text))speech.rate*=.94
 }
}
function resumeDevice(a){
 if(!a||!myToc[bookId][a.idx])return audioPanel('Abra a narração e escolha uma voz.');
 if(a.idx!==idx)goAt(a.idx);
 startSpeech(a.unit,a.char)
}
function audioPanel(message=''){
 pauseAll();pane('Áudio de '+current.title);const a=sounds[bookId],vmark=spoken[bookId];
 if(message)opts.append(mk('p','notice',message));
 if(kind){
  const resume=btn('Retomar reprodução',()=>{drawer.close();$('playline').click()},'choose');
  opts.append(resume)
 }
 if(a?.kind==='file'){
  opts.append(mk('h3','','Audiolivro'),mk('p','',a.name+' · '+timecode(a.t)+' / '+timecode(a.dur)));
  if(kind!=='file')opts.append(btn('Retomar áudio',()=>{drawer.close();restoreTrack(a)},'choose'))
 }else opts.append(mk('p','transferIntro','Escolha uma gravação do aparelho. A página e o tempo do áudio ficam salvos em separado.'));
 opts.append(btn(a?.kind==='file'?'Trocar gravação':'Escolher arquivo de áudio',()=>$('afile').click(),a||kind?'outline':'choose'));
 const details=mk('details','voices48'),select=mk('select','localVoice'),notice=mk('p','muted48'),feedback=mk('p','muted48');
 select.setAttribute('aria-label','Voz em português');feedback.setAttribute('role','status');
 const tryIt=btn('Testar voz',()=>{
  if(demo){cancelSample();return}
  const voice=selectedVoice();if(!voice||!synth)return;
  const u=units[whereToSpeak()]||units[0];
  const text=u?.text.trim().length>=20?u.text.trim():window.myrathQuotes[bookId];
  const sample=new SpeechSynthesisUtterance(text.slice(0,145));
  sample.voice=voice;sample.lang=voice.lang;tune(sample,u);
  const clean=()=>{if(demo&&demo.sample!==sample)return;tryIt.textContent='Testar voz';if(demo?.sample===sample)demo=null};
  demo={sample,cleanup:clean};tryIt.textContent='Parar teste';feedback.textContent='';
  sample.onend=clean;sample.onerror=()=>{if(demo?.sample===sample){clean();feedback.textContent='A voz não respondeu. Experimente outra voz em português.'}};
  try{synth.speak(sample)}catch{clean();feedback.textContent='Esta voz não está disponível.'}
 },'outline');
 const read=btn('Narrar a partir daqui',()=>{cancelSample();drawer.close();startSpeech(whereToSpeak())},'choose');
 const cont=btn('Retomar narração · p. '+(vmark?.pg||1),()=>{cancelSample();drawer.close();resumeDevice(vmark)},'outline');
 const express=mk('label','noteOpt'),toggle=mk('input');toggle.type='checkbox';toggle.checked=prefs.express!==false;
 toggle.onchange=()=>{cancelSample();prefs.express=toggle.checked;set('prefs',prefs)};
 express.append(toggle,mk('span','','Pausas nos diálogos e entre parágrafos'));
 function explain(){
  const v=selectedVoice();tryIt.disabled=cont.disabled=read.disabled=!v;
  notice.textContent=!v?(voices().length?'Escolha uma voz. A opção online pode enviar o texto ao serviço de voz.':'Nenhuma voz em português disponível. Use uma gravação ou ative uma voz no aparelho.'):v.localService?'Voz local do aparelho. O teste mantém seu ponto de leitura.':'Voz online. Ao testar ou narrar, o navegador pode enviar o texto ao serviço de voz.'
 }
 const populate=()=>{
  const list=voices();
  select.replaceChildren(new Option('Escolha uma voz em português',''));
  for(const v of list)select.add(new Option(v.name+' · '+(v.localService?'local':'online'),v.voiceURI));
  select.value=selectedVoice()?.voiceURI||'';select.disabled=!list.length;explain()
 };
 populate();if(synth)synth.onvoiceschanged=populate;
 select.onchange=()=>{cancelSample();prefs.voice=select.value;set('prefs',prefs);select.value=selectedVoice()?.voiceURI||'';explain()};
 details.append(mk('summary','','Voz do aparelho'),select,notice,express,tryIt,feedback);
 if(vmark&&myToc[bookId][vmark.idx]&&kind!=='tts')details.append(cont);
 details.append(read);details.open=!!message||!!vmark&&!a;
 details.ontoggle=()=>{if(!details.open)cancelSample()};
 opts.append(details);timerControls();
 const follow=mk('label','noteOpt follow51'),check=mk('input'),sceneInfo=mk('p','muted48 soundScene51',sceneTitle51());
 check.type='checkbox';check.checked=prefs.follow51!==false;
 check.onchange=()=>{prefs.follow51=check.checked;set('prefs',prefs);updateMix51()};
 follow.append(check,mk('span','','Acompanhar o clima dos capítulos'));
 sceneInfo.setAttribute('aria-live','polite');
 opts.append(mk('h3','','Som ambiente'),sceneInfo,follow,mk('p','muted48','Volume da trilha'));
 const vol=mk('input');vol.type='range';vol.value=prefs.vol;vol.setAttribute('aria-label','Volume da trilha');
 vol.oninput=()=>{prefs.vol=+vol.value;if(soundscape)master.gain.setTargetAtTime(prefs.vol/100,soundscape.currentTime,.04);set('prefs',prefs)};
 const ambience=btn(soundscape?'Desligar ambiente':'Ouvir ambiente',()=>{
  if(soundscape)stopMusic();else startMusic();
  ambience.textContent=soundscape?'Desligar ambiente':'Ouvir ambiente'
 },'outline');
 ambience.classList.add('soundSwitch');opts.append(vol,ambience);
}
drawer.addEventListener('close',()=>{if(drawer.open)return;updateSleepPanel=null;cancelSample();if(synth)synth.onvoiceschanged=null});
$('fhear').onclick=()=>audioPanel();
let dbPromise;
function audioDB(){
 if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
  const req=indexedDB.open('myrath-som-v3',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('files');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)
 });return dbPromise
}
const files={};
async function audioBlob(id,f){
 if(f)files[id]=f;else if(files[id])return files[id];
 const db=await audioDB();
 return new Promise((resolve,reject)=>{
  const tr=db.transaction('files',f?'readwrite':'readonly'),st=tr.objectStore('files'),r=f?st.put(f,id):st.get(id);
  tr.oncomplete=()=>resolve(r.result);tr.onabort=()=>reject(tr.error);tr.onerror=()=>reject(tr.error)
 })
}
function unloadTrack(){track.onloadedmetadata=track.onerror=track.onpause=track.onended=track.ontimeupdate=track.onplaying=null;
 track.pause();if(blobURL){URL.revokeObjectURL(blobURL);track.removeAttribute('src');track.load();blobURL=''}astate=null}
let loadCounter=0;
async function restoreTrack(a){
 const id=bookId,ticket=++loadCounter;let file;
 try{file=await audioBlob(id)}catch{}
 if(!reader.open||ticket!==loadCounter||id!==bookId||drawer.open)return;
 if(!file||file.name!==a.name||file.size!==a.size){audioPanel('Selecione novamente '+a.name+' para voltar a '+timecode(a.t)+'.');return}
 linkTrack(file,a)
}
function linkTrack(file,a){
 quiet();unloadTrack();kind='file';astate=a;paintPlay();
 $('speaker').textContent='Carregando áudio…';$('phrase').textContent=a.name;
 track.onerror=()=>{if(kind==='file'){quiet();audioPanel('Este áudio não abriu. Tente um MP3 compatível.')}};
 track.onloadedmetadata=()=>{
  if(kind!=='file')return;
  if(!Number.isFinite(track.duration))return track.onerror();
  seek.max=track.duration;track.currentTime=Math.min(a.t,track.duration);track.playbackRate=prefs.rate;
  updateClock();storeAudio();playFile()
 };
 function updateClock(){seek.value=track.currentTime;$('speaker').textContent=timecode(track.currentTime)+' / '+timecode(track.duration)}
 track.ontimeupdate=()=>{if(kind==='file'&&track.readyState){updateClock();if(running&&!checkSleep())storeAudio()}};
 track.onplaying=()=>{if(kind!=='file'){track.pause();return}running=true;paintPlay()};
 track.onpause=()=>{if(kind==='file'&&track.paused){running=false;paintPlay();storeAudio()}};
 track.onended=()=>{if(kind==='file'){quiet();delete sounds[bookId];set('audio',sounds);flash('Fim do audiolivro')}};
 $('rew').setAttribute('aria-label','Voltar 15 segundos');$('fwd').setAttribute('aria-label','Avançar 15 segundos');
 track.src=blobURL=URL.createObjectURL(file)
}
function playFile(){track.play().catch(()=>{if(kind==='file')flash('Toque em reproduzir para iniciar o áudio.')})}
seek.oninput=()=>{if(track.readyState){track.currentTime=+seek.value;storeAudio()}};
$('afile').onchange=e=>{
 const f=e.target.files[0];if(!f)return;e.target.value='';
 drawer.close();const a=sounds[bookId],same=a?.kind==='file'&&a.name===f.name&&a.size===f.size;
 linkTrack(f,same?a:{name:f.name,size:f.size,t:0});
 audioBlob(bookId,f).catch(()=>flash('Sem espaço local. Para retomar, selecione o mesmo arquivo.'))
};
let soundscape,master,loop;
const atmospheres={
 gaia:{name:'Folhas da Grande Árvore',scale:[50,57,62,66,69,73,76],wind:1250,ripple:.11,air:.132},
 korvus:{name:'Vento no Bosque do Adeus',scale:[45,52,57,60,64,67,71],wind:475,ripple:.048,air:.20},
 aelar:{name:'Sinos de Asterion',scale:[48,55,60,64,67,69,74],wind:840,ripple:.063,air:.095},
 zerakhan:{name:'O rio de Candeia',scale:[42,49,54,57,61,64,68],wind:1600,ripple:.24,air:.145},
 rhazkar:{name:'Brasas da montanha',scale:[38,45,50,53,57,60,64],wind:280,ripple:.09,air:.28}
};
// Índices do sumário, incluindo prólogos e perguntas. As letras identificam arranjos.
const sequence51={
 zerakhan:'MLLAA TMMMT MLAAA MVTML ATMTM VT MTT T TLLL MAAA'.replaceAll(' ',''),
 aelar:'AMAAA AVMTT TLATT TMTTL LMTTT LMLLA MLA'.replaceAll(' ',''),
 gaia:'ALMMM LTTML AA'.replaceAll(' ',''),
 korvus:'MLALA LM MMA'.replaceAll(' ',''),
 rhazkar:'MTLTT MMVLA ATLA'.replaceAll(' ','')
};
const moods51={
 A:['Acolhimento',1.18,1.12,1.00,9.2,[4,7,9,12],1.2],
 V:['Travessia',1.12,1.45,.88,7.8,[2,5,7,12],1.65],
 M:['Mistério',.87,.76,.92,10.2,[2,3,7,14],1.28],
 L:['Luto',.58,.51,.77,12.8,[3,7,10,12],1.12],
 T:['Tensão',.73,2.16,1.13,6.6,[1,3,7,8],1.8],
 F:['Tema do livro',1,1,1,9.4,null,1]
};
let ambient51=null;
function mood51(){return prefs.follow51===false?'F':sequence51[bookId]?.[idx]||'F'}
function sceneTitle51(){return atmospheres[bookId].name+' · '+moods51[mood51()][0]}
function updateMix51(){
 const name=sceneTitle51();
 $('fmusic').setAttribute('aria-label',name+' · trilha ambiente');
 const info=opts.querySelector('.soundScene51');if(info)info.textContent=name;
 if(soundscape&&ambient51)ambient51(mood51())
}
function stopMusic(){
 clearTimeout(loop);ambient51=null;
 if(soundscape){
  const ctx=soundscape,t=ctx.currentTime;
  master.gain.cancelScheduledValues(t);master.gain.setTargetAtTime(.00001,t,.075);
  setTimeout(()=>ctx.close().catch(()=>{}),420)
 }
 soundscape=null;$('fmusic').setAttribute('aria-pressed','false');
 const toggle=opts.querySelector('.soundSwitch');if(toggle)toggle.textContent='Ouvir ambiente'
}
function startMusic(){
 if(soundscape||!reader.open)return;
 try{
  const ctx=soundscape=new AudioContext(),gain=master=ctx.createGain(),now=ctx.currentTime;
  const {scale,wind,ripple,air}=atmospheres[bookId];
  gain.gain.value=.00001;gain.gain.setTargetAtTime(prefs.vol/100,now,.38);gain.connect(ctx.destination);
  const buf=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate),samples=buf.getChannelData(0);
  for(let n=0;n<samples.length;n++)samples[n]=(Math.random()*2-1)*Math.min(1,n/320,(samples.length-1-n)/320);
  const beds=[-.5,.5].map((pan,i)=>{
   const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),lfo=ctx.createOscillator(),depth=ctx.createGain(),vol=ctx.createGain();
   src.buffer=buf;src.loop=true;src.playbackRate.value=i?.872:1;
   filter.type='bandpass';filter.Q.value=.82;const hz=wind*(i?.55:1);filter.frequency.value=hz;
   depth.gain.value=hz*.23;lfo.frequency.value=ripple;lfo.connect(depth);depth.connect(filter.frequency);lfo.start();
   src.connect(filter);filter.connect(vol);vol.gain.value=0;
   if(ctx.createStereoPanner){const side=ctx.createStereoPanner();side.pan.value=pan;vol.connect(side);side.connect(gain)}else vol.connect(gain);
   src.start(now,i*1.7);return {filter,lfo,vol,hz,i}
  });
  let section='',bus=null,step=0;
  ambient51=key=>{
   if(section===key||ctx!==soundscape)return;
   section=key;clearTimeout(loop);const t=ctx.currentTime;
   const [,brightness,rate,volume,period,steps,tempo]=moods51[key];
   for(const {filter,lfo,vol,hz,i} of beds){
    filter.frequency.setTargetAtTime(hz*brightness,t,.74);
    lfo.frequency.setTargetAtTime(ripple*rate*(i?.71:1.27),t,.62);
    vol.gain.setTargetAtTime(air*volume*(i?.78:1),t,.65)
   }
   // Mantém o leito sonoro e cruza as frases de capítulos vizinhos.
   if(bus){const old=bus;old.gain.setTargetAtTime(.00001,t,.44);setTimeout(()=>old.disconnect(),2700)}
   const out=bus=ctx.createGain();out.gain.value=.0001;out.gain.setTargetAtTime(1,t,.48);out.connect(gain);
   const tones=steps?[scale[0],scale[1],scale[2],...steps.map(n=>scale[2]+n)]:scale;
   function note(n,time,d,a,octave=1){
    const osc=ctx.createOscillator(),v=ctx.createGain();
    osc.frequency.value=440*2**((tones[n]-69)/12)*octave;
    v.gain.setValueAtTime(.00001,time);v.gain.exponentialRampToValueAtTime(a,time+(octave>1?.05:d*.14));v.gain.exponentialRampToValueAtTime(.00001,time+d);
    osc.connect(v);v.connect(out);osc.start(time);osc.stop(time+d+.04)
   }
   function phrase(){
    if(soundscape!==ctx||out!==bus)return;
    const s=ctx.currentTime,pick=[[4,5,3],[2,4,6],[5,3,2],[3,4,2]][step++%4];
    note(0,s,period*1.22,.086);note(1,s+.38,period,.043);
    pick.forEach((n,i)=>note(n,s+.57+i*2.04/tempo,period*.63,.042));
    if(key==='T')for(let j=0;j<4;j++)note(0,s+j*1.54,.81,.076,1);
    if(bookId==='aelar'){note(pick[0],s+.45,6,.052,2);note(pick[0],s+.47,3,.016,4.02)}
    if(bookId==='gaia'&&key!=='L')note(5,s+4,3,.02,2);
    loop=setTimeout(phrase,period*1000)
   }
   phrase()
  };
  updateMix51();$('fmusic').setAttribute('aria-pressed','true');flash(sceneTitle51());
  ctx.resume().catch(()=>{if(ctx===soundscape){stopMusic();flash('Som ambiente indisponível.')}})
 }catch{stopMusic();flash('Som ambiente indisponível neste navegador.')}
}
$('fmusic').onclick=()=>soundscape?stopMusic():startMusic();
window.addEventListener('pagehide',()=>{nowReading();pauseAll();stopMusic()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){nowReading();storeAudio()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelSample();nowReading();if(running)storeAudio();stopMusic()}});
$('fset').onclick=()=>{
 pauseAll();pane('Ajustes de leitura');
 function row(name,key,items){
  opts.append(mk('h3','',name));const line=mk('div','optline');opts.append(line);
  for(const [value,label] of items){
   const el=btn(label,()=>{const s=saved[bookId];prefs[key]=value;prefsApply();if(s&&markers[s.shown])restore55(s);for(const b of line.children)b.setAttribute('aria-pressed',b===el)},'opt');
   el.setAttribute('aria-pressed',value===prefs[key]);line.append(el)
  }
 }
 row('Papel','theme',[['musgo','Noite'],['areia','Sépia'],['claro','Claro']]);
 row('Fonte','family',[['Gar','Garamond'],['Georgia','Georgia'],['Inter','Inter']]);
 row('Tamanho','font',[16,19,22,25,28,32].map(n=>[n,n]));
 row('Entrelinhas','line',[[1.35,'Justa'],[1.6,'Normal'],[1.95,'Ampla']]);
 const vol=mk('input');vol.type='range';vol.value=prefs.vol;vol.setAttribute('aria-label','Volume da trilha');vol.oninput=()=>{prefs.vol=+vol.value;if(soundscape)master.gain.value=prefs.vol/100;set('prefs',prefs)};
 opts.append(mk('h3','','Volume da trilha'),vol,btn('Levar meu progresso',transferMenu,'outline'),btn('Ver página no PDF original',()=>{drawer.close();reader.close();toPDF(page)},'outline'));
};

const citations={"vath": ["Rhazkar", 23, "O vento tocava Vath de um modo que nunca tocara seus companheiros. Ele sentia suas mudanças no rosto, na roupa, no intervalo entre os dedos. Quando puxava a própria Nythra, era esse movimento que respondia. Não vinha calor. Nenhuma chama."], "guildor": ["Rhazkar", 17, "Os cabelos brancos estavam presos na nuca, deixando à mostra as orelhas pontudas e uma cicatriz antiga perto da têmpora. Havia gelo nas juntas de sua armadura."], "coliseu": ["Rhazkar", 40, "O coliseu cheirava a pedra aquecida, couro e areia velha."], "candeia": ["Zerakhan", 34, "Nos olhos lilases de Zerakhan, a marca era fácil de ver, ao menos quando o cabelo liso, comprido o bastante para ele prender atrás das orelhas pontudas, não caía sobre o rosto."], "arvore": ["Gaia", 6, "A pele carregava o tom claro da madeira recém-exposta."], "bosque": ["Korvus", 29, "Os olhos dourados continuavam os mesmos. Nara dizia que, mesmo assim, reconhecia primeiro o jeito como ele esperava do lado de fora."], "rhazkar": ["Rhazkar", 92, "A luz atravessava as membranas em tons de cobre escuro, enquanto as escamas do corpo refletiam um vermelho profundo."], "caldris": ["Aelar e Vorath", 29, "Tinha seis anos. O colarinho parecia apertado. Sob o tecido escuro, a pele do rosto era muito clara, quase sem a cor que a viagem deveria ter trazido."], "asterion": ["Aelar e Vorath", 76, "O arquimago abriu o caderno que mantinham para acompanhar o garoto."], "saelwen": ["Aelar e Vorath", 164, "Levava o arco da mãe desde que saíra para conferir o vale."]};
const bios={
 vath:'O vento levanta os cabelos brancos de Vath. Esse elfo de fogo sente o ar mudar até entre os dedos. É o vento que responde quando ele chama a Nythra.',
 guildor:'Guildor Noctis, o irmão mais velho de Vath, é um elfo de gelo de ombros largos e cabelos brancos presos na nuca. No capítulo “O Escudo Glacial”, ele entra no coliseu com o escudo preso ao braço esquerdo.',
 arvore:'Pequenos ramos nascem entre os cabelos de Gaia. Quando ela abre os olhos, sente a floresta inteira respirar.',
 bosque:'O dragão negro de olhos dourados escuta as almas que permanecem entre os vivos. No Bosque, cada despedida tem um nome.',
 asterion:'Arquimago de Asterion, Aelar acompanha o jovem Aslan. O caderno aberto guarda anos de observações sobre o menino.',
 caldris:'Aos seis anos, o filho do rei de Caldris chega a Asterion. Antes de cumprimentar o rei, Aslan quer saber como uma passarela se sustenta no ar.',
 saelwen:'Na passagem do vale, Lioren leva consigo o arco de sua mãe, Saelwen. Do outro lado, famílias procuram abrigo.',
 candeia:'Aos dezesseis anos, Zerakhan traz nos olhos lilases a marca dos Morthis. Entre o rio e o Bosque, aprende o peso de uma despedida.',
 rhazkar:'Quando Rhazkar passa sobre o vale, suas asas tingem de cobre a luz do dia. Cicatrizes antigas cortam as escamas junto ao ombro.',
 coliseu:'Na arena, Vath ergue a voz diante das arquibancadas. É ali que os irmãos Noctis desafiam o rei.'
};
const profilePlaces={...Object.fromEntries(regionList.map(r=>[Terras.defs[r.key][0],r.key])),Guildor:'coliseu',Vath:'coliseu'};
const archive=[
 ['Gaia','Guardião','gaia',0,'Guardiã da vida. Onde Gaia passa, a relva se ergue e as sementes encontram o caminho para a luz.'],
 ['Korvus','Guardião','korvus',0,'O dragão negro ouve as almas que permanecem entre os vivos. A primeira coisa que encontra ao abrir os olhos é um homem que não consegue parar de andar.'],
 ['Rhazkar','Guardião','rhazkar',0,'Um dragão vermelho observa as terras sob a montanha. Na vida dos irmãos Noctis, sua presença pesa mesmo à distância.'],
 ['Zerakhan','Personagem','zerakhan',11,'Um jovem Morthis, criado entre as raízes do Bosque do Adeus e a responsabilidade de velar pelos mortos.'],
 ['Aelar','Personagem','aelar',0,'Arquimago e professor em Asterion. Na intimidade do gabinete, reconhece os passos da filha pelo ruído de uma porta.'],
 ['Irmãos Noctis','Personagem','rhazkar',0,'Guildor e Vath vivem sob as ordens de um rei. Cada um tem um lugar na defesa do reino.'],
 ['Guildor','Personagem','rhazkar',entryAt('rhazkar',40),bios.guildor],
 ['Vath','Personagem','rhazkar',entryAt('rhazkar',23),bios.vath],
 ['Aslan','Personagem','aelar',entryAt('aelar',29),bios.caldris],
 ['Lioren','Personagem','aelar',entryAt('aelar',164),bios.saelwen],
 ['Nara','Personagem','korvus',2,'Uma mulher da família da balsa. É com ela que Korvus aprende a diferença entre uma porta aberta e um convite.'],
 ['Morthis','Povo','zerakhan',1,'Os guardiões do Bosque do Adeus. Antes de receberem esse nome, na margem do rio eram conhecidos como a família da balsa.'],
 ['Elfos','Povo','gaia',4,'Perto da Grande Árvore, uma comunidade aprende a viver entre as raízes. É ali que Gaia conhece o menino Selanar.'],
 ['Nythra','Magia','gaia',0,'Presente no vento, na água e nos seres vivos, a Nythra percorre Myrath desde antes das primeiras fronteiras. Cada uso de magia tem um custo.'],
 ['Os deuses','Divindade','gaia',4,'Em Myrath, os deuses concedem bênçãos e firmam pactos. Entre os elfos, Selanar se pergunta como seria ouvir a voz de um deus.'],
 ['A Grande Guerra','História','gaia',6,'Aves que mudam de rota, lobos em fuga e cinzas trazidas pelos rios. Para Gaia, a guerra começa com esses sinais.'],
 ...regionList.map(r=>{const [id,p]=places[r.key][0];return [r.name,'Lugar',id,entryAt(id,p),clean[r.key]||r.desc,r.key]})
];
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const known=(id,j)=>seen[id+'/'+j];
function fragment(id,j){
 const passage=libraryText[id][j][1].find(a=>a[1].length>26)?.[1];
 if(!passage)return 'O rio separa a Comporta, a oeste, de Candeia, a leste.';
 const first=passage.match(/^.{18,180}?[.!?](?:\s|$)/u)?.[0];
 return '“'+(first?.trim()||(passage.length>155?passage.slice(0,149).replace(/\s+\S*$/,'')+'…':passage))+'”'
}
function memory(id,j){
 const el=mk('div','memory');
 const yes=known(id,j);
 el.append(mk('div','eyeline',yes?'Trecho descoberto':'Memória por descobrir'),mk('p','',yes?(libraryText[id]?fragment(id,j):'Carregando trecho…'):'Abra “'+myToc[id][j][1]+'” em '+allTitles[id]+' para revelar este trecho.'));
 if(yes&&!libraryText[id]){
   const quote=el.querySelector('p');
   fetchBook(id).then(()=>{quote.textContent=fragment(id,j)},()=>{quote.textContent='Não foi possível carregar o trecho.'})
 }
 return el
}
function enrich(key){
 $('memories')?.remove();
 const box=mk('div');box.id='memories';
 const links=places[key];let unlocks=0;
 for(const [id,p] of links){
  const j=entryAt(id,p);
  if(known(id,j)){unlocks++;box.append(memory(id,j))}
 }
 if(!unlocks){const [id,p]=links[0];box.append(memory(id,entryAt(id,p)))}
 $('region-stories').after(box);
 $('region-desc').textContent=clean[key]||regionList.find(r=>r.key===key).desc;
 if(key==='candeia')$('region-tag').textContent='À beira do rio';
}
let topic='Todos',chosen;
function openProfile(name){
 const entry=archive.find(e=>e[0]===name);
 if(!entry)return;
 chosen=entry;window.openLex();
 if(innerWidth<740)$('lpage').scrollIntoView({block:'start'})
}
function lexArticle(entry){
 chosen=entry;const [name,type,id,j,desc,key]=entry;
 const target=$('lpage');target.replaceChildren();
 const pic=mk('div',id==='gaia'?'portrait gaia54':'portrait');pic.style.backgroundImage='linear-gradient(0deg,#0d1919,transparent 70%),url('+bookArts[id]+')';
 const sheet=mk('div','lsheet');sheet.append(mk('div','eyeline',type),mk('h2','',name),mk('p','',desc));
 const linked=profilePlaces[name],ref=name==='Vath'?'vath':name==='Guildor'?'guildor':linked;
 if(ref&&citations[ref]){
  const [source,pg,quote]=citations[ref],details=mk('details','bookExcerpt');
  details.append(mk('summary','','Ler trecho · '+source+' · p. '+pg),mk('blockquote','','“'+quote+'”'));
  sheet.append(details)
 }
 sheet.append(memory(id,j));
 const action=btn('Ler em '+allTitles[id],()=>{lex.close();window.enterStory(id,myToc[id][j][2])},'choose');
 sheet.append(action);
 const model=key||linked;
 if(model)sheet.append(btn(key?'Explorar lugar em 3D':'Explorar '+regionList.find(r=>r.key===model).name+' em 3D',()=>{lex.close();window.toAtlas(model,1)},'outline'));
 if(model)sheet.append(btn('Ver no globo',()=>{lex.close();window.toAtlas(model,0)},'outline'));
 target.append(pic,sheet);
 for(const el of $('lentries').children)el.setAttribute('aria-pressed',el.dataset.name===name);
}
function browse(){
 const term=norm($('look').value.trim());
 const entries=archive.filter(a=>(topic==='Todos'||a[1]===topic)&&norm(a[0]+' '+a[4]).includes(term));
 $('lentries').replaceChildren();
 for(const entry of entries){const b=btn(entry[0],()=>{lexArticle(entry);if(innerWidth<740)$('lpage').scrollIntoView({block:'start'})});b.dataset.name=entry[0];b.append(mk('small','',known(entry[2],entry[3])?'✦':entry[1]));$('lentries').append(b)}
 if(entries.length)lexArticle(entries.includes(chosen)?chosen:entries[0]);else $('lpage').replaceChildren(mk('p','lsheet','Nenhuma entrada encontrada.'))
}
for(const cat of new Set(['Todos',...archive.map(e=>e[1])])){
 const b=btn(cat,()=>{topic=cat;for(const k of $('topics').children)k.setAttribute('aria-pressed',k===b);browse()});b.setAttribute('aria-pressed',topic===cat);$('topics').append(b)
}
$('look').oninput=browse;
window.openLex=()=>{lex.showModal();$('look').value='';$('topics').firstChild.click();lex.scrollTop=0;$('lentries').scrollTop=0};
for(const dialog of [drawer,lex,$('oath')])dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
const seal=$('seal');
seal.innerHTML=svg('rune');q('#oath div').innerHTML=svg('rune');
let hold,opened=false,hint;
function reveal(){opened=true;clearTimeout(hold);$('oath').showModal();seal.classList.remove('holding')}
function resetHold(){clearTimeout(hold);seal.classList.remove('holding')}
seal.onpointerdown=e=>{opened=false;seal.setPointerCapture(e.pointerId);seal.classList.add('holding');hold=setTimeout(reveal,850)};
seal.onpointerup=seal.onpointercancel=resetHold;
seal.oncontextmenu=e=>e.preventDefault();
seal.onclick=e=>{if(!e.detail)return reveal();if(opened)return;clearTimeout(hint);$('clue').textContent='Mantenha o selo pressionado';hint=setTimeout(()=>$('clue').textContent='Selo dos Morthis',2600)};
const totals={gaia:70,korvus:102,zerakhan:300,aelar:244,rhazkar:128};
const paths48={
 gaia:['Vida e despedida','Gaia pode devolver o fôlego a um pássaro. Como se despedir de um amigo?',7,'#9be3b7'],
 korvus:['Mistério e memória','Um morto insiste em caminhar contra uma árvore. Só um dragão recém-nascido o vê.',6,'#93ccf8'],
 zerakhan:['Magia e responsabilidade','Aos dezesseis anos, Zerakhan herda o dever de acompanhar os mortos.',7,'#d0b2ff'],
 aelar:['Família e guerra','Aelar protege as muralhas de Asterion. Dentro de casa, a filha espera pelo pai.',11,'#eac691'],
 rhazkar:['Lealdade e rebeldia','Dois irmãos servem ao mesmo rei. Até onde vai a lealdade de um ao outro?',9,'#f69c73']
};
window.myrathQuotes={
 gaia:'“Não tente salvar o mundo de todas as despedidas.”',
 korvus:'“Eu só queria que minha mãe partisse em paz.”',
 zerakhan:'“Nenhum corpo será abandonado. Nenhuma alma partirá sozinha.”',
 aelar:'“Se está tentando entrar escondida, precisamos conversar com a porta. Ela contou tudo.”',
 rhazkar:'“Você manda soldados que desobedecem lutar no coliseu. Eu desobedeci. Vamos até lá!”'
};
const icon48=(name,tag='i')=>{const el=mk(tag);el.innerHTML=svg(name);el.setAttribute('aria-hidden','true');return el};
const firstPage48=id=>id==='zerakhan'?5:myToc[id][0][2];
function openGuide(){
 pane('Por onde começar?');
 opts.classList.add('storyGuide');
 opts.append(mk('p','guideIntro','A ordem é livre. Escolha uma história para ler ou retomar.'));
 for(const [id,[theme,hook,mins,tone]] of Object.entries(paths48)){
  const mark=saved[id]?.p;
  const subtitle=mark&&!window.finished55(id,mark,totals[id])?'Retomar na p. '+mark:'Início · cerca de '+mins+' min';
  const line=btn('',()=>{drawer.close();window.enterStory(id,window.finished55(id,mark,totals[id])?firstPage48(id):0)},'pickStory');
  const img=mk('img');img.src=bookCovers[id];img.alt='';img.decoding='async';
  line.style.setProperty('--tint',tone);
  const copy=mk('div');
  copy.append(mk('small','',theme),mk('strong','',allTitles[id]),mk('span','',hook),mk('em','',subtitle));
  line.append(img,copy,icon48('right'));opts.append(line)
 }
}
window.storyGuide=openGuide;
const spoken=get('spoken',{});
let migratedSpeech=false;
for(const [id,mark] of Object.entries(sounds)){
 if(mark?.kind==='tts'){if((spoken[id]?.time||0)<mark.time)spoken[id]=mark;delete sounds[id];migratedSpeech=true}
}
if(migratedSpeech&&persistent){set('spoken',spoken);if(persistent)set('audio',sounds)}
const lastKey=obj=>Object.keys(obj).filter(k=>Object.hasOwn(totals,k)&&obj[k]).sort((a,b)=>obj[b].time-obj[a].time)[0];
function refreshResume(){
 updateDiscovered();
 const root=$('resume');if(!root)return;
 root.replaceChildren();
 function chip(id,mode){
  const file=mode==='listen',voice=mode==='speech',audio=file||voice;
  const pos=(file?sounds:voice?spoken:saved)[id],num=voice?pos.pg:pos.p;
  const ch=myToc[id][pos.idx??entryAt(id,num||1)];
  const progress=file?pos.t/(pos.dur||1):num/totals[id];
  const label=file?'Retomar audiolivro':voice?'Retomar narração':'Continuar leitura';
  const txt=file?timecode(pos.t)+' de '+timecode(pos.dur):'Pág. '+num+' · '+(ch?.[1]||'');
  const el=btn('',()=>window.enterStory(id,0,mode),'resumeBtn');
  el.dataset.mode=mode;el.style.setProperty('--journey',Math.max(0,Math.min(audio?100:99,progress*100))+'%');
  const img=mk('img');img.src=bookCovers[id];img.alt='';
  const copy=mk('span');copy.append(mk('small','',label),mk('b','',allTitles[id]),mk('em','',txt));
  el.append(img,copy,icon48(audio?'headset':'book'));root.append(el)
 }
 const book=unfinished55(),file=lastKey(sounds),voice=lastKey(spoken);
 const recent=voice&&(!file||spoken[voice].time>sounds[file].time);
 if(book)chip(book,'read');
 if(!minimized5){
  if(recent)chip(voice,'speech');
  else if(file&&(!sounds[file].dur||sounds[file].t<sounds[file].dur))chip(file,'listen')
 }
}
function placeCount(key){
 return places[key].filter(([id,p])=>known(id,entryAt(id,p))).length
}
function updateDiscovered(){
 const counter=$('discoveries');if(!counter)return;
 const unlocked=Object.keys(places).filter(k=>placeCount(k)).length;
 counter.textContent=unlocked?unlocked+' de '+Object.keys(places).length+' lugares descobertos na leitura':'Leia os capítulos para revelar memórias de cada lugar.';
 for(const card of rail.querySelectorAll('[data-place]')){
  const k=card.dataset.place,got=placeCount(k);
  card.classList.toggle('charted',got>0);
  card.setAttribute('aria-description',got?got+' de '+places[k].length+' memórias descobertas':'Memórias por descobrir')
 }
}
function setPlaceProgress(key){
 const discovered=placeCount(key),all=places[key].length;
 $('storyLabel').textContent='Leituras da região';
 for(const [j,button] of [...$('region-stories').children].entries()){
  const [id,p]=places[key][j];
  if(known(id,entryAt(id,p))){
    button.classList.add('alreadyRead');button.setAttribute('aria-description','Memória descoberta')
  }
 }
 const flag=mk('div','placeDiscoveries');flag.append(icon48('rune'),mk('span','',discovered+' de '+all+(all===1?' memória descoberta':' memórias descobertas')));
 $('memories').prepend(flag)
}
function linkPlace(piece,id,start){
 const linked=Object.keys(places).find(key=>places[key].some(([b,p])=>b===id&&p===start));
 if(!linked)return;
 const name=regionList.find(r=>r.key===linked).name;
 const button=btn('',()=>{
  nowReading();pauseAll();window.toAtlas(linked,1)
 },'visitPlace');
 button.append(icon48('compass'),mk('span','',name),icon48('right'));
 button.setAttribute('aria-label','Explorar '+name+' no Atlas');
 const rule=piece.querySelector('.fleck');rule.replaceChildren(button)
}
function progress48(){
 const bar55=$('rangebar');
 bar55.setAttribute('aria-valuemax',current.pages);bar55.setAttribute('aria-valuenow',page);
 const area=$('position'),max=scrollbox.scrollHeight-scrollbox.clientHeight;
 const portion=max>0?Math.max(0,Math.min(1,scrollbox.scrollTop/max)):1;
 const minutes=chapterTime(bookId,idx);
 const eta=!minutes?'Mapa':portion>.986?'Fim do capítulo':Math.max(1,Math.ceil(minutes*(1-portion)))+' min restantes';
 area.dataset.eta=eta==='1 min restantes'?'1 min restante':eta;
 area.title=area.dataset.eta+' · Ir para página';
 area.setAttribute('aria-label','Página '+page+' de '+current.pages+' · '+area.title);
 $('findex').setAttribute('aria-label','Sumário e busca · '+myToc[bookId][idx][1]);
 $('findex').title='Sumário e busca no livro';
 $('ftitle').textContent=myToc[bookId][idx][1];
 $('rangebar').setAttribute('aria-label','Página '+page+' de '+current.pages)
}

/* A transferência inclui posições e escolhas do leitor. O conteúdo dos livros fica fora do arquivo. */
function normalize48(raw){
 const check=ok=>{if(!ok)throw Error('Formato inválido')};
 const obj=x=>x&&typeof x==='object'&&!Array.isArray(x),int=(v,m,n)=>Number.isInteger(v)&&v>=m&&v<=n;
 const index=(key,n)=>int(n,0,myToc[key].length-1);
 const time=t=>int(t,0,Date.now()+86400000);
 const clean={reading:{},audio:{},spoken:{},notes:{},seen:{},lista:[]};
 check(obj(raw)&&raw.app==='Myrath'&&raw.format===1&&Array.isArray(raw.lista));
 for(const k of ['reading','audio','spoken','notes','seen'])check(obj(raw[k]));
 function position(k,v){
  check(obj(v)&&int(v.p,1,totals[k])&&time(v.time));
  const j=entryAt(k,v.p),data={idx:j,p:v.p,time:v.time};
  if(int(v.shown,0,50000)&&Number.isFinite(v.ratio)&&((v.ratio>=-1&&v.ratio<=1)||v.ratio===-2)){
   Object.assign(data,{shown:v.shown,ratio:v.ratio,end:v.end===true});
   if([v.at,v.shift,v.width,v.height].every(n=>Number.isFinite(n)&&Math.abs(n)<10000000)&&v.at>=0&&v.height>0&&v.width>0)
    Object.assign(data,{at:v.at,shift:v.shift,width:v.width,height:v.height})
  }
  return data
 }
 for(const id of Object.keys(totals)){
  if(raw.lista.includes(id))clean.lista.push(id);
  const page=raw.reading[id],a=raw.audio[id],v=raw.spoken[id];
  if(page)clean.reading[id]=position(id,page);
  if(a){
   check(obj(a)&&a.kind==='file'&&time(a.time)&&typeof a.name==='string'&&a.name.length<=450&&int(a.size,0,Number.MAX_SAFE_INTEGER)&&Number.isFinite(a.t)&&Number.isFinite(a.dur)&&a.t>=0&&a.dur>0&&a.t<=a.dur+.2);
   clean.audio[id]={kind:'file',name:a.name,size:a.size,t:a.t,dur:a.dur,time:a.time}
  }
  if(v){
   check(obj(v)&&v.kind==='tts'&&index(id,v.idx)&&int(v.unit,0,200000)&&int(v.char,0,200)&&int(v.pg,1,totals[id])&&time(v.time));
   clean.spoken[id]={kind:'tts',idx:v.idx,unit:v.unit,char:v.char,pg:v.pg,time:v.time}
  }
  for(let j=0;j<myToc[id].length;j++)if(raw.seen[id+'/'+j]===true)clean.seen[id+'/'+j]=true;
  const journal=raw.notes[id]||{};check(obj(journal));
  for(const [n,record] of Object.entries(journal)){
   check(int(+n,1,totals[id])&&String(+n)===n&&obj(record)&&typeof record.note==='string'&&record.note.length<=5000);
   const item={note:record.note};if(record.pos?.p)item.pos=position(id,record.pos);
   (clean.notes[id]??={})[n]=item
  }
 }
 return clean
}
function transferSnapshot(includeNotes){
 let lista=[];try{lista=JSON.parse(localStorage.getItem('myrath:lista')||'[]')}catch{}
 const raw={app:'Myrath',format:1,lista,reading:saved,audio:sounds,spoken,notes:includeNotes?notes:{},seen};
 return {app:raw.app,format:1,created:new Date().toISOString(),...normalize48(raw)}
}
function merge48(local,foreign){
 const out=JSON.parse(JSON.stringify(local));
 let changes=0;
 for(const bucket of ['reading','audio','spoken']){
  for(const [k,v] of Object.entries(foreign[bucket])){
   if(!out[bucket][k]||out[bucket][k].time<v.time){out[bucket][k]=v;changes++}
  }
 }
 for(const [id,records] of Object.entries(foreign.notes)){
  const current=out.notes[id]??={};
  for(const [p,v] of Object.entries(records)){
   if(!current[p]||(!current[p].note&&v.note)){current[p]=v;changes++}
  }
 }
 for(const v of foreign.lista)if(!out.lista.includes(v)){out.lista.push(v);changes++}
 for(const k of Object.keys(foreign.seen))if(!out.seen[k]){out.seen[k]=true;changes++}
 return {out,changes}
}
function acceptProgress(data){
 const snapshot=transferSnapshot(true);
 const {out,changes}=merge48(snapshot,data);if(!changes)return;
 const legacy=JSON.parse(localStorage.getItem('myrath:paginas')||'{}');
 const list=JSON.parse(localStorage.getItem('myrath:lista')||'[]');
 for(const [id,record] of Object.entries(out.reading))legacy[id]=record.p;
 const combined=[...new Set([...list,...out.lista])];
 const writes=[['myrath:lista',combined],['myrath:paginas',legacy],...['reading','audio','spoken','notes','seen'].map(key=>['myrath:3:'+key,out[key]])];
 const rollback=[];
 try{
  for(const [k,v] of writes){const prior=localStorage.getItem(k);localStorage.setItem(k,JSON.stringify(v));rollback.push([k,prior])}
 }catch(e){
  for(const [k,v] of rollback.reverse())if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);
  throw e
 }
 for(const [map,k] of [[saved,'reading'],[sounds,'audio'],[spoken,'spoken'],[notes,'notes'],[seen,'seen']])Object.assign(map,out[k]);
 window.syncUI48?.(combined,legacy);refreshResume();mobile5.pin?.(mobile5.latest())
}
function transferMenu(){
 if(minimized5){pauseAll();release5()}
 if(reader.open){nowReading();pauseAll()}
 pane('Levar meu progresso');
 const msg=mk('p','notice');msg.setAttribute('role','status');msg.hidden=true;
 const say=text=>{msg.hidden=false;msg.textContent=text};
 const choice=mk('label','noteOpt'),box=mk('input');box.type='checkbox';choice.append(box,mk('span','','Incluir marcadores e anotações pessoais'));
 const download=btn('Exportar progresso',()=>{
  try{
   const data=JSON.stringify(transferSnapshot(box.checked));
   const url=URL.createObjectURL(new Blob([data],{type:'application/json'})),link=mk('a');
   link.download='Myrath-progresso-'+new Date().toISOString().slice(0,10)+'.json';link.href=url;link.hidden=true;opts.append(link);
   link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
   say('Abra este menu no outro aparelho e importe o arquivo salvo.')
  }catch{say('Não foi possível preparar a cópia. Verifique se o navegador pode armazenar dados.')}
 },'choose');
 const file=mk('input');file.type='file';file.accept='.json,application/json';file.hidden=true;
 const preview=mk('div','reviewImport');
 const load=btn('Importar progresso',()=>file.click(),'outline');
 file.onchange=async()=>{
  const f=file.files[0];if(!f)return;file.value='';preview.replaceChildren();msg.hidden=true;
  if(f.size>24000000)return say('Este arquivo é grande demais para uma cópia de progresso.');
  try{
   const data=normalize48(JSON.parse(await f.text()));
   if(!preview.isConnected)return;
   const {changes}=merge48(transferSnapshot(true),data);
   if(!changes)return say('Tudo em dia. Este arquivo não tem progresso novo para importar.');
   const rows=Object.entries(data.reading).map(([k,v])=>allTitles[k]+' · pág. '+v.p);
   const qty=Object.values(data.notes).reduce((n,v)=>n+Object.keys(v).length,0);
   const soundQty=Object.keys(data.audio).length+Object.keys(data.spoken).length;
   const counts=qty+(qty===1?' registro':' registros')+' no caderno · '+soundQty+(soundQty===1?' posição':' posições')+' de áudio · '+data.lista.length+' na lista';
   preview.append(mk('h3','','Conferir cópia'),mk('p','',rows.join('\n')),mk('p','',counts),
    mk('p','','As posições mais recentes prevalecem. Sua lista e as descobertas serão unidas. Se houver duas notas na mesma página, ficará a deste aparelho.'));
   const apply=btn('Aplicar progresso',()=>{
    try{acceptProgress(data);preview.replaceChildren();say('Progresso importado. A estante já está atualizada.')}
    catch{say('Falha ao gravar. Confira o espaço ou as permissões de armazenamento.')}
   },'choose');
   preview.append(apply,btn('Cancelar',()=>preview.replaceChildren(),'outline'));apply.focus({preventScroll:true});preview.scrollIntoView({block:'nearest'})
  }catch{say('Arquivo inválido. Escolha o JSON exportado pelo menu de progresso de Myrath.')}
 };
 opts.append(mk('p','transferIntro','Salve sua leitura dos cinco livros de Myrath, sua lista, as descobertas e os pontos de áudio em um arquivo.'),
 choice,download,file);
 if(reader.open)opts.append(btn('Voltar aos ajustes',()=>$('fset').click(),'outline'),mk('p','','Para importar, volte à biblioteca e abra o menu de progresso.'));
 else opts.append(load);
 opts.append(msg,preview,mk('p','muted48','A transferência é manual. Livros e gravações ficam neste aparelho. Para retomar o áudio no outro, selecione o mesmo arquivo lá.'));
}
window.myTransfer=transferMenu;

window.refreshResume=refreshResume;
window.into=svg;
/* A mesma cena pode ser aberta pelo atlas, pela busca e pela enciclopédia. */
window.toAtlas=(key,mode=1)=>{
 const place=places[key]?key:land[key]||'arvore';
 if(!worldDialog.open){
   readPage=window.enterStory;worldDialog.showModal();if(!showPlace)showPlace=createWorld()
 }
 worldDialog.scrollTop=0;showPlace(place,mode)
};
window.exploreMatches=value=>{
 const term=norm(value.trim());if(!term)return [];
 const out=[],others=[],chapters=[];
 for(const d of regionList){
  const [name]=Terras.defs[d.key];
  if(norm(d.name+' '+d.title+(d.key==='saelwen'?' Saelwen':'')).includes(term))out.push({title:d.name,category:'Lugar 3D · '+name,go:()=>window.toAtlas(d.key,1)})
 }
 for(let entry of archive){
  if(entry[5]||!norm(entry[0]).includes(term))continue;
  others.push({title:entry[0],category:'Enciclopédia · '+entry[1],go:()=>openProfile(entry[0])})
 }
 for(const id in myToc)for(const [num,name,pg] of myToc[id]){
  if(!norm(name).includes(term))continue;
  chapters.push({title:name,category:allTitles[id]+' · '+(num?num+' · ':'')+'p. '+pg,go:()=>window.enterStory(id,pg)})
 }
 return [...out,...others,...chapters]
};

// O índice também atende o PDF. A busca de trechos só aparece com o texto carregado.
const tocInput=$('tocFilter'),entries55=$('entries'),found55=$('found55'),hits55=$('hits55');
const modes55=$('modes55'),chapterMode55=$('modeCh55'),textMode55=$('modeText55');
let tocId55='',jump55=null,text55=false,delay55,passages55=null,scope55='',lastQuery55='',origin55=null;
window.finished55=(id,p,total)=>p===total&&!(saved[id]?.p===total&&saved[id]?.end===false);
const unfinished55=()=>Object.keys(saved).filter(id=>Object.hasOwn(totals,id)&&saved[id]?.p>0&&!window.finished55(id,saved[id].p,totals[id])).sort((a,b)=>saved[b].time-saved[a].time)[0]||'';
window.section55=(id,p)=>{
 const list=myToc[id],ch=list[entryAt(id,p||1)];
 return p?(p<list[0][2]?'Capa':ch[1]):'Ver capítulos e escolher onde começar'
};
function pageJump55(page){
 tocDialog.close();jump55(page)
}
function clearFound55(){
 window.CSS?.highlights?.delete('result55');
 q('.located55',leaf)?.classList.remove('located55')
}
function return55(){
 const pos=origin55;
 origin55=null;$('return55').hidden=true;
 if(pos&&reader.open&&bookId===pos.id){
  goAt(pos.idx,pos.p,pos);flash('De volta à sua leitura')
 }
}
$('return55').onclick=return55;
function preview55(rec,start,n){
 if(!reader.open||bookId!==tocId55)return;
 nowReading();
 if(!origin55)origin55={...saved[bookId],id:bookId};
 tocDialog.close();goAt(rec.ch);
 const node=markers[rec.row];
 if(!node)return;
 const back=$('return55');
 back.textContent='Voltar à pág. '+origin55.p;back.hidden=false;
 let rect=node.getBoundingClientRect();
 if(window.CSS?.highlights&&window.Highlight&&node.firstChild?.nodeType===3&&start+n<=node.firstChild.length){
  const r=new Range();r.setStart(node.firstChild,start);r.setEnd(node.firstChild,start+n);
  CSS.highlights.set('result55',new Highlight(r));rect=r.getBoundingClientRect()
 }else node.classList.add('located55');
 scrollbox.scrollTop+=rect.top-scrollbox.getBoundingClientRect().top-scrollbox.clientHeight*.23;
 nowReading()
}
reader.addEventListener('close',()=>{origin55=null;$('return55').hidden=true;clearFound55()});
function search55(){
 clearTimeout(delay55);
 const term=norm(tocInput.value.trim()),d=$('tocEmpty');
 d.hidden=true;found55.replaceChildren();hits55.textContent='';
 entries55.hidden=text55;tocDialog.scrollTop=0;
 if(!text55){
  const numeric=/^(?:p(?:ag)?\.?\s*)?(\d+)$/.exec(term);
  if(numeric){
   const p=+numeric[1];entries55.hidden=true;
   if(p<1||p>totals[tocId55]){hits55.textContent='Escolha uma página de 1 a '+totals[tocId55]+'.';return}
   const target=item('Ir para',window.section55(tocId55,p),p,()=>pageJump55(p));
   found55.append(target);return
  }
  let count=0;
  for(const el of entries55.children){el.hidden=!norm(el.textContent).includes(term);if(!el.hidden)count++}
  d.hidden=count!==0;return
 }
 lastQuery55=tocInput.value;
 if(term.length<2){hits55.textContent='Digite pelo menos duas letras para buscar em '+allTitles[tocId55]+'.';return}
 if(!passages55||scope55!==tocId55){
  scope55=tocId55;passages55=[];
  libraryText[tocId55].forEach(([,paras],ch)=>paras.forEach(([p,str],row)=>passages55.push({ch,row,p,str,key:norm(str)})))
 }
 const list=[];
 for(const rec of passages55){const start=rec.key.indexOf(term);if(start>=0)list.push({rec,start})}
 hits55.textContent=list.length?list.length+(list.length===1?' trecho encontrado':' trechos encontrados'):'Nenhum trecho encontrado. Tente outra palavra.';
 let cur=0;
 function more(){
  const frag=document.createDocumentFragment(),until=Math.min(list.length,cur+20);
  const old=found55.children.length;
  for(;cur<until;cur++){
   const {rec,start}=list[cur],str=rec.str,from=Math.max(0,start-46),end=start+term.length,to=Math.min(str.length,end+68);
   const result=btn('',()=>preview55(rec,start,term.length),'excerpt55');
   result.append(mk('small','',myToc[tocId55][rec.ch][1]+' · p. '+rec.p));
   const excerpt=mk('span');
   excerpt.append((from?'…':'')+str.slice(from,start),mk('mark','',str.slice(start,end)),str.slice(end,to)+(to<str.length?'…':''));
   result.append(excerpt);frag.append(result)
  }
  if(cur<list.length){const next=btn('Mostrar mais trechos',()=>{next.remove();more()},'more55');frag.append(next)}
  found55.append(frag);if(old)found55.children[old]?.focus({preventScroll:true})
 }
 more()
}
function indexMode55(text,focus){
 text55=text;
 chapterMode55.setAttribute('aria-pressed',String(!text));textMode55.setAttribute('aria-pressed',String(text));
 tocInput.value=text?lastQuery55:'';
 tocInput.placeholder=text?'Palavra ou frase':'Capítulo ou número da página';
 tocInput.setAttribute('aria-label',text?'Buscar no texto do livro':'Buscar capítulo ou página');
 search55();if(focus)tocInput.focus({preventScroll:true})
}
function prepareIndex55(id,p,go){
 jump55=go;tocId55=id;
 if(scope55!==id){lastQuery55='';passages55=null}
 modes55.hidden=!(reader.open&&id===bookId&&libraryText[id]);
 $('caption55').textContent=allTitles[id];
 indexMode55(false,false)
}
chapterMode55.onclick=()=>indexMode55(false,true);textMode55.onclick=()=>indexMode55(true,true);
tocInput.oninput=()=>{clearTimeout(delay55);if(text55)delay55=setTimeout(search55,140);else search55()};
tocInput.onkeydown=e=>{
 if(e.key==='Enter'&&!e.isComposing){
  e.preventDefault();search55();(found55.querySelector('button')||(!entries55.hidden&&entries55.querySelector('button:not([hidden])')))?.click()
 }
};
tocDialog.addEventListener('close',()=>clearTimeout(delay55));
reader.addEventListener('keydown',e=>{
 if((e.key==='f'&&(e.ctrlKey||e.metaKey))||e.key==='/'){
  e.preventDefault();$('findex').click();textMode55.click()
 }
});
// Evita perder a última frase ao girar o aparelho ou redimensionar a janela.
let lastWidth55=0;
new ResizeObserver(()=>{
 if(!reader.open){lastWidth55=0;return}
 const width=scrollbox.clientWidth;
 if(width&&lastWidth55&&width!==lastWidth55&&markers[shown]){
  const pos=saved[bookId];if(pos?.end)scrollbox.scrollTop=scrollbox.scrollHeight;
  else if(ratio===-2)scrollbox.scrollTop=0;
  else if(pos)restore55(pos)
 }
 lastWidth55=width
}).observe(scrollbox);

const gallery=$('relics'),rail=$('miniatures');
let readyGallery=false;
function loadGallery(){
 if(readyGallery)return;
 readyGallery=true;
 for(const key of ['asterion','arvore','candeia','bosque','rhazkar','saelwen','caldris','coliseu']){
  const name=regionList.find(r=>r.key===key).name,element=btn('',()=>window.toAtlas(key,1),'mini');
  element.dataset.place=key;
  element.setAttribute('aria-label','Explorar '+name+' em 3D');
  element.style.setProperty('--tint','#'+Terras.defs[key][1].toString(16).padStart(6,'0'));
  const image=document.createElement('canvas');
  image.width=image.height=344;image.setAttribute('aria-hidden','true');
  element.append(image,mk('span','',name));rail.append(element);
  Terras.preview(key,img=>{image.getContext('2d').drawImage(img,0,0,344,344);image.classList.add('ready')})
 }
 updateDiscovered();requestAnimationFrame(checkArrows)
}
window.prepareGallery=()=>{
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){loadGallery();io.disconnect()}},{rootMargin:'95px 0px'});
  io.observe(gallery)
 }else loadGallery()
};
function checkArrows(){
 $('beforeMini').disabled=rail.scrollLeft<3;$('afterMini').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-3
}
rail.onscroll=checkArrows;new ResizeObserver(checkArrows).observe(rail);
for(let s of [-1,1])$(s<0?'beforeMini':'afterMini').onclick=()=>rail.scrollBy({left:s*rail.clientWidth*.78,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
$('fromGallery').onclick=()=>window.worldOpen('gaia',window.enterStory);
const mins=new Map();
function chapterTime(id,ix){
 const code=id+'/'+ix;if(!mins.has(code)){
  let total=libraryText[id][ix][1].reduce((n,p)=>n+p[1].trim().split(/\s+/).length,0);
  mins.set(code,total?Math.ceil(total/210):0)
 }
 return mins.get(code)
}
const focusButton=$('focusRead');
function focusRead(on){
 const snap=markers[shown],y=snap?.getBoundingClientRect().top;
 reader.classList.toggle('readingOnly',on);focusButton.setAttribute('aria-pressed',on);
 focusButton.setAttribute('aria-label',on?'Mostrar controles':'Leitura sem distrações');
 if(snap&&scrollbox.scrollTop>1)scrollbox.scrollTop+=snap.getBoundingClientRect().top-y
}
focusButton.onclick=()=>focusRead(!reader.classList.contains('readingOnly'));
reader.addEventListener('close',()=>focusRead(false));
reader.addEventListener('cancel',e=>{if(reader.classList.contains('readingOnly')){e.preventDefault();focusRead(false)}});


const host=$('afterShelf');
host.querySelector('button').onclick=window.openLex;

/* Interface compacta. Os cinco livros, o índice e o áudio têm a mesma fonte no celular e no computador. */
const compact = matchMedia('(max-width:760px), (max-width:960px) and (max-height:510px)');
const root5=document.documentElement;
const destinations=['Início','Estante','Mapa','Enciclopédia','Minha lista'];
const dock5=$('dock5'),player5=$('player5'),sheet5=$('menu5');
const deck5=Array.from(dock5.querySelectorAll('button'));
const localOnly5=!document.querySelector('link[rel=manifest]');
let minimized5=false,installEvent,offlineReady=false;
const mobile5=window.mobile5={
 compact,
 latest(){
  return unfinished55()
 },
 go:null,upload:null,pin:null,
 sync(current){

  const place=current==='Catálogo'?1:current==='Minha lista'?4:0;
  const old=root5.dataset.view5;
  root5.dataset.view5=['home','shelf','','','list'][place];
  if(old&&old!==root5.dataset.view5&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const el=document.querySelector('#app main');if(el?.animate)el.animate([{opacity:.4,translate:'0 6px'},{opacity:1,translate:'none'}],{duration:260,easing:'cubic-bezier(.16,.74,.3,1)'})
  }
  deck5.forEach((el,i)=>{if(i===place)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
 },
 menu(){
  installInfo5();sheet5.showModal()
 }
};
deck5.forEach((el,i)=>el.onclick=()=>{mobile5.go(destinations[i])});
function edge5(){root5.classList.toggle('down5',scrollY>26)}
addEventListener('scroll',edge5,{passive:true});edge5();
sheet5.querySelectorAll('button').forEach(b=>b.onclick=()=>{
 const op=b.dataset.action;
 if(op==='install'){showInstall5();return}
 sheet5.close();
  if(op==='guide')openGuide();
 if(op==='transfer')transferMenu();
 if(op==='lex')window.openLex()
});
sheet5.addEventListener('click',e=>{if(e.target===sheet5&&e.clientY<sheet5.getBoundingClientRect().top)sheet5.close()});
function installInfo5(){
 const installed=matchMedia('(display-mode: standalone)').matches;
 $('install5').hidden=installed||localOnly5;
 const msg=$('storage5');
 msg.textContent=localOnly5||location.protocol==='file:'?'Myrath':offlineReady?'Livros disponíveis offline · Myrath':'Myrath';
 const data=$('note5');data.hidden=true
}
async function showInstall5(){
 if(installEvent){
  const prompt=installEvent;installEvent=null;
  try{await prompt.prompt();if((await prompt.userChoice).outcome==='accepted')sheet5.close();return}catch{}
 }
 const note=$('note5');note.hidden=false;
 note.textContent=localOnly5||location.protocol==='file:'?'Para instalar, abra este endereço no navegador do celular.':'No Chrome para Android, abra o menu ⋮ e escolha “Adicionar à tela inicial” ou “Instalar aplicativo”, se disponível.';
 note.scrollIntoView({block:'nearest'})
}
addEventListener('beforeinstallprompt',ev=>{ev.preventDefault();installEvent=ev});
addEventListener('appinstalled',()=>{installEvent=null;$('install5').hidden=true});
window.addEventListener('myrath-ready',()=>{offlineReady=true;
 const footerState=$('state5');if(footerState)footerState.classList.add('ready5');
 if(sheet5.open)$('storage5').textContent='Livros disponíveis offline · Myrath'});
function showPlayer5(on){
 minimized5=on;player5.hidden=!on;
 root5.classList.toggle('hasPlayer5',on);
 if(on){
  const pic=$('miniPic5');pic.src=bookCovers[bookId];
  $('miniTitle5').textContent=allTitles[bookId];
  $('expand5').setAttribute('aria-label','Abrir leitor de '+allTitles[bookId]);
  tick5();updatePlay5()
 }
}
function updatePlay5(){
 if(!minimized5)return;
 const b=$('toggle5');b.innerHTML=svg(running?'pause':'play');
 b.setAttribute('aria-label',running?'Pausar audiolivro':'Reproduzir audiolivro')
}
function tick5(){
 if(!minimized5)return;
 const t=track.currentTime,d=track.duration;
 $('miniClock5').textContent=timecode(t)+' / '+timecode(d);
 $('line5').style.transform='scaleX('+(d>0?t/d:0)+')'
}
function release5(){
 if(!minimized5)return;
 showPlayer5(false);cancelSleep();quiet();unloadTrack();refreshResume()
}
$('toggle5').onclick=()=>$('playline').click();
$('jump5').onclick=()=>moveAudio(1);
$('dismiss5').onclick=release5;
$('expand5').onclick=()=>window.enterStory(bookId,0,'expand');
function join5(id){
 const same=minimized5&&id===bookId&&kind==='file';
 if(same)showPlayer5(false);
 else release5();
 return same
}
function leaveReader5(){
 cancelSample();loadCounter++;clearTimeout(readTimer);stopMusic();
 if(kind==='file'&&track.readyState&&mobileSession5){
   storeAudio();showPlayer5(true)
 }else{
   cancelSleep();quiet();unloadTrack()
 }
 refreshResume();leaf.replaceChildren()
}
let mobileSession5=false;
track.addEventListener('timeupdate',tick5);
track.addEventListener('ended',()=>{
 if(!minimized5)return;
 showPlayer5(false);cancelSleep();
 queueMicrotask(()=>{unloadTrack();refreshResume()})
});
track.addEventListener('error',()=>{if(minimized5)release5()});
/* Gestos só no corpo do texto. Preserva zoom, seleção e rolagem vertical. */
let tap5;
scrollbox.addEventListener('pointerdown',ev=>{
 tap5=null;
 if(!compact.matches||!ev.isPrimary||ev.button!==0||ev.target.closest('button,a,select,input,textarea'))return;
 tap5={x:ev.clientX,y:ev.clientY,t:ev.timeStamp,id:ev.pointerId,top:scrollbox.scrollTop}
},{passive:true});
scrollbox.addEventListener('pointermove',ev=>{
 const p=tap5;if(!p||ev.pointerId!==p.id)return;
 const dx=ev.clientX-p.x,dy=ev.clientY-p.y;
 if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){tap5=null;return}
 if(Math.abs(dx)>16&&Math.abs(dx)>Math.abs(dy)*2&&!p.moved){
  p.moved=true;try{scrollbox.setPointerCapture(ev.pointerId)}catch{}
 }
},{passive:true});
scrollbox.addEventListener('pointercancel',()=>tap5=null);
scrollbox.addEventListener('pointerup',ev=>{
 const p=tap5;tap5=null;
 if(!p||p.id!==ev.pointerId||!reader.open||(getSelection()?.toString().trim().length>0)||Math.abs(scrollbox.scrollTop-p.top)>9)return;
 const dx=ev.clientX-p.x,dy=ev.clientY-p.y;
 if(Math.abs(dx)>Math.max(62,scrollbox.clientWidth*.19)&&Math.abs(dx)>Math.abs(dy)*2.2){
  $(dx<0?'fnext':'fprev').click()
 }else if(Math.hypot(dx,dy)<7&&ev.timeStamp-p.t<300&&p.x>innerWidth*.17&&p.x<innerWidth*.83){
  focusRead(!reader.classList.contains('readingOnly'));$('fstatus').textContent=''
 }
},{passive:true});
compact.addEventListener('change',()=>{if(reader.open&&compact.matches)mobileSession5=true});

window.mySeal=resources["/favicon.svg"];
})();
