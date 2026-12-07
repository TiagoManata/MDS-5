# Telemetria — Task B "Flashcards de Estudo" (Spec-Driven)

Grupo 1 · Condição: **Spec-Driven Development** com **GitHub Spec Kit** (specify-cli 1.4.6.dev0,
integração Claude, skills `/speckit-*`) · Agente/LLM: **Claude** (o mesmo da Task A)

Horas em UTC (em Portugal, em novembro/dezembro, UTC = hora local).

## Resumo (ir atualizando)

| Métrica | Valor |
|---|---|
| Início | 2026-11-30 16:17 UTC |
| Fim | _(por preencher)_ |
| Tempo total | _(por preencher)_ |
| Nº de prompts / interações com a IA | 11 (até agora; ver Errata) |
| Nº de comandos Spec Kit executados | 6 (specify, constitution v1.1.0, clarify, plan, plan revisto e revertido, tasks, plan e tasks com testes, implement; ver Errata) |
| Episódios de rework (refazer/descartar) | 4 |
| Defeitos encontrados | 1 (até agora) |
| Esforço / frustração (1–5) | _(por preencher pela equipa)_ |

## Fases do Spec Kit

| Fase | Comando | Hora (UTC) | Artefacto | Commit |
|---|---|---|---|---|
| Setup | `specify init --here --integration claude --script sh` | 16:18 | `.specify/`, `.claude/skills/` | `8bc3a7c` |
| Constitution | `/speckit-constitution` | 16:19 | `.specify/memory/constitution.md` (v1.0.0) | `860de93` |
| Specify | `/speckit-specify` | 16:21 | `specs/001-study-flashcards/spec.md` + `checklists/requirements.md` | `599a3b5` |
| Constitution (alteração) | `/speckit-constitution` | 03/12 15:53 | `constitution.md` (v1.1.0) | `63f8fb3` |
| Clarify | `/speckit-clarify` | 03/12 15:53 (respostas 2 a 5) e 16:11 (tema) | `spec.md`, secção *Clarifications* | `947cda1`, `6167281` |
| Plan | `/speckit-plan` | 03/12 16:15 | `plan.md`, `research.md`, `data-model.md`, `contracts/ui.md`, `quickstart.md` | `cefe55c` |
| Plan (revisão) | `/speckit-plan` | 04/12 16:42 | `plan.md`, `research.md`, `data-model.md`, `quickstart.md`, `spec.md` (1 caso limite) | `95e8b3b` |
| Tasks | `/speckit-tasks` | 07/12 16:34 | `tasks.md` (20 tarefas) | `acfa524` |
| Plan (reversão) | `git revert 95e8b3b` | 04/12 16:47 | volta ao plano de `cefe55c` | `7d157b4` |
| Plan e tasks (testes) | `/speckit-plan`, `/speckit-tasks` | 07/12 16:42 | `plan.md`, `research.md`, `quickstart.md`, `tasks.md` (24 tarefas) | `ec6a7e3` |
| Implement | `/speckit-implement` | 07/12 16:43–16:49 | `site/` (4 ficheiros), `tests/logic.test.js` (17 testes), `README.md`; 24/24 tarefas | `5cd9c70` a `c3cecf9` (9 commits) |

## Log de prompts

