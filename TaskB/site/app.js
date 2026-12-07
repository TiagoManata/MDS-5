"use strict";

/* Flashcards de Estudo
 *
 * Organização (plan.md, research.md pontos 3 e 7):
 *  1. Lógica pura: funções que recebem uma sessão e devolvem uma sessão nova.
 *     Não tocam na página, por isso são testadas no Node (tests/logic.test.js).
 *  2. Página: um único objeto `session` e uma função `render()` que redesenha
 *     o ecrã a partir dele depois de cada ação.
 */

/* ------------------------------------------------------------------ */
/* 1. Lógica pura                                                      */
/* ------------------------------------------------------------------ */

// Fisher-Yates sobre uma cópia: troca posições, por isso nunca perde nem
// repete cartões (FR-007) e não altera a lista recebida.
function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Sessão (data-model.md): order, position, marks, flipped.
function startSession(cards, options) {
  const shuffled = Boolean(options && options.shuffled);
  return {
    order: shuffled ? shuffle(cards) : cards.slice(),
    position: 0,
    marks: {},
    flipped: false,
  };
}

// position === order.length significa que a sessão acabou (ecrã de resumo).
function isFinished(session) {
  return session.position >= session.order.length;
}

function currentCard(session) {
  return isFinished(session) ? null : session.order[session.position];
}

/* ------------------------------------------------------------------ */
/* 2. Página                                                           */
/* ------------------------------------------------------------------ */

if (typeof document !== "undefined") {
  const el = {
    study: document.getElementById("study"),
    summary: document.getElementById("summary"),
    cardFront: document.getElementById("card-front"),
  };

  // Ao abrir, a sessão usa a ordem original (spec, Assumptions).
  let session = startSession(CARDS);

  function render() {
    const finished = isFinished(session);
    el.study.hidden = finished;
    el.summary.hidden = !finished;
    if (finished) return;

    const card = currentCard(session);
    el.cardFront.textContent = card.front;
  }

  render();
}

// No browser este ficheiro é um script normal; no Node exporta a lógica pura.
if (typeof module !== "undefined") {
  module.exports = { shuffle, startSession, isFinished, currentCard };
}
