# Pausa — protótipo demonstrativo (SenTi Tech)

Protótipo navegável do app **Pausa**: *Recupere seu tempo. Volte para o que importa.*
Feito para demonstração acadêmica e validação com usuários. Não tem backend, login, banco de dados
nem integração real com redes sociais. Todos os números são **dados de exemplo**.

## Como executar

**Opção 1 — mais simples:** dê dois cliques em `index.html`. Abre no navegador, sem instalar nada.

**Opção 2 — servidor local** (recomendado para abrir no celular pela mesma rede Wi-Fi):

```bash
cd pausa
python3 -m http.server 8000
# ou: npx serve .
```

Acesse `http://localhost:8000`. No celular, use o IP do computador (ex.: `http://192.168.0.10:8000`).

No computador, o app aparece dentro de uma moldura de smartphone, com um roteiro de demonstração ao lado
(em telas largas). No celular, ocupa a tela inteira.

## As quatro telas

| Tela | Endereço | O que demonstra |
|---|---|---|
| 1. Início | `#inicio` | Saudação, tempo recuperado (exemplo), microatividades feitas, atalhos principais |
| 2. Sessão com propósito | `#sessao` | Intenção → rede e duração → pedágio de atenção (pausa de ~1 min) → continuar para a rede (simulado) → "Valeu a pena?" (espelho de intenção) |
| 3. Microatividades | `#pausas` | 6 cartões; cada um abre um painel com a atividade e o botão "Concluir atividade" |
| 4. Ritual pré-sono | `#ritual` | Modo noite; escolha entre respiração, leitura ou reflexão; mensagem final acolhedora |

## Estrutura do projeto

```
pausa/
├── index.html              # estrutura da página e moldura do celular
├── css/
│   ├── tokens.css          # cores, tipografia, raios, tema noite
│   ├── base.css            # reset, palco, moldura, responsividade
│   ├── components.css      # botões, cartões, opções, painel, anel de tempo, respiração
│   └── screens.css         # estilos de cada tela
└── js/
    ├── icons.js            # ícones SVG e logotipo
    ├── data.js             # textos e opções (fácil de editar)
    ├── state.js            # estado local da demonstração
    ├── ui.js               # utilitários: botões, painel, aviso, temporizadores
    ├── components.js       # anel de contagem e respiração guiada
    ├── screens/            # uma tela por arquivo
    │   ├── home.js
    │   ├── session.js
    │   ├── activities.js
    │   └── ritual.js
    └── app.js              # rotas, barra de abas, relógio, painel de apresentação
```

Tecnologia: HTML, CSS e JavaScript puro, sem dependências nem etapa de build.
Para mudar textos, atividades ou opções, edite `js/data.js`. Para mudar cores, edite `css/tokens.css`.

## Observações

- A fonte Manrope vem do Google Fonts; sem internet, o app usa a fonte do sistema.
- Recarregar a página reinicia a demonstração.
- Os ícones das redes sociais são genéricos (câmera, nota musical, play), sem logotipos de marca.
