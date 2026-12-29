import { useCallback, useEffect, useRef } from "react";

const REST = 2500; // milliseconds still after the visitor moves the row

/**
 * Moves a horizontally scrolling row slowly sideways, without an end. The row must hold its `count` items twice:
 * after the first set it jumps back by exactly one set, which nobody can see.
 * It waits while the row is off screen, pointed at, focused or being swiped.
 * `speed` is in pixels per second. `itemSelector` finds the items when they are not direct children of the row.
 * Returns `step(direction)`, which moves one item back (-1) or forward (1).
 */
export function useGentleDrift(ref, { count, loop, playing, speed = 30, itemSelector = ":scope > *" }) {
  const restUntil = useRef(0);

  useEffect(() => {
    const row = ref.current;
    if (!row || !loop || !playing || !("IntersectionObserver" in window)) return undefined;
    const canHover = window.matchMedia("(hover: hover)").matches;
    const stopFor = canHover ? ":hover, :focus-visible" : ":focus-visible";
    let frame = 0;
    let last = 0;
    restUntil.current = 0; // pressing play starts it at once
    let position = null; // null while the row stands still; kept here because scrollLeft may drop the decimals

    const tick = (now) => {
      frame = window.requestAnimationFrame(tick);
      const seconds = Math.min(now - last, 50) / 1000;
      last = now;
      if (performance.now() < restUntil.current || row.matches(stopFor)) {
        position = null;
        return;
      }
      const set = distance(row, itemSelector, count);
      position = ((position ?? row.scrollLeft) + speed * seconds) % set;
      row.scrollLeft = position;
    };

    const observer = new IntersectionObserver(([entry]) => {
      window.cancelAnimationFrame(frame);
      position = null;
      if (entry.isIntersecting) frame = window.requestAnimationFrame(tick);
    });
    observer.observe(row);

    const onTouchStart = () => {
      restUntil.current = Infinity;
    };
    const onTouchEnd = () => {
      restUntil.current = performance.now() + REST;
    };
    // After a swipe the row keeps rolling for a moment: wait until that is over too.
    const onScroll = () => {
      if (position === null) restUntil.current = Math.max(restUntil.current, performance.now() + REST);
    };
    row.addEventListener("touchstart", onTouchStart, { passive: true });
    row.addEventListener("touchend", onTouchEnd);
    row.addEventListener("touchcancel", onTouchEnd);
    row.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      row.removeEventListener("touchstart", onTouchStart);
      row.removeEventListener("touchend", onTouchEnd);
      row.removeEventListener("touchcancel", onTouchEnd);
      row.removeEventListener("scroll", onScroll);
    };
  }, [ref, count, loop, playing, speed, itemSelector]);

  return useCallback(
    (direction) => {
      const row = ref.current;
      if (!row) return;
      restUntil.current = performance.now() + REST;
      const width = distance(row, itemSelector, 1);
      if (loop) {
        // Keep room on both sides, so the arrows never reach an end.
        const set = distance(row, itemSelector, count);
        if (direction < 0 && row.scrollLeft < width) row.scrollLeft += set;
        else if (direction > 0 && row.scrollLeft >= set) row.scrollLeft -= set;
      }
      const item = row.scrollLeft / width;
      const next = direction > 0 ? Math.floor(item + 0.05) + 1 : Math.ceil(item - 0.05) - 1;
      row.scrollTo({ left: next * width, behavior: loop ? "smooth" : "instant" });
    },
    [ref, count, loop, itemSelector],
  );
}

/** From the first item to item number `index`, in pixels. */
function distance(row, itemSelector, index) {
  const items = row.querySelectorAll(itemSelector);
  return items[index].offsetLeft - items[0].offsetLeft;
}
