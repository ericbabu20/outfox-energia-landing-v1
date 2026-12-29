/**
 * The timing rules for the partner photo cards, kept apart from React so they can be tested.
 * One clock drives every card: each photo lasts CYCLE_MS and the cards take turns, evenly spaced.
 *
 * `now` is always passed in (performance.now()), so every function here is pure.
 * Per card: `remaining` = ms until its next change, `progress` = how full its bar is (0 to 1),
 * `held` = the visitor picked a photo, `leg` goes up whenever the card's animations must restart.
 */

/** Slideshow speed: how long each photo shows. With two cards, one of them changes every CYCLE_MS / 2. */
export const CYCLE_MS = 4000;
/** The same, for the card the visitor is hovering over or has focused. */
export const FOCUS_MS = 2500;
export const FADE_MS = 1200;
/** Two cards never change closer together than this. */
export const MIN_GAP_MS = 1500;

const next = (card) => (card.index + 1) % card.count;
const withLoaded = (card) => ({ ...card, loaded: [...new Set([...card.loaded, card.index, next(card)])] });

export function createSlideshow(counts, { paused = false } = {}) {
  const playable = counts.map((count, i) => (count > 1 ? i : -1)).filter((i) => i >= 0);
  const step = CYCLE_MS / Math.max(playable.length, 1);
  return {
    at: 0,
    clockOn: false,
    paused,
    engaged: null,
    lastChange: -Infinity,
    // The first card's turn starts at 0s, so it changes at 4s; with two cards the second changes at 2s.
    cards: counts.map((count, i) => {
      const turn = playable.indexOf(i);
      return withLoaded({
        count,
        index: 0,
        progress: 0,
        remaining: turn > 0 ? turn * step : CYCLE_MS,
        held: false,
        leg: 0,
        loaded: [],
      });
    }),
  };
}

const canPlay = (card) => card.count > 1 && !card.held;

/** True while this card's clock is ticking. */
export function isMoving(state, i) {
  return state.clockOn && !state.paused && canPlay(state.cards[i]) && (state.engaged === null || state.engaged === i);
}

/** What the pause/play button shows. */
export const isPlaying = (state) => !state.paused && state.cards.some(canPlay);

/** Ms until the next change on any card, or null when nothing is moving. */
export function nextChangeIn(state, now) {
  const due = state.cards.filter((_, i) => isMoving(state, i)).map((card) => card.remaining);
  return due.length ? Math.max(0, Math.min(...due) - (now - state.at)) : null;
}

/** Bring every moving card's remaining time and progress up to `now`. */
function settle(state, now) {
  const elapsed = Math.max(0, now - state.at);
  return {
    ...state,
    at: now,
    cards: state.cards.map((card, i) => {
      if (!isMoving(state, i) || elapsed === 0) return card;
      const share = card.remaining > 0 ? Math.min(1, elapsed / card.remaining) : 1;
      return { ...card, remaining: card.remaining - elapsed, progress: card.progress + (1 - card.progress) * share };
    }),
  };
}

const patchCard = (state, i, patch) => ({
  ...state,
  cards: state.cards.map((card, idx) => (idx === i ? withLoaded({ ...card, ...patch }) : card)),
});

const byRemaining = (state) => (a, b) => state.cards[a].remaining - state.cards[b].remaining;

/** Space the cards in `order` evenly again, starting from the photos they show now. */
function restagger(state, order, now) {
  if (!order.length) return state;
  const step = CYCLE_MS / order.length;
  const first = Math.max(Math.min(state.cards[order[0]].remaining, step), order.length > 1 ? step - (now - state.lastChange) : 0);
  return order.reduce(
    (acc, i, turn) => patchCard(acc, i, { remaining: first + turn * step, leg: acc.cards[i].leg + 1 }),
    state,
  );
}

function tick(state, now) {
  const due = state.cards
    .map((_, i) => i)
    .filter((i) => isMoving(state, i) && state.cards[i].remaining <= 4)
    .sort(byRemaining(state));
  if (!due.length) return state;
  const [turn, ...late] = due;
  const card = state.cards[turn];
  const duration = state.engaged === turn ? FOCUS_MS : CYCLE_MS;
  // Adding to the leftover (rather than starting from now) stops small timer delays building up.
  const remaining = Math.max(duration + card.remaining, duration / 2);
  const changed = patchCard({ ...state, lastChange: now }, turn, { index: next(card), progress: 0, remaining, leg: card.leg + 1 });
  return late.reduce((acc, i) => patchCard(acc, i, { remaining: MIN_GAP_MS, leg: acc.cards[i].leg + 1 }), changed);
}

/** Hover or keyboard focus: `card` speeds up and the rest freeze. `null` goes back to taking turns. */
function engage(state, target, now) {
  if (target === state.engaged) return state;
  const engaged = { ...state, engaged: target };
  if (target === null) {
    const playable = state.cards.map((_, i) => i).filter((i) => canPlay(state.cards[i]));
    const others = playable.filter((i) => i !== state.engaged).sort(byRemaining(state));
    return restagger(engaged, [...others, ...playable.filter((i) => i === state.engaged)], now);
  }
  const card = state.cards[target];
  if (!canPlay(card)) return engaged;
  const remaining = Math.max(Math.min(card.remaining, FOCUS_MS), MIN_GAP_MS - (now - state.lastChange));
  return patchCard(engaged, target, { remaining, leg: card.leg + 1 });
}

/** The visitor chose a photo. `hold` stops that card's autoplay. */
function select(state, { card: target, index, hold }, now) {
  const card = state.cards[target];
  const same = card.index === index;
  const chosen = patchCard({ ...state, lastChange: same ? state.lastChange : now }, target, {
    index,
    held: card.held || hold,
    progress: same ? card.progress : 0,
    remaining: same ? card.remaining : CYCLE_MS,
    leg: card.leg + 1,
  });
  if (same) return chosen;
  return chosen.cards.reduce(
    (acc, other, i) =>
      i !== target && isMoving(acc, i) && other.remaining < MIN_GAP_MS
        ? patchCard(acc, i, { remaining: MIN_GAP_MS, leg: other.leg + 1 })
        : acc,
    chosen,
  );
}

/** The pause/play button. Play also releases any card the visitor had held on a photo. */
function toggle(state, now) {
  if (isPlaying(state)) return { ...state, paused: true };
  const playable = state.cards.map((_, i) => i).filter((i) => state.cards[i].count > 1);
  const order = [
    ...playable.filter((i) => !state.cards[i].held).sort(byRemaining(state)),
    ...playable.filter((i) => state.cards[i].held),
  ];
  const released = { ...state, paused: false, cards: state.cards.map((card) => ({ ...card, held: false })) };
  return restagger(released, order, now);
}

export function slideshowReducer(state, action) {
  const current = settle(state, action.now);
  switch (action.type) {
    case "clock":
      return { ...current, clockOn: action.on };
    case "tick":
      return tick(current, action.now);
    case "engage":
      return engage(current, action.card, action.now);
    case "select":
      return select(current, action, action.now);
    case "toggle":
      return toggle(current, action.now);
    default:
      return state;
  }
}
