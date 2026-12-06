// Myrath — camada cinematográfica (vanilla, quase sem custo quando a aba está oculta).
// Respeita prefers-reduced-motion: sem animação contínua, sem conteúdo escondido, sem interceptar links.
const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mode = document.body.dataset.cine || 'site'; // 'site' | 'reader' | 'map'
root.classList.add('cine-js');

// ---------- 1. Ambiente de Nythra: névoa + brasas em canvas ----------
const amb = document.createElement('div');
amb.className = 'cine-ambient';
amb.setAttribute('aria-hidden', 'true');
amb.innerHTML = '<div class="fog fog-a"></div><div class="fog fog-b"></div><div class="fog fog-c"></div><canvas></canvas>';
document.body.insertBefore(amb, document.body.firstChild);
const canvas = amb.querySelector('canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
let W = 0, H = 0;
type Mote = { x: number; y: number; r: number; vy: number; vx: number; ph: number; gold: boolean; a: number };
let motes: Mote[] = [];

function sprite(rgb: string, size: number) { // brilho pré-renderizado: drawImage é mais barato que gradiente por quadro
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d')!; const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grd.addColorStop(0, `rgba(${rgb},1)`); grd.addColorStop(0.25, `rgba(${rgb},.55)`); grd.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grd; g.fillRect(0, 0, size, size); return c;
}
const SPR = { n: sprite('90,240,179', 48), o: sprite('245,189,88', 48) };

function density() {
  const area = window.innerWidth * window.innerHeight;
  const base = mode === 'reader' ? 8 : 24;
  const n = Math.round(base * Math.min(1.6, area / (1280 * 800)));
  return Math.max(mode === 'reader' ? 5 : 10, n);
}
function makeMote(anyY: boolean): Mote {
  return { x: Math.random() * W, y: anyY ? Math.random() * H : H + 20, r: 2 + Math.random() * 5,
    vy: 0.12 + Math.random() * 0.32, vx: (Math.random() - 0.5) * 0.12, ph: Math.random() * 6.28,
    gold: Math.random() < 0.22, a: 0.25 + Math.random() * 0.45 };
}
function resize() {
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const n = density();
  while (motes.length < n) motes.push(makeMote(true));
  motes.length = n;
}
function frame() {
  ctx.clearRect(0, 0, W, H);
  for (let i = 0; i < motes.length; i++) {
    const m = motes[i];
    m.ph += 0.012; m.y -= m.vy; m.x += m.vx + Math.sin(m.ph) * 0.18;
    if (m.y < -20) { motes[i] = makeMote(false); continue; }
    ctx.globalAlpha = m.a * (0.65 + 0.35 * Math.sin(m.ph * 1.7));
    const s = m.r * 4;
    ctx.drawImage(m.gold ? SPR.o : SPR.n, m.x - s / 2, m.y - s / 2, s, s);
  }
  ctx.globalAlpha = 1;
}
let running = false, rafId = 0;
function loop() { if (!running) return; frame(); rafId = requestAnimationFrame(loop); }
function start() { if (running || reduce) return; running = true; rafId = requestAnimationFrame(loop); }
function stop() { running = false; cancelAnimationFrame(rafId); }
resize();
if (reduce) frame(); else start(); // movimento reduzido: um quadro estático, discreto
let rT = 0;
window.addEventListener('resize', () => { clearTimeout(rT); rT = window.setTimeout(() => { resize(); if (reduce) frame(); }, 150); });
document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

// ---------- 2. Hero: entrada em cascata + parallax ----------
document.querySelectorAll<HTMLElement>('[data-rise] > *').forEach((el, i) => {
  el.classList.add('cine-rise'); el.style.setProperty('--d', `${180 + i * 160}ms`);
});
const heroMedia = document.querySelector<HTMLElement>('[data-parallax]');
const scrollBar = document.getElementById('scroll-nythra-bar');
if (heroMedia || scrollBar) {
  let ticking = false;
  const onScroll = () => {
    const sy = window.scrollY;
    if (scrollBar) {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      scrollBar.style.transform = `scaleX(${docH > 0 ? Math.min(1, sy / docH).toFixed(4) : 0})`;
    }
    if (heroMedia && !reduce && sy < window.innerHeight * 1.2) heroMedia.style.transform = `translate3d(0, ${(sy * 0.22).toFixed(1)}px, 0)`;
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
}

// ---------- 3. Scroll reveal + 4. cartões interativos ----------
const io = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target as HTMLElement;
    el.classList.add('is-in');
    io!.unobserve(el);
    setTimeout(() => el.style.setProperty('--d', '0ms'), 1400); // depois de entrar, a cascata não atrasa o hover
  });
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;

export function prepare(scope: ParentNode = document) {
  scope.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    if (el.classList.contains('cine-reveal')) return;
    const idx = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    el.style.setProperty('--d', `${Math.min(idx, 6) * 80}ms`);
    el.classList.add('cine-reveal');
    if (io) io.observe(el); else el.classList.add('is-in');
  });
  scope.querySelectorAll<HTMLElement>('[data-hover]').forEach((el) => {
    if (el.classList.contains('cine-hover')) return;
    el.classList.add('cine-hover');
    if (!reduce) el.addEventListener('pointermove', (ev) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${(((ev.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(((ev.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
    });
  });
}
prepare();
(window as any).myrathPrepare = prepare;

// ---------- 5. Transições entre telas (fallback para navegadores sem view transitions entre documentos) ----------
const crossDocVT = 'onpagereveal' in window;
if (!crossDocVT && !reduce) {
  const veil = document.createElement('div'); veil.className = 'cine-veil'; document.body.appendChild(veil);
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a || a.target || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || /\.pdf$/i.test(url.pathname) || url.pathname === location.pathname) return;
    e.preventDefault();
    root.classList.add('cine-leaving');
    setTimeout(() => { location.href = url.href; }, 360);
  });
  window.addEventListener('pageshow', () => root.classList.remove('cine-leaving'));
}

// ---------- 6. Leitor: vinheta ----------
if (mode === 'reader') {
  const v = document.createElement('div'); v.className = 'cine-vignette'; v.setAttribute('aria-hidden', 'true');
  document.body.appendChild(v);
}
