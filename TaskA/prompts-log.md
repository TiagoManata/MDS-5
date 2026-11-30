# Prompts Log — Task A: Flash Quiz (Vibe Coding)

Grupo: 1 | Condição: **Vibe Coding** (sem spec, sem plano, sem tasks) | Agente/LLM: Claude
Ficheiro produzido: `index.html` (HTML + CSS + JS, sem backend)

> Hora = hora de envio do prompt (Europe/Lisbon, 30/11/2026). Os campos em branco são para preencher/confirmar.

## Resumo rápido

| # | Hora | Objetivo | Tipo | Rework? | Defeitos |
|---|------|----------|------|---------|----------|
| 1 | 19:44 | App base, uma pergunta de cada vez | Feature | Não | |
| 2 | 19:46 | 8 perguntas, 4 opções cada | Feature | Corrigiu pergunta com 3 opções (ver nota) | |
| 3 | 19:50 | Timer de 15s por pergunta | Feature | Não | |
| 4 | 20:00 | Feedback correto/errado e avançar | Feature | Não | |
| 5 | 20:02 | Indicador de progresso (3/8 + barra) | Feature | Não | |
| 6 | 20:03 | Ecrã final com pontuação + recomeçar | Feature | Não | |
| 7 | 20:06 | Melhorar visual e responsivo | Feature | Reescrita do CSS e do layout do topo | |
| 8 | | | | | |

---

## Prompt 1 — 19:44
**Prompt (texto exato):**
> faz-me uma app web de quiz relâmpago em HTML, CSS e JavaScript, sem backend. Perguntas de escolha múltipla, uma de cada vez

**O que o agente fez:** criou `index.html` com 3 perguntas de exemplo, mostra uma de cada vez e avança ao clicar numa opção. Sem feedback, timer, progresso nem pontuação (de propósito, para deixar esses pontos para prompts seguintes).

**Resultado:** ☐ OK ☐ Parcial ☐ Falhou
**Bugs/problemas encontrados:**
**Evidência (screenshot / commit):**
**Notas:** a pergunta dos continentes veio só com 3 opções.

---

## Prompt 2 — 19:46
**Prompt (texto exato):**
> Mete 8 perguntas de cultura geral, cada uma com 4 opções, num array no código.

**O que o agente fez:** array com 8 perguntas de cultura geral, todas com 4 opções. Corrigiu a pergunta dos continentes (passou de 3 para 4 opções).

**Resultado:** ☐ OK ☐ Parcial ☐ Falhou
**Bugs/problemas encontrados:**
**Evidência (screenshot / commit):**
**Notas:** o ajuste da pergunta dos continentes é uma correção a um problema do prompt 1 (candidato a rework menor).

---

## Prompt 3 — 19:50
**Prompt (texto exato):**
> Adiciona um temporizador de 15 segundos por pergunta. Se acabar o tempo conta como errada

**O que o agente fez:** timer de 15s por pergunta que fica vermelho nos últimos 5s, reinicia a cada pergunta e pára ao responder. No time-out regista a resposta como errada e avança. Criou o array interno `results` para guardar certo/errado.

**Resultado:** ☐ OK ☐ Parcial ☐ Falhou
**Bugs/problemas encontrados:**
**Evidência (screenshot / commit):**
**Notas:** ainda sem nada visível sobre certo/errado.

---

## Prompt 4 — 20:00
**Prompt (texto exato):**
> Mostra se a resposta foi correta ou errada logo depois de escolher, e passa para a seguinte

**O que o agente fez:** ao escolher, a opção certa fica a verde e a escolhida errada a vermelho, com a mensagem "Correta!" ou "Errada!". Bloqueia os botões e avança ao fim de 1,2s. Introduziu a função `reveal()`.

**Resultado:** ☐ OK ☐ Parcial ☐ Falhou
**Bugs/problemas encontrados:**
**Evidência (screenshot / commit):**
**Notas:** o agente decidiu por conta própria mostrar também o feedback e a resposta certa quando o tempo esgota (não estava no prompt). Anotar na análise de "Control & predictability".

---

## Prompt 5 — 20:02
**Prompt (texto exato):**
> Mete um indicador de progresso tipo 3/8 e uma barra.

**O que o agente fez:** texto "Pergunta X/8" e barra de progresso que enche com animação (conta as perguntas já concluídas). No fim mostra 8/8 e 100%.

**Resultado:** ☐ OK ☐ Parcial ☐ Falhou
**Bugs/problemas encontrados:**
**Evidência (screenshot / commit):**
**Notas:**

---

## Prompt 6 — 20:03
**Prompt (texto exato):**
> No fim mostra um ecrã com o número de respostas certas e um botão de recomeçar.

**O que o agente fez:** ecrã final "Fim do quiz! Acertaste X de 8." e botão "Recomeçar" que repõe respostas, timer e progresso (funções `showResults()` e `restart()`).

**Resultado:** ☐ OK ☐ Parcial ☐ Falhou
**Bugs/problemas encontrados:**
**Evidência (screenshot / commit):**
**Notas:** testar restart a meio de uma pergunta e depois de um time-out.

---

## Prompt 7 — 20:06
**Prompt (texto exato):**
> melhora o visual e faz com que fique responsivo no telemóvel.

**O que o agente fez:** novo visual (gradiente, cartão com sombra, tipografia, barra com gradiente, timer em pílula) e media query para ecrãs até 480px. Moveu progresso e timer para uma linha no topo.

**Resultado:** ☐ OK ☐ Parcial ☐ Falhou
**Bugs/problemas encontrados:**
**Evidência (screenshot / commit):**
**Notas:** o agente não testou em telemóvel real; a equipa deve verificar.

---

## Prompts seguintes (correções)

Copiar este bloco por cada novo prompt.

## Prompt 8 — __:__
**Prompt (texto exato):**
>

**O que o agente fez:**

**Resultado:** ☐ OK ☐ Parcial ☐ Falhou
**Bugs/problemas encontrados:**
**Evidência (screenshot / commit):**
**Notas:**
