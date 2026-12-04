# Research: Flashcards de Estudo

Decisões técnicas tomadas pela IA, para revisão da equipa. Não foram consultadas fontes externas.

## 1. Organização do código (revista a 2026-12-04, por decisão da equipa)

- **Decision**: módulos ES nativos, um por responsabilidade (estado, baralhar, render, arranque).
- **Rationale**: separa a lógica da página, permite testar a lógica sem browser e deixa claro onde
  mexer quando se acrescenta uma funcionalidade. Os browsers carregam módulos sem build.
- **Custo aceite**: abrir com duplo clique deixa de funcionar (`file://` bloqueia módulos e `fetch`);
  em local corre-se um servidor estático de uma linha. No Netlify não muda nada.
- **Alternatives considered**: 4 ficheiros com `<script>` clássicos (primeira versão do plano,
  menos estruturada); ficheiro único (como a Task A); React com Vite (componentes, mas exige npm e
  build, e mistura tecnologia com método na comparação com a Task A).

## 2. Dados dos cartões (revista a 2026-12-04)

- **Decision**: `data/cards.json`, lido com `fetch` no arranque; se falhar, aparece uma mensagem de erro.
- **Rationale**: separa o conteúdo do código, por isso trocar cartões não mexe na lógica.
- **Alternatives considered**: array em JavaScript (primeira versão; sem pedido de rede nem erro a tratar).

## 3. Estado

- **Decision**: um objeto de sessão e uma função que redesenha o ecrã a partir dele.
- **Rationale**: progresso e resumo são calculados, não guardados, por isso não ficam incoerentes (SC-002).
- **Alternatives considered**: guardar contadores à parte, fáceis de errar quando se muda uma marca.

## 4. Baralhar

- **Decision**: algoritmo de Fisher-Yates sobre uma cópia da lista.
- **Rationale**: troca posições, logo não perde nem repete cartões (FR-007).
- **Alternatives considered**: `sort(() => Math.random() - 0.5)`, que dá ordens enviesadas.

## 5. Virar o cartão

- **Decision**: o cartão é um `<button>` com as duas faces sobrepostas em CSS grid e rotação de 0,3 s.
  Ao mudar de cartão, a frente aparece sem animação.
- **Rationale**: o botão nativo dá Enter/Espaço de graça; a grid faz o cartão crescer com o texto;
  não animar a mudança evita mostrar por instantes o verso do cartão seguinte.
- **Alternatives considered**: `<div>` com clique (exige recriar o teclado); trocar só o texto (menos atrativo).

## 6. Verificação (revista a 2026-12-04)

- **Decision**: percorrer o quickstart num browser real e testar `state.js` e `shuffle.js` com
  `node --test`, que já vem com o Node.
- **Rationale**: com a lógica em módulos puros, os testes de unidade ficam baratos e cobrem o mais
  arriscado (contagens, navegação, baralhar), sem dependências.
- **Alternatives considered**: só o quickstart (primeira versão); Jest ou Playwright, que exigem npm.
