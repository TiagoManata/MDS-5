# Telemetria — Task A "Quiz Relâmpago" (Vibe Coding)

Grupo 1 · Condição: **Vibe Coding** (sem spec, sem plano, sem tasks) · Agente/LLM: **Claude**

## Resumo (ir atualizando)

| Métrica | Valor |
|---|---|
| Início | 2026-11-24 21:56 UTC |
| Fim | _(por preencher)_ |
| Tempo total | _(por preencher)_ |
| Nº de prompts / interações com a IA | 1 |
| Episódios de rework (refazer/descartar) | 0 |
| Defeitos encontrados | 0 (até agora) |
| Esforço / frustração (1–5) | _(por preencher pela equipa)_ |

## Log de prompts

| # | Hora (UTC) | Prompt (literal) | O que a IA fez | Resultado |
|---|---|---|---|---|
| 1 | 21:56 | "vamos fazer o grupo 1, e começar a implementar a task A" | Gerou `index.html` único (HTML+CSS+JS, sem libs): 10 perguntas, 1 de cada vez, 3–4 opções, timer de 15s (timeout = errada), barra de progresso + "n/10", feedback imediato, ecrã final com pontuação e "Recomeçar", layout responsivo. Testado em browser headless (fluxo completo, timeout, restart, ecrã 390px). | Funciona à primeira. Cumpre todos os critérios de aceitação. |

## Rework

_(nenhum até agora)_

## Defeitos

| # | Descrição | Como foi encontrado | Corrigido? |
|---|---|---|---|

## Notas / observações para o relatório

- O primeiro prompt foi muito vago ("implementar a task A"); a IA preencheu as lacunas com base no enunciado (nº de perguntas, tempo, tema das perguntas, estilo visual). Ou seja, as decisões de design foram todas implícitas, tomadas pela IA — relevante para o eixo *Control & predictability*.
- Nenhuma decisão foi escrita antes do código; só existe o código.
