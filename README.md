# Pausa em Angular

Versão Angular 22 do protótipo demonstrativo do Pausa, da SenTi Tech. A interface exibe uma moldura de celular com roteiro de apresentação no desktop e ocupa a tela inteira no celular.

## Executar

Na pasta `pausa-angular`, use npm e uma [versão do Node.js compatível com Angular 22](https://angular.dev/reference/versions).

```bash
npm ci
npm start
```

Abra [http://localhost:4200](http://localhost:4200). Para testar em um celular na mesma rede, execute `npm start -- --host 0.0.0.0` e use o IP do computador na porta 4200.

## Telas

| Rota | Fluxo |
| --- | --- |
| `#inicio` | Saudação, gráfico da semana, contador de microatividades e atalhos |
| `#sessao` | Intenção, escolha da rede e duração, pedágio de atenção, sessão simulada e reflexão |
| `#pausas` | Seis microatividades com painel de detalhes, quiz, respiração e sugestões de mensagem |
| `#ritual` | Modo noturno com respiração, leitura e reflexão sobre o dia |

Os indicadores usam dados de exemplo. As conclusões ficam em memória durante a demonstração e são apagadas ao recarregar a página ou ao clicar em **Reiniciar demonstração**. Sessões em redes sociais e sugestões de mensagens são simuladas.

## Estrutura

As telas usam componentes Angular independentes e o Angular Router. Os textos e as opções ficam em `src/app/core/pausa-data.ts`, e o estado da demonstração fica em `src/app/core/pausa-state.ts`. Os componentes comuns ficam em `src/app/shared`, e os estilos em `src/styles`.

O comando `npm run build` gera os arquivos estáticos em `dist/pausa-angular/browser`. A fonte Manrope é carregada pelo navegador via Google Fonts, com a fonte do sistema como alternativa.
