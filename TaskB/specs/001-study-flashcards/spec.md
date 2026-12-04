# Feature Specification: Flashcards de Estudo

**Feature Branch**: `001-study-flashcards` (trabalho feito em `main`; a pasta da feature é o identificador)

**Created**: 2026-11-30

**Status**: Draft

**Input**: User description: "Flashcards de Estudo: uma single-page app (sem backend, publicada no Netlify) para estudar com um baralho de pelo menos 8 flashcards, cada um com frente e verso (dados no código ou num ficheiro JSON). O cartão vira (frente ↔ verso) ao clicar. Cada cartão pode ser marcado como "sei" (known) ou "rever" (to review). O baralho pode ser baralhado. Há um indicador de progresso ao longo do baralho. No fim da sessão aparece um resumo (quantos sei vs quantos a rever) com um botão "recomeçar". Visualmente atrativa e responsiva."

## Clarifications

### Session 2026-12-03

- Q: O estudante pode voltar a cartões anteriores? → A: Sim, e pode mudar a marca já dada.
- Q: O que faz o "Recomeçar" no resumo? → A: Recomeça o baralho todo; existe também uma opção para estudar só os cartões marcados "Rever".
- Q: Ao recomeçar, que ordem têm os cartões? → A: São baralhados automaticamente.
- Q: Pode marcar-se um cartão sem o ter virado? → A: Sim.
- Q: Sobre que tema são os cartões? → A: Cultura geral.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Estudar o baralho cartão a cartão (Priority: P1)

O estudante abre a aplicação e vê o primeiro cartão do baralho pela frente (a pergunta ou o termo).
Tenta lembrar-se da resposta, clica no cartão para o virar e vê o verso (a resposta). Pode voltar
a clicar para ver de novo a frente. Depois avalia-se marcando o cartão como "Sei" ou "Rever", e a
aplicação passa ao cartão seguinte. Um indicador mostra sempre em que ponto do baralho está.

**Why this priority**: é o ciclo central do produto (ver → virar → avaliar → avançar). Sem ele não
há flashcards. Sozinho já é um MVP utilizável para estudar.

**Independent Test**: abrir a aplicação, virar um cartão com um clique, marcá-lo e confirmar que
aparece o cartão seguinte e que o indicador de progresso avança.

**Acceptance Scenarios**:

1. **Given** a aplicação acabou de abrir, **When** a página carrega, **Then** é mostrada a frente
   do primeiro cartão e o progresso indica o cartão 1 de N (N = total de cartões, N ≥ 8).
2. **Given** um cartão mostra a frente, **When** o estudante clica no cartão, **Then** o cartão
   mostra o verso.
3. **Given** um cartão mostra o verso, **When** o estudante clica no cartão, **Then** o cartão
   volta a mostrar a frente.
4. **Given** um cartão está visível, **When** o estudante o marca como "Sei" ou "Rever",
   **Then** a marca fica registada para esse cartão e é mostrada a frente do cartão seguinte.
5. **Given** o estudante está no cartão k de N, **When** marca o cartão, **Then** o indicador de
   progresso passa a refletir k+1 de N (ou o fim do baralho, se k = N).
6. **Given** o estudante usa apenas o teclado, **When** foca o cartão e prime Enter ou Espaço,
   **Then** o cartão vira; os botões "Sei" e "Rever" também são acionáveis por teclado.
7. **Given** o estudante está no cartão k > 1, **When** prime "Anterior", **Then** vê a frente do
   cartão k−1, com a marca já dada assinalada, e o progresso indica k−1.
8. **Given** o estudante voltou a um cartão já marcado, **When** escolhe a outra marca, **Then** a
   nova marca substitui a anterior e é mostrado o cartão seguinte.
9. **Given** o estudante voltou a um cartão já marcado, **When** prime "Seguinte", **Then** avança
   sem alterar a marca.

---

### User Story 2 - Ver o resumo da sessão e recomeçar (Priority: P2)

