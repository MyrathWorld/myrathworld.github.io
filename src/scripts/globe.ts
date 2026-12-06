// Globo de Myrath: relevo procedural em canvas 2D, marcos clicáveis e inspetor de região.
// Desempenho: textura gerada em fatias (sem travar a página), render pausado fora da tela / aba oculta,
// e com prefers-reduced-motion o globo não gira sozinho e só redesenha quando há interação.
import { regions as regionList, type Region } from '../data/regions';
import { iconSvg } from '../data/icons';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const regions: Record<string, Region> = Object.fromEntries(regionList.map((r) => [r.key, r]));
const keys = regionList.map((r) => r.key);

const canvas = document.getElementById('myrath-globe') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
const wrap = document.getElementById('globe-wrap')!;
const pinsContainer = document.getElementById('globe-pins')!;
const tagEl = document.getElementById('region-tag')!;
const titleEl = document.getElementById('region-title')!;
const guardianEl = document.getElementById('region-guardian')!;
const descEl = document.getElementById('region-desc')!;
const bannerImg = document.getElementById('region-banner-img') as HTMLImageElement;
const storiesEl = document.getElementById('region-stories')!;
const pills = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-region-pill]'));

let rotLon = 0, rotLat = 0.15;
let targetLon: number | null = null, targetLat = 0;
let autoSpin = !reduce;
let isDragging = false, lastX = 0, lastY = 0;
let zoomLevel = 1, targetZoom = 1;
let globeLayer: 'natural' | 'nythra' = 'natural';
let activeKey = 'arvore';
let needsDraw = true;

// ---------- tamanho do canvas (nitidez em telas densas, com teto) ----------
const BASE = 340;
function sizeCanvas() {
  const px = Math.round(wrap.clientWidth * Math.min(window.devicePixelRatio || 1, 2));
  canvas.width = canvas.height = Math.max(BASE, Math.min(1120, px));
  needsDraw = true;
}
sizeCanvas();
window.addEventListener('resize', sizeCanvas);

// ---------- controles ----------
const zoomLabel = document.getElementById('zoom-label')!;
function setZoom(v: number) { targetZoom = Math.max(1, Math.min(1.85, v)); zoomLabel.textContent = `${targetZoom.toFixed(1)}×`; needsDraw = true; }
document.getElementById('zoom-in-btn')!.addEventListener('click', () => setZoom(targetZoom + 0.25));
document.getElementById('zoom-out-btn')!.addEventListener('click', () => setZoom(targetZoom - 0.25));
canvas.addEventListener('wheel', (e) => { e.preventDefault(); setZoom(targetZoom + (e.deltaY < 0 ? 0.14 : -0.14)); }, { passive: false });

const layerBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-globe-layer]'));
function paintLayers() {
  layerBtns.forEach((b) => {
    const on = b.dataset.globeLayer === globeLayer;
    b.setAttribute('aria-pressed', String(on));
    b.classList.toggle('bg-surface-container-highest', on);
    b.classList.toggle('text-on-surface', on);
    b.classList.toggle('text-on-surface-variant', !on);
  });
}
layerBtns.forEach((b) => b.addEventListener('click', () => { globeLayer = (b.dataset.globeLayer as 'natural' | 'nythra') || 'natural'; paintLayers(); needsDraw = true; }));
paintLayers();

const spinBtn = document.getElementById('toggle-spin-btn')!;
const spinLabel = document.getElementById('spin-label')!;
function updateSpinUI() { spinBtn.setAttribute('aria-pressed', String(autoSpin)); spinLabel.textContent = autoSpin ? 'Órbita ativa' : 'Órbita pausada'; }
spinBtn.addEventListener('click', () => { autoSpin = !autoSpin; targetLon = null; updateSpinUI(); kick(); });
updateSpinUI();

