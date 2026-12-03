/* TELA 2 — SESSÃO COM PROPÓSITO, PEDÁGIO DE ATENÇÃO E ESPELHO DE INTENÇÃO
   Uma única tela com etapas internas: intent → setup → toll → done → open → reflect */
(function (P) {
  P.screens = P.screens || {};
  const { esc, btn, select } = P.ui;
  const D = P.data;

  const STAGES = ['Intenção', 'Rede e tempo', 'Pausa', 'Reflexão'];
  const STAGE_OF = { intent: 0, setup: 1, toll: 2, done: 2, open: 3, reflect: 3 };

  function render(view) {
    const s = { step: 'intent', intent: null, other: '', net: null, dur: null, toll: 0, answer: null };
    const screen = document.getElementById('screen');

    view.innerHTML = `
      ${P.ui.topbar({ title: 'Sessão com propósito' })}
      <div class="progress" aria-hidden="true">${STAGES.map(() => '<span></span>').join('')}</div>
      <p class="progress-label"></p>
      <div class="flow"></div>`;

    const flow = view.querySelector('.flow');
    const segments = view.querySelectorAll('.progress span');
    const stageLabel = view.querySelector('.progress-label');

    const intent = () => D.intents.find((i) => i.id === s.intent);
    const net = () => D.networks.find((n) => n.id === s.net);
    const intentText = () => (s.intent === 'outro' ? (s.other.trim() || 'Outro motivo') : intent().label);

    /* ---------- Modelos de cada etapa ---------- */
    const T = {
      intent: () => `
        <h1 class="title">O que você veio fazer?</h1>
        <p class="lead">Ter uma intenção clara ajuda a entrar e sair no seu tempo.</p>
        <div class="options" role="radiogroup" aria-label="Intenção">
          ${D.intents.map((i) => `
            <button class="option ${s.intent === i.id ? 'is-selected' : ''}" role="radio" aria-checked="${s.intent === i.id}" data-intent="${i.id}">
              ${P.icon(i.icon)}<span class="option-label">${i.label}</span>
              <span class="check-dot">${P.icon('check')}</span>
            </button>`).join('')}
        </div>
        <div class="other-field ${s.intent === 'outro' ? '' : 'is-hidden'}">
          <label for="other-input">Conte em poucas palavras</label>
          <input id="other-input" class="field" maxlength="40" autocomplete="off" placeholder="Ex.: ver o perfil de um amigo" value="${esc(s.other)}">
        </div>
        <footer class="view-footer">
          ${btn({ label: 'Continuar', iconAfter: 'arrowRight', attrs: `data-act="to-setup" ${s.intent ? '' : 'disabled'}` })}
        </footer>`,

      setup: () => `
        <h1 class="title">Onde e por quanto tempo?</h1>
        <p class="lead">Escolha a rede e um tempo que faça sentido para a sua intenção.</p>

        <p class="section-label">Rede social</p>
        <div class="net-grid" role="radiogroup" aria-label="Rede social">
          ${D.networks.map((n) => `
            <button class="net ${s.net === n.id ? 'is-selected' : ''}" role="radio" aria-checked="${s.net === n.id}" data-net="${n.id}">
              <span class="tile">${P.icon(n.icon)}</span><span>${n.name}</span>
            </button>`).join('')}
        </div>

        <p class="section-label">Duração</p>
        <div class="segmented" role="radiogroup" aria-label="Duração">
          ${D.durations.map((d) => `
            <button class="seg ${s.dur === d ? 'is-selected' : ''}" role="radio" aria-checked="${s.dur === d}" data-dur="${d}">
              <strong>${d}</strong><span>min</span>
            </button>`).join('')}
        </div>

        <div class="recap" id="recap"></div>

        <footer class="view-footer">
          ${btn({ label: 'Confirmar', iconAfter: 'arrowRight', attrs: 'data-act="to-toll" disabled' })}
          <button class="btn btn-ghost btn-block" data-act="to-intent">Trocar intenção</button>
        </footer>`,

      toll: () => {
        const t = D.toll[s.toll];
        return `
          <span class="toll-badge">${P.icon('sparkle')} Pedágio de atenção</span>
          <h1 class="title">Antes de continuar, que tal uma pausa rápida?</h1>
          <div class="card toll-card">
            <div class="toll-top">
              <span class="tile cat-${t.cat}">${P.icon(t.icon)}</span>
              <div><p class="card-cat">Microatividade · cerca de 1 min</p><h2>${t.title}</h2></div>
            </div>
            <p class="toll-text">${t.text}</p>
            <div id="ring"></div>
            <button class="link-btn" data-act="swap">${P.icon('refresh')} Sugerir outra pausa</button>
          </div>
          <footer class="view-footer">
            ${btn({ label: 'Concluir atividade', icon: 'check', attrs: 'data-act="complete"' })}
          </footer>`;
      },

      done: () => `
        ${P.ui.success({ title: 'Boa pausa!', text: 'Você deu um respiro para o corpo e para a mente. Agora, siga com a sua intenção.' })}
        <div class="card mirror">
          <p class="card-cat">Sua intenção para esta sessão</p>
          <p class="mirror-text">${esc(intentText())}</p>
          <div class="chips-row">
            <span class="pill">${P.icon(net().icon)} ${net().name}</span>
            <span class="pill">${P.icon('clock')} ${s.dur} min</span>
          </div>
        </div>
        <footer class="view-footer">
          ${btn({ label: `Continuar para ${net().name}`, iconAfter: 'arrowRight', attrs: 'data-act="to-open"' })}
          <button class="btn btn-ghost btn-block" data-nav="inicio">Mudei de ideia, voltar ao início</button>
        </footer>`,

      open: () => `
        <div class="handoff">
          <div class="handoff-orb">${P.icon(net().icon)}</div>
          <h1 class="title center">Aproveite seus ${s.dur} minutos</h1>
          <p class="lead center">Aqui o Pausa abriria o ${net().name}. Quando o tempo acabar, ele volta com uma pergunta rápida.</p>
          <div class="session-timer"><span class="live-dot"></span> Sessão em andamento · <strong id="time-left">${s.dur}:00</strong></div>
          <p class="demo-note">Demonstração: o ${net().name} não é aberto neste protótipo.</p>
        </div>
        <footer class="view-footer">
          ${btn({ label: 'Simular fim da sessão', iconAfter: 'arrowRight', attrs: 'data-act="to-reflect"' })}
        </footer>`,

      reflect: () => `
        <p class="kicker">Espelho de intenção</p>
        <h1 class="title">Valeu a pena?</h1>
        <p class="lead">Você entrou no ${net().name} para <strong>${esc(intentText().toLowerCase())}</strong> por ${s.dur} minutos.</p>
        <div class="answers" role="radiogroup" aria-label="Valeu a pena?">
          ${D.answers.map((a) => `
            <button class="answer" role="radio" aria-checked="false" data-ans="${a.id}">
              ${P.icon(a.icon)}<span>${a.label}</span>
            </button>`).join('')}
        </div>
        <div class="feedback" id="feedback" hidden></div>
        <footer class="view-footer">
          ${btn({ label: 'Voltar ao início', attrs: 'data-nav="inicio" id="finish" disabled' })}
        </footer>`,
    };

    /* ---------- Comportamento após desenhar cada etapa ---------- */
    const after = {
      setup: updateSetup,
      toll() {
        const ring = P.components.ring(flow.querySelector('#ring'), 60, {
          onDone: () => flow.querySelector('[data-act="complete"]').classList.add('is-ready'),
        });
        ring.start();
      },
      open() {
        let left = s.dur * 60;
        const out = flow.querySelector('#time-left');
        P.timers.interval(() => {
          left = Math.max(left - 1, 0);
          out.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
        }, 1000);
      },
    };

    function updateSetup() {
      const ready = Boolean(s.net && s.dur);
      flow.querySelector('[data-act="to-toll"]').disabled = !ready;
      const recap = flow.querySelector('#recap');
      recap.innerHTML = `
        <span class="pill">${P.icon(intent().icon)} ${esc(intentText())}</span>
        ${s.net ? `<span class="pill">${P.icon(net().icon)} ${net().name}</span>` : ''}
        ${s.dur ? `<span class="pill">${P.icon('clock')} ${s.dur} min</span>` : ''}`;
    }

    function showFeedback() {
      const a = D.answers.find((x) => x.id === s.answer);
      const box = flow.querySelector('#feedback');
      box.innerHTML = `
        <div class="card">
          <strong>${a.title}</strong>
          <p>${a.text}</p>
          ${a.id === 'nao' ? `<button class="btn btn-soft btn-block" data-nav="pausas">${P.icon('leaf')}<span>Ver microatividades</span></button>` : ''}
        </div>`;
      box.hidden = false;
      // reinicia a animação de entrada a cada nova resposta
      box.style.animation = 'none'; void box.offsetWidth; box.style.animation = '';
      flow.querySelector('#finish').disabled = false;
    }

    function draw() {
      P.timers.clearAll();
      const stage = STAGE_OF[s.step];
      segments.forEach((seg, i) => {
        seg.classList.toggle('is-done', i < stage);
        seg.classList.toggle('is-current', i === stage);
      });
      stageLabel.textContent = `Etapa ${stage + 1} de 4 · ${STAGES[stage]}`;
      flow.innerHTML = T[s.step]();
      flow.classList.remove('flow-in'); void flow.offsetWidth; flow.classList.add('flow-in');
      screen.scrollTop = 0;
      if (after[s.step]) after[s.step]();
    }

    const goTo = (step) => { s.step = step; draw(); };

    /* ---------- Eventos (delegação) ---------- */
    view.addEventListener('click', (e) => {
      const t = e.target.closest('button');
      if (!t || t.disabled) return;

      if (t.dataset.intent) {
        s.intent = t.dataset.intent;
        select(flow, '[data-intent]', t);
        const other = flow.querySelector('.other-field');
        other.classList.toggle('is-hidden', s.intent !== 'outro');
        if (s.intent === 'outro') flow.querySelector('#other-input').focus();
        flow.querySelector('[data-act="to-setup"]').disabled = false;
        return;
      }
      if (t.dataset.net) { s.net = t.dataset.net; select(flow, '[data-net]', t); updateSetup(); return; }
      if (t.dataset.dur) { s.dur = Number(t.dataset.dur); select(flow, '[data-dur]', t); updateSetup(); return; }
      if (t.dataset.ans) { s.answer = t.dataset.ans; select(flow, '[data-ans]', t); showFeedback(); return; }

      switch (t.dataset.act) {
        case 'to-intent': goTo('intent'); break;
        case 'to-setup': goTo('setup'); break;
        case 'to-toll': goTo('toll'); break;
        case 'swap': s.toll = (s.toll + 1) % D.toll.length; goTo('toll'); break;
        case 'complete': P.store.completePause(); goTo('done'); break;
        case 'to-open': goTo('open'); break;
        case 'to-reflect': goTo('reflect'); break;
        default: break;
      }
    });

    view.addEventListener('input', (e) => {
      if (e.target.id === 'other-input') s.other = e.target.value;
    });

    view.addEventListener('keydown', (e) => {
      if (e.target.id === 'other-input' && e.key === 'Enter') goTo('setup');
    });

    draw();
  }

  P.screens.session = { render };
})(window.Pausa = window.Pausa || {});
