/* TELA 3 — MICROATIVIDADES (cartões + painel de detalhes) */
(function (P) {
  P.screens = P.screens || {};
  const { btn } = P.ui;
  const D = P.data;

  /* Conteúdo do painel conforme o tipo de atividade */
  const body = {
    steps: (a) => `<ol class="steps">${a.steps.map((x) => `<li><span>${x}</span></li>`).join('')}</ol>`,
    text: (a) => `<div class="read-box">${a.text}</div>`,
    reading: (a) => `<article class="reading">${a.paragraphs.map((p) => `<p>${p}</p>`).join('')}</article>`,
    quiz: (a) => `
      <p class="quiz-q">${a.question}</p>
      <div class="quiz-opts">${a.options.map((o, i) => `<button class="quiz-opt" data-q="${i}">${o}</button>`).join('')}</div>
      <div class="quiz-fb" hidden></div>`,
    breathing: () => `
      <div class="breath-host"></div>
      <button class="btn btn-soft btn-block" data-breath-start>${P.icon('wind')}<span>Começar respiração</span></button>`,
    contact: (a) => `
      <p class="section-label" style="margin-top:0">Ideias de mensagem</p>
      <div class="msg-list" role="radiogroup">${a.messages.map((m) => `<button class="msg" role="radio" aria-checked="false" data-msg>${m}</button>`).join('')}</div>
      <p class="demo-note">No app, você escolheria um contato. Aqui é só uma demonstração.</p>`,
  };

  function card(a) {
    const done = P.state.doneToday.has(a.id);
    return `
      <button class="act-card" data-activity="${a.id}" aria-label="${a.title}, ${a.catLabel}, ${a.min} min${done ? ', concluída' : ''}">
        <span class="tile cat-${a.cat}">${P.icon(a.icon)}</span>
        <span class="card-cat">${a.catLabel}</span>
        <strong class="act-title">${a.title}</strong>
        <span class="act-meta">${P.icon('clock')} ${a.min} min</span>
        ${done ? `<span class="act-done">${P.icon('check')}</span>` : ''}
      </button>`;
  }

  function openActivity(a, refresh) {
    let breath = null;

    P.ui.sheet.open({
      html: `
        <div class="sheet-head">
          <span class="tile cat-${a.cat}">${P.icon(a.icon)}</span>
          <div><p class="card-cat">${a.catLabel} · ${a.min} min</p><h2 class="sheet-title" id="sheet-title">${a.title}</h2></div>
        </div>
        <p class="sheet-text" style="margin-bottom:18px">${a.intro}</p>
        ${body[a.type](a)}
        <div class="sheet-foot">${btn({ label: 'Concluir atividade', icon: 'check', attrs: 'data-finish' })}</div>`,

      onMount(inner) {
        if (a.type === 'breathing') {
          breath = P.components.breathing(inner.querySelector('.breath-host'), { inhale: 4, exhale: 4, rounds: 4 });
        }

        inner.addEventListener('click', (e) => {
          const t = e.target.closest('button');
          if (!t || t.disabled) return;

          if (t.hasAttribute('data-breath-start')) { breath.start(); t.hidden = true; return; }

          if (t.dataset.q !== undefined) {
            const chosen = Number(t.dataset.q);
            inner.querySelectorAll('.quiz-opt').forEach((o, i) => {
              o.disabled = true;
              if (i === a.answer) o.classList.add('is-right');
              else if (i === chosen) o.classList.add('is-wrong');
            });
            const fb = inner.querySelector('.quiz-fb');
            fb.innerHTML = `<strong>${chosen === a.answer ? 'Isso mesmo!' : `A resposta é: ${a.options[a.answer]}.`}</strong> ${a.explain}`;
            fb.hidden = false;
            return;
          }

          if (t.hasAttribute('data-msg')) { P.ui.select(inner, '[data-msg]', t); return; }

          if (t.hasAttribute('data-finish')) {
            if (breath) breath.stop();
            P.store.completePause(a.id);
            inner.innerHTML = `
              ${P.ui.success({ title: 'Atividade concluída', text: 'Mais uma pausa no seu dia. Pequenas escolhas como essa somam.' })}
              <div class="sheet-foot">${btn({ label: 'Fechar', variant: 'soft', attrs: 'data-sheet-close' })}</div>`;
            refresh();
          }
        });
      },
      onClose() { if (breath) breath.stop(); },
    });
  }

  P.screens.activities = {
    render(view) {
      view.innerHTML = `
        <header class="page-head">
          <h1 class="title">Microatividades</h1>
          <p class="lead">Pequenas alternativas ao feed. Escolha uma e faça agora mesmo.</p>
        </header>
        <div class="act-grid">${D.activities.map(card).join('')}</div>
        <p class="demo-note">Conteúdos de exemplo para demonstração.</p>`;

      const grid = view.querySelector('.act-grid');
      const refresh = () => { grid.innerHTML = D.activities.map(card).join(''); };

      grid.addEventListener('click', (e) => {
        const t = e.target.closest('[data-activity]');
        if (!t) return;
        openActivity(D.activities.find((a) => a.id === t.dataset.activity), refresh);
      });
    },
  };
})(window.Pausa = window.Pausa || {});
