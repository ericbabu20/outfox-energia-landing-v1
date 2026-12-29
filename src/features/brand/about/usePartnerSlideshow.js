import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { useMediaQuery } from "../hooks";
import { createSlideshow, isPlaying, nextChangeIn, slideshowReducer } from "./partnerSlideshow";

const PAUSED_KEY = "outfox:partner-photos-paused";
const VISIBLE_SHARE = 0.4;

function readPaused() {
  try {
    return window.sessionStorage.getItem(PAUSED_KEY) === "1";
  } catch {
    return false;
  }
}

function savePaused(paused) {
  try {
    window.sessionStorage.setItem(PAUSED_KEY, paused ? "1" : "0");
  } catch {
    // Storage can be blocked (private browsing): the button still works, it just isn't remembered.
  }
}

/**
 * The one controller for all partner cards. The timing rules are in partnerSlideshow.js; this connects them to
 * the page: a single timer that runs only while the section is on screen, the tab is open, and the next photos
 * have loaded. No autoplay below 768px or with reduced motion.
 */
export function usePartnerSlideshow(slideLists, sectionRef) {
  const [state, dispatch] = useReducer(slideshowReducer, null, () =>
    createSlideshow(slideLists.map((slides) => slides.length), { paused: readPaused() }),
  );
  const carousel = useMediaQuery("(max-width: 767.98px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [visible, setVisible] = useState(false);
  const [near, setNear] = useState(false);
  const [tabOpen, setTabOpen] = useState(() => !document.hidden);
  const [ready, setReady] = useState(() => new Set());
  const engagement = useRef({ hover: null, focus: null });

  const send = useCallback((action) => dispatch({ ...action, now: performance.now() }), []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return undefined;
    const onScreen = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= VISIBLE_SHARE), {
      threshold: [VISIBLE_SHARE],
    });
    const approaching = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        approaching.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    onScreen.observe(section);
    approaching.observe(section);
    return () => {
      onScreen.disconnect();
      approaching.disconnect();
    };
  }, [sectionRef]);

  useEffect(() => {
    const update = () => setTabOpen(!document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  const autoplay = !carousel && !reducedMotion && slideLists.some((slides) => slides.length > 1);
  // Waiting for every card together keeps them in step, and nobody sees a fade to an empty card.
  const nextLoaded = state.cards.every(
    (card, i) => card.count < 2 || card.held || ready.has(slideLists[i][(card.index + 1) % card.count].src),
  );
  const clockOn = autoplay && visible && tabOpen && nextLoaded;

  useEffect(() => {
    send({ type: "clock", on: clockOn });
  }, [clockOn, send]);

  useEffect(() => {
    const wait = nextChangeIn(state, performance.now());
    if (wait === null) return undefined;
    const timer = window.setTimeout(() => send({ type: "tick" }), wait);
    return () => window.clearTimeout(timer);
  }, [state, send]);

  /** `kind` is "hover" or "focus"; hover wins when both apply. */
  const setEngaged = useCallback(
    (kind, card) => {
      engagement.current[kind] = card;
      send({ type: "engage", card: engagement.current.hover ?? engagement.current.focus });
    },
    [send],
  );

  const select = useCallback((card, index) => send({ type: "select", card, index, hold: autoplay }), [autoplay, send]);

  const playing = isPlaying(state);
  const toggle = useCallback(() => {
    savePaused(playing);
    send({ type: "toggle" });
  }, [playing, send]);

  const markReady = useCallback((src) => setReady((current) => (current.has(src) ? current : new Set(current).add(src))), []);

  return { state, autoplay, carousel, reducedMotion, near, ready, playing, select, setEngaged, toggle, markReady };
}
