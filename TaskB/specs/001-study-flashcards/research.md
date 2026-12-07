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

## 6. Verificação (revista a 2026-12-07, a pedido da equipa)

- **Decision**: um ficheiro de testes de unidade, `tests/logic.test.js`, corrido com `node --test`,
  mais os cenários do quickstart verificados no browser.
- **Rationale**: a equipa quer testes que a IA corra, mas simples. O Node já traz um *test runner*,
  por isso não há nada a instalar, e os testes cobrem o mais arriscado: baralhar, marcas e contagens.
- **Alternatives considered**: só o quickstart à mão (primeira versão do plano); Playwright para
  testar a página (mais completo, mas exige `npm install` e é mais complexo do que a equipa pediu);
  Jest (mais uma dependência, sem ganho sobre o Node).

## 7. Testar `app.js` sem o partir em módulos

- **Decision**: no fim de `app.js`, `if (typeof module !== "undefined") module.exports = { ... }` com as
  funções puras; o código que mexe na página só corre se existir `document`.
- **Rationale**: o browser ignora o `module.exports` e o Node ignora a página, por isso o mesmo
  ficheiro serve os dois e o duplo clique continua a funcionar.
- **Alternatives considered**: módulos ES (rejeitados pela equipa a 2026-12-04 por obrigarem a um
  servidor local).
