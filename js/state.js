/* Estado local da demonstração (some ao recarregar a página — de propósito) */
(function (P) {
  P.state = {
    userName: 'Lucas',
    /* Dados de exemplo dos últimos 7 dias (minutos recuperados por dia) */
    week: {
      minutes: [12, 18, 9, 20, 15, 16, 12],
      pauses: 12,
    },
    doneToday: new Set(), // ids das microatividades concluídas nesta sessão
  };

  P.store = {
    /** Registra uma microatividade concluída (atualiza o indicador da tela inicial) */
    completePause(activityId) {
      P.state.week.pauses += 1;
      if (activityId) P.state.doneToday.add(activityId);
    },
    recoveredMinutes() {
      return P.state.week.minutes.reduce((a, b) => a + b, 0);
    },
  };
})(window.Pausa = window.Pausa || {});
