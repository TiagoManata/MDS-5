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
| Nº de prompts / interações com a IA | 3 (até agora) |
| Nº de comandos Spec Kit executados | 2 (constitution, specify) |
| Episódios de rework (refazer/descartar) | 0 |
| Defeitos encontrados | 0 (até agora) |
| Esforço / frustração (1–5) | _(por preencher pela equipa)_ |

## Fases do Spec Kit

| Fase | Comando | Hora (UTC) | Artefacto | Commit |
|---|---|---|---|---|
| Setup | `specify init --here --integration claude --script sh` | 16:18 | `.specify/`, `.claude/skills/` | `8bc3a7c` |
| Constitution | `/speckit-constitution` | 16:19 | `.specify/memory/constitution.md` (v1.0.0) | `860de93` |
| Specify | `/speckit-specify` | 16:21 | `specs/001-study-flashcards/spec.md` + `checklists/requirements.md` | `599a3b5` |
| Clarify | `/speckit-clarify` | _(em curso)_ | | |
| Plan | `/speckit-plan` | | | |
| Tasks | `/speckit-tasks` | | | |
| Implement | `/speckit-implement` | | | |

## Log de prompts

| # | Hora (UTC) | Prompt (literal ou resumo) | O que a IA fez | Resultado |
|---|---|---|---|---|
| 1 | 16:17 | Pedido da equipa: fazer a Task B em Spec-Driven com o Spec Kit, fluxo constitution → specify → clarify → plan → tasks → implement, levando as decisões de produto à equipa. | Instalou `uv` e `specify-cli`, correu `specify init` em `TaskB/`. Escreveu a constitution (5 princípios: estático sem build, spec como fonte de verdade, YAGNI/esforço comparável, acessível e responsivo, verificação contra critérios). Correu `/speckit-specify` com a descrição do enunciado: 3 user stories (estudar P1, resumo P2, baralhar P3), 13 FR, 6 SC, checklist de qualidade. Deixou 3 marcadores `[NEEDS CLARIFICATION]` (tema, navegação, recomeçar). | Constitution e spec commitadas. Spec com decisões pendentes, levadas à equipa. |
| 2 | 16:22 | `/speckit-clarify` | Analisou a spec e preparou 5 perguntas de clarificação com opção recomendada. | _(à espera das respostas da equipa)_ |
| 3 | 16:22 | "onde posso analizar isso? era suposto eu fazer parte ativa do processo de desenvolvimento para dps ter a noção do que ia apresentar" | Explicou a constitution e a spec e indicou onde estão. Passou a avançar uma fase de cada vez, com revisão da equipa entre fases. | Mudança na forma de trabalhar (não é rework de artefactos). |

## Rework

_(nenhum até agora)_

## Defeitos

| # | Descrição | Como foi encontrado | Fase | Corrigido? |
|---|---|---|---|---|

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