// ---------- marcos ----------
const pinEls: Record<string, HTMLButtonElement> = {};
keys.forEach((key, i) => {
  const rg = regions[key];
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'cine-pin pointer-events-auto -translate-x-1/2 -translate-y-1/2 w-max whitespace-nowrap inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label text-label-sm shadow-sm border border-outline-variant bg-surface-container-lowest/90 text-on-surface';
  btn.innerHTML = `<span class="pin-dot w-2 h-2 rounded-full bg-current"></span><span>${rg.name}</span><span class="pin-tip" role="tooltip">${rg.tag}</span>`;
  btn.setAttribute('aria-label', `${rg.name} — ${rg.tag}`);
  btn.tabIndex = -1; // o teclado usa os botões de região abaixo do globo
  btn.style.setProperty('--d', `${i * 230}ms`);
  btn.style.display = 'none';
  btn.addEventListener('click', () => {
    Object.values(pinEls).forEach((p) => p.classList.remove('tip-open'));
    btn.classList.add('tip-open');
    window.setTimeout(() => btn.classList.remove('tip-open'), 2600);
    selectRegion(key, true);
  });
  pinsContainer.appendChild(btn);
  pinEls[key] = btn;
});

// ---------- inspetor ----------
function renderStories(list: Region['stories']) {
  storiesEl.innerHTML = '';
  list.forEach((item) => {
    const el = document.createElement(item.url ? 'a' : 'div');
    if (item.url && el instanceof HTMLAnchorElement) el.href = item.url;
    el.setAttribute('data-hover', '');
    el.className = item.url
      ? 'card p-4 flex items-center justify-between gap-4 hover:bg-surface-container-high/70'
      : 'card p-4 flex items-center justify-between gap-4 border-dashed opacity-80';
    el.innerHTML = `<span class="flex flex-col gap-1"><span class="font-label text-label-sm uppercase ${item.url ? 'text-primary' : 'text-outline'}">${item.meta}</span><span class="font-title text-title-md text-on-surface">${item.title}</span></span>${item.url ? iconSvg('arrowRight', 'text-primary') : '<span class="font-label text-label-sm uppercase text-outline shrink-0">Em breve</span>'}`;
    storiesEl.appendChild(el);
  });
  (window as any).myrathPrepare?.(storiesEl);
}

function selectRegion(key: string, snap: boolean) {
  const d = regions[key];
  if (!d) return;
  activeKey = key;
  tagEl.textContent = d.tag;
  titleEl.textContent = d.title;
  guardianEl.textContent = d.guardian;
  descEl.textContent = d.desc;
  if (d.image) { bannerImg.src = d.image; bannerImg.alt = d.title; bannerImg.hidden = false; } else { bannerImg.hidden = true; bannerImg.alt = ''; }
  renderStories(d.stories);
  pills.forEach((p) => {
    const on = p.dataset.regionPill === key;
    p.setAttribute('aria-pressed', String(on));
    p.classList.toggle('bg-primary', on);
    p.classList.toggle('text-on-primary', on);
    p.classList.toggle('border-primary', on);
    p.classList.toggle('bg-surface-container', !on);
    p.classList.toggle('text-on-surface-variant', !on);
    p.classList.toggle('border-outline-variant', !on);
  });
  if (snap) { targetLon = -d.lon; targetLat = d.lat; autoSpin = false; updateSpinUI(); }
  needsDraw = true;
  kick();
}
pills.forEach((p) => p.addEventListener('click', () => selectRegion(p.dataset.regionPill!, true)));

// ---------- projeção ----------
function project(lat: number, lon: number, r: number, cx: number, cy: number) {
  const dLon = lon + rotLon;
  const cosLat = Math.cos(lat);
  const x = cosLat * Math.sin(dLon);
  const y0 = Math.sin(lat);
  const z0 = cosLat * Math.cos(dLon);
  const cosT = Math.cos(rotLat), sinT = Math.sin(rotLat);
  return { x: cx + x * r, y: cy - (y0 * cosT - z0 * sinT) * r, z: y0 * sinT + z0 * cosT };
}

// ---------- textura procedural ----------
const TEX_W = 1024, TEX_H = 512;
const texAlbedo = new Uint8ClampedArray(TEX_W * TEX_H * 3);
const texHeight = new Float32Array(TEX_W * TEX_H);
const texCloud = new Uint8ClampedArray(TEX_W * TEX_H);

