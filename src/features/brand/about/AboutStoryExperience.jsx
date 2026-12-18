import { useEffect, useRef } from "react";

const BANNER_CONFIG = [
  { at: 0.83, side: "left", color: "#7100F1", gap: "96px", dy: "0px" },
  { at: 0.5, side: "left", color: "#3590F3", gap: "80px", dy: "60px" },
  { at: 0.2, side: "right", color: "#1C7C54", gap: "120px", dy: "40px" },
];

/**
 * Section 4: Our story — winding road timeline with 3D pins, renewable energy scenery,
 * and folded-ribbon milestone banners (ES/EN copy driven from `story` in about.js).
 */
export function AboutStoryExperience({ story }) {
  const rootRef = useRef(null);
  const chapters = story.chapters || [];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const NS = "http://www.w3.org/2000/svg";
    const line = root.querySelector("#ofxRoadLine");
    if (!line) return undefined;
    const L = line.getTotalLength();

    // 1. Build perspective road (wider near bottom-left, narrower towards top-right).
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

    const poly = (a, b) =>
      "M" +
      a.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" L") +
      " L" +
      b
        .slice()
        .reverse()
        .map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`)
        .join(" L") +
      "Z";
    const open = (a) => "M" + a.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" L");

    const topD = poly(left, right);
    root.querySelector("#ofxRoadTopFill")?.setAttribute("d", topD);
    root.querySelector("#ofxRoadShadow")?.setAttribute("d", poly(sideL, sideR));
    root.querySelector("#ofxRoadSide")?.setAttribute("d", `${poly(sideL, sideR)} ${topD}`);

    const eL = [];
    const eR = [];
    for (let j = 0; j <= N; j++) {
      const k = 0.84;
      eL.push([left[j][0] * k + right[j][0] * (1 - k), left[j][1] * k + right[j][1] * (1 - k)]);
      eR.push([right[j][0] * k + left[j][0] * (1 - k), right[j][1] * k + left[j][1] * (1 - k)]);
    }
    root.querySelector("#ofxRoadEdgeL")?.setAttribute("d", open(eL));
    root.querySelector("#ofxRoadEdgeR")?.setAttribute("d", open(eR));
    root.querySelectorAll(".ofx-tl__reveal").forEach((el) => {
      el.style.setProperty("--len", `${L + 220}px`);
      el.style.setProperty("--off", `${-(L + 220)}px`);
    });

    // 2. Scenery: sun, clouds, wind turbines, solar panels.
    const scen = root.querySelector("#ofxScenery");
    if (scen) {
      scen.innerHTML = "";
      const add = (html) => scen.insertAdjacentHTML("beforeend", html);

      let rays = "";
      for (let r = 0; r < 12; r++) {
        rays += `<rect x="-3" y="-78" width="6" height="18" rx="3" fill="#FFC93C" transform="rotate(${r * 30})"/>`;
      }
      add(
        `<g transform="translate(150 120)">` +
          `<circle r="110" fill="url(#ofxSunGlow)"/>` +
          `<g>${rays}<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="60s" repeatCount="indefinite"/></g>` +
          `<circle r="48" fill="url(#ofxSunBody)"/></g>`
      );

      const cloud = (x, y, s, dur, drift) => {
        add(
          `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#ofxCloudShadow)"><g>` +
            `<path d="M-60 20 a26 26 0 0 1 10-46 a38 38 0 0 1 70-10 a30 30 0 0 1 44 22 a22 22 0 0 1-4 34z" fill="#fff"/>` +
            `<path d="M-60 20 h120" stroke="#e8eef2" stroke-width="3" stroke-linecap="round"/>` +
            `<animateTransform attributeName="transform" type="translate" values="0 0;${drift} 0;0 0" dur="${dur}s" repeatCount="indefinite"/></g></g>`
        );
      };
      cloud(300, 210, 0.9, 26, 40);
      cloud(1010, 190, 0.9, 32, -40);

      add(`<path d="M840 720 C 920 560 1160 560 1240 720 Z" fill="url(#ofxHill)"/>`);

      const turbine = (x, y, h, dur) => {
        const blade = `<path d="M-4 0 C -6 -30 -3 -${h * 0.42} 0 -${h * 0.46} C 4 -${h * 0.3} 5 -20 4 0 Z" fill="url(#ofxTower)" stroke="#c4ccd1" stroke-width="1"/>`;
        add(
          `<g transform="translate(${x} ${y})">` +
            `<ellipse cx="0" cy="2" rx="${h * 0.12}" ry="${h * 0.03}" fill="rgba(0,30,40,.12)"/>` +
            `<path d="M-6 0 L-2.5 -${h} L2.5 -${h} L6 0 Z" fill="url(#ofxTower)" stroke="#c4ccd1" stroke-width="1"/>` +
            `<rect x="-6" y="-${h + 6}" width="16" height="10" rx="4" fill="#eef1f3" stroke="#c4ccd1"/>` +
            `<g transform="translate(-2 -${h + 1})"><g>${blade}` +
            `<g transform="rotate(120)">${blade}</g><g transform="rotate(240)">${blade}</g>` +
            `<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${dur}s" repeatCount="indefinite"/></g>` +
            `<circle r="5" fill="#fff" stroke="#c4ccd1" stroke-width="1.5"/></g></g>`
        );
      };
      turbine(930, 662, 150, 5);
      turbine(1025, 630, 180, 6.2);
      turbine(1105, 668, 120, 4.6);

      const panel = (x, y, s) => {
        let cells = "";
        for (let cx = 0; cx < 4; cx++) {
          for (let cy = 0; cy < 2; cy++) {
            cells += `<path d="M${cx * 13 + cy * 4} ${cy * 12} l12 0 l4 11 l-12 0 z" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1"/>`;
          }
        }
        add(
          `<g transform="translate(${x} ${y}) scale(${s})">` +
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
      panel(640, 505, 0.8);
      panel(700, 505, 0.8);
      panel(760, 505, 0.8);

      // Pylons and power lines carrying the wind farm's energy
      const pylon = (x, y, h) => {
        const w = h * 0.22;
        const arm1 = h * 0.72;
        const arm2 = h * 0.88;
        const a1 = h * 0.34;
        const a2 = h * 0.26;
        const st = 'stroke="#7f8b91" stroke-width="2" fill="none" stroke-linejoin="round"';
        let lat = "";
        const lv = [0, 0.2, 0.4, 0.6, 0.78];
        for (let i = 0; i < lv.length - 1; i++) {
          const y0 = -h * lv[i];
          const y1 = -h * lv[i + 1];
          const w0 = w * (1 - lv[i] * 0.75);
          const w1 = w * (1 - lv[i + 1] * 0.75);
          lat += `<path d="M${-w0} ${y0} L${w1} ${y1} M${w0} ${y0} L${-w1} ${y1} M${-w1} ${y1} L${w1} ${y1}" stroke="#9aa5ab" stroke-width="1.2"/>`;
        }
        const ins = [
          [-a1, arm1],
          [a1, arm1],
          [-a2, arm2],
          [a2, arm2],
        ]
          .map(
            (pt) =>
              `<rect x="${pt[0] - 1.5}" y="-${pt[1]}" width="3" height="9" rx="1.5" fill="#5f6b72"/>`
          )
          .join("");
        add(
          `<g transform="translate(${x} ${y})">` +
            `<ellipse cx="0" cy="2" rx="${w * 1.4}" ry="${w * 0.35}" fill="rgba(0,30,40,.10)"/>` +
            `<path d="M${-w} 0 L${-w * 0.18} -${h} L${w * 0.18} -${h} L${w} 0" ${st}/>${lat}` +
            `<path d="M${-a1} -${arm1} L${a1} -${arm1} M${-a2} -${arm2} L${a2} -${arm2}" ${st}/>${ins}</g>`
        );
        return [
          [x - a1, y - arm1 + 9],
          [x + a1, y - arm1 + 9],
          [x - a2, y - arm2 + 9],
          [x + a2, y - arm2 + 9],
        ];
      };
      const cables = (A, B) => {
        let out = "";
        for (let i = 0; i < 4; i++) {
          const a = A[i];
          const b = B[i];
          const mx = (a[0] + b[0]) / 2;
          const my = (a[1] + b[1]) / 2 + Math.abs(b[0] - a[0]) * 0.12;
          out += `<path d="M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}" stroke="#5f6b72" stroke-width="1.2" fill="none"/>`;
        }
        scen.insertAdjacentHTML("afterbegin", out);
      };
      const pyA = pylon(1190, 305, 85);
      const pyB = pylon(1160, 450, 105);
      const pyC = pylon(1195, 625, 125);
      cables(
        [
          [1260, 200],
          [1290, 200],
          [1265, 190],
          [1285, 190],
        ],
        pyA
      );
      cables(pyA, pyB);
      cables(pyB, pyC);
      add(
        `<circle r="3.5" fill="#FFC93C"><animateMotion dur="3.5s" repeatCount="indefinite" path="M${pyC[2][0]} ${pyC[2][1]} Q${(pyC[2][0] + pyB[2][0]) / 2} ${(pyC[2][1] + pyB[2][1]) / 2 + 12} ${pyB[2][0]} ${pyB[2][1]} Q${(pyB[2][0] + pyA[2][0]) / 2} ${(pyB[2][1] + pyA[2][1]) / 2 + 12} ${pyA[2][0]} ${pyA[2][1]}"/></circle>`
      );
    }

    const svgEl = root.querySelector(".ofx-tl__svg");
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches && svgEl?.pauseAnimations) {
      svgEl.pauseAnimations();
    }

    // 3. Place 3D pins and anchor banners along the road.
    const pinsG = root.querySelector("#ofxPins");
    if (pinsG) {
      pinsG.innerHTML = "";
      root.querySelectorAll(".ofx-banner").forEach((banner, idx) => {
        const at = parseFloat(banner.getAttribute("data-at") || "0.5");
        const p = line.getPointAtLength(at * L);
        const c = banner.style.getPropertyValue("--c").trim() || "#7100F1";
        const scale = 1.15 - 0.35 * at;
        const delay = `${0.5 + idx * 0.55}s`;

        const g = document.createElementNS(NS, "g");
        g.setAttribute("class", "ofx-pin");
        g.style.setProperty("--d", delay);
        g.setAttribute(
          "transform",
          `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${scale.toFixed(3)})`
        );
        g.innerHTML =
          `<ellipse class="ofx-pin__pulse" cx="0" cy="0" rx="30" ry="10" fill="none" stroke="${c}" stroke-width="3"/>` +
          `<ellipse class="ofx-pin__shadow" cx="0" cy="0" rx="20" ry="7" fill="rgba(0,0,0,.35)"/>` +
          `<g class="ofx-pin__body">` +
          `<path d="M4 -86c-19 0-33 14-33 33 0 24 33 53 33 53s33-29 33-53c0-19-14-33-33-33z" fill="${c}" style="filter:brightness(.6)"/>` +
          `<path d="M0 -88c-19 0-33 14-33 33 0 24 33 55 33 55s33-31 33-55c0-19-14-33-33-33z" fill="${c}"/>` +
          `<path d="M0 -88c-19 0-33 14-33 33 0 24 33 55 33 55s33-31 33-55c0-19-14-33-33-33z" fill="url(#ofxPinShade)"/>` +
          `<circle cx="0" cy="-55" r="14" fill="#fff"/>` +
          `<circle cx="0" cy="-55" r="14" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="3"/>` +
          `<text x="0" y="-50" text-anchor="middle" font-family="Mundial, Arial, sans-serif" font-weight="700" font-size="14" fill="${c}">${idx + 1}</text>` +
          `<ellipse cx="-12" cy="-74" rx="7" ry="4" fill="#fff" opacity=".45" transform="rotate(-35 -12 -74)"/>` +
          `</g>`;
        pinsG.appendChild(g);

        banner.style.setProperty("--x", `${((p.x / 1200) * 100).toFixed(2)}%`);
        banner.style.setProperty("--y", `${(((p.y - 55 * scale) / 800) * 100).toFixed(2)}%`);
        banner.style.setProperty("--d", `${0.75 + idx * 0.55}s`);
      });
    }

    // 4. Trigger reveal animation when scrolled into view.
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              root.classList.add("is-in");
              io.disconnect();
            }
          });
        },
        { threshold: 0.2 }
      );
      io.observe(root);
      return () => io.disconnect();
    }

    root.classList.add("is-in");
    return undefined;
  }, [story]);

  return (
    <section
      ref={rootRef}
      className="ofx-tl"
      id="historia"
      aria-labelledby="about-story-title"
    >
      <div className="ofx-tl__inner">
        <header className="ofx-tl__head">
          <p className="ofx-tl__eyebrow">{story.eyebrow}</p>
          <h2 className="ofx-tl__title" id="about-story-title">
            {story.heading}
          </h2>
          <p className="ofx-tl__lede">{story.text}</p>
        </header>

        <div className="ofx-tl__stage">
          <svg className="ofx-tl__svg" viewBox="0 0 1200 800" aria-hidden="true">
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
            <g id="ofxPins" />
          </svg>

          <svg className="ofx-tl__vroad" viewBox="0 0 64 1000" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M32 0 C 62 160, 2 330, 32 500 S 62 840, 32 1000"
              fill="none"
              stroke="#001E28"
              strokeWidth="34"
              strokeLinecap="round"
            />
            <path
              d="M32 0 C 62 160, 2 330, 32 500 S 62 840, 32 1000"
              fill="none"
              stroke="#fff"
              strokeWidth="2.5"
              strokeDasharray="14 12"
            />
          </svg>

          {chapters.slice(0, 3).map((chapter, idx) => {
            const cfg = BANNER_CONFIG[idx] || BANNER_CONFIG[0];
            return (
              <article
                key={chapter.year}
                className="ofx-banner"
                data-at={cfg.at}
                data-side={cfg.side}
                style={{ "--c": cfg.color, "--gap": cfg.gap, "--dy": cfg.dy }}
              >
                <svg className="ofx-banner__mpin" viewBox="0 0 44 58" aria-hidden="true">
                  <path
                    d="M22 2C11 2 3 10 3 21c0 14 19 34 19 34s19-20 19-34C41 10 33 2 22 2z"
                    fill={cfg.color}
                  />
                  <circle cx="22" cy="21" r="8" fill="#fff" />
                </svg>
                <div className="ofx-banner__board">
                  <div className="ofx-banner__tag-wrap">
                    <span className="ofx-banner__tag">{String(idx + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="ofx-banner__when">{chapter.year}</p>
                  <h3 className="ofx-banner__title">{chapter.title}</h3>
                  <p className="ofx-banner__text">{chapter.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