| # | Hora (UTC) | Prompt (literal ou resumo) | O que a IA fez | Resultado |
|---|---|---|---|---|
| 1 | 16:17 | Pedido da equipa: fazer a Task B em Spec-Driven com o Spec Kit, fluxo constitution → specify → clarify → plan → tasks → implement, levando as decisões de produto à equipa. | Instalou `uv` e `specify-cli`, correu `specify init` em `TaskB/`. Escreveu a constitution (5 princípios: estático sem build, spec como fonte de verdade, YAGNI/esforço comparável, acessível e responsivo, verificação contra critérios). Correu `/speckit-specify` com a descrição do enunciado: 3 user stories (estudar P1, resumo P2, baralhar P3), 13 FR, 6 SC, checklist de qualidade. Deixou 3 marcadores `[NEEDS CLARIFICATION]` (tema, navegação, recomeçar). | Constitution e spec commitadas. Spec com decisões pendentes, levadas à equipa. |
| 2 | 16:22 | `/speckit-clarify` | Analisou a spec e preparou 5 perguntas de clarificação com opção recomendada. | _(à espera das respostas da equipa)_ |
| 3 | 16:22 | "onde posso analizar isso? era suposto eu fazer parte ativa do processo de desenvolvimento para dps ter a noção do que ia apresentar" | Explicou a constitution e a spec e indicou onde estão. Passou a avançar uma fase de cada vez, com revisão da equipa entre fases. | Mudança na forma de trabalhar (não é rework de artefactos). |
| 4 | 03/12 15:52 | "1? o que diz o enunciado? / 2 . sim / 3.pode dar para voltar atrás no baralho todo e tb pode existir uma oção para os rever / 4. baralha / 5. sim / faz as correções que tinhas dito" (as barras são mudanças de linha) | Integrou as respostas 2 a 5 na spec, alterou a constitution para v1.1.0 e acrescentou a Errata. | Spec com 1 marcador por resolver (tema). |
| 5 | 03/12 16:11 | "cultura geral para o tema. e sim as tuas decisões eram o que queria dizer" | Fechou o último marcador da spec e atualizou o checklist. Os 4 detalhes decididos pela IA ("Seguinte" só em cartões marcados, sessão só com os "Rever", sem regresso a partir do resumo, baralhar a meio recomeça) ficaram confirmados pela equipa. | Spec sem marcadores, à espera de revisão antes do plan. |
| 6 | 03/12 16:13 | "bora fazer o plan então. [...]" (o resto da mensagem era uma pergunta) | Correu `/speckit-plan`: plano, pesquisa, modelo de dados com os 8 cartões propostos, contrato de UI e quickstart. | Plano à espera de revisão antes das tasks. |
| 7 | 04/12 16:41 | Opção escolhida num cartão de decisão: "JS modular + JSON" (lógica em módulos ES e cartões num `cards.json`, sem build) | Reviu o plano: módulos `state`, `shuffle`, `render` e `main`, cartões em JSON, testes de unidade com `node --test`, servidor local para abrir a app. Acrescentou à spec o caso de erro ao carregar o JSON. | Plano revisto, à espera de aprovação antes das tasks. |
| 8 | 04/12 16:47 | "sabes que mais... faz como tinhas planeado inicialmente" | Reverteu o commit `95e8b3b`: o plano, a pesquisa, o modelo de dados, o quickstart e a spec voltaram à versão de 03/12 (4 ficheiros, dados em JS, sem módulos nem testes de unidade). | Plano inicial reposto, à espera de aprovação antes das tasks. |
| 9 | 07/12 16:28 | "aprovei o plan" | Correu `/speckit-tasks`: 20 tarefas em 6 fases (setup, base, US1, US2, US3, acabamentos), cada história com uma tarefa de verificação no browser. | Tarefas à espera de aprovação antes da implementação. |
| 10 | 07/12 16:41 | "o plano está bem estruturado mas eu quero que corras testes, e no plano não está definidos testes. simples nada muito complexo" | Acrescentou ao plano, à pesquisa, ao quickstart e às tarefas testes de unidade com `node --test` (sem dependências), escritos antes do código de cada fase. As tarefas passaram de 20 para 24. A IA começou por desenhar também testes E2E com Playwright e descartou-os, sem commit, quando a mensagem passou a pedir testes simples. | Plano e tarefas com testes, à espera de aprovação antes da implementação. |
| 11 | 07/12 16:43 | "avança para a implementação" | Correu `/speckit-implement`: as 24 tarefas por ordem, com os testes de cada fase escritos e a falhar antes do código (T005, T008, T015, T020). Verificou os cenários 1 a 13 do quickstart.md no browser (o movimento reduzido só pela regra CSS). Um commit por tarefa ou pequeno grupo. | App completa, 17/17 testes passam, à espera de revisão da equipa. |

## Rework

| # | Data | O que foi refeito | Causa |
|---|---|---|---|
| 1 | 2026-12-03 | Constitution v1.0.0 → v1.1.0: a regra de registo da telemetria passou a abranger só ordens ligadas a decisões ou alterações. | A v1.0.0 mandava registar cada interação, o que contradizia a regra definida pela equipa a 30/11. |
| 2 | 2026-12-04 | Plano: de 4 ficheiros com `<script>` clássicos e dados em JS para módulos ES e `cards.json`, com testes de unidade. A spec ganhou um caso limite (erro ao carregar o baralho). | Na revisão, a equipa pediu código mais estruturado e escalável do que na Task A. |
| 3 | 2026-12-04 | A revisão do rework 2 foi descartada (`git revert 95e8b3b`), cerca de 5 minutos depois; o plano voltou à versão inicial. | A equipa mudou de ideias depois de ver o custo da versão modular (servidor local, mais ficheiros). |
| 4 | 2026-12-07 | Plano e tarefas revistos para incluir testes de unidade simples (`node --test`); 4 tarefas novas, uma de testes no início de cada fase. | Na revisão das tarefas, a equipa notou que o plano não definia testes automáticos. |

