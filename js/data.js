/* Conteúdo estático do protótipo (textos, opções e dados de exemplo) */
(function (P) {
  P.data = {
    /* ---------- Sessão com propósito ---------- */
    intents: [
      { id: 'mensagens', label: 'Responder mensagens', icon: 'message' },
      { id: 'publicacao', label: 'Ver uma publicação', icon: 'image' },
      { id: 'pesquisar', label: 'Pesquisar algo', icon: 'search' },
      { id: 'livre', label: 'Passar um tempo livre', icon: 'coffee' },
      { id: 'outro', label: 'Outro', icon: 'dots' },
    ],

    networks: [
      { id: 'instagram', name: 'Instagram', icon: 'camera' },
      { id: 'tiktok', name: 'TikTok', icon: 'music' },
      { id: 'youtube', name: 'YouTube', icon: 'play' },
    ],

    durations: [5, 10, 15],

    /* Pedágio de atenção: microatividades de ~1 minuto */
    toll: [
      {
        title: 'Alongamento rápido',
        icon: 'stretch',
        cat: 'corpo',
        text: 'Afaste-se um pouco da tela, levante e alongue os braços por alguns segundos.',
      },
      {
        title: 'Descanso para os olhos',
        icon: 'eye',
        cat: 'curiosidade',
        text: 'Olhe para algo distante, pela janela ou no fim do cômodo, e deixe os olhos relaxarem.',
      },
      {
        title: 'Três respirações',
        icon: 'wind',
        cat: 'respiracao',
        text: 'Inspire pelo nariz contando até quatro e solte o ar devagar pela boca. Repita três vezes.',
      },
    ],

    /* Espelho de intenção */
    answers: [
      {
        id: 'sim', label: 'Sim', icon: 'smile',
        title: 'Que bom!',
        text: 'Você usou a rede do jeito que planejou. Isso é tempo bem aproveitado.',
      },
      {
        id: 'mais', label: 'Mais ou menos', icon: 'meh',
        title: 'Tudo bem.',
        text: 'Na próxima vez, uma intenção mais específica ou um tempo menor pode ajudar.',
      },
      {
        id: 'nao', label: 'Não', icon: 'frown',
        title: 'Acontece com todo mundo.',
        text: 'Perceber isso já é um passo. Que tal trocar os próximos minutos por uma microatividade?',
      },
    ],

    /* ---------- Microatividades ---------- */
    activities: [
      {
        id: 'alongamento', type: 'steps', cat: 'corpo', catLabel: 'Corpo',
        title: 'Alongamento rápido', icon: 'stretch', min: 1,
        intro: 'Solte a tensão dos ombros e do pescoço sem sair do lugar.',
        steps: [
          'Afaste o celular e fique de pé.',
          'Entrelace os dedos e estique os braços para cima por 15 segundos.',
          'Gire os ombros para trás, bem devagar, cinco vezes.',
          'Respire fundo e volte quando quiser.',
        ],
      },
      {
        id: 'curiosidade', type: 'text', cat: 'curiosidade', catLabel: 'Curiosidade',
        title: 'Curiosidade do dia', icon: 'bulb', min: 1,
        intro: 'Uma coisa nova para pensar no lugar do próximo vídeo.',
        text: 'Os polvos têm três corações: dois levam sangue às brânquias e um bombeia para o resto do corpo. E o sangue deles é azulado, por causa de uma proteína rica em cobre.',
      },
      {
        id: 'leitura', type: 'reading', cat: 'leitura', catLabel: 'Leitura',
        title: 'Leitura de um pequeno texto', icon: 'book', min: 2,
        intro: '“O intervalo” — um texto curto para ler com calma.',
        paragraphs: [
          'Existe um momento curto entre o impulso e a ação. Ele dura menos de um segundo, mas é ali que mora a escolha.',
          'Quando a mão procura o celular sem pedir licença, esse intervalo some. Quando a gente percebe o gesto, ele volta.',
          'Não é preciso lutar contra a vontade, nem se cobrar por ela. Basta notar: “eu ia abrir o feed agora”. Só isso já devolve um pouco do controle. O resto vem com a prática, uma pausa de cada vez.',
        ],
      },
      {
        id: 'quiz', type: 'quiz', cat: 'conhecimento', catLabel: 'Conhecimento',
        title: 'Pergunta de conhecimento geral', icon: 'question', min: 1,
        intro: 'Escolha uma resposta. Não vale pesquisar!',
        question: 'Qual é o maior órgão do corpo humano?',
        options: ['Fígado', 'Pele', 'Cérebro', 'Pulmões'],
        answer: 1,
        explain: 'A pele cobre o corpo inteiro e, em um adulto, pode pesar alguns quilos. Ela protege, ajuda a regular a temperatura e nos dá o tato.',
      },
      {
        id: 'respiracao', type: 'breathing', cat: 'respiracao', catLabel: 'Respiração',
        title: 'Exercício de respiração', icon: 'wind', min: 1,
        intro: 'Siga o círculo: inspire quando ele cresce, solte o ar quando ele diminui.',
      },
      {
        id: 'contato', type: 'contact', cat: 'conexao', catLabel: 'Conexão',
        title: 'Entre em contato com alguém especial', icon: 'heart', min: 2,
        intro: 'Pense em alguém de quem você gosta e mande uma mensagem curta. Não precisa de motivo.',
        messages: [
          'Lembrei de você hoje. Como você está?',
          'Vamos marcar um café essa semana?',
          'Vi uma coisa que me fez pensar em você.',
        ],
      },
    ],

    /* ---------- Ritual pré-sono ---------- */
    ritual: [
      {
        id: 'respiracao', title: 'Respiração lenta', icon: 'wind', min: 2,
        desc: 'Inspire em 4 tempos e solte em 6. Ajuda o corpo a desacelerar.',
      },
      {
        id: 'leitura', title: 'Pequeno texto para leitura', icon: 'book', min: 3,
        desc: 'Um texto curto e tranquilo para encerrar o dia.',
        paragraphs: [
          'A noite não pede nada de você. As mensagens podem esperar e os vídeos continuam lá amanhã.',
          'Agora é a hora de deixar o dia assentar, como a poeira que pousa devagar quando o vento para.',
          'Solte os ombros. Afrouxe a mandíbula. Repare no peso do corpo sobre a cama. Você fez o que dava para fazer hoje, e isso basta.',
        ],
      },
      {
        id: 'reflexao', title: 'Reflexão sobre o dia', icon: 'pen', min: 2,
        desc: 'Três perguntas simples para fechar o dia com leveza.',
        prompts: [
          'Uma coisa boa que aconteceu hoje',
          'Algo que você aprendeu',
          'O que pode ficar para amanhã',
        ],
      },
    ],
  };
})(window.Pausa = window.Pausa || {});
