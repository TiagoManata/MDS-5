# Telemetria — Task A: Flash Quiz (Vibe Coding)

Grupo: 1 | Condição: **Vibe Coding** | Agente/LLM: Claude (usar o mesmo na Task B)
Repositório: | URL Netlify:

> Os campos em branco devem ser preenchidos pela equipa. Os valores já preenchidos vêm do `prompts-log.md` e devem ser confirmados.

## 1. Tempo

| Item | Valor |
|------|-------|
| Hora de início (1.º prompt) | 19:44 |
| Hora do último prompt de feature (prompt 7) | 20:06 |
| Hora de fim (deploy + testes feitos) | |
| **Tempo total (min)** | |
| Tempo de trabalho ativo, sem pausas (min) | |
| Tempo até ter todos os critérios de aceitação cobertos | |
| Tempo gasto em testes manuais | |
| Tempo gasto em deploy | |

Orçamento de tempo definido para ambas as tasks (igual na Task B): ______ min

## 2. Interações com a IA

| Item | Valor |
|------|-------|
| Nº de prompts até agora | 7 |
| Prompts de feature | 7 |
| Prompts de correção de bugs | 0 |
| **Total de prompts (final)** | |

## 3. Rework (algo refeito ou deitado fora)

| # | Prompt | O que foi refeito/descartado | Porquê |
|---|--------|------------------------------|--------|
| 1 | 2 | Pergunta dos continentes passou de 3 para 4 opções | Falha do prompt 1 (candidato a rework menor) |
| 2 | 7 | CSS reescrito por completo e topo do layout reorganizado | Redesenho visual pedido |
| 3 | | | |

**Total de episódios de rework:** ____ (decidir se contam os dois acima)

## 4. Defeitos encontrados

Testar contra os critérios de aceitação e registar cada falha.

| # | Critério | Descrição do defeito | Encontrado em (prompt) | Corrigido? Em qual prompt |
|---|----------|----------------------|------------------------|---------------------------|
| 1 | | | | |
| 2 | | | | |

**Total de defeitos:** ____

### Checklist de testes manuais

| Critério de aceitação | Passou? | Notas |
|-----------------------|---------|-------|
| ≥ 8 perguntas de escolha múltipla (dados no código) | ☐ | |
| Uma pergunta de cada vez, 3–4 opções cada | ☐ | |
| Timer de 15s por pergunta | ☐ | |
| Time-out conta como errada | ☐ | |
| Indicador de progresso (X/8 ou barra) | ☐ | |
| Feedback imediato (correta/errada) | ☐ | |
| Ecrã final com nº de certas | ☐ | |
| Botão "recomeçar" funciona (repõe tudo) | ☐ | |
| Visualmente atrativo | ☐ | |
| Responsivo (telemóvel e desktop) | ☐ | |

### Casos de risco a testar
- ☐ Clicar numa opção no último segundo do timer
- ☐ Recomeçar a meio de uma pergunta e depois de um time-out
- ☐ Clicar várias vezes seguidas na mesma opção
- ☐ Largura de ecrã de 320px e de 375px
- ☐ Timer no ecrã final (não deve continuar a correr)

## 5. Avaliação subjetiva (preencher logo no fim, com a experiência fresca)

Escala 1–5. Cada membro da equipa pode preencher uma coluna.

| Pergunta | Membro 1 | Membro 2 | Membro 3 |
|----------|----------|----------|----------|
| Esforço global (1 = fácil, 5 = muito pesado) | | | |
| Frustração (1 = nenhuma, 5 = muita) | | | |
| Sensação de controlo sobre o resultado | | | |
| Confiança no código gerado | | | |
| Previsibilidade do agente (fez o que se esperava?) | | | |
| Compreensão do código final | | | |
| Satisfação com o resultado | | | |

**Comentários livres:**

## 6. Observações para o relatório

Anotar factos concretos que ilustrem os eixos pedidos.

| Eixo | Observação / evidência |
|------|------------------------|
| Controlo e previsibilidade | O agente decidiu sozinho mostrar o feedback e a resposta certa também no time-out (prompt 4), sem estar no prompt. |
| Rework e retrocesso | |
| Qualidade e defeitos | |
| Legibilidade e manutenibilidade do código | Tudo num único `index.html`, sem estrutura nem testes. |
| Coordenação da equipa | |
| Confiança no output da IA | |
| Velocidade (tempo até estar feito) | |

## 7. Evidências guardadas

- ☐ `prompts-log.md` completo
- ☐ Screenshots (versão inicial, a meio e final, desktop e telemóvel)
- ☐ Histórico de commits com timestamps
- ☐ URL do Netlify a funcionar

## 8. Ameaças à validade (notas para a secção do relatório)

- **Efeito de ordem/aprendizagem:** a equipa já conhecia o fluxo "lista → interação → progresso → resumo" quando fez a Task B?
- **Tarefas não idênticas:** Quiz vs Flashcards têm dificuldades diferentes.
- **Tentativa única:** um só ensaio por condição.
- **Familiaridade da equipa** com o agente e com a ferramenta de spec.
- **Prompts guiados:** neste ensaio os prompts seguiram uma lista previamente definida, o que reduz a variabilidade típica do vibe coding.
