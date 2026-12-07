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

// Virar: inverte a face visível do cartão atual (FR-003).
function flip(session) {
  if (isFinished(session)) return session;
  return { ...session, flipped: !session.flipped };
}

// Marcar: grava ou substitui a marca ("known" ou "review") e passa ao cartão
// seguinte, que aparece pela frente (FR-004, FR-005). Não exige ter virado.
function mark(session, value) {
  const card = currentCard(session);
  if (!card) return session;
  return {
    ...session,
    marks: { ...session.marks, [card.id]: value },
    position: session.position + 1,
    flipped: false,
  };
}

// Anterior: volta um cartão, sem passar do primeiro (FR-005).
function previous(session) {
  if (isFinished(session) || session.position === 0) return session;
  return { ...session, position: session.position - 1, flipped: false };
}

// Seguinte: só em cartões já marcados, para nunca se saltar um cartão por marcar.
function canGoNext(session) {
  const card = currentCard(session);
  return Boolean(card) && session.marks[card.id] !== undefined;
}

function next(session) {
  if (!canGoNext(session)) return session;
  return { ...session, position: session.position + 1, flipped: false };
}

// Progresso "Cartão k de N", calculado e nunca guardado (FR-006).
function progress(session) {
  const total = session.order.length;
  return { current: Math.min(session.position + 1, total), total };
}

// Resumo: contagens calculadas a partir das marcas (FR-009, SC-002).
function summary(session) {
  const values = session.order.map((card) => session.marks[card.id]);
  return {
    known: values.filter((v) => v === "known").length,
    review: values.filter((v) => v === "review").length,
    total: session.order.length,
  };
}

// Recomeçar: baralho todo, baralhado e sem marcas (FR-010).
function restart(cards) {
  return startSession(cards, { shuffled: true });
}

// Cartões marcados "Rever" na sessão.
function reviewCards(session) {
  return session.order.filter((card) => session.marks[card.id] === "review");
}

// Estudar só os Rever: só esses cartões, baralhados e sem marcas (FR-010).
// Sem cartões "Rever" não há nada a estudar e a sessão fica igual.
function studyReview(session) {
  const cards = reviewCards(session);
  if (cards.length === 0) return session;
  return startSession(cards, { shuffled: true });
}

// Baralhar a meio: nova ordem dos mesmos cartões, do início e sem marcas
// (FR-007, FR-008). Usa os cartões da sessão atual, que podem ser só os "Rever".
function reshuffle(session) {
  return startSession(session.order, { shuffled: true });
}

/* ------------------------------------------------------------------ */
/* 2. Página                                                           */
/* ------------------------------------------------------------------ */

