# Implementation Plan: Flashcards de Estudo

**Branch**: `001-study-flashcards` (trabalho feito em `main`) | **Date**: 2026-12-03, testes acrescentados a 2026-12-07 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-study-flashcards/spec.md`

## Summary

App de flashcards de cultura geral com três ações centrais: virar, marcar ("Sei"/"Rever") e navegar,
mais baralhar e um resumo final. É um site estático de 4 ficheiros, sem bibliotecas. O estado da
sessão vive num único objeto em memória e o ecrã é redesenhado a partir dele depois de cada ação.

## Technical Context

**Language/Version**: HTML5, CSS3 e JavaScript (ES2020), sem transpilação

**Primary Dependencies**: nenhuma

**Storage**: N/A (baralho em `cards.js`; sessão só em memória)

**Testing**: testes de unidade da lógica de `app.js` (baralhar, sessão, contagens), com o *test runner*
que já vem no Node (`node --test`), sem dependências, corridos pela IA em cada história; e os cenários
de [quickstart.md](quickstart.md) verificados num browser real

**Target Platform**: últimas versões de Chrome, Firefox, Safari e Edge, em computador e telemóvel

**Project Type**: single-page app estática

**Performance Goals**: o cartão vira em menos de 0,5 s (SC-006)

**Constraints**: sem pedidos a terceiros; 360 px sem scroll horizontal; só teclado; WCAG AA

**Scale/Scope**: 1 utilizador, 8 cartões, 2 ecrãs (estudo e resumo)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como o plano cumpre | Estado |
|---|---|---|
| I. Estático, sem backend nem build | 4 ficheiros servidos tal como estão; zero dependências | OK |
| II. Spec como fonte de verdade | Cada elemento do [contrato de UI](contracts/ui.md) aponta para um FR | OK |
| III. Simplicidade | Sem persistência, framework ou módulos; os extras (navegação e "só os Rever") foram aprovados na clarify | OK |
| IV. Acessível e responsivo | Botões nativos, zona `aria-live`, `prefers-reduced-motion`, testes a 360/768/1280 px | OK |
| V. Verificação | Testes de unidade da lógica e cenários do quickstart no browser; defeitos vão para a telemetria | OK |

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
└── site/                # única pasta publicada
    ├── index.html       # estrutura dos dois ecrãs
    ├── style.css        # aspeto, layout responsivo, animação de virar
    ├── cards.js         # os 8 cartões (só dados)
    └── app.js           # lógica da sessão e ligação à página

TaskB/tests/             # não publicado
└── logic.test.js        # node --test
```

**Structure Decision**: o site fica em `TaskB/site/` para não publicar a telemetria nem os
artefactos do Spec Kit. No Netlify, a *base directory* é `TaskB`.

Para os testes, `app.js` continua a ser um script clássico (o duplo clique funciona), mas a lógica
pura fica separada do código da página (ver research.md, ponto 7).

## Complexity Tracking

Sem violações a justificar.
