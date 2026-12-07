// Testes de unidade da lógica de site/app.js. Correr com: node --test tests/
// Cada bloco indica a tarefa (tasks.md) e o requisito da spec que testa.
const test = require("node:test");
const assert = require("node:assert/strict");

const logic = require("../site/app.js");
const { CARDS } = require("../site/cards.js");

const ids = (cards) => cards.map((card) => card.id);
const sortedIds = (cards) => ids(cards).sort((a, b) => a - b);

// ---- T005: shuffle e startSession (FR-007, data-model.md) ----

test("shuffle devolve os mesmos cartões, sem repetidos nem em falta", () => {
  const result = logic.shuffle(CARDS);
  assert.equal(result.length, CARDS.length);
  assert.deepEqual(sortedIds(result), sortedIds(CARDS));
});

test("shuffle não altera a lista original", () => {
  const before = ids(CARDS);
  logic.shuffle(CARDS);
  assert.deepEqual(ids(CARDS), before);
});

test("startSession sem baralhar usa a ordem original e começa do zero", () => {
  const session = logic.startSession(CARDS);
  assert.deepEqual(ids(session.order), ids(CARDS));
  assert.equal(session.position, 0);
  assert.deepEqual(session.marks, {});
  assert.equal(session.flipped, false);
});

test("startSession baralhada tem os mesmos cartões", () => {
  const session = logic.startSession(CARDS, { shuffled: true });
  assert.deepEqual(sortedIds(session.order), sortedIds(CARDS));
  assert.equal(session.position, 0);
});
