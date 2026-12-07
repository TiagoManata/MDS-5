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

// ---- T008: transições da US1 (data-model.md; FR-003 a FR-006) ----

test("flip alterna entre frente e verso", () => {
  let session = logic.startSession(CARDS);
  session = logic.flip(session);
  assert.equal(session.flipped, true);
  session = logic.flip(session);
  assert.equal(session.flipped, false);
});

test("mark grava a marca, avança e mostra a frente do cartão seguinte", () => {
  let session = logic.flip(logic.startSession(CARDS));
  session = logic.mark(session, "known");
  assert.equal(session.marks[CARDS[0].id], "known");
  assert.equal(session.position, 1);
  assert.equal(session.flipped, false);
});

test("é possível marcar sem virar o cartão", () => {
  const session = logic.mark(logic.startSession(CARDS), "review");
  assert.equal(session.marks[CARDS[0].id], "review");
});

test("previous volta ao cartão anterior e não passa do primeiro", () => {
  let session = logic.startSession(CARDS);
  assert.equal(logic.previous(session).position, 0);
  session = logic.mark(session, "known");
  session = logic.previous(session);
  assert.equal(session.position, 0);
  assert.equal(session.flipped, false);
});

test("mudar a marca de um cartão anterior substitui a marca antiga", () => {
  let session = logic.mark(logic.startSession(CARDS), "known");
  session = logic.mark(logic.previous(session), "review");
  assert.equal(session.marks[CARDS[0].id], "review");
  assert.equal(Object.keys(session.marks).length, 1);
  assert.equal(session.position, 1);
});

test("next só avança em cartões já marcados e não altera a marca", () => {
  let session = logic.startSession(CARDS);
  assert.equal(logic.canGoNext(session), false);
  assert.equal(logic.next(session).position, 0);
  session = logic.previous(logic.mark(session, "known"));
  assert.equal(logic.canGoNext(session), true);
  session = logic.next(session);
  assert.equal(session.position, 1);
  assert.equal(session.marks[CARDS[0].id], "known");
});

test("progress indica o cartão k de N", () => {
  let session = logic.startSession(CARDS);
  assert.deepEqual(logic.progress(session), { current: 1, total: CARDS.length });
  session = logic.mark(session, "known");
  assert.deepEqual(logic.progress(session), { current: 2, total: CARDS.length });
});

test("marcar o último cartão termina a sessão", () => {
  let session = logic.startSession(CARDS);
  for (let i = 0; i < CARDS.length; i++) session = logic.mark(session, "known");
  assert.equal(logic.isFinished(session), true);
  assert.equal(logic.currentCard(session), null);
});