if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);
  const el = {
    study: $("study"),
    summary: $("summary"),
    card: $("card"),
    faceFront: $("face-front"),
    faceBack: $("face-back"),
    cardFront: $("card-front"),
    cardBack: $("card-back"),
    progressText: $("progress-text"),
    progressBar: $("progress-bar"),
    progressFill: $("progress-fill"),
    btnKnown: $("btn-known"),
    btnReview: $("btn-review"),
    btnPrev: $("btn-prev"),
    btnNext: $("btn-next"),
    live: $("live"),
    summaryTitle: $("summary-title"),
    summaryTotal: $("summary-total"),
    countKnown: $("count-known"),
    countReview: $("count-review"),
    btnRestart: $("btn-restart"),
    btnStudyReview: $("btn-study-review"),
    btnShuffle: $("btn-shuffle"),
  };

  // Ao abrir, a sessão usa a ordem original (spec, Assumptions).
  let session = startSession(CARDS);
  let shownCardId = null; // para saber quando o cartão muda

  function announce(text) {
    el.live.textContent = text;
  }

  function render() {
    const finished = isFinished(session);
    el.study.hidden = finished;
    el.summary.hidden = !finished;
    if (finished) {
      renderSummary();
      return;
    }

    const card = currentCard(session);

    // Cartão novo: mostrar a frente sem animação, para não se ver o verso
    // do cartão seguinte a meio da rotação (research.md, ponto 5).
    if (card.id !== shownCardId) {
      el.card.classList.add("no-anim");
      el.cardFront.textContent = card.front;
      el.cardBack.textContent = card.back;
      shownCardId = card.id;
    }
    el.card.classList.toggle("is-flipped", session.flipped);
    // Só a face visível conta para o nome acessível do botão.
    el.faceFront.setAttribute("aria-hidden", String(session.flipped));
    el.faceBack.setAttribute("aria-hidden", String(!session.flipped));
    if (el.card.classList.contains("no-anim")) {
      void el.card.offsetWidth; // aplica o estado sem transição antes de a repor
      el.card.classList.remove("no-anim");
    }

    // Progresso
    const { current, total } = progress(session);
    el.progressText.textContent = `Cartão ${current} de ${total}`;
    el.progressBar.setAttribute("aria-valuemax", String(total));
    el.progressBar.setAttribute("aria-valuenow", String(current));
    el.progressFill.style.width = `${(current / total) * 100}%`;

    // Marca já dada a este cartão
    const given = session.marks[card.id];
    el.btnKnown.setAttribute("aria-pressed", String(given === "known"));
    el.btnReview.setAttribute("aria-pressed", String(given === "review"));

    // Navegação
    el.btnPrev.disabled = session.position === 0;
    el.btnNext.disabled = !canGoNext(session);
  }

  function renderSummary() {
    const { known, review, total } = summary(session);
    el.summaryTotal.textContent = `Estudaste ${total} ${total === 1 ? "cartão" : "cartões"}.`;
    el.countKnown.textContent = String(known);
    el.countReview.textContent = String(review);
    el.btnStudyReview.hidden = review === 0;
    shownCardId = null; // a próxima sessão começa sempre pela frente, sem animação
  }

  // Corre uma ação e redesenha. Se o controlo com foco ficar inativo ou
  // escondido, o foco passa para o cartão (contracts/ui.md).
  function act(update) {
    const focused = document.activeElement;
    const before = currentCard(session);
    session = update(session);
    render();

    const after = currentCard(session);
    if (after && before && after.id !== before.id) {
      const { current, total } = progress(session);
      announce(`Cartão ${current} de ${total}: ${after.front}`);
    }

    // Resumo aberto: o foco vai para o título (contracts/ui.md).
    if (isFinished(session)) {
      el.summaryTitle.focus();
      return;
    }
    if (focused && focused !== document.body &&
        (focused.disabled || focused.closest("[hidden]"))) {
      el.card.focus();
    }
  }

  el.card.addEventListener("click", () => {
    act(flip);
    const card = currentCard(session);
    announce(session.flipped ? `Resposta: ${card.back}` : `Pergunta: ${card.front}`);
  });
  el.btnKnown.addEventListener("click", () => act((s) => mark(s, "known")));
  el.btnReview.addEventListener("click", () => act((s) => mark(s, "review")));
  el.btnPrev.addEventListener("click", () => act(previous));
  el.btnNext.addEventListener("click", () => act(next));

  // Nova sessão a partir do resumo: o foco vai para o cartão.
  function startNew(update) {
    session = update(session);
    render();
    const { total } = progress(session);
    announce(`Nova sessão com ${total} cartões. Cartão 1: ${currentCard(session).front}`);
    el.card.focus();
  }

  el.btnShuffle.addEventListener("click", () => {
    session = reshuffle(session);
    shownCardId = null; // mostrar a frente do novo primeiro cartão sem animação
    render();
    announce(`Baralhado. Cartão 1 de ${session.order.length}: ${currentCard(session).front}`);
  });
  el.btnRestart.addEventListener("click", () => startNew(() => restart(CARDS)));
  el.btnStudyReview.addEventListener("click", () => startNew(studyReview));

  render();
}

// No browser este ficheiro é um script normal; no Node exporta a lógica pura.
if (typeof module !== "undefined") {
  module.exports = {
    shuffle, startSession, isFinished, currentCard,
    flip, mark, previous, canGoNext, next, progress,
    summary, restart, reviewCards, studyReview, reshuffle,
  };
}