function hash3(x: number, y: number, z: number) { const h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453123; return h - Math.floor(h); }
function noise3(x: number, y: number, z: number) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  const fx = x - ix, fy = y - iy, fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy), uz = fz * fz * (3 - 2 * fz);
  const n000 = hash3(ix, iy, iz), n100 = hash3(ix + 1, iy, iz), n010 = hash3(ix, iy + 1, iz), n110 = hash3(ix + 1, iy + 1, iz);
  const n001 = hash3(ix, iy, iz + 1), n101 = hash3(ix + 1, iy, iz + 1), n011 = hash3(ix, iy + 1, iz + 1), n111 = hash3(ix + 1, iy + 1, iz + 1);
  const nx00 = n000 + (n100 - n000) * ux, nx10 = n010 + (n110 - n010) * ux, nx01 = n001 + (n101 - n001) * ux, nx11 = n011 + (n111 - n011) * ux;
  const nxy0 = nx00 + (nx10 - nx00) * uy, nxy1 = nx01 + (nx11 - nx01) * uy;
  return nxy0 + (nxy1 - nxy0) * uz;
}
function fbm3(x: number, y: number, z: number, oct = 6) {
  let v = 0, amp = 0.5, f = 1;
  for (let o = 0; o < oct; o++) { v += amp * noise3(x * f, y * f, z * f); f *= 2.08; amp *= 0.5; }
  return v;
}
function angularDist(lat1: number, lon1: number, lat2: number, lon2: number) {
  const dLat = lat1 - lat2;
  const dLon = Math.atan2(Math.sin(lon1 - lon2), Math.cos(lon1 - lon2));
  return Math.sqrt(dLat * dLat + dLon * dLon * Math.cos(lat1) * Math.cos(lat2));
}
const lerp = (a: number[], b: number[], t: number) => { t = Math.max(0, Math.min(1, t)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };

type Biome = 'nythra' | 'bosque' | 'candeia' | 'asterion' | 'caldris' | 'rhazkar' | 'gelida';
const continents: { lat: number; lon: number; rad: number; boost: number; biome: Biome }[] = [
  { lat: 0.08, lon: 0.0, rad: 0.72, boost: 0.36, biome: 'nythra' },
  { lat: -0.22, lon: 1.55, rad: 0.56, boost: 0.32, biome: 'bosque' },
  { lat: -0.35, lon: 2.02, rad: 0.44, boost: 0.28, biome: 'candeia' },
  { lat: 0.58, lon: -1.65, rad: 0.58, boost: 0.35, biome: 'asterion' },
  { lat: 0.42, lon: -2.18, rad: 0.46, boost: 0.3, biome: 'caldris' },
  { lat: -0.58, lon: -0.95, rad: 0.64, boost: 0.42, biome: 'rhazkar' },
  { lat: 0.86, lon: 0.92, rad: 0.36, boost: 0.42, biome: 'gelida' },
  { lat: 0.08, lon: 2.78, rad: 0.36, boost: 0.24, biome: 'nythra' },
];

function buildRow(y: number) {
  const lat = (0.5 - y / TEX_H) * Math.PI;
  const cosLat = Math.cos(lat), sinLat = Math.sin(lat);
  for (let x = 0; x < TEX_W; x++) {
    const lon = (x / TEX_W - 0.5) * Math.PI * 2;
    const sx = cosLat * Math.cos(lon), sy = sinLat, sz = cosLat * Math.sin(lon);
    const wx = fbm3(sx * 1.9 + 1.2, sy * 1.9 + 2.4, sz * 1.9 + 3.6, 3) - 0.5;
    const wy = fbm3(sx * 1.9 + 5.1, sy * 1.9 + 0.7, sz * 1.9 + 4.2, 3) - 0.5;
    const wz = fbm3(sx * 1.9 + 2.8, sy * 1.9 + 6.3, sz * 1.9 + 1.1, 3) - 0.5;
    const n = fbm3((sx + wx * 0.32) * 2.5 + 3.1, (sy + wy * 0.32) * 2.5 + 1.7, (sz + wz * 0.32) * 2.5 + 5.3, 6);
    const ridge1 = 1 - Math.abs(noise3(sx * 5.8 + wx, sy * 5.8 + wy, sz * 5.8 + wz) * 2 - 1);
    const ridge2 = 1 - Math.abs(noise3(sx * 12.4, sy * 12.4, sz * 12.4) * 2 - 1);
    const micro = noise3(sx * 28, sy * 28, sz * 28) - 0.5;
    let elev = n * 0.66 - 0.34;
    let gelidaDist = 99;
    const weights: Record<Biome, number> = { nythra: 0.04, bosque: 0, candeia: 0, asterion: 0, caldris: 0, gelida: 0, rhazkar: 0 };
    for (const ct of continents) {
      const dist = angularDist(lat, lon, ct.lat, ct.lon);
      if (ct.biome === 'gelida') gelidaDist = dist;
      if (dist < ct.rad) elev += Math.pow(1 - dist / ct.rad, 1.45) * ct.boost;
      const bRad = ct.rad * 1.28;
      if (dist < bRad) weights[ct.biome] += Math.pow(1 - dist / bRad, 1.75) * (ct.boost + 0.16);
    }
    const wgd = gelidaDist + (n - 0.5) * 0.12 + micro * 0.02;
    if (wgd >= 0.3 && wgd < 0.56) elev -= Math.sin(((wgd - 0.3) / 0.26) * Math.PI) * 0.26;
    if (wgd < 0.41) {
      const iceMask = Math.min(1, (0.41 - wgd) / 0.1);
      (Object.keys(weights) as Biome[]).forEach((k) => { if (k !== 'gelida') weights[k] *= 1 - iceMask; });
      weights.gelida += iceMask * 1.2;
    }
    const riverDist = Math.abs(lon - 1.76 - Math.sin(lat * 4.5) * 0.06); // o rio entre o Bosque e Candeia
    if (lat > -0.65 && lat < 0.15 && riverDist < 0.028) elev = Math.min(elev, -0.025);
    if (elev > 0.06) elev += (ridge1 * ridge1 * 0.22 + ridge2 * 0.06) * Math.min(1, (elev - 0.06) * 4);
    if (elev > 0) elev += micro * 0.022;
    const idx = y * TEX_W + x;
    texHeight[idx] = elev;
    const cloudNoise = fbm3(sx * 3.4 + wx * 1.1 + 9.2, sy * 2.2 + 4.1, sz * 3.4 + wz * 1.1 + 2.7, 4);
    texCloud[idx] = Math.min(115, Math.floor(Math.max(0, (cloudNoise - 0.57) * 2.4) * 135));
    let col: number[];
    if (elev < 0) {
      const t = Math.max(0, Math.min(1, (elev + 0.14) / 0.14));
      col = t < 0.48 ? lerp([7, 26, 44], [12, 46, 72], t / 0.48) : lerp([12, 46, 72], [38, 122, 138], (t - 0.48) / 0.52);
      col[0] += micro * 7; col[1] += micro * 10; col[2] += micro * 12;
    } else {
      const hT = Math.min(1, elev / 0.48);
      let total = 0;
      (Object.keys(weights) as Biome[]).forEach((k) => { total += weights[k]; });
      if (total <= 0.0001) { weights.nythra = 1; total = 1; }
      let r = 0, g = 0, b = 0;
      const gelidaShare = weights.gelida / total;
      (Object.keys(weights) as Biome[]).forEach((k) => {
        const w = weights[k] / total;
        if (w <= 0.001) return;
        let c: number[];
        if (k === 'nythra') c = hT < 0.45 ? lerp([24, 88, 60], [54, 156, 104], hT / 0.45) : lerp([54, 156, 104], [142, 228, 176], (hT - 0.45) / 0.55);
        else if (k === 'bosque') c = hT < 0.5 ? lerp([38, 84, 62], [136, 118, 60], hT / 0.5) : lerp([136, 118, 60], [224, 180, 96], (hT - 0.5) / 0.5);
        else if (k === 'candeia') c = lerp([42, 102, 82], [122, 178, 136], hT);
        else if (k === 'asterion') c = hT < 0.5 ? lerp([22, 84, 54], [48, 146, 88], hT / 0.5) : lerp([48, 146, 88], [116, 202, 138], (hT - 0.5) / 0.5);
        else if (k === 'caldris') c = hT < 0.5 ? lerp([108, 78, 50], [182, 132, 78], hT / 0.5) : lerp([182, 132, 78], [236, 192, 134], (hT - 0.5) / 0.5);
        else if (k === 'gelida') c = hT < 0.35 ? lerp([142, 184, 212], [198, 224, 242], hT / 0.35) : hT < 0.72 ? lerp([198, 224, 242], [230, 242, 252], (hT - 0.35) / 0.37) : lerp([230, 242, 252], [248, 252, 255], (hT - 0.72) / 0.28);
        else c = hT < 0.45 ? lerp([72, 44, 42], [160, 80, 56], hT / 0.45) : hT < 0.72 ? lerp([160, 80, 56], [146, 180, 210], (hT - 0.45) / 0.27) : lerp([146, 180, 210], [234, 244, 252], (hT - 0.72) / 0.28);
        r += c[0] * w; g += c[1] * w; b += c[2] * w;
      });
      col = [r + micro * 26, g + micro * 28, b + micro * 22];
      if (elev < 0.022) col = lerp(lerp([184, 164, 118], [188, 222, 242], gelidaShare), col, elev / 0.022);
    }
    const p3 = idx * 3;
    texAlbedo[p3] = col[0]; texAlbedo[p3 + 1] = col[1]; texAlbedo[p3 + 2] = col[2];
  }
}

let textureReady = false;
function buildTexture(done: () => void) {
  let y = 0;
  const slice = () => {
    const t0 = performance.now();
    while (y < TEX_H && performance.now() - t0 < 12) buildRow(y++); // ~12ms por fatia: a página continua fluida
    if (y < TEX_H) setTimeout(slice, 0); else done();
  };
  slice();
}

// ---------- render ----------
const SPHERE_RES = 340;
const sphereCanvas = document.createElement('canvas');
sphereCanvas.width = sphereCanvas.height = SPHERE_RES;
const sphereCtx = sphereCanvas.getContext('2d')!;
const sphereImg = sphereCtx.createImageData(SPHERE_RES, SPHERE_RES);
const sd = sphereImg.data;

function drawSphere() {
  const sHalf = SPHERE_RES / 2, sr = SPHERE_RES * 0.49, sr2 = sr * sr;
  const cLat = Math.cos(rotLat), sLat = Math.sin(rotLat), cLon = Math.cos(rotLon), sLon = Math.sin(rotLon);
  const lx = -0.52, ly = 0.56, lz = 0.64;
  for (let py = 0; py < SPHERE_RES; py++) {
    const dy = sHalf - py, dy2 = dy * dy;
    for (let px = 0; px < SPHERE_RES; px++) {
      const dx = px - sHalf, d2 = dx * dx + dy2, o = (py * SPHERE_RES + px) * 4;
      if (d2 > sr2) { sd[o + 3] = 0; continue; }
      const nx = dx / sr, ny = dy / sr, nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
      const y1 = ny * cLat + nz * sLat, z1 = -ny * sLat + nz * cLat;
      const vx = nx * cLon - z1 * sLon, vz = nx * sLon + z1 * cLon;
      const lat = Math.asin(Math.max(-1, Math.min(1, y1))), lon = Math.atan2(vx, vz);
      const u = (lon / (Math.PI * 2) + 0.5) * TEX_W, v = (0.5 - lat / Math.PI) * TEX_H;
      let x0 = Math.floor(u) % TEX_W; if (x0 < 0) x0 += TEX_W;
      const x1 = (x0 + 1) % TEX_W;
      const y0 = Math.max(0, Math.min(TEX_H - 1, Math.floor(v))), y1b = Math.min(TEX_H - 1, y0 + 1);
      const fx = u - Math.floor(u), fy = v - Math.floor(v);
      const i00 = y0 * TEX_W + x0, i10 = y0 * TEX_W + x1, i01 = y1b * TEX_W + x0, i11 = y1b * TEX_W + x1;
      const w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy), w01 = (1 - fx) * fy, w11 = fx * fy;
      const hC = texHeight[i00] * w00 + texHeight[i10] * w10 + texHeight[i01] * w01 + texHeight[i11] * w11;
      const hR = texHeight[y0 * TEX_W + ((x1 + 1) % TEX_W)], hD = texHeight[Math.min(TEX_H - 1, y1b + 1) * TEX_W + x0];
      const bump = hC > 0 ? 8.2 : 1;
      let bnx = nx + (hC - hR) * bump, bny = ny + (hD - hC) * bump, bnz = nz;
      const bl = Math.sqrt(bnx * bnx + bny * bny + bnz * bnz); bnx /= bl; bny /= bl; bnz /= bl;
      const diff = Math.max(0.15, bnx * lx + bny * ly + bnz * lz);
      const rim = Math.pow(1 - nz, 2.6);
      let spec = 0;
      if (hC <= 0) { const hl = Math.sqrt(lx * lx + ly * ly + (lz + 1) * (lz + 1)); spec = Math.pow(Math.max(0, (bnx * lx + bny * ly + bnz * (lz + 1)) / hl), 24) * 0.35; }
      const ar = texAlbedo[i00 * 3] * w00 + texAlbedo[i10 * 3] * w10 + texAlbedo[i01 * 3] * w01 + texAlbedo[i11 * 3] * w11;
      const ag = texAlbedo[i00 * 3 + 1] * w00 + texAlbedo[i10 * 3 + 1] * w10 + texAlbedo[i01 * 3 + 1] * w01 + texAlbedo[i11 * 3 + 1] * w11;
      const ab = texAlbedo[i00 * 3 + 2] * w00 + texAlbedo[i10 * 3 + 2] * w10 + texAlbedo[i01 * 3 + 2] * w01 + texAlbedo[i11 * 3 + 2] * w11;
      const cloud = (texCloud[i00] * w00 + texCloud[i10] * w10 + texCloud[i01] * w01 + texCloud[i11] * w11) / 255;
      const sun = Math.max(0.25, nx * lx + ny * ly + nz * lz);
      sd[o] = Math.min(255, ar * diff + spec * 180 + cloud * 210 * sun + rim * 42);
      sd[o + 1] = Math.min(255, ag * diff + spec * 230 + cloud * 235 * sun + rim * 165);
      sd[o + 2] = Math.min(255, ab * diff + spec * 220 + cloud * 230 * sun + rim * 135);
      sd[o + 3] = Math.min(1, (sr - Math.sqrt(d2)) * 1.2) * 255;
    }
  }
  sphereCtx.putImageData(sphereImg, 0, 0);
}

