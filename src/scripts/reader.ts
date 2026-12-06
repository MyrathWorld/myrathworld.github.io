// Leitor: progresso, conclusão, fonte, tema, índice, busca e compartilhamento.
// Mantém as mesmas chaves de localStorage da versão anterior (myrath-completed, myrath-font,
// myrath-last-reading, myrath-position-*), para que ninguém perca o progresso.
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const data = $('reader-data').dataset;
const key = `${data.book}/${data.chapter}`;
const chapterIndex = Number(data.index);
const chapterTotal = Number(data.total);
const root = document.documentElement;
const store = {
  get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* sem armazenamento */ } },
  del(k: string) { try { localStorage.removeItem(k); } catch { /* sem armazenamento */ } },
};

// ---------- concluídos ----------
let completed: string[] = [];
try { completed = JSON.parse(store.get('myrath-completed') || '[]'); } catch { completed = []; }
const saveCompleted = () => store.set('myrath-completed', JSON.stringify(completed));
function updateStatus() {
  const done = completed.includes(key);
  $('completion-status').textContent = done ? '· concluído ✓' : '';
  $('complete-chapter').querySelector('span')!.textContent = done ? 'Remover conclusão' : 'Marcar como concluído';
  document.querySelectorAll<HTMLOptionElement>('#chapter-select option').forEach((o) => {
    const base = o.textContent!.replace(/ ✓$/, '');
    o.textContent = completed.includes(o.dataset.key || '') ? `${base} ✓` : base;
  });
  document.querySelectorAll<HTMLElement>('[data-index-key]').forEach((a) => {
    a.querySelector<HTMLElement>('[data-done]')!.hidden = !completed.includes(a.dataset.indexKey || '');
  });
}
const status = (msg: string) => { $('action-status').textContent = msg; };

$<HTMLSelectElement>('chapter-select').addEventListener('change', (e) => { location.href = (e.target as HTMLSelectElement).value; });

// ---------- fonte ----------
let size = Number(store.get('myrath-font') || 19);
function setSize() {
  size = Math.max(16, Math.min(25, size));
  root.style.setProperty('--reader-size', `${size}px`);
  store.set('myrath-font', String(size));
}
$('decrease').addEventListener('click', () => { size--; setSize(); });
$('increase').addEventListener('click', () => { size++; setSize(); });
setSize();

// ---------- tema (escuro cinematográfico por padrão; papel opcional) ----------
const themeBtn = $('theme');
function setTheme(paper: boolean) {
  root.classList.toggle('reader-paper', paper);
  themeBtn.setAttribute('aria-pressed', String(paper));
  themeBtn.setAttribute('aria-label', paper ? 'Voltar ao tema escuro' : 'Ativar tema papel');
  store.set('myrath-reader-theme', paper ? 'paper' : 'dark');
}
setTheme(store.get('myrath-reader-theme') === 'paper');
themeBtn.addEventListener('click', () => setTheme(!root.classList.contains('reader-paper')));

// ---------- gaveta do índice ----------
const drawer = $('reader-index');
const backdrop = $('index-backdrop');
const toggle = $('index-toggle');
function setIndex(open: boolean) {
  drawer.classList.toggle('translate-x-full', !open);
  drawer.classList.toggle('invisible', !open);
  backdrop.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) $('index-close').focus(); else if (document.activeElement && drawer.contains(document.activeElement)) toggle.focus();
}
toggle.addEventListener('click', () => setIndex(true));
$('index-close').addEventListener('click', () => setIndex(false));
backdrop.addEventListener('click', () => setIndex(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setIndex(false); });

// ---------- ações ----------
$('complete-chapter').addEventListener('click', () => {
  if (completed.includes(key)) completed = completed.filter((k) => k !== key); else completed.push(key);
  saveCompleted(); updateStatus();
  status(completed.includes(key) ? 'Capítulo concluído.' : 'Conclusão removida.');
});
$('reset-progress').addEventListener('click', () => {
  store.del(`myrath-position-${key}`);
  completed = completed.filter((k) => k !== key);
  saveCompleted();
  scrollTo({ top: 0, behavior: 'smooth' });
  updateStatus();
  status('Progresso deste capítulo reiniciado.');
});
$('share-chapter').addEventListener('click', async () => {
  const shareData = { title: document.title, text: 'Leia este capítulo de Myrath', url: location.href };
  try {
    if (navigator.share) await navigator.share(shareData);
    else if (navigator.clipboard) { await navigator.clipboard.writeText(location.href); status('Link copiado.'); }
    else status('Copie o endereço exibido no navegador.');
  } catch (err) { if ((err as Error).name !== 'AbortError') status('Não foi possível compartilhar neste navegador.'); }
});

// ---------- busca (preserva itálicos/negritos originais) ----------
const search = $<HTMLInputElement>('chapter-search');
const result = $('search-result');
const paragraphs = Array.from(document.querySelectorAll<HTMLElement>('#chapter-body p'));
const originals = paragraphs.map((p) => p.innerHTML);
const escapeHtml = (v: string) => v.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[c]!));
function clearSearch() { paragraphs.forEach((p, i) => { p.innerHTML = originals[i]; }); result.textContent = ''; }
function runSearch() {
  const q = search.value.trim();
  clearSearch();
  if (q.length < 2) { result.textContent = q ? 'Digite pelo menos 2 caracteres.' : ''; return; }
  const pattern = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
  let count = 0; let first: HTMLElement | null = null;
  paragraphs.forEach((p) => {
    const text = p.textContent || '';
    const matches = text.match(pattern);
    if (!matches) return;
    count += matches.length;
    p.innerHTML = escapeHtml(text).replace(pattern, (m) => `<mark>${m}</mark>`);
    if (!first) first = p.querySelector('mark');
  });
  result.textContent = count ? `${count} ocorrência${count === 1 ? '' : 's'}.` : 'Nenhuma ocorrência.';
  if (first) { setIndex(false); (first as HTMLElement).scrollIntoView({ behavior: 'smooth', block: 'center' }); }
}
$('search-button').addEventListener('click', runSearch);
search.addEventListener('keydown', (e) => { if (e.key === 'Enter') runSearch(); });
search.addEventListener('search', () => { if (!search.value) clearSearch(); });

// ---------- progresso de leitura ----------
const bar = $('progress');
const bookProgress = $('book-progress');
let ticking = false;
function updateProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? Math.min(1, scrollY / max) : 0;
  bar.style.transform = `scaleX(${p.toFixed(4)})`;
  bookProgress.textContent = `${Math.round(((chapterIndex + p) / chapterTotal) * 100)}% do livro`;
  store.set('myrath-last-reading', data.href || location.pathname);
  store.set(`myrath-position-${key}`, String(Math.round(scrollY)));
  if (p >= 0.9 && !completed.includes(key)) { completed.push(key); saveCompleted(); updateStatus(); }
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(updateProgress); ticking = true; } }, { passive: true });
const saved = Number(store.get(`myrath-position-${key}`) || 0);
if (saved > 100) requestAnimationFrame(() => scrollTo(0, saved));
updateStatus();
updateProgress();
