/* Inicialização: rotas, barra de abas, relógio e painel de apresentação */
(function (P) {
  const routes = {
    inicio: P.screens.home,
    sessao: P.screens.session,
    pausas: P.screens.activities,
    ritual: P.screens.ritual,
  };
  const TABS = [
    { route: 'inicio', label: 'Início', icon: 'home' },
    { route: 'pausas', label: 'Pausas', icon: 'leaf' },
    { route: 'ritual', label: 'Ritual', icon: 'moon' },
  ];
  const HIDE_TABS = ['sessao'];

  const device = document.getElementById('device');
  const screen = document.getElementById('screen');
  const tabbar = document.getElementById('tabbar');
  let current = null;

  /* ---------- Rotas (hash simples: #inicio, #sessao, #pausas, #ritual) ---------- */
  function routeFromHash() {
    const h = (location.hash || '').slice(1);
    return routes[h] ? h : 'inicio';
  }

  function render(name) {
    current = name;
    P.timers.clearAll();
    P.ui.sheet.close(true);

    const view = document.createElement('div');
    view.className = `view view-${name}`;
    screen.replaceChildren(view);
    screen.scrollTop = 0;

    device.classList.toggle('is-night', name === 'ritual');
    tabbar.hidden = HIDE_TABS.includes(name);
    tabbar.querySelectorAll('.tab').forEach((t) => {
      const on = t.dataset.nav === name;
      t.classList.toggle('is-active', on);
      if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
    });

    routes[name].render(view);
    screen.focus({ preventScroll: true });
  }

  /** Navega para uma tela (atualiza o endereço quando possível) */
  P.go = function go(name) {
    if (!routes[name]) name = 'inicio';
    try {
      if (location.hash.slice(1) !== name) {
        history.pushState(null, '', `#${name}`);
      }
    } catch (_) { /* ambiente sem histórico: segue só com a troca de tela */ }
    render(name);
  };

  window.addEventListener('popstate', () => render(routeFromHash()));
  window.addEventListener('hashchange', () => { if (routeFromHash() !== current) render(routeFromHash()); });

  /* ---------- Cliques globais ---------- */
  document.addEventListener('click', (e) => {
    const close = e.target.closest('[data-sheet-close]');
    if (close) { P.ui.sheet.close(); return; }

    const nav = e.target.closest('[data-nav]');
    if (nav && !nav.disabled) { e.preventDefault(); P.go(nav.dataset.nav); }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && P.ui.sheet.isOpen()) P.ui.sheet.close();
  });

  /* ---------- Barra de abas ---------- */
  tabbar.innerHTML = TABS.map((t) => `
    <button class="tab" data-nav="${t.route}">${P.icon(t.icon)}<span>${t.label}</span></button>`).join('');

  /* ---------- Relógio da barra de status ---------- */
  const clock = document.getElementById('clock');
  const tick = () => {
    const d = new Date();
    clock.textContent = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
  };
  tick();
  setInterval(tick, 20000);

  /* ---------- Painel de apresentação (telas largas) ---------- */
  document.getElementById('stage-info').innerHTML = `
    <div class="info-brand">${P.logo()}<strong>Pausa</strong></div>
    <p class="info-tagline">Recupere seu tempo. Volte para o que importa.</p>
    <p class="info-sub">Protótipo demonstrativo da SenTi Tech. Navegue pelo celular ao lado ou use o roteiro abaixo.</p>
    <div class="info-steps">
      <p>Roteiro de demonstração</p>
      <button class="info-step" data-nav="inicio"><b>1</b> Início</button>
      <button class="info-step" data-nav="sessao"><b>2</b> Sessão com propósito</button>
      <button class="info-step" data-nav="pausas"><b>3</b> Microatividades</button>
      <button class="info-step" data-nav="ritual"><b>4</b> Ritual pré-sono</button>
    </div>
    <button class="info-reset" id="reset">Reiniciar demonstração</button>
    <p class="info-foot">Dados de exemplo. Nada é salvo e nenhuma rede social é aberta.</p>`;

  document.getElementById('reset').addEventListener('click', () => {
    P.state.week.pauses = 12;
    P.state.doneToday.clear();
    P.go('inicio');
    P.ui.toast('Demonstração reiniciada');
  });

  render(routeFromHash());
})(window.Pausa = window.Pausa || {});
