# Implementation Plan: Flashcards de Estudo

**Branch**: `001-study-flashcards` (trabalho feito em `main`) | **Date**: 2026-12-03, revisto a 2026-12-04 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-study-flashcards/spec.md`

## Summary

App de flashcards de cultura geral com três ações centrais: virar, marcar ("Sei"/"Rever") e navegar,
mais baralhar e um resumo final. É um site estático sem bibliotecas nem build, com a lógica
dividida em módulos ES (estado, baralhar, render e arranque) e os cartões num `cards.json`. O estado
da sessão vive num único objeto em memória e o ecrã é redesenhado a partir dele depois de cada ação.

*Revisão de 2026-12-04:* a equipa escolheu esta estrutura modular em vez dos 4 ficheiros da
primeira versão do plano, para o código ser mais estruturado e fácil de estender.

## Technical Context

**Language/Version**: HTML5, CSS3 e JavaScript (ES2020) em módulos ES nativos, sem transpilação

**Primary Dependencies**: nenhuma

**Storage**: N/A (baralho em `data/cards.json`, lido com `fetch`; sessão só em memória)

**Testing**: cenários de [quickstart.md](quickstart.md) num browser real, mais testes de unidade da
lógica pura (`state.js`, `shuffle.js`) com o *test runner* que já vem no Node (`node --test`), sem dependências

**Target Platform**: últimas versões de Chrome, Firefox, Safari e Edge, em computador e telemóvel

**Project Type**: single-page app estática

**Performance Goals**: o cartão vira em menos de 0,5 s (SC-006)

**Constraints**: sem pedidos a terceiros; 360 px sem scroll horizontal; só teclado; WCAG AA

**Scale/Scope**: 1 utilizador, 8 cartões, 2 ecrãs (estudo e resumo)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como o plano cumpre | Estado |
|---|---|---|
| I. Estático, sem backend nem build | Ficheiros servidos tal como estão; zero dependências. Em local é preciso um servidor estático simples (ver quickstart), porque os browsers bloqueiam módulos e `fetch` em `file://`; não é um passo de build | OK |
| II. Spec como fonte de verdade | Cada elemento do [contrato de UI](contracts/ui.md) aponta para um FR | OK |
| III. Simplicidade | Sem persistência nem framework; 4 módulos pequenos com uma responsabilidade cada; os extras (navegação e "só os Rever") foram aprovados na clarify | OK |
| IV. Acessível e responsivo | Botões nativos, zona `aria-live`, `prefers-reduced-motion`, testes a 360/768/1280 px | OK |
| V. Verificação | quickstart com cenários ligados à spec e testes de unidade da lógica pura (o SHOULD do princípio V); defeitos vão para a telemetria | OK |

Reavaliação depois da Phase 1: sem violações.

## Project Structure

### Documentation (this feature)

```text
specs/001-study-flashcards/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/ui.md
└── tasks.md             # criado depois, por /speckit-tasks
```

### Source Code (pasta `TaskB/`)

```text
TaskB/
├── netlify.toml         # publish = "site"
├── site/                # única pasta publicada
│   ├── index.html       # estrutura dos dois ecrãs
│   ├── css/style.css    # aspeto, layout responsivo, animação de virar
│   ├── data/cards.json  # os 8 cartões (só dados)
│   └── js/
│       ├── main.js      # arranque: carrega o JSON e liga os botões às ações
│       ├── state.js     # sessão e transições (funções puras, sem DOM)
│       ├── shuffle.js   # Fisher-Yates (função pura)
│       └── render.js    # desenha o ecrã a partir do estado
└── tests/               # não publicado
    ├── state.test.js
    └── shuffle.test.js
```

Dependências entre módulos: `main` usa `state` e `render`; `state` usa `shuffle`; `render` só lê o
estado. Como `state` e `shuffle` não tocam na página, testam-se no Node sem browser.

**Structure Decision**: o site fica em `TaskB/site/` para não publicar a telemetria nem os
artefactos do Spec Kit. No Netlify, a *base directory* é `TaskB`.

## Complexity Tracking

Sem violações a justificar.
