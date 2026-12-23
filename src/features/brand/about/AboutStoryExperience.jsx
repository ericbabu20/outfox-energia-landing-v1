import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const VIEW_W = 1200;
const VIEW_H = 800;
const PIN_HEAD = 55;
const MAP_QUERY = "(min-width: 768px)";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Layout for each milestone, keyed by the `id` in the i18n copy.
 * `at` is the pin position along #ofxRoadLine (0–1). `anchor` is how far down the card its pin
 * lines up (0 = top, 1 = bottom); `dy` and `gap` are in viewBox units. `ink` is the AA-safe text tone.
 */
const MILESTONE_LAYOUT = {
  mission: { color: "#7100F1", ink: "#7100F1", at: 0.2, side: "right", anchor: 0.5, dy: 0, gap: 70 },
  growth: { color: "#3590F3", ink: "#1F65B5", at: 0.5, side: "left", anchor: 1, dy: 15, gap: 70 },
  spain: { color: "#1C7C54", ink: "#1C7C54", at: 0.83, side: "left", anchor: 0, dy: -40, gap: 70 },
};

const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));

function buildRoad(root, line) {
  const L = line.getTotalLength();
  const N = 260;
  const left = [];
  const right = [];
  const sideL = [];
  const sideR = [];
  for (let i = 0; i <= N; i++) {
    const s = i / N;
    const p = line.getPointAtLength(s * L);
    const a = line.getPointAtLength(Math.max(0, s * L - 1));
    const b = line.getPointAtLength(Math.min(L, s * L + 1));
    let tx = b.x - a.x;
    let ty = b.y - a.y;
    const m = Math.hypot(tx, ty) || 1;
    tx /= m;
    ty /= m;
    const nx = -ty;
    const ny = tx;
    const w = 62 - 38 * s;
    const depth = 18 - 11 * s;
    left.push([p.x + nx * w, p.y + ny * w]);
    right.push([p.x - nx * w, p.y - ny * w]);
    sideL.push([p.x + nx * w, p.y + ny * w + depth]);
    sideR.push([p.x - nx * w, p.y - ny * w + depth]);
  }

  const pts = (a) => a.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" L");
  const poly = (a, b) => `M${pts(a)} L${pts(b.slice().reverse())}Z`;

  const topD = poly(left, right);
  root.querySelector("#ofxRoadTopFill")?.setAttribute("d", topD);
  root.querySelector("#ofxRoadShadow")?.setAttribute("d", poly(sideL, sideR));
  root.querySelector("#ofxRoadSide")?.setAttribute("d", `${poly(sideL, sideR)} ${topD}`);

  const k = 0.84;
  const eL = left.map((q, j) => [q[0] * k + right[j][0] * (1 - k), q[1] * k + right[j][1] * (1 - k)]);
  const eR = right.map((q, j) => [q[0] * k + left[j][0] * (1 - k), q[1] * k + left[j][1] * (1 - k)]);
  root.querySelector("#ofxRoadEdgeL")?.setAttribute("d", `M${pts(eL)}`);
  root.querySelector("#ofxRoadEdgeR")?.setAttribute("d", `M${pts(eR)}`);
  root.querySelectorAll(".ofx-tl__reveal").forEach((el) => el.style.setProperty("--len", String(L + 220)));
}

