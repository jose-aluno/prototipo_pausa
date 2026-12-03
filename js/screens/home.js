/* TELA 1 — INÍCIO */
(function (P) {
  P.screens = P.screens || {};

  const DAY = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  function greeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Bom dia';
    if (h < 18) return 'Boa tarde';
    return 'Boa noite';
  }

  function formatMinutes(total) {
    const h = Math.floor(total / 60);
    const m = total % 60;
    return h ? `${h}h ${String(m).padStart(2, '0')}min` : `${m} min`;
  }

  /** Rótulos dos últimos 7 dias, terminando em "Hoje" */
  function lastSevenDays() {
    const today = new Date().getDay();
    return Array.from({ length: 7 }, (_, i) => (i === 6 ? 'Hoje' : DAY[(today - 6 + i + 7) % 7]));
  }

  function bars(minutes) {
    const max = Math.max(...minutes);
    const labels = lastSevenDays();
    return minutes
      .map((m, i) => `
        <div class="bar ${i === 6 ? 'is-today' : ''}" title="${m} min">
          <div class="bar-track"><span class="bar-fill" style="height:${Math.round((m / max) * 100)}%; animation-delay:${i * 0.05}s"></span></div>
          <em>${labels[i]}</em>
        </div>`)
      .join('');
  }

  P.screens.home = {
    render(view) {
      const { userName, week } = P.state;

      view.innerHTML = `
        <header class="home-top">
          <div class="brand">${P.logo()}<span class="brand-name">Pausa</span></div>
          <span class="avatar" role="img" aria-label="Perfil de ${userName}">${userName[0]}</span>
        </header>

        <section class="hello">
          <h1 class="title">${greeting()}, ${userName}.</h1>
          <p class="lead">Antes do próximo scroll, um respiro.</p>
        </section>

        <section class="card stats" aria-label="Resumo dos últimos 7 dias">
          <div class="stats-head">
            <div>
              <p class="card-cat">Tempo recuperado</p>
              <p class="stat-big">${formatMinutes(P.store.recoveredMinutes())}</p>
              <p class="stat-sub">nos últimos 7 dias</p>
            </div>
            <span class="tag">Dados de exemplo</span>
          </div>
          <div class="bars" aria-hidden="true">${bars(week.minutes)}</div>
          <div class="stats-foot">
            ${P.icon('leaf')}
            <span><strong>${week.pauses} microatividades</strong> feitas no lugar do feed</span>
          </div>
        </section>

        <section class="actions">
          <button class="action action-primary" data-nav="sessao">
            <span class="action-ic">${P.icon('sparkle')}</span>
            <span class="action-text">
              <strong>Quero acessar uma rede social</strong>
              <small>Defina sua intenção primeiro</small>
            </span>
            ${P.icon('arrowRight', 'action-arrow')}
          </button>

          <button class="action action-night" data-nav="ritual">
            <span class="action-ic">${P.icon('moon')}</span>
            <span class="action-text">
              <strong>Hora de desacelerar</strong>
              <small>Ritual pré-sono · cerca de 3 min</small>
            </span>
            ${P.icon('arrowRight', 'action-arrow')}
          </button>
        </section>

        <button class="row-link" data-nav="pausas">
          <span class="tile">${P.icon('leaf')}</span>
          <span><strong>Microatividades</strong><small>6 alternativas rápidas ao feed</small></span>
          ${P.icon('arrowRight')}
        </button>
      `;
    },
  };
})(window.Pausa = window.Pausa || {});
