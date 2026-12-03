# Flashcards de Estudo Constitution

Projeto: Task B do Assignment 5 de Metodologias de Desenvolvimento de Software (Grupo 1),
desenvolvido na condição **Spec-Driven** com o GitHub Spec Kit e o agente Claude.

## Core Principles

### I. Site estático, sem backend nem build

- A aplicação MUST ser uma single-page app servida como ficheiros estáticos (HTML, CSS, JavaScript).
- MUST NOT existir servidor, base de dados, API externa nem passo de build (sem bundler,
  sem transpilação, sem `npm install` para correr).
- Bibliotecas de terceiros MUST NOT ser usadas, salvo justificação escrita no `plan.md`.
- O site MUST funcionar aberto a partir do Netlify, com a pasta publicada definida no plano.

Racional: o enunciado exige SPA sem backend no Netlify; zero dependências mantém o produto
comparável à Task A (um site estático simples) e elimina variáveis do experimento.

### II. A especificação é a fonte de verdade

- Todo o comportamento implementado MUST ser rastreável a um requisito (FR-xxx) ou critério de
  sucesso da `spec.md`.
- Comportamento não especificado MUST NOT ser acrescentado na implementação; se for necessário,
  a spec MUST ser alterada primeiro (e a alteração registada como rework na telemetria).
- Decisões de produto ambíguas MUST ser resolvidas pela equipa (fase *clarify*), não pela IA.

Racional: o objeto do estudo é o método; se o código divergir da spec, a comparação perde valor.

### III. Simplicidade e esforço comparável (YAGNI)

- O âmbito MUST limitar-se aos critérios de aceitação do enunciado e às clarificações aprovadas.
- Funcionalidades extra (contas, persistência entre sessões, edição de cartões, animações
  elaboradas) MUST NOT ser implementadas, salvo se aprovadas na *clarify*.
- O código SHOULD caber em poucos ficheiros legíveis (ordem de grandeza da Task A).

Racional: o enunciado pede esforço comparável entre as duas tasks e diz que o polimento
não é o objetivo.

### IV. Acessível e responsivo por defeito

- A interface MUST ser utilizável em ecrãs de 360 px de largura até desktop, sem scroll horizontal.
- Todas as ações (virar cartão, marcar, baralhar, recomeçar) MUST ser possíveis por teclado e ter
  nome acessível; o virar do cartão MUST ser anunciado a leitores de ecrã.
- O texto MUST ter contraste suficiente (alvo WCAG AA) e respeitar `prefers-reduced-motion`.

Racional: "visualmente atrativo e responsivo" é critério de aceitação; acessibilidade básica
custa pouco quando está escrita desde o início.

### V. Verificação contra os critérios de aceitação

- Antes de uma tarefa de implementação ser dada como concluída, o comportamento que ela entrega
  MUST ser verificado num browser real (headless é suficiente) contra os cenários da spec.
- Cada defeito encontrado MUST ser registado na `TELEMETRIA.md` com a forma como foi encontrado.
- Testes automáticos de unidade são opcionais (SHOULD apenas para a lógica pura: baralhar,
  contagens do resumo).

Racional: o relatório compara qualidade e defeitos entre métodos; isso exige evidência recolhida
da mesma forma nas duas tasks.

## Restrições do produto

- Idioma da interface: português de Portugal.
- Os dados do baralho MUST estar no código ou num ficheiro JSON versionado; no mínimo 8 cartões,
  cada um com frente e verso.
- Sem recolha de dados pessoais, sem cookies, sem analytics, sem pedidos de rede a terceiros
  (fontes do sistema em vez de web fonts remotas).
- Publicação: Netlify, com um `netlify.toml` na pasta `TaskB/`.

## Fluxo de desenvolvimento

- Fluxo obrigatório do Spec Kit: constitution → specify → clarify → plan → tasks → implement.
  As fases opcionais (checklist, analyze) PODEM ser usadas e ficam registadas na telemetria.
- A constitution, a spec, o plano e as tarefas MUST ser versionados em `TaskB/` e ficar visíveis
  no histórico do git: um commit por fase e, na implementação, um commit por tarefa ou grupo
  pequeno de tarefas.
- As ordens dadas à IA ligadas a decisões ou alterações do trabalho MUST ficar registadas na
  `TaskB/TELEMETRIA.md` (hora, prompt literal, o que a IA fez, resultado), bem como rework e
  defeitos. Dúvidas e perguntas sobre o processo não são registadas nem contadas.
- O agente de IA MUST ser o mesmo da Task A (Claude).

## Governance

- Esta constitution prevalece sobre preferências individuais e sobre sugestões da IA; só o
  enunciado do assignment e o professor (no papel de Cliente) estão acima dela.
- Alterações MUST ser feitas com `/speckit-constitution`, com subida de versão semântica
  (MAJOR: remover ou redefinir princípio; MINOR: novo princípio ou secção; PATCH: redação),
  e registadas na telemetria como rework se obrigarem a mudar artefactos já feitos.
- O `plan.md` MUST incluir um *Constitution Check*; qualquer violação MUST ser justificada
  na tabela de complexidade do plano ou corrigida.

**Version**: 1.1.0 | **Ratified**: 2026-11-30 | **Last Amended**: 2026-12-03
