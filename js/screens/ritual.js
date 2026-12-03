/* TELA 4 — RITUAL PRÉ-SONO (modo noite)
   Fases: choose → active → end */
(function (P) {
  P.screens = P.screens || {};
  const { btn, select } = P.ui;
  const D = P.data;

  /* Céu com lua e estrelas (SVG simples, animação leve) */
  const sky = () => `
    <div class="sky" aria-hidden="true">
      <svg viewBox="0 0 390 170" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="#B9B6F3" stop-opacity=".28"/>
            <stop offset="1" stop-color="#B9B6F3" stop-opacity="0"/>
          </radialGradient>
          <mask id="crescent">
            <rect width="390" height="170" fill="#fff"/>
            <circle cx="214" cy="74" r="34" fill="#000"/>
          </mask>
        </defs>
        <circle cx="195" cy="88" r="80" fill="url(#glow)"/>
        <g class="moon"><circle cx="195" cy="88" r="38" fill="#E9E7FF" mask="url(#crescent)"/></g>
        <circle class="star" cx="62" cy="40" r="1.8"/>
        <circle class="star" cx="104" cy="104" r="1.2"/>
        <circle class="star" cx="140" cy="30" r="1.4"/>
        <circle class="star" cx="262" cy="34" r="1.6"/>
        <circle class="star" cx="300" cy="112" r="1.2"/>
        <circle class="star" cx="336" cy="56" r="2"/>
        <circle class="star" cx="44" cy="136" r="1.4"/>
        <circle class="star" cx="352" cy="146" r="1.3"/>
      </svg>
    </div>`;

  function render(view) {
    const r = { phase: 'choose', choice: 'respiracao' };
    let breath = null;
    const option = () => D.ritual.find((o) => o.id === r.choice);

    const T = {
      choose: () => `
        ${P.ui.topbar({ title: 'Ritual pré-sono' })}
        ${sky()}
        <h1 class="title">Está chegando a hora de descansar.</h1>
        <p class="lead">Deixe o celular de lado por alguns minutos. Escolha como quer encerrar o dia.</p>
        <div class="night-options" role="radiogroup" aria-label="Atividade de relaxamento">
          ${D.ritual.map((o) => `
            <button class="night-opt ${r.choice === o.id ? 'is-selected' : ''}" role="radio" aria-checked="${r.choice === o.id}" data-opt="${o.id}">
              <span class="tile">${P.icon(o.icon)}</span>
              <span><strong>${o.title}</strong><small>${o.desc}</small></span>
              <em>${o.min} min</em>
            </button>`).join('')}
        </div>
        <footer class="view-footer">
          ${btn({ label: 'Iniciar atividade', icon: 'moon', attrs: 'data-act="start"' })}
          <button class="btn btn-ghost btn-block" data-act="finish">Concluir ritual</button>
        </footer>`,

      active: () => {
        const o = option();
        let content = '';
        if (o.id === 'respiracao') {
          content = `
            <div class="breath-host"></div>
            <p class="demo-note" style="margin-top:4px">Inspire pelo nariz e solte o ar devagar pela boca.</p>`;
        } else if (o.id === 'leitura') {
          content = `<article class="night-reading">${o.paragraphs.map((p) => `<p>${p}</p>`).join('')}</article>`;
        } else {
          content = `
            <div class="prompts">${o.prompts.map((p) => `<div class="prompt">${P.icon('sparkle')}<span>${p}</span></div>`).join('')}</div>
            <label class="section-label" for="night-note" style="display:block">Se quiser, escreva só para você</label>
            <textarea id="night-note" class="night-note" placeholder="Hoje eu…"></textarea>
            <p class="demo-note">Nada é salvo neste protótipo.</p>`;
        }
        return `
          ${P.ui.topbar({ title: o.title, backAttr: 'data-act="back"', backLabel: 'Trocar atividade' })}
          <p class="kicker" style="margin-top:12px">${o.min} min · sem pressa</p>
          <h1 class="title">${o.title}</h1>
          <div style="margin-top:22px">${content}</div>
          <footer class="view-footer">
            ${btn({ label: 'Concluir ritual', icon: 'check', attrs: 'data-act="finish"' })}
          </footer>`;
      },

      end: () => `
        <div class="night-end">
        ${sky()}
        <div class="goodnight">
          <h1 class="title">Por hoje, está tudo bem.</h1>
          <p class="lead">Descanse e aproveite sua pausa.</p>
          <p class="goodnight-sign">Boa noite, ${P.state.userName}.</p>
        </div>
        </div>
        <footer class="view-footer">
          <button class="btn btn-ghost btn-block" data-nav="inicio">Voltar ao início</button>
        </footer>`,
    };

    function draw() {
      P.timers.clearAll();
      view.innerHTML = T[r.phase]();
      view.style.animation = 'none'; void view.offsetWidth; view.style.animation = '';
      document.getElementById('screen').scrollTop = 0;

      if (r.phase === 'active' && r.choice === 'respiracao') {
        breath = P.components.breathing(view.querySelector('.breath-host'), { inhale: 4, exhale: 6, rounds: 6 });
        P.timers.timeout(() => breath.start(), 900);
      }
    }

    view.addEventListener('click', (e) => {
      const t = e.target.closest('button');
      if (!t || t.disabled) return;
      if (t.dataset.opt) { r.choice = t.dataset.opt; select(view, '[data-opt]', t); return; }
      switch (t.dataset.act) {
        case 'start': r.phase = 'active'; draw(); break;
        case 'back': r.phase = 'choose'; draw(); break;
        case 'finish': P.store.completePause(); r.phase = 'end'; draw(); break;
        default: break;
      }
    });

    draw();
  }

  P.screens.ritual = { render };
})(window.Pausa = window.Pausa || {});
