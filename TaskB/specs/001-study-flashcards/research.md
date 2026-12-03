# Research: Flashcards de Estudo

Decisões técnicas tomadas pela IA, para revisão da equipa. Não foram consultadas fontes externas.

## 1. Organização do código

- **Decision**: HTML, CSS, dados e lógica em ficheiros separados, com `<script>` clássicos.
- **Rationale**: mais legível, e abre com duplo clique no `index.html`, como a Task A.
- **Alternatives considered**: ficheiro único (igual à Task A, mas mistura tudo); módulos ES
  (bloqueados pelos browsers em `file://`); React (exige dependências, contra o princípio I).

## 2. Dados dos cartões

- **Decision**: array em `cards.js`.
- **Rationale**: o enunciado aceita dados no código.
- **Alternatives considered**: JSON lido com `fetch`, que falha em `file://` e obriga a tratar erros.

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

## 6. Verificação

- **Decision**: percorrer o quickstart num browser real, sem ficheiros de teste no repositório.
- **Rationale**: os testes de unidade são opcionais na constitution, e a Task A também não os tem.
- **Alternatives considered**: Playwright ou Jest, que acrescentam dependências e esforço.