Depois de avaliar o último cartão, o estudante vê um ecrã de resumo com quantos cartões marcou
como "Sei" e quantos como "Rever". Nesse ecrã há um botão "Recomeçar", que inicia uma nova sessão
com o baralho todo, e, se houver cartões "Rever", um botão para estudar só esses.

**Why this priority**: fecha o ciclo de estudo e dá ao estudante a medida do que já sabe; é um
critério de aceitação explícito, mas depende do fluxo da US1.

**Independent Test**: marcar todos os cartões (alguns "Sei", outros "Rever"), confirmar que o
resumo mostra as contagens certas e que "Recomeçar" volta ao início com o progresso a zero.

**Acceptance Scenarios**:

1. **Given** o estudante marcou todos os N cartões, **When** marca o último, **Then** aparece o
   resumo com o número de cartões "Sei" e o número de cartões "Rever", cuja soma é N.
2. **Given** o resumo está visível, **When** o estudante prime "Recomeçar", **Then** começa uma
   nova sessão com os N cartões baralhados, as marcas anteriores limpas e o progresso no início.
3. **Given** o estudante marcou 5 como "Sei" e 3 como "Rever" num baralho de 8, **When** vê o
   resumo, **Then** lê "5" para "Sei" e "3" para "Rever".
4. **Given** o resumo mostra 3 cartões "Rever", **When** o estudante prime "Estudar só os Rever",
   **Then** começa uma sessão só com esses 3 cartões, baralhados e sem marcas, com progresso 1 de 3.
5. **Given** todos os cartões foram marcados "Sei", **When** o resumo aparece, **Then** a opção
   "Estudar só os Rever" não é apresentada.

---

### User Story 3 - Baralhar o baralho (Priority: P3)

O estudante quer estudar os cartões por outra ordem para não decorar a sequência. Prime
"Baralhar" e os cartões passam a aparecer por uma ordem aleatória.

**Why this priority**: critério de aceitação explícito, mas acessório ao ciclo de estudo; o
produto é útil sem ele.

**Independent Test**: premir "Baralhar" várias vezes e confirmar que a ordem dos cartões muda,
que nenhum cartão se perde ou repete e que o progresso fica coerente.

**Acceptance Scenarios**:

1. **Given** o baralho está na ordem original, **When** o estudante prime "Baralhar",
   **Then** os N cartões passam a ser apresentados numa ordem aleatória, sem repetições nem
   omissões.
2. **Given** o estudante prime "Baralhar", **When** a nova ordem é aplicada, **Then** o
   comportamento sobre a sessão em curso segue FR-008.

---

### Edge Cases

- O estudante marca um cartão sem o ter virado: é permitido (pode saber a resposta de cor).
- O estudante clica várias vezes seguidas no cartão: o cartão alterna frente/verso a cada clique,
  sem ficar num estado intermédio.
- Texto longo na frente ou no verso: o texto é apresentado na íntegra dentro do cartão, sem cortar
  nem sair do cartão, em ecrãs de 360 px.
- Baralhar com probabilidade de calhar a mesma ordem: aceitável em termos aleatórios, mas a
  função de baralhar não pode perder nem duplicar cartões.
- O estudante recarrega a página a meio: a sessão recomeça do início (não há persistência, ver
  Assumptions).
- O utilizador prefere movimento reduzido: o virar do cartão acontece sem animação.
- O baralho não pode ser carregado: é mostrada uma mensagem de erro em vez de uma página vazia.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema MUST incluir um baralho de pelo menos 8 cartões, cada um com frente e verso
  em texto, sobre cultura geral.
- **FR-002**: O sistema MUST mostrar um cartão de cada vez, começando pela frente.
- **FR-003**: Os utilizadores MUST poder virar o cartão (frente ↔ verso) clicando nele, e também
  com o teclado (Enter/Espaço com o cartão focado).
- **FR-004**: Os utilizadores MUST poder marcar o cartão atual como "Sei" ou "Rever", mesmo
  sem o ter virado.
- **FR-005**: O sistema MUST avançar para o cartão seguinte depois de o cartão atual ser marcado.
  Os utilizadores MUST poder voltar a cartões anteriores ("Anterior") e mudar a marca já dada.
  "Seguinte" só está disponível em cartões já marcados; não se salta um cartão por marcar.
