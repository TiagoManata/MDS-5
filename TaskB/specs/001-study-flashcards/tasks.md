---

description: "Lista de tarefas da implementação dos Flashcards de Estudo"
---

# Tasks: Flashcards de Estudo

**Input**: Design documents from `/specs/001-study-flashcards/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ui.md, quickstart.md

**Tests**: a spec não pede testes automáticos e o plano não os inclui. A verificação é feita em cada
história percorrendo os cenários do [quickstart.md](quickstart.md) num browser real (princípio V da
constitution). Os defeitos encontrados vão para a `TaskB/TELEMETRIA.md`.

**Organization**: as tarefas estão agrupadas por user story, para cada uma poder ser implementada e
verificada sozinha. Na implementação há um commit por tarefa ou grupo pequeno de tarefas.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode ser feita em paralelo (ficheiro diferente, sem dependências por fazer)
- **[Story]**: história da spec a que a tarefa pertence (US1, US2, US3)
- Os caminhos são relativos a `TaskB/`

---

## Phase 1: Setup

**Purpose**: criar a estrutura do plano

- [ ] T001 Criar `site/index.html`, `site/style.css`, `site/cards.js` e `site/app.js` vazios e `netlify.toml` com `publish = "site"` (estrutura do plan.md)
- [ ] T002 [P] Escrever os 8 cartões do data-model.md em `site/cards.js` como constante global `CARDS`, respeitando `Cartão.id`, `Cartão.front` e `Cartão.back` (data-model.md)

---

## Phase 2: Foundational

**Purpose**: base comum às três histórias

**⚠️ CRITICAL**: nenhuma história começa antes de esta fase estar feita

- [ ] T003 Escrever o esqueleto de `site/index.html`: `lang="pt-PT"`, título, zona `aria-live`, ecrã de estudo e ecrã de resumo (vazios), e carregar `cards.js` antes de `app.js`
- [ ] T004 [P] Escrever os estilos base em `site/style.css`: fontes do sistema, cores com contraste AA, layout centrado que funciona de 360 a 1280 px sem scroll horizontal
- [ ] T005 Em `site/app.js`, implementar `shuffle(list)` com Fisher-Yates sobre uma cópia (research.md, ponto 4)
- [ ] T006 Em `site/app.js`, criar o objeto de sessão com `Sessão.order`, `Sessão.position`, `Sessão.marks` e `Sessão.flipped` (data-model.md), a função `startSession(cards, { shuffled })` e uma função `render()` que mostra o ecrã de estudo ou o de resumo conforme `position === order.length`; ao abrir, a sessão usa a ordem original

**Checkpoint**: a página abre com o primeiro cartão do baralho, ainda sem interação

---

## Phase 3: User Story 1 - Estudar o baralho cartão a cartão (Priority: P1) 🎯 MVP

**Goal**: ver, virar, marcar e navegar entre os cartões, com progresso

**Independent Test**: cenários 1 a 5 do quickstart.md

- [ ] T007 [US1] Em `site/index.html` e `site/app.js`, mostrar o cartão atual como `<button>` com as duas faces; clicar, Enter ou Espaço invertem `Sessão.flipped` e a face visível é anunciada na zona `aria-live` (FR-002, FR-003)
- [ ] T008 [P] [US1] Em `site/style.css`, sobrepor as faces com CSS grid, virar com rotação de 0,3 s e sem animação com `prefers-reduced-motion`; ao mudar de cartão, a frente aparece sem animação (research.md, ponto 5; FR-012)
- [ ] T009 [US1] Em `site/index.html` e `site/app.js`, botões "Sei" e "Rever" que gravam ou substituem a marca em `Sessão.marks`, avançam `Sessão.position` e assinalam a marca já dada com `aria-pressed` (FR-004, FR-005)
- [ ] T010 [US1] Em `site/index.html` e `site/app.js`, mostrar "Cartão k de N" e uma barra de progresso calculados a partir de `Sessão.position` e do tamanho de `Sessão.order` (FR-006)
- [ ] T011 [US1] Em `site/index.html` e `site/app.js`, botões "Anterior" (inativo no primeiro cartão) e "Seguinte" (inativo se o cartão não tiver marca); se o botão focado ficar inativo, o foco passa para o cartão (FR-005, contracts/ui.md)
- [ ] T012 [US1] Verificar os cenários 1 a 5 do quickstart.md no browser e registar os defeitos em `TELEMETRIA.md`

**Checkpoint**: a US1 funciona sozinha (MVP)

---

## Phase 4: User Story 2 - Ver o resumo da sessão e recomeçar (Priority: P2)

**Goal**: resumo com as contagens e as duas formas de começar uma nova sessão

**Independent Test**: cenários 6 a 9 do quickstart.md

- [ ] T013 [US2] Em `site/index.html` e `site/app.js`, ecrã de resumo com as contagens de "Sei" e "Rever" calculadas a partir de `Sessão.marks`; ao abrir, o foco vai para o título (FR-009, SC-002)
- [ ] T014 [US2] Em `site/app.js`, botão "Recomeçar" que inicia uma sessão com o baralho todo baralhado e sem marcas, com o foco no cartão (FR-010)
- [ ] T015 [US2] Em `site/index.html` e `site/app.js`, botão "Estudar só os Rever", visível só se houver marcas "Rever", que inicia uma sessão só com esses cartões, baralhados e sem marcas (FR-010)
- [ ] T016 [US2] Verificar os cenários 6 a 9 do quickstart.md no browser e registar os defeitos em `TELEMETRIA.md`

**Checkpoint**: US1 e US2 funcionam

---

## Phase 5: User Story 3 - Baralhar o baralho (Priority: P3)

**Goal**: baralhar a meio da sessão

**Independent Test**: cenário 10 do quickstart.md

- [ ] T017 [US3] Em `site/index.html` e `site/app.js`, botão "Baralhar" que baralha `Sessão.order`, põe `Sessão.position` a 0 e limpa `Sessão.marks` (FR-007, FR-008)
- [ ] T018 [US3] Verificar o cenário 10 do quickstart.md (20 baralhamentos) e registar os defeitos em `TELEMETRIA.md`

**Checkpoint**: as três histórias funcionam

---

## Phase 6: Polish & Cross-Cutting Concerns

- [ ] T019 Verificar os cenários 11 a 13 do quickstart.md (só teclado; 360, 768 e 1280 px com texto longo; movimento reduzido), corrigir em `site/style.css` ou `site/app.js` e registar os defeitos em `TELEMETRIA.md`
- [ ] T020 [P] Atualizar `README.md` com como abrir a app em local e como publicar no Netlify (secção "Publicar" do quickstart.md)

---

## Dependencies & Execution Order

- **Setup (T001–T002)** → **Foundational (T003–T006)** → histórias.
- **US1** só depende da fase Foundational.
- **US2** depende da US1, porque o resumo só aparece depois de marcar os cartões.
- **US3** só depende da fase Foundational, mas como mexe nos mesmos ficheiros fica depois da US2.
- **Polish** no fim.

Ordem: T001 → T002 → T003 → T004 → T005 → T006 → T007 … T020.

## Parallel Opportunities

Há pouco paralelismo, porque quase tudo passa por `site/app.js`:

- T002 (`cards.js`) em paralelo com T003 (`index.html`).
- T004 (`style.css`) em paralelo com T005 e T006 (`app.js`).
- T008 (`style.css`) em paralelo com T009 (`app.js`).
- T020 (`README.md`) em paralelo com T019.

## Implementation Strategy

1. **MVP**: Setup + Foundational + US1, e parar para verificar (T012).
2. Acrescentar a US2 e verificar (T016).
3. Acrescentar a US3 e verificar (T018).
4. Polish e publicar no Netlify (a publicação é feita pela equipa).
