/* Componentes animados reutilizáveis: anel de tempo e respiração guiada */
(function (P) {
  P.components = {};

  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  /**
   * Anel de contagem regressiva.
   * ring(el, segundos, { onDone }) → { start() }
   */
  P.components.ring = function ring(el, seconds, { onDone } = {}) {
    const R = 52;
    const C = 2 * Math.PI * R;
    el.innerHTML = `
      <div class="ring" role="timer" aria-label="Tempo da pausa">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle class="ring-track" cx="60" cy="60" r="${R}"/>
          <circle class="ring-bar" cx="60" cy="60" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="0" transform="rotate(-90 60 60)"/>
        </svg>
        <div class="ring-text"><strong>${fmt(seconds)}</strong><span>aprox. 1 min</span></div>
      </div>`;
    const bar = el.querySelector('.ring-bar');
    const label = el.querySelector('.ring-text strong');
    const sub = el.querySelector('.ring-text span');
    let left = seconds;
    let id = null;

    return {
      start() {
        if (id) return;
        sub.textContent = 'restante';
        id = P.timers.interval(() => {
          left -= 1;
          bar.style.strokeDashoffset = String(C * (1 - left / seconds));
          label.textContent = fmt(Math.max(left, 0));
          if (left <= 0) {
            P.timers.clear(id);
            label.textContent = 'Pronto';
            sub.textContent = 'pode concluir';
            if (onDone) onDone();
          }
        }, 1000);
      },
    };
  };

  /**
   * Respiração guiada: um círculo que cresce (inspirar) e diminui (soltar o ar).
   * breathing(el, { inhale, exhale, rounds, onDone }) → { start(), stop() }
   */
  P.components.breathing = function breathing(el, { inhale = 4, exhale = 4, rounds = 4, onDone } = {}) {
    const total = (inhale + exhale) * rounds;
    const totalLabel = total < 60 ? `${total} segundos` : `cerca de ${Math.round(total / 60)} min`;
    el.innerHTML = `
      <div class="breath">
        <div class="breath-stage"><div class="breath-orb"><div class="breath-core"></div></div></div>
        <p class="breath-label" aria-live="polite">Pronto para começar?</p>
        <p class="breath-count">${rounds} ciclos · ${totalLabel}</p>
      </div>`;
    const orb = el.querySelector('.breath-orb');
    const label = el.querySelector('.breath-label');
    const count = el.querySelector('.breath-count');
    let round = 0;
    let tick = null;
    let running = false;

    function phase(name, secs, scale, next) {
      label.textContent = name;
      orb.style.transitionDuration = `${secs}s`;
      orb.style.transform = `scale(${scale})`;
      let left = secs;
      count.textContent = `${left} · ciclo ${round} de ${rounds}`;
      tick = P.timers.interval(() => {
        left -= 1;
        if (left > 0) {
          count.textContent = `${left} · ciclo ${round} de ${rounds}`;
        } else {
          P.timers.clear(tick);
          next();
        }
      }, 1000);
    }

    function cycle() {
      if (round >= rounds) {
        running = false;
        label.textContent = 'Muito bem.';
        count.textContent = 'Respiração concluída';
        orb.style.transitionDuration = '1.2s';
        orb.style.transform = 'scale(.7)';
        if (onDone) onDone();
        return;
      }
      round += 1;
      phase('Inspire', inhale, 1, () => phase('Solte o ar', exhale, 0.6, cycle));
    }

    return {
      start() {
        if (running) return;
        running = true;
        round = 0;
        cycle();
      },
      stop() {
        if (tick) P.timers.clear(tick);
        running = false;
      },
    };
  };
})(window.Pausa = window.Pausa || {});
