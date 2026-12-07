---

description: "Lista de tarefas da implementação dos Flashcards de Estudo"
---

# Tasks: Flashcards de Estudo

**Input**: Design documents from `/specs/001-study-flashcards/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ui.md, quickstart.md

**Tests**: a pedido da equipa (2026-12-07), cada fase começa por escrever testes de unidade simples
em `tests/logic.test.js`, corridos com `node --test` (sem dependências), que devem falhar antes do
código e passar depois. No fim de cada história, os cenários do [quickstart.md](quickstart.md) são
verificados num browser real (princípio V). Os defeitos vão para a `TaskB/TELEMETRIA.md`.

**Organization**: as tarefas estão agrupadas por user story, para cada uma poder ser implementada e
verificada sozinha. Na implementação há um commit por tarefa ou grupo pequeno de tarefas.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode ser feita em paralelo (ficheiro diferente, sem dependências por fazer)
- **[Story]**: história da spec a que a tarefa pertence (US1, US2, US3)
- Os caminhos são relativos a `TaskB/`

---

## Phase 1: Setup

**Purpose**: criar a estrutura do plano

- [X] T001 Criar `site/index.html`, `site/style.css`, `site/cards.js`, `site/app.js` e `tests/logic.test.js` vazios e `netlify.toml` com `publish = "site"` (estrutura do plan.md)
- [X] T002 [P] Escrever os 8 cartões do data-model.md em `site/cards.js` como constante global `CARDS`, respeitando `Cartão.id`, `Cartão.front` e `Cartão.back` (data-model.md); exportar também para o Node, como em research.md, ponto 7

---

## Phase 2: Foundational

**Purpose**: base comum às três histórias

**⚠️ CRITICAL**: nenhuma história começa antes de esta fase estar feita

- [X] T003 Escrever o esqueleto de `site/index.html`: `lang="pt-PT"`, título, zona `aria-live`, ecrã de estudo e ecrã de resumo (vazios), e carregar `cards.js` antes de `app.js`
- [X] T004 [P] Escrever os estilos base em `site/style.css`: fontes do sistema, cores com contraste AA, layout centrado que funciona de 360 a 1280 px sem scroll horizontal
- [X] T005 Escrever em `tests/logic.test.js` os testes de `shuffle` (mesmos cartões, sem repetidos, lista original intacta) e de `startSession` (ordem original, `position` 0, sem marcas, frente visível); correr `node --test tests/` e confirmar que falham
- [X] T006 Em `site/app.js`, implementar `shuffle(list)` com Fisher-Yates sobre uma cópia (research.md, ponto 4)
- [X] T007 Em `site/app.js`, criar o objeto de sessão com `Sessão.order`, `Sessão.position`, `Sessão.marks` e `Sessão.flipped` (data-model.md), a função `startSession(cards, { shuffled })`, uma função `render()` que mostra o ecrã de estudo ou o de resumo conforme `position === order.length`, e o `module.exports` das funções puras (research.md, ponto 7); ao abrir, a sessão usa a ordem original. Correr `node --test tests/` até passar

**Checkpoint**: a página abre com o primeiro cartão do baralho, ainda sem interação, e os testes passam

---

## Phase 3: User Story 1 - Estudar o baralho cartão a cartão (Priority: P1) 🎯 MVP

**Goal**: ver, virar, marcar e navegar entre os cartões, com progresso

**Independent Test**: `node --test tests/` e cenários 1 a 5 do quickstart.md

- [X] T008 [US1] Escrever em `tests/logic.test.js` os testes das transições Virar, Marcar, Anterior e Seguinte da tabela de transições do data-model.md (incluindo substituir uma marca e "Seguinte" bloqueado num cartão por marcar) e do progresso "k de N"; confirmar que falham
- [X] T009 [US1] Em `site/index.html` e `site/app.js`, mostrar o cartão atual como `<button>` com as duas faces; clicar, Enter ou Espaço invertem `Sessão.flipped` e a face visível é anunciada na zona `aria-live` (FR-002, FR-003)
- [X] T010 [P] [US1] Em `site/style.css`, sobrepor as faces com CSS grid, virar com rotação de 0,3 s e sem animação com `prefers-reduced-motion`; ao mudar de cartão, a frente aparece sem animação (research.md, ponto 5; FR-012)
- [X] T011 [US1] Em `site/index.html` e `site/app.js`, botões "Sei" e "Rever" que gravam ou substituem a marca em `Sessão.marks`, avançam `Sessão.position` e assinalam a marca já dada com `aria-pressed` (FR-004, FR-005)
- [X] T012 [US1] Em `site/index.html` e `site/app.js`, mostrar "Cartão k de N" e uma barra de progresso calculados a partir de `Sessão.position` e do tamanho de `Sessão.order` (FR-006)
- [X] T013 [US1] Em `site/index.html` e `site/app.js`, botões "Anterior" (inativo no primeiro cartão) e "Seguinte" (inativo se o cartão não tiver marca); se o botão focado ficar inativo, o foco passa para o cartão (FR-005, contracts/ui.md)
- [X] T014 [US1] Correr `node --test tests/`, verificar os cenários 1 a 5 do quickstart.md no browser e registar os defeitos em `TELEMETRIA.md`

**Checkpoint**: a US1 funciona sozinha (MVP)

---

## Phase 4: User Story 2 - Ver o resumo da sessão e recomeçar (Priority: P2)

**Goal**: resumo com as contagens e as duas formas de começar uma nova sessão

**Independent Test**: `node --test tests/` e cenários 6 a 9 do quickstart.md

- [X] T015 [US2] Escrever em `tests/logic.test.js` os testes das contagens do resumo (soma igual ao total, SC-002) e das transições Recomeçar e Estudar só os Rever do data-model.md (incluindo não haver "só os Rever" sem cartões "Rever"); confirmar que falham
- [X] T016 [US2] Em `site/index.html` e `site/app.js`, ecrã de resumo com as contagens de "Sei" e "Rever" calculadas a partir de `Sessão.marks`; ao abrir, o foco vai para o título (FR-009, SC-002)
- [X] T017 [US2] Em `site/app.js`, botão "Recomeçar" que inicia uma sessão com o baralho todo baralhado e sem marcas, com o foco no cartão (FR-010)
- [X] T018 [US2] Em `site/index.html` e `site/app.js`, botão "Estudar só os Rever", visível só se houver marcas "Rever", que inicia uma sessão só com esses cartões, baralhados e sem marcas (FR-010)
- [X] T019 [US2] Correr `node --test tests/`, verificar os cenários 6 a 9 do quickstart.md no browser e registar os defeitos em `TELEMETRIA.md`

**Checkpoint**: US1 e US2 funcionam

---

## Phase 5: User Story 3 - Baralhar o baralho (Priority: P3)

**Goal**: baralhar a meio da sessão

**Independent Test**: `node --test tests/` e cenário 10 do quickstart.md

- [X] T020 [US3] Escrever em `tests/logic.test.js` o teste da transição Baralhar do data-model.md, repetido 20 vezes (SC-003); confirmar que falha
- [X] T021 [US3] Em `site/index.html` e `site/app.js`, botão "Baralhar" que baralha `Sessão.order`, põe `Sessão.position` a 0 e limpa `Sessão.marks` (FR-007, FR-008)
- [X] T022 [US3] Correr `node --test tests/`, verificar o cenário 10 do quickstart.md e registar os defeitos em `TELEMETRIA.md`

**Checkpoint**: as três histórias funcionam

---

## Phase 6: Polish & Cross-Cutting Concerns

- [X] T023 Verificar os cenários 11 a 13 do quickstart.md (só teclado; 360, 768 e 1280 px com texto longo; movimento reduzido), corrigir em `site/style.css` ou `site/app.js`, correr `node --test tests/` e registar os defeitos em `TELEMETRIA.md`
- [X] T024 [P] Atualizar `README.md` com como abrir a app, como correr os testes e como publicar no Netlify (quickstart.md)

---

## Dependencies & Execution Order

- **Setup (T001–T002)** → **Foundational (T003–T007)** → histórias.
- Em cada fase, os testes (T005, T008, T015, T020) vêm antes do código que testam.
- **US1** só depende da fase Foundational.
- **US2** depende da US1, porque o resumo só aparece depois de marcar os cartões.
- **US3** só depende da fase Foundational, mas como mexe nos mesmos ficheiros fica depois da US2.
- **Polish** no fim.

Ordem: T001 → T002 → … → T024.

## Parallel Opportunities

Há pouco paralelismo, porque quase tudo passa por `site/app.js`:

- T002 (`cards.js`) em paralelo com T003 (`index.html`).
- T004 (`style.css`) em paralelo com T005 a T007 (testes e `app.js`).
- T010 (`style.css`) em paralelo com T011 (`app.js`).
- T024 (`README.md`) em paralelo com T023.

## Implementation Strategy

1. **MVP**: Setup + Foundational + US1, e parar para verificar (T014).
2. Acrescentar a US2 e verificar (T019).
3. Acrescentar a US3 e verificar (T022).
4. Polish e publicar no Netlify (a publicação é feita pela equipa).