function buildScenery(scen, animate) {
  scen.innerHTML = "";
  const add = (html) => scen.insertAdjacentHTML("beforeend", html);
  const spin = (dur) =>
    animate ? `<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${dur}s" repeatCount="indefinite"/>` : "";

  let rays = "";
  for (let r = 0; r < 12; r++) {
    rays += `<rect x="-3" y="-78" width="6" height="18" rx="3" fill="#FFC93C" transform="rotate(${r * 30})"/>`;
  }
  add(
    `<g class="ofx-sun"><g transform="translate(1030 235)">` +
      `<circle r="110" fill="url(#ofxSunGlow)"/>` +
      `<g>${rays}${spin(60)}</g>` +
      `<circle r="48" fill="url(#ofxSunBody)"/></g></g>`
  );

  const cloud = (x, y, s, dur, drift, extra = "") => {
    const move = animate
      ? `<animateTransform attributeName="transform" type="translate" values="0 0;${drift} 0;0 0" dur="${dur}s" repeatCount="indefinite"/>`
      : "";
    add(
      `<g class="${extra}" transform="translate(${x} ${y}) scale(${s})" filter="url(#ofxCloudShadow)"><g>` +
        `<path d="M-60 20 a26 26 0 0 1 10-46 a38 38 0 0 1 70-10 a30 30 0 0 1 44 22 a22 22 0 0 1-4 34z" fill="#fff"/>` +
        `<path d="M-60 20 h120" stroke="#e8eef2" stroke-width="3" stroke-linecap="round"/>` +
        `${move}</g></g>`
    );
  };
  cloud(965, 318, 0.9, 26, 30);
  cloud(120, 505, 0.8, 32, -30, "ofx-scn-minor");

  add(`<path d="M880 720 C 960 560 1180 560 1260 720 Z" fill="url(#ofxHill)"/>`);

  const turbine = (x, y, h, dur) => {
    const blade = `<path d="M-4 0 C -6 -30 -3 -${h * 0.42} 0 -${h * 0.46} C 4 -${h * 0.3} 5 -20 4 0 Z" fill="url(#ofxTower)" stroke="#c4ccd1" stroke-width="1"/>`;
    add(
      `<g transform="translate(${x} ${y})">` +
        `<ellipse cx="0" cy="2" rx="${h * 0.12}" ry="${h * 0.03}" fill="rgba(0,30,40,.12)"/>` +
        `<path d="M-6 0 L-2.5 -${h} L2.5 -${h} L6 0 Z" fill="url(#ofxTower)" stroke="#c4ccd1" stroke-width="1"/>` +
        `<rect x="-6" y="-${h + 6}" width="16" height="10" rx="4" fill="#eef1f3" stroke="#c4ccd1"/>` +
        `<g transform="translate(-2 -${h + 1})"><g>${blade}` +
        `<g transform="rotate(120)">${blade}</g><g transform="rotate(240)">${blade}</g>${spin(dur)}</g>` +
        `<circle r="5" fill="#fff" stroke="#c4ccd1" stroke-width="1.5"/></g></g>`
    );
  };
  turbine(960, 660, 150, 5);
  turbine(1070, 630, 185, 6.2);
  turbine(1160, 668, 130, 4.6);

  const panel = (x, y, s, extra = "") => {
    let cells = "";
    for (let cx = 0; cx < 4; cx++) {
      for (let cy = 0; cy < 2; cy++) {
        cells += `<path d="M${cx * 13 + cy * 4} ${cy * 12} l12 0 l4 11 l-12 0 z" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1"/>`;
      }
    }
    add(
      `<g class="${extra}" transform="translate(${x} ${y}) scale(${s})">` +
        `<ellipse cx="34" cy="34" rx="36" ry="6" fill="rgba(0,30,40,.12)"/>` +
        `<rect x="18" y="20" width="3" height="14" fill="#9aa5ab"/><rect x="50" y="20" width="3" height="14" fill="#9aa5ab"/>` +
        `<path d="M0 0 l60 0 l8 24 l-60 0 z" fill="url(#ofxPanel)" stroke="#0c214f" stroke-width="1.5"/>` +
        `<g transform="translate(2 1)">${cells}</g>` +
        `<path d="M4 2 l22 0 l-14 20 l-6 0 z" fill="#fff" opacity=".18"/></g>`
    );
  };
  panel(1000, 730, 1.0);
  panel(1085, 735, 1.0);
  panel(1170, 740, 0.95);
  panel(30, 640, 0.8, "ofx-scn-minor");
  panel(90, 640, 0.8, "ofx-scn-minor");
  panel(150, 640, 0.8, "ofx-scn-minor");
}

/**
 * Section 4: Our story — winding road timeline with 3D pins, renewable energy scenery and
 * flag-style milestone cards. ≥768px the cards are placed beside pins on the S-road; below that
 * (or if the road can't be measured) they stack beside a vertical road as a plain ordered list.
 */