function strokeCurve(points: (t: number) => [number, number], from: number, to: number, step: number, r: number, cx: number, cy: number) {
  ctx.beginPath();
  let started = false;
  for (let t = from; t <= to; t += step) {
    const [la, lo] = points(t);
    const p = project(la, lo, r, cx, cy);
    if (p.z > 0) { if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y); } else started = false;
  }
  ctx.stroke();
}

function drawGlobe(now: number) {
  const S = canvas.width / BASE;
  ctx.setTransform(S, 0, 0, S, 0, 0);
  const w = BASE, h = BASE, cx = w / 2, cy = h / 2, r = w * 0.41 * zoomLevel;
  ctx.clearRect(0, 0, w, h);

  const halo = ctx.createRadialGradient(cx, cy, r * 0.85, cx, cy, r * 1.18);
  halo.addColorStop(0, globeLayer === 'nythra' ? 'rgba(90, 240, 179, 0.34)' : 'rgba(90, 240, 179, 0.22)');
  halo.addColorStop(0.55, 'rgba(32, 110, 128, 0.12)');
  halo.addColorStop(1, 'rgba(9, 16, 13, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(cx, cy, r * 1.18, 0, Math.PI * 2); ctx.fill();

  drawSphere();
  ctx.drawImage(sphereCanvas, cx - r * 1.02, cy - r * 1.02, r * 2.04, r * 2.04);

  ctx.strokeStyle = 'rgba(90, 240, 179, 0.38)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();

  ctx.strokeStyle = 'rgba(210, 235, 225, 0.14)'; ctx.lineWidth = 0.7;
  for (let gLat = -1; gLat <= 1; gLat += 0.5) strokeCurve((t) => [gLat, t], -Math.PI, Math.PI, 0.12, r, cx, cy);
  for (let gLon = 0; gLon < Math.PI * 2; gLon += Math.PI / 4) strokeCurve((t) => [t, gLon], -Math.PI / 2, Math.PI / 2, 0.1, r, cx, cy);

  const pulse = reduce ? 1 : 0.85 + 0.15 * Math.sin(now * 0.003);
  ctx.strokeStyle = globeLayer === 'nythra' ? 'rgba(90, 240, 179, 0.42)' : 'rgba(90, 240, 179, 0.14)';
  ctx.lineWidth = globeLayer === 'nythra' ? 1.5 : 0.9;
  ctx.lineCap = 'round';
  for (let band = -0.65; band <= 0.65; band += 0.42) strokeCurve((t) => [band + Math.sin(t * 2 + band * 3) * 0.16, t], -Math.PI, Math.PI, 0.1, r, cx, cy);

  const nythraScale = globeLayer === 'nythra' ? 1.35 : 1;
  keys.forEach((key, i) => {
    const rg = regions[key];
    if (!rg.hasCondensation) return;
    const pr = project(rg.lat, rg.lon, r, cx, cy);
    if (pr.z <= 0.05) return;
    const auraR = (14 + rg.nythra * 22) * pulse * nythraScale;
    const aura = ctx.createRadialGradient(pr.x, pr.y, 2, pr.x, pr.y, auraR);
    aura.addColorStop(0, `rgba(${rg.auraColor}, 0.78)`);
    aura.addColorStop(0.5, `rgba(${rg.auraColor}, 0.28)`);
    aura.addColorStop(1, `rgba(${rg.auraColor}, 0)`);
    ctx.fillStyle = aura;
    ctx.beginPath(); ctx.arc(pr.x, pr.y, auraR, 0, Math.PI * 2); ctx.fill();
    if (reduce) return;
    const ph = (now * 0.00065 + i * 0.21) % 1;
    ctx.save();
    if (!rg.hasGuardian) ctx.setLineDash([4, 3]);
    ctx.strokeStyle = `rgba(${rg.auraColor}, ${((1 - ph) * 0.65).toFixed(2)})`;
    ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(pr.x, pr.y, (8 + rg.nythra * 18) * (0.55 + ph * 0.85) * nythraScale, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  });

  keys.forEach((key) => {
    const rg = regions[key];
    const p = project(rg.lat, rg.lon, r, cx, cy);
    const el = pinEls[key];
    if (p.z > 0.12) {
      const sel = key === activeKey;
      el.style.display = 'inline-flex';
      el.style.left = `${((p.x / w) * 100).toFixed(1)}%`;
      el.style.top = `${((p.y / h) * 100).toFixed(1)}%`;
      el.classList.toggle('bg-primary', sel);
      el.classList.toggle('text-on-primary', sel);
      el.classList.toggle('border-primary', sel);
      el.classList.toggle('bg-surface-container-lowest/90', !sel);
      el.classList.toggle('text-on-surface', !sel);
    } else el.style.display = 'none';
  });
}

// ---------- laço ----------
let visible = true, raf = 0, running = false;
function step(now: number) {
  running = false;
  if (!textureReady || !visible || document.hidden) return;
  const z0 = zoomLevel;
  zoomLevel += (targetZoom - zoomLevel) * (reduce ? 1 : 0.14);
  let moving = Math.abs(zoomLevel - z0) > 0.0005;
  if (!isDragging) {
    if (targetLon !== null) {
      const dLon = targetLon - rotLon, dLat = targetLat - rotLat;
      const k = reduce ? 1 : 0.1;
      rotLon += dLon * k; rotLat += dLat * k;
      if (Math.abs(dLon) < 0.005 && Math.abs(dLat) < 0.005) targetLon = null;
      moving = true;
    } else if (autoSpin) { rotLon += 0.0022; moving = true; }
  }
  // com movimento normal, sempre anima (pulso dos pontos); com movimento reduzido, só quando algo muda
  if (!reduce || moving || needsDraw || isDragging) { drawGlobe(now); needsDraw = false; }
  if (!reduce || moving || isDragging || targetLon !== null) kick();
}
function kick() { if (running) return; running = true; raf = requestAnimationFrame(step); }

new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; if (visible) kick(); }).observe(wrap);
document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });

canvas.addEventListener('pointerdown', (e) => {
  isDragging = true; autoSpin = false; targetLon = null; lastX = e.clientX; lastY = e.clientY;
  canvas.setPointerCapture(e.pointerId); updateSpinUI(); kick();
});
canvas.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  rotLon += (e.clientX - lastX) * 0.008;
  rotLat = Math.max(-1, Math.min(1, rotLat + (e.clientY - lastY) * 0.006));
  lastX = e.clientX; lastY = e.clientY; needsDraw = true; kick();
});
const endDrag = () => { isDragging = false; needsDraw = true; kick(); };
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);

selectRegion('arvore', false);
buildTexture(() => {
  textureReady = true;
  wrap.classList.remove('globe-loading');
  document.getElementById('globe-loading-msg')?.remove();
  needsDraw = true;
  kick();
});
