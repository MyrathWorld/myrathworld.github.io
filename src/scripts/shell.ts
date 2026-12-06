// Menu móvel + link "continuar leitura" (mesma chave de localStorage usada pelo leitor desde a versão anterior).
const btn = document.getElementById('mobile-menu-btn');
const drawer = document.getElementById('mobile-nav-drawer');
if (btn && drawer) {
  const set = (open: boolean) => {
    drawer.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
  };
  btn.addEventListener('click', () => set(drawer.hidden));
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
}

try {
  const saved = localStorage.getItem('myrath-last-reading');
  if (saved && /^\/leitura\/[a-z0-9-]+\/[a-z0-9-]+\/$/.test(saved)) {
    document.querySelectorAll<HTMLAnchorElement>('[data-continue-link]').forEach((a) => { a.href = saved; });
    document.querySelectorAll<HTMLElement>('[data-continue-label]').forEach((s) => { s.textContent = 'Continuar leitura'; });
    const resume = document.getElementById('continue-reading') as HTMLAnchorElement | null;
    if (resume) { resume.href = saved; resume.hidden = false; }
  }
} catch { /* armazenamento indisponível */ }