export function AboutStoryExperience({ story }) {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const [pins, setPins] = useState(null);
  const [layout, setLayout] = useState({ mapped: false, cards: [], links: [] });

  const milestones = useMemo(
    () =>
      (story.milestones || [])
        .filter((m) => MILESTONE_LAYOUT[m.id])
        .map((m, idx) => ({ ...m, ...MILESTONE_LAYOUT[m.id], step: idx + 1 })),
    [story.milestones]
  );

  useEffect(() => {
    const root = rootRef.current;
    const line = root?.querySelector("#ofxRoadLine");
    if (!line || typeof line.getTotalLength !== "function") return;
    const reduced = window.matchMedia?.(REDUCED_QUERY).matches ?? false;
    try {
      buildRoad(root, line);
      const scen = root.querySelector("#ofxScenery");
      if (scen) buildScenery(scen, !reduced);
      const L = line.getTotalLength();
      setPins(
        Object.fromEntries(
          Object.entries(MILESTONE_LAYOUT).map(([id, cfg]) => {
            const p = line.getPointAtLength(cfg.at * L);
            const scale = 1.15 - 0.35 * cfg.at;
            return [id, { x: p.x, y: p.y, scale, headY: p.y - PIN_HEAD * scale }];
          })
        )
      );
    } catch {
      setPins(null);
    }
  }, []);

  const relayout = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const mapped = Boolean(pins) && (window.matchMedia?.(MAP_QUERY).matches ?? true);
    if (!mapped) {
      setLayout((prev) => (prev.mapped ? { mapped: false, cards: [], links: [] } : prev));
      return;
    }
    stage.classList.add("is-mapped");
    const sw = stage.clientWidth;
    const sh = stage.clientHeight;
    if (!sw || !sh) return;
    // The SVG uses `slice`, so it fills the stage and crops whichever axis overflows.
    const k = Math.max(sw / VIEW_W, sh / VIEW_H);
    const ox = (sw - VIEW_W * k) / 2;
    const oy = (sh - VIEW_H * k) / 2;
    const cards = [];
    const links = [];
    milestones.forEach((m, i) => {
      const card = cardRefs.current[i];
      const pin = pins[m.id];
      if (!card || !pin) return;
      const cw = card.offsetWidth;
      const ch = card.offsetHeight;
      const pinX = ox + pin.x * k;
      const headY = oy + pin.headY * k;
      const gap = m.gap * k;
      const rawLeft = m.side === "right" ? pinX + gap : pinX - gap - cw;
      const left = clamp(rawLeft, 14, sw - cw - 4);
      let top = clamp(headY - ch * m.anchor + m.dy * k, 20, sh - ch - 8);
      // On narrow stages the edge clamp can push a card over its own pin; lift it clear instead.
      const headR = 36 * pin.scale * k;
      const coversPin = left < pinX + headR && left + cw > pinX - headR;
      if (coversPin) top = clamp(headY - headR - 16 - ch, 20, sh - ch - 8);
      cards.push({ left, top });
      const [edgeX, linkY] = coversPin
        ? [clamp(pinX, left + 24, left + cw - 24), top + ch]
        : [m.side === "right" ? left : left + cw, clamp(headY, top + 28, top + ch - 28)];
      links.push({
        x1: pin.x,
        y1: pin.headY,
        x2: (edgeX - ox) / k,
        y2: (linkY - oy) / k,
      });
    });
    setLayout({ mapped: true, cards, links });
  }, [pins, milestones]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const mq = window.matchMedia?.(MAP_QUERY);
    const onChange = () => {
      if (!mq?.matches) stage.classList.remove("is-mapped");
      relayout();
    };
    onChange();
    const ro = "ResizeObserver" in window ? new ResizeObserver(() => relayout()) : null;
    ro?.observe(stage);
    cardRefs.current.forEach((card) => card && ro?.observe(card));
    mq?.addEventListener?.("change", onChange);
    document.fonts?.ready.then(() => relayout());
    return () => {
      ro?.disconnect();
      mq?.removeEventListener?.("change", onChange);
    };
  }, [relayout]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduced = window.matchMedia?.(REDUCED_QUERY).matches ?? false;
    if (reduced) root.querySelector(".ofx-tl__svg")?.pauseAnimations?.();
    if (reduced || !("IntersectionObserver" in window)) {
      root.classList.add("is-in");
      return undefined;
    }
    // Tall sections can't reach a 30% ratio on short phones, so also accept 30% of the viewport.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const enough =
            entry.intersectionRatio >= 0.3 || entry.intersectionRect.height >= window.innerHeight * 0.3;
          if (enough) {
            root.classList.add("is-in");
            io.disconnect();
          }
        });
      },
      { threshold: [0, 0.1, 0.2, 0.3] }
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  const mapped = layout.mapped;

  return (
    <section ref={rootRef} className="ofx-tl" id="historia" aria-labelledby="about-story-title">
      <div className="ofx-tl__inner">
        <header className="ofx-tl__head">
          <p className="ofx-tl__eyebrow">{story.eyebrow}</p>
          <h2 className="ofx-tl__title" id="about-story-title">
            {story.heading}
          </h2>
          <p className="ofx-tl__lede">{story.text}</p>
        </header>

        <div ref={stageRef} className={`ofx-tl__stage${mapped ? " is-mapped" : ""}`}>
          <svg
            className="ofx-tl__svg"
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            preserveAspectRatio="xMidYMid slice"
            width={VIEW_W}
            height={VIEW_H}
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <path
                id="ofxRoadLine"
                d="M 20 770 C 250 780 470 760 480 670 C 490 590 250 600 250 500 C 250 400 520 410 680 400 C 860 390 900 300 820 240 C 740 180 800 90 960 80 L 1190 70"
              />
              <linearGradient id="ofxRoadTop" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#0b3342" />
                <stop offset="1" stopColor="#001E28" />
              </linearGradient>
              <mask id="ofxRoadMask" maskUnits="userSpaceOnUse" x="-100" y="-100" width="1400" height="1000">
                <use
                  href="#ofxRoadLine"
                  className="ofx-tl__reveal"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="220"
                  strokeLinecap="round"
                />
              </mask>
              <radialGradient id="ofxSunGlow" cx=".5" cy=".5" r=".5">
                <stop offset="0" stopColor="#FFD54A" stopOpacity=".55" />
                <stop offset="1" stopColor="#FFD54A" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="ofxSunBody" cx=".38" cy=".35" r=".7">
                <stop offset="0" stopColor="#FFF4B8" />
                <stop offset=".55" stopColor="#FFC93C" />
                <stop offset="1" stopColor="#F5A300" />
              </radialGradient>
              <linearGradient id="ofxHill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#cfe9d9" />
                <stop offset="1" stopColor="#eaf5ee" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="ofxTower" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="1" stopColor="#cfd6da" />
              </linearGradient>
              <linearGradient id="ofxPanel" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#3a6fd8" />
                <stop offset=".55" stopColor="#1d3f8f" />
                <stop offset="1" stopColor="#102a63" />
              </linearGradient>
              <filter id="ofxCloudShadow" x="-20%" y="-20%" width="140%" height="160%">
                <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#001E28" floodOpacity=".10" />
              </filter>
              <filter id="ofxSoft" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="14" />
              </filter>
              <radialGradient id="ofxPinShade" cx=".35" cy=".3" r=".8">
                <stop offset="0" stopColor="#fff" stopOpacity=".55" />
                <stop offset=".45" stopColor="#fff" stopOpacity="0" />
                <stop offset="1" stopColor="#000" stopOpacity=".28" />
              </radialGradient>
            </defs>

            <g id="ofxScenery" />
            <g mask="url(#ofxRoadMask)">
              <path id="ofxRoadShadow" fill="rgba(0,30,40,.18)" filter="url(#ofxSoft)" transform="translate(0 22)" />
              <path id="ofxRoadSide" fill="#000f14" />
              <path id="ofxRoadTopFill" fill="url(#ofxRoadTop)" />
              <path id="ofxRoadEdgeL" fill="none" stroke="rgba(255,255,255,.9)" strokeWidth="2.5" />
              <path id="ofxRoadEdgeR" fill="none" stroke="rgba(255,255,255,.9)" strokeWidth="2.5" />
              <use
                href="#ofxRoadLine"
                className="ofx-tl__lane"
                fill="none"
                stroke="#fff"
                strokeWidth="4"
                strokeLinecap="round"
                opacity=".95"
              />
            </g>

            <g className="ofx-tl__links">
              {mapped
                ? layout.links.map((link, i) => (
                    <line
                      key={milestones[i]?.id ?? i}
                      className="ofx-link"
                      x1={link.x1}
                      y1={link.y1}
                      x2={link.x2}
                      y2={link.y2}
                      stroke={milestones[i]?.color}
                      strokeWidth="2"
                      strokeDasharray="6 6"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      style={{ "--d": `${0.75 + i * 0.55}s` }}
                    />
                  ))
                : null}
            </g>

            <g className="ofx-tl__pins">
              {pins
                ? milestones.map((m, i) => {
                    const pin = pins[m.id];
                    return (
                      <g
                        key={m.id}
                        className="ofx-pin"
                        transform={`translate(${pin.x.toFixed(1)} ${pin.y.toFixed(1)}) scale(${pin.scale.toFixed(3)})`}
                        style={{ "--d": `${0.5 + i * 0.55}s` }}
                      >
                        <ellipse className="ofx-pin__pulse" cx="0" cy="0" rx="30" ry="10" fill="none" stroke={m.color} strokeWidth="3" />
                        <ellipse className="ofx-pin__shadow" cx="0" cy="0" rx="20" ry="7" fill="rgba(0,0,0,.35)" />
                        <g className="ofx-pin__body">
                          <path
                            d="M4 -86c-19 0-33 14-33 33 0 24 33 53 33 53s33-29 33-53c0-19-14-33-33-33z"
                            fill={m.color}
                            style={{ filter: "brightness(.6)" }}
                          />
                          <path d="M0 -88c-19 0-33 14-33 33 0 24 33 55 33 55s33-31 33-55c0-19-14-33-33-33z" fill={m.color} />
                          <path d="M0 -88c-19 0-33 14-33 33 0 24 33 55 33 55s33-31 33-55c0-19-14-33-33-33z" fill="url(#ofxPinShade)" />
                          <ellipse cx="-17" cy="-76" rx="6" ry="3.5" fill="#fff" opacity=".45" transform="rotate(-35 -17 -76)" />
                          <circle cx="0" cy={-PIN_HEAD} r="15" fill="#fff" stroke="rgba(0,0,0,.12)" strokeWidth="2" />
                          <text
                            x="0"
                            y={-PIN_HEAD}
                            textAnchor="middle"
                            dominantBaseline="central"
                            fontFamily="Mundial, Arial, sans-serif"
                            fontWeight="700"
                            fontSize="16"
                            fill={m.ink}
                          >
                            {m.step}
                          </text>
                        </g>
                      </g>
                    );
                  })
                : null}
            </g>
          </svg>

          <svg
            className="ofx-tl__vroad"
            viewBox="0 0 64 1000"
            preserveAspectRatio="none"
            width="64"
            height="1000"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M32 0 C 44 160, 20 330, 32 500 S 44 840, 32 1000" fill="none" stroke="#001E28" strokeWidth="34" strokeLinecap="round" />
            <path
              d="M32 0 C 44 160, 20 330, 32 500 S 44 840, 32 1000"
              fill="none"
              stroke="#fff"
              strokeWidth="2.5"
              strokeDasharray="14 12"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <ol className="ofx-tl__steps">
            {milestones.map((m, i) => {
              const pos = mapped ? layout.cards[i] : null;
              return (
                <li
                  key={m.id}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className="ofx-banner"
                  data-side={m.side}
                  style={{
                    "--c": m.color,
                    "--c-ink": m.ink,
                    "--d": `${0.75 + i * 0.55}s`,
                    ...(pos ? { left: `${pos.left}px`, top: `${pos.top}px` } : null),
                  }}
                >
                  <svg className="ofx-banner__mpin" viewBox="0 0 44 58" width="44" height="58" aria-hidden="true" focusable="false">
                    <path d="M22 2C11 2 3 10 3 21c0 14 19 34 19 34s19-20 19-34C41 10 33 2 22 2z" fill={m.color} />
                    <circle cx="22" cy="21" r="10" fill="#fff" />
                    <text
                      x="22"
                      y="21"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontFamily="Mundial, Arial, sans-serif"
                      fontWeight="700"
                      fontSize="12"
                      fill={m.ink}
                    >
                      {m.step}
                    </text>
                  </svg>
                  <article className="ofx-banner__board" aria-labelledby={`ofx-step-${m.id}`}>
                    <div className="ofx-banner__tag-wrap" aria-hidden="true">
                      <span className="ofx-banner__tag">{String(m.step).padStart(2, "0")}</span>
                    </div>
                    <p className="ofx-banner__when">{m.eyebrow}</p>
                    <h3 className="ofx-banner__title" id={`ofx-step-${m.id}`}>
                      {m.title}
                    </h3>
                    <p className="ofx-banner__text">{m.body}</p>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