- **FR-006**: O sistema MUST mostrar um indicador de progresso com a posição atual no baralho
  (cartão k de N) e uma representação visual (barra) do avanço.
- **FR-007**: Os utilizadores MUST poder baralhar o baralho, obtendo uma permutação aleatória dos
  N cartões sem perdas nem repetições.
- **FR-008**: Ao baralhar a meio de uma sessão, o sistema MUST recomeçar a sessão com a nova
  ordem (marcas limpas, progresso no cartão 1), para que o progresso e o resumo se mantenham
  coerentes.
- **FR-009**: Depois de o último cartão ser marcado, o sistema MUST mostrar um resumo da sessão
  com o número de cartões "Sei" e o número de cartões "Rever".
- **FR-010**: O resumo MUST ter um botão "Recomeçar" que inicia uma nova sessão com o baralho
  todo, baralhado automaticamente e sem marcas. Se houver cartões "Rever", o resumo MUST também
  oferecer "Estudar só os Rever", que inicia uma sessão só com esses cartões, baralhados e sem marcas.
- **FR-011**: A interface MUST adaptar-se a ecrãs de 360 px até desktop sem scroll horizontal, e
  todas as ações MUST ser possíveis por teclado com nome acessível.
- **FR-012**: O sistema MUST respeitar a preferência de movimento reduzido do utilizador.
- **FR-013**: Toda a interface MUST estar em português de Portugal.

### Key Entities *(include if feature involves data)*

- **Cartão**: unidade de estudo; tem um identificador, um texto de frente (pergunta/termo) e um
  texto de verso (resposta/definição).
- **Baralho**: lista ordenada de cartões; tem uma ordem original e pode ter uma ordem baralhada.
- **Sessão**: uma passagem pelo baralho todo ou só pelos cartões "Rever"; guarda a ordem em uso, a posição atual e a marca
  ("Sei" ou "Rever") de cada cartão já avaliado. Acaba quando todos os cartões estão marcados.
- **Resumo**: resultado de uma sessão; contagem de "Sei" e de "Rever" (soma = número de cartões
  da sessão).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Um estudante que abre a aplicação pela primeira vez consegue completar uma sessão
  de 8 cartões e chegar ao resumo em menos de 3 minutos, sem instruções.
- **SC-002**: Em 100% das sessões, a soma de "Sei" e "Rever" no resumo é igual ao número de
  cartões da sessão.
- **SC-003**: Em 20 baralhamentos seguidos, nenhum produz cartões em falta ou repetidos, e pelo
  menos um produz uma ordem diferente da original.
- **SC-004**: Todas as ações (virar, marcar, navegar, baralhar, recomeçar, estudar só os "Rever") podem ser feitas só com o
  teclado.
- **SC-005**: A aplicação é usável sem scroll horizontal em larguras de 360 px, 768 px e 1280 px.
- **SC-006**: O cartão reage ao clique (vira) de forma percetível como imediata (menos de 0,5 s).

## Assumptions

- Utilizador único e anónimo; não há contas nem login.
- Não há persistência entre visitas: recarregar a página começa uma sessão nova (a constitution
  proíbe backend e o enunciado não pede guardar progresso).
- O conteúdo dos cartões é fixo e definido pela equipa; não há criação nem edição de cartões
  na aplicação.
- O texto dos cartões é texto simples (sem imagens, fórmulas ou áudio).
- A aplicação é usada num browser moderno (últimas versões de Chrome, Firefox, Safari, Edge),
  em computador ou telemóvel.
- A ordem inicial do baralho, ao abrir a aplicação, é a ordem original; depois disso, só muda ao
  premir "Baralhar" ou ao iniciar uma nova sessão a partir do resumo.
- Numa sessão só com os "Rever", o progresso, o resumo e o "Baralhar" referem-se apenas aos cartões
  dessa sessão; "Recomeçar" volta sempre ao baralho todo.
- Do resumo não se volta aos cartões da sessão terminada.
