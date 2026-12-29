import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { PARTNERS } from "../../../lib/i18n/partnerships.js";
import { createSlideshow, isPlaying, nextChangeIn, slideshowReducer as reduce } from "./partnerSlideshow.js";

const start = (counts = [3, 3], options) => reduce(createSlideshow(counts, options), { type: "clock", on: true, now: 0 });

/** Runs the clock from `from` to `to`, returning the final state and every change as [card, time]. */
function run(state, from, to) {
  const changes = [];
  let now = from;
  let current = state;
  for (;;) {
    const wait = nextChangeIn(current, now);
    if (wait === null || now + wait > to) return { state: current, changes };
    now += wait;
    const after = reduce(current, { type: "tick", now });
    after.cards.forEach((card, i) => {
      if (card.index !== current.cards[i].index) changes.push([i, Math.round(now)]);
    });
    current = after;
  }
}

describe("partner photo slideshow", () => {
  it("takes turns, 2s apart, with each photo shown for 4s", () => {
    const { changes } = run(start(), 0, 12000);
    assert.deepEqual(changes, [[1, 2000], [0, 4000], [1, 6000], [0, 8000], [1, 10000], [0, 12000]]);
  });

  it("freezes the other card and speeds up the hovered one, then goes back to taking turns", () => {
    const hovered = reduce(start(), { type: "engage", card: 0, now: 1000 });
    const during = run(hovered, 1000, 9000);
    assert.deepEqual(during.changes, [[0, 3500], [0, 6000], [0, 8500]]);
    const left = reduce(during.state, { type: "engage", card: null, now: 9000 });
    const { changes } = run(left, 9000, 17000);
    assert.deepEqual(changes.map(([card]) => card), [1, 0, 1, 0]);
    assert.equal(changes[0][1] - 8500, 2000);
    changes.slice(1).forEach(([, time], i) => assert.equal(time - changes[i][1], 2000));
  });

  it("never changes two cards close together, whenever the visitor hovers", () => {
    for (let enter = 0; enter < 7000; enter += 130) {
      for (const card of [0, 1]) {
        const before = run(start(), 0, enter);
        const during = run(reduce(before.state, { type: "engage", card, now: enter }), enter, enter + 900);
        const moved = run(reduce(during.state, { type: "engage", card: 1 - card, now: enter + 900 }), enter + 900, enter + 4000);
        const after = run(reduce(moved.state, { type: "engage", card: null, now: enter + 4000 }), enter + 4000, enter + 25000);
        const all = [...before.changes, ...during.changes, ...moved.changes, ...after.changes];
        all.slice(1).forEach(([, time], i) => assert.ok(time - all[i][1] >= 1499, `gap ${time - all[i][1]}ms, hover at ${enter}`));
      }
    }
  });

  it("holds a card on the photo the visitor picks while the other carries on", () => {
    const picked = reduce(start(), { type: "select", card: 0, index: 2, hold: true, now: 500 });
    const { state, changes } = run(picked, 500, 20000);
    assert.equal(state.cards[0].index, 2);
    assert.ok(changes.length > 1 && changes.every(([card]) => card === 1));
  });

  it("stops both cards on pause, and play releases held cards", () => {
    const held = reduce(start(), { type: "select", card: 0, index: 1, hold: true, now: 100 });
    const paused = reduce(held, { type: "toggle", now: 1000 });
    assert.equal(isPlaying(paused), false);
    assert.equal(nextChangeIn(paused, 60000), null);
    const played = reduce(paused, { type: "toggle", now: 60000 });
    assert.equal(isPlaying(played), true);
    assert.deepEqual(run(played, 60000, 68000).changes.map(([card]) => card), [1, 0, 1, 0]);
  });

  it("offers play, not pause, once every card is held", () => {
    const one = reduce(start(), { type: "select", card: 0, index: 1, hold: true, now: 100 });
    const both = reduce(one, { type: "select", card: 1, index: 1, hold: true, now: 200 });
    assert.equal(isPlaying(both), false);
  });

  it("keeps its place while the section is off screen", () => {
    const off = reduce(start(), { type: "clock", on: false, now: 1000 });
    assert.equal(nextChangeIn(off, 50000), null);
    const on = reduce(off, { type: "clock", on: true, now: 50000 });
    assert.deepEqual(run(on, 50000, 54000).changes, [[1, 51000], [0, 53000]]);
  });

  it("never moves a card that has one photo", () => {
    const { changes } = run(start([1, 3]), 0, 30000);
    assert.ok(changes.length > 0 && changes.every(([card]) => card === 1));
    assert.equal(isPlaying(start([1, 1])), false);
  });

  it("starts paused when the visitor paused earlier in the session", () => {
    assert.equal(nextChangeIn(start([3, 3], { paused: true }), 0), null);
  });

  it("only asks for the current and next photo", () => {
    const state = start([4, 4]);
    assert.deepEqual(state.cards[0].loaded, [0, 1]);
    assert.deepEqual(run(state, 0, 7000).state.cards[0].loaded, [0, 1, 2]);
  });

  it("has 3 or 4 photos per partner, each described in both languages", () => {
    PARTNERS.forEach(({ name, images: { slides } }) => {
      assert.ok(slides.length >= 3 && slides.length <= 4, name);
      slides.forEach((slide) => assert.ok(slide.src && slide.alt.es && slide.alt.en, `${name}: ${slide.src}`));
    });
  });
});
