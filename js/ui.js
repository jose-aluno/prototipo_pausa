/* Utilitários de interface: escape de texto, botões, temporizadores, painel e aviso */
(function (P) {
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Temporizadores centralizados: a troca de tela limpa todos de uma vez */
  const active = new Set();
  P.timers = {
    timeout(fn, ms) {
      const id = setTimeout(() => { active.delete(id); fn(); }, ms);
      active.add(id);
      return id;
    },
    interval(fn, ms) {
      const id = setInterval(fn, ms);
      active.add(id);
      return id;
    },
    clear(id) { clearTimeout(id); clearInterval(id); active.delete(id); },
    clearAll() { active.forEach((id) => { clearTimeout(id); clearInterval(id); }); active.clear(); },
  };

  /** Botão padrão. variant: primary | soft | ghost */
  function btn({ label, variant = 'primary', icon, iconAfter, attrs = '' }) {
    return `<button class="btn btn-${variant} btn-block" ${attrs}>${icon ? P.icon(icon) : ''}<span>${label}</span>${iconAfter ? P.icon(iconAfter) : ''}</button>`;
  }

  /** Barra superior com botão voltar */
  function topbar({ title = '', back = 'inicio', backLabel = 'Voltar ao início', backAttr }) {
    const nav = backAttr || `data-nav="${back}"`;
    return `<header class="topbar">
      <button class="icon-btn" ${nav} aria-label="${backLabel}">${P.icon('arrowLeft')}</button>
      <span class="topbar-title">${title}</span><span></span>
    </header>`;
  }

  /** Marca a opção escolhida dentro de um grupo */
  function select(scope, selector, el) {
    scope.querySelectorAll(selector).forEach((b) => {
      const on = b === el;
      b.classList.toggle('is-selected', on);
      b.setAttribute('aria-checked', String(on));
    });
  }

  /** Aviso curto na parte de baixo da tela */
  function toast(message) {
    const root = document.getElementById('toast-root');
    root.innerHTML = `<div class="toast">${esc(message)}</div>`;
    setTimeout(() => { root.innerHTML = ''; }, 2700);
  }

  /** Painel inferior (modal) */
  const sheet = {
    _onClose: null,
    open({ html, onMount, onClose }) {
      const root = document.getElementById('sheet-root');
      root.innerHTML = `
        <div class="sheet-backdrop" data-sheet-close></div>
        <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title" tabindex="-1">
          <div class="sheet-handle"></div>
          <button class="icon-btn sheet-x" data-sheet-close aria-label="Fechar">${P.icon('close')}</button>
          <div class="sheet-inner">${html}</div>
        </div>`;
      this._onClose = onClose || null;
      void root.offsetWidth; // força o navegador a aplicar o estado inicial antes da animação
      root.classList.add('is-open');
      const panel = root.querySelector('.sheet');
      if (onMount) onMount(panel.querySelector('.sheet-inner'), panel);
      setTimeout(() => panel.focus({ preventScroll: true }), 60);
    },
    close(immediate = false) {
      const root = document.getElementById('sheet-root');
      if (!root.classList.contains('is-open')) return;
      root.classList.remove('is-open');
      const cb = this._onClose;
      this._onClose = null;
      if (cb) cb();
      if (immediate) { root.innerHTML = ''; return; }
      setTimeout(() => { if (!root.classList.contains('is-open')) root.innerHTML = ''; }, 420);
    },
    isOpen() { return document.getElementById('sheet-root').classList.contains('is-open'); },
  };

  /** Bloco de sucesso reutilizável */
  function success({ title, text }) {
    return `<div class="success">
      <div class="success-mark">${P.icon('check')}</div>
      <h1 class="title center">${title}</h1>
      ${text ? `<p class="lead center">${text}</p>` : ''}
    </div>`;
  }

  P.ui = { esc, btn, topbar, select, toast, sheet, success };
})(window.Pausa = window.Pausa || {});