## Defeitos

| # | Descrição | Como foi encontrado | Fase | Corrigido? |
|---|---|---|---|---|
| 1 | Os testes da US2 (T015) declaravam outra vez a função auxiliar `ids`, já declarada no início do ficheiro; o ficheiro de testes deixava de carregar (`SyntaxError`). | Ao correr `node --test tests/` | Implement (T015) | Sim, no mesmo minuto: os testes novos passaram a usar a `sortedIds` existente |

## Notas / observações para o relatório

- O `specify init` falhou à primeira porque procura o executável `claude` no PATH (o Claude estava
  a correr pela app, não pelo CLI); resolvido com `--ignore-agent-tools`. Atrito de ferramenta,
  não de produto (não conta como rework).
- O Spec Kit gerou ~30 ficheiros de infraestrutura (scripts, templates, skills) antes de haver
  uma linha de produto. Custo fixo do método, relevante para o eixo *Speed / time-to-done*.
- Ao contrário da Task A (onde a IA decidiu tudo implicitamente), aqui a própria ferramenta obriga
  a separar o que a IA pode assumir (secção *Assumptions*) do que tem de ser decidido pela equipa
  (marcadores `[NEEDS CLARIFICATION]`). Relevante para *Control & predictability*.
- Desvio ao método: o `/speckit-clarify` prevê perguntas uma a uma; como a equipa responde de
  forma assíncrona, as 5 perguntas foram enviadas numa só mensagem.
- Às 16:22 a equipa pediu para participar ativamente: a IA tinha encadeado setup, constitution e
  specify sem pausas. Daí em diante há uma revisão humana no fim de cada fase. Relevante para
  *Control & predictability* e *Team coordination*: o método dá pontos de paragem naturais, mas
  a IA não os respeitou por iniciativa própria.
- Definição de "prompt contado" (decidida pela equipa às 16:29): só se registam e contam as
  ordens ligadas a decisões ou alterações do trabalho (respostas à clarificação, pedidos de
  mudança, aprovações que alteram artefactos). Dúvidas e perguntas sobre o processo não entram.
  As entradas anteriores a esta regra ficam como estavam. Para a comparação ser justa, a Task A
  deve ser contada com o mesmo critério.

## Errata (2026-12-03, aprovada pela equipa)

Os registos de 30/11 ficam como foram escritos; a tabela diz o que neles estava errado. No Resumo
só foram atualizados os totais.

| Registo original | Correção | Fonte |
|---|---|---|
| Specify às 16:21 | Concluída às 16:20 | commit `599a3b5` (16:20:17) |
| Clarify (prompt 2) às 16:22 | Perguntas enviadas às 16:20 | entre o commit `9fbc8bf` (16:20:44) e o aviso no chat (16:20:59) |
| Prompt 1, às 16:17, apresentado como pedido da equipa | É um resumo da IA. O texto literal é "ficamos então com spec kit", enviado às 16:16; o detalhe do fluxo veio das instruções do agente coordenador. | chat do projeto |
| Prompt 2, `/speckit-clarify` | Não foi uma ordem da equipa nem o comando foi invocado: a IA leu parte das instruções da skill e preparou as perguntas. | sessão da IA |
| Constitution v1.0.0 por `/speckit-constitution` (também na mensagem do commit `860de93`) | Escrita pela IA seguindo as instruções da skill, sem invocar o comando. | sessão da IA |
| "2 comandos executados (constitution, specify)" | A 30/11 só o `/speckit-specify` foi invocado. A 03/12 foram invocados `/speckit-constitution` e `/speckit-clarify`. | sessão da IA |

À data da errata, o log tinha 4 prompts. Com o critério de "prompt contado" só os nº 1 e 4 são
ordens da equipa ligadas a decisões ou alterações. O trabalho esteve parado entre 30/11 e 03/12, por
isso o tempo total não deve ser a diferença entre início e fim.
