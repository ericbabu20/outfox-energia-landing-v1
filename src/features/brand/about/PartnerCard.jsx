import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { fillTemplate } from "../../../content/proof";
import { isMoving } from "./partnerSlideshow";

const ZOOM = 0.04;
const zoomAt = (progress) => `scale(${1 + ZOOM * progress})`;

/**
 * One partner card. The link holds the photos and the words; the progress segments sit beside it, because buttons
 * can't go inside a link. From 768px the photos are stacked and crossfade; below that they are a swipe carousel.
 * `show` is the section controller from usePartnerSlideshow.
 */
export function PartnerCard({ partner, position, slides, locale, to, labels, show, onAnnounce, arrow }) {
  const { state, autoplay, carousel, reducedMotion, near, ready, select, setEngaged, markReady } = show;
  const card = state.cards[position];
  const moving = isMoving(state, position);
  const { index, leg } = card;
  const many = slides.length > 1;
  const copyId = `about-partner-${partner.id}`;

  const trackRef = useRef(null);
  const imgRefs = useRef([]);
  const fillRefs = useRef([]);
  const zooms = useRef(new Map());
  const scrollingTo = useRef(null);

  // Keep the old photo up until the chosen one has loaded.
  const [shown, setShown] = useState(0);
  const indexReady = ready.has(slides[index]?.src);
  useEffect(() => {
    if (indexReady) setShown(index);
  }, [index, indexReady]);

  // Each `leg` runs the bar and the slow zoom from where they are now to the end of the photo's turn.
  // `card` is only read when a leg starts or stops: that is when its progress is up to date.
  // A layout effect, so a new pill never flashes full before it starts to fill.
  useLayoutEffect(() => {
    if (!autoplay || !many) return undefined;
    const timing = { duration: Math.max(card.remaining, 1), fill: "both", easing: "linear" };
    const animations = [];

    const img = imgRefs.current[shown];
    if (img) {
      zooms.current.get(img)?.cancel();
      const zoom = img.animate([{ transform: zoomAt(card.progress) }, { transform: zoomAt(1) }], timing);
      zooms.current.set(img, zoom);
      animations.push(zoom);
    }
    const fill = fillRefs.current[index];
    const bar = fill && !card.held
      ? fill.animate([{ transform: `translateX(${(card.progress - 1) * 100}%)` }, { transform: "translateX(0%)" }], timing)
      : null;
    if (bar) animations.push(bar);
    if (!moving) animations.forEach((animation) => animation.pause());
    // The zoom is left alone here so a photo doesn't jump while it fades out.
    return () => bar?.cancel();
  }, [autoplay, many, leg, moving, shown, index]);

  useEffect(() => {
    const running = zooms.current;
    return () => {
      running.forEach((zoom) => zoom.cancel());
      running.clear();
    };
  }, [autoplay]);

  // Turning a tablet into the carousel layout: start on the photo that was showing.
  const latestIndex = useRef(index);
  useEffect(() => {
    latestIndex.current = index;
  }, [index]);
  useEffect(() => {
    const track = trackRef.current;
    if (carousel && track) track.scrollTo({ left: latestIndex.current * track.clientWidth, behavior: "instant" });
  }, [carousel]);

  const label = (i) => fillTemplate(labels.photo, { n: i + 1, total: slides.length, name: partner.name });
  const announce = (i) => onAnnounce(`${label(i)}. ${slides[i].alt[locale]}`);

  const choose = (i) => {
    select(position, i);
    announce(i);
    if (carousel && trackRef.current) {
      scrollingTo.current = i;
      trackRef.current.scrollTo({ left: i * trackRef.current.clientWidth, behavior: reducedMotion ? "instant" : "smooth" });
    }
  };

  const onKeyDown = (event) => {
    if (!many || (event.key !== "ArrowRight" && event.key !== "ArrowLeft")) return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    choose((index + (event.key === "ArrowRight" ? 1 : -1) + slides.length) % slides.length);
  };

  const onScroll = (event) => {
    if (!carousel) return;
    const { scrollLeft, clientWidth } = event.currentTarget;
    const at = Math.round(scrollLeft / clientWidth);
    if (scrollingTo.current !== null) {
      if (Math.abs(scrollLeft - scrollingTo.current * clientWidth) < 2) scrollingTo.current = null;
      return;
    }
    if (at !== index && slides[at]) {
      select(position, at);
      announce(at);
    }
  };

  return (
    <div
      className="ab-poster"
      onKeyDown={onKeyDown}
      onPointerEnter={(event) => event.pointerType === "mouse" && setEngaged("hover", position)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setEngaged("hover", null)}
      onFocus={(event) => event.target.matches(":focus-visible") && setEngaged("focus", position)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setEngaged("focus", null)}
    >
      <Link to={to} className="ab-poster-link" aria-labelledby={copyId} draggable={false}>
        <div
          ref={trackRef}
          className="ab-poster-track"
          tabIndex={carousel && many ? -1 : undefined}
          onScroll={onScroll}
          onPointerDown={() => {
            scrollingTo.current = null;
          }}
        >
          {slides.map((slide, i) => {
            const current = i === (carousel ? index : shown);
            return (
              <div key={slide.src} className={current ? "ab-slide is-active" : "ab-slide"} aria-hidden={current ? undefined : "true"}>
                {i === 0 || (near && card.loaded.includes(i)) ? (
                  <img
                    ref={(node) => {
                      imgRefs.current[i] = node;
                    }}
                    src={slide.src}
                    alt={slide.alt[locale]}
                    style={
                      slide.objectPosition
                        ? { objectPosition: slide.objectPosition, transformOrigin: slide.objectPosition }
                        : undefined
                    }
                    width="800"
                    height="1000"
                    decoding="async"
                    draggable={false}
                    onLoad={() => markReady(slide.src)}
                    onError={() => markReady(slide.src)}
                  />
                ) : null}
              </div>
            );
          })}
        </div>
        <span className="ab-poster-arrow">{arrow}</span>
        <div className="ab-poster-copy" id={copyId}>
          <p className="ab-poster-meta">
            {partner.sport[locale]} · {partner.ground}
          </p>
          <h3>{partner.name}</h3>
          <p className="ab-poster-role">{partner.role[locale]}</p>
        </div>
      </Link>

      {many ? (
        <div className="ab-poster-segments">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              aria-label={label(i)}
              aria-current={i === index ? "true" : undefined}
              onClick={() => choose(i)}
            >
              <span className={i === index ? "ab-segment is-active" : "ab-segment"}>
                <span
                  ref={(node) => {
                    fillRefs.current[i] = node;
                  }}
                  className="ab-segment-fill"
                />
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
