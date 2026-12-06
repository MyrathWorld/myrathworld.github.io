// Home: abas (Guardiões / livros), filtros da biblioteca e marcas de capítulos lidos.
const ON = ['bg-primary', 'text-on-primary'];
const OFF = ['text-on-surface-variant', 'hover:text-on-surface'];

function tabs(tabSel: string, attr: string, panelPrefix: string) {
  const list = Array.from(document.querySelectorAll<HTMLButtonElement>(tabSel));
  const select = (tab: HTMLButtonElement, focus = false) => {
    list.forEach((t) => {
      const active = t === tab;
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
      t.classList.remove(...(active ? OFF : ON));
      t.classList.add(...(active ? ON : OFF));
      const panel = document.getElementById(panelPrefix + t.getAttribute(attr));
      if (panel) panel.hidden = !active;
    });
    if (focus) tab.focus();
    const panel = document.getElementById(panelPrefix + tab.getAttribute(attr));
    if (panel) (window as any).myrathPrepare?.(panel);
  };
  list.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      select(list[(i + d + list.length) % list.length], true);
    });
  });
  const initial = list.find((t) => t.getAttribute('aria-selected') === 'true') || list[0];
  if (initial) select(initial);
}
tabs('[data-guardian-tab]', 'data-guardian-tab', 'panel-');
tabs('[data-book-tab]', 'data-book-tab', 'bpanel-');

// ---------- Biblioteca: busca + filtros ----------
const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-book-card]'));
const filterBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-library-filter]'));
const search = document.getElementById('library-search') as HTMLInputElement | null;
const empty = document.getElementById('library-empty');
let filter = 'todos';
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function apply() {
  const q = norm(search?.value.trim() || '');
  let shown = 0;
  cards.forEach((c) => {
    const ok = (filter === 'todos' || c.dataset.bookTags === filter) && (!q || norm(c.dataset.bookSearch || '').includes(q));
    c.hidden = !ok;
    if (ok) shown++;
  });
  if (empty) empty.hidden = shown > 0;
  filterBtns.forEach((b) => {
    const active = b.dataset.libraryFilter === filter;
    b.setAttribute('aria-pressed', String(active));
    b.classList.toggle('bg-primary', active);
    b.classList.toggle('text-on-primary', active);
    b.classList.toggle('border-primary', active);
    b.classList.toggle('bg-surface-container', !active);
    b.classList.toggle('border-outline-variant', !active);
    b.classList.toggle('text-on-surface-variant', !active);
  });
}
filterBtns.forEach((b) => b.addEventListener('click', () => { filter = b.dataset.libraryFilter || 'todos'; apply(); }));
search?.addEventListener('input', apply);
document.getElementById('library-reset-btn')?.addEventListener('click', () => { filter = 'todos'; if (search) search.value = ''; apply(); });
apply();

// ---------- Capítulos já lidos (mesma chave do leitor) ----------
try {
  const done: string[] = JSON.parse(localStorage.getItem('myrath-completed') || '[]');
  document.querySelectorAll<HTMLElement>('[data-chapter-key]').forEach((a) => {
    if (done.includes(a.dataset.chapterKey || '')) a.querySelector<HTMLElement>('[data-done-mark]')?.removeAttribute('hidden');
  });
} catch { /* sem armazenamento */ }
