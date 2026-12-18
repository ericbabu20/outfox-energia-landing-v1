import { useCallback, useEffect, useRef, useState } from "react";

// Apple's exact momentum projection from WWDC "Designing Fluid Interfaces".
function project(initialVelocity, decelerationRate = 0.994) {
  return ((initialVelocity / 1000) * decelerationRate) / (1 - decelerationRate);
}

// Apple's progressive rubber-banding at soft boundaries.
function rubberband(overshoot, dimension, constant = 0.55) {
  if (dimension <= 0) return 0;
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}

// Crisp, minimal visual cue for each step (no clutter, pure spatial wayfinding).
function StepVisual({ index, locale }) {
  const en = locale === "en";
  if (index === 0) {
    return (
      <div className="hw-vis hw-vis-price" aria-hidden="true">
        <div className="hw-vis-chip">
          <span className="hw-vis-dot" />
          <span>{en ? "Postcode · 28001" : "C.P. · 28001"}</span>
        </div>
        <div className="hw-vis-rows">
          <div className="hw-vis-row">
            <span>{en ? "Fixed" : "Fija"}</span>
            <strong>€48,20<small>/{en ? "mo" : "mes"}</small></strong>
          </div>
          <div className="hw-vis-row hw-vis-row-hi">
            <span>{en ? "Indexed" : "Indexada"}</span>
            <strong>€43,90<small>/{en ? "mo" : "mes"}</small></strong>
          </div>
        </div>
        <span className="hw-vis-foot">{en ? "All taxes included" : "Impuestos incluidos"}</span>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="hw-vis hw-vis-sign" aria-hidden="true">
        <div className="hw-vis-chip">
          <span className="hw-vis-dot" />
          <span>{en ? "SMS signature · 3 min" : "Firma por SMS · 3 min"}</span>
        </div>
        <div className="hw-vis-otp">
          <span>4</span>
          <span>8</span>
          <span>2</span>
          <span>9</span>
          <span>1</span>
          <span>6</span>
        </div>
        <span className="hw-vis-foot">{en ? "No paperwork needed" : "Sin papeleo"}</span>
      </div>
    );
  }
  return (
    <div className="hw-vis hw-vis-done" aria-hidden="true">
      <div className="hw-vis-chip hw-vis-chip-ok">
        <span className="hw-vis-check">✓</span>
        <span>{en ? "Zero interruptions" : "Sin cortes de luz"}</span>
      </div>
      <div className="hw-vis-pills">
        <span>{en ? "Same meter" : "Mismo contador"}</span>
        <span>{en ? "No visits" : "Sin obras"}</span>
        <span>{en ? "We notify your old supplier" : "Avisamos a tu compañía"}</span>
      </div>
    </div>
  );
}

/**
 * Fluid, Apple-inspired interactive "How it works" section (#como-funciona).
 * - Direct 1:1 Pointer Events drag with 10px directional hysteresis (never blocks vertical scroll)
 * - Interruptible spring animation (dampingRatio 1.0 default, 0.82 on flick momentum)
 * - Velocity handoff + Apple momentum projection + rubber-banding at ends
 * - Translucent segmented control with spring-aligned active indicator
 * - Respects prefers-reduced-motion, prefers-reduced-transparency, and prefers-contrast
 */
export function HowItWorksSection({ how, locale, Title }) {
  const steps = how.steps;
  const count = steps.length;
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);

  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);

  // Mutable physics state kept outside React renders for 60–120fps rAF smoothness.
  const phys = useRef({
    x: 0, // live presentation offset in px (0 = step 0, -width = step 1, ...)
    v: 0, // px/s
    target: 0,
    dampingRatio: 1.0,
    response: 0.36,
    raf: 0,
    lastTime: 0,
    width: 0,
  });

  const gesture = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    locked: null, // "x" | "y" | null
    grabX: 0,
    history: [],
  });

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const applyTransform = useCallback((x) => {
    const track = trackRef.current;
    const width = phys.current.width || 1;
    if (track) {
      track.style.transform = `translate3d(${x}px, 0, 0)`;
    }
    // Subtle spatial depth: active card crisp at scale(1), neighbours gently recessed.
    const progress = -x / width;
    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const dist = Math.min(Math.abs(progress - idx), 1);
      const scale = 1 - dist * 0.045;
      const opacity = 1 - dist * 0.38;
      card.style.transform = `scale(${scale.toFixed(4)})`;
      card.style.opacity = opacity.toFixed(3);
    });
  }, []);

  const stopSpring = useCallback(() => {
    if (phys.current.raf) {
      cancelAnimationFrame(phys.current.raf);
      phys.current.raf = 0;
    }
  }, []);

  const animateTo = useCallback(
    (index, initialVelocity = 0, fromFlick = false) => {
      const clamped = Math.max(0, Math.min(count - 1, index));
      setActive(clamped);
      const width = stageRef.current?.clientWidth || phys.current.width || 1;
      phys.current.width = width;
      phys.current.target = -clamped * width;

      if (prefersReducedMotion()) {
        stopSpring();
        phys.current.x = phys.current.target;
        phys.current.v = 0;
        applyTransform(phys.current.x);
        return;
      }

      // Critically damped (1.0) on clicks/taps; slight bounce (0.82) only when a flick carried momentum.
      phys.current.dampingRatio = fromFlick && Math.abs(initialVelocity) > 260 ? 0.82 : 1.0;
      phys.current.response = 0.36;
      if (fromFlick) {
        phys.current.v = initialVelocity;
      }

      if (phys.current.raf) return; // Already running — seamlessly retargets preserving live velocity!
      phys.current.lastTime = performance.now();

      const tick = (now) => {
        const dt = Math.min((now - phys.current.lastTime) / 1000, 0.05);
        phys.current.lastTime = now;

        const { target, dampingRatio, response } = phys.current;
        const omega = (2 * Math.PI) / response;
        const stiffness = omega * omega;
        const damping = 2 * dampingRatio * omega;

        const displacement = phys.current.x - target;
        const accel = -stiffness * displacement - damping * phys.current.v;
        phys.current.v += accel * dt;
        phys.current.x += phys.current.v * dt;

        if (Math.abs(phys.current.x - target) < 0.35 && Math.abs(phys.current.v) < 1.5) {
          phys.current.x = target;
          phys.current.v = 0;
          phys.current.raf = 0;
          applyTransform(phys.current.x);
          return;
        }

        applyTransform(phys.current.x);
        phys.current.raf = requestAnimationFrame(tick);
      };

      phys.current.raf = requestAnimationFrame(tick);
    },
    [applyTransform, count, stopSpring]
  );

  // Keep layout synced on resize without jarring jumps.
  useEffect(() => {
    const syncWidth = () => {
      const w = stageRef.current?.clientWidth || 0;
      if (!w) return;
      phys.current.width = w;
      stopSpring();
      phys.current.x = -active * w;
      phys.current.target = phys.current.x;
      phys.current.v = 0;
      applyTransform(phys.current.x);
    };
    syncWidth();
    window.addEventListener("resize", syncWidth);
    return () => {
      window.removeEventListener("resize", syncWidth);
      stopSpring();
    };
  }, [active, applyTransform, stopSpring]);

  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const width = stageRef.current?.clientWidth || phys.current.width;
    if (!width) return;
    phys.current.width = width;

    // Interrupt any in-flight spring immediately from the live presentation position.
    stopSpring();
    phys.current.v = 0;

    gesture.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      locked: null,
      grabX: phys.current.x,
      history: [{ x: e.clientX, t: performance.now() }],
    };
  };

  const onPointerMove = (e) => {
    const g = gesture.current;
    if (!g.active || e.pointerId !== g.pointerId) return;

    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;

    // 10px hysteresis before locking gesture axis so vertical scrolling stays untouched.
    if (!g.locked) {
      if (Math.hypot(dx, dy) < 10) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        g.locked = "y";
        g.active = false;
        return;
      }
      g.locked = "x";
      setDragging(true);
      try {
        stageRef.current?.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable.
      }
    }

    const now = performance.now();
    g.history.push({ x: e.clientX, t: now });
    if (g.history.length > 6) g.history.shift();

    const width = phys.current.width;
    const minX = -(count - 1) * width;
    const maxX = 0;
    let nextX = g.grabX + dx;

    // Soft rubber-banding past either boundary.
    if (nextX > maxX) {
      nextX = maxX + rubberband(nextX - maxX, width);
    } else if (nextX < minX) {
      nextX = minX - rubberband(minX - nextX, width);
    }

    phys.current.x = nextX;
    applyTransform(nextX);
  };

  const finishDrag = (e) => {
    const g = gesture.current;
    if (!g.active || e.pointerId !== g.pointerId) return;
    g.active = false;
    setDragging(false);

    try {
      if (stageRef.current?.hasPointerCapture(e.pointerId)) {
        stageRef.current.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore.
    }

    if (g.locked !== "x") return;

    // Compute release velocity from recent pointer history.
    const now = performance.now();
    const recent = g.history.filter((p) => now - p.t <= 100);
    let velocity = 0;
    if (recent.length >= 2) {
      const first = recent[0];
      const last = recent[recent.length - 1];
      const dt = (last.t - first.t) / 1000;
      if (dt > 0.001) {
        velocity = (last.x - first.x) / dt;
      }
    }

    const width = phys.current.width || 1;
    const projectedX = phys.current.x + project(velocity, 0.994);
    const projectedIndex = Math.round(-projectedX / width);
    animateTo(projectedIndex, velocity, true);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      animateTo(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      animateTo(active - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      animateTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      animateTo(count - 1);
    }
  };

  const en = locale === "en";

  return (
    <section className="sec hw-sec" id="como-funciona" aria-labelledby="hw-heading">
      <div className="wrap hw-grid">
        <div className="hw-left">
          <div className="sec-head hw-head">
            <p className="eyebrow">{how.eyebrow}</p>
            <h2 id="hw-heading">
              <Title parts={how.title} />
            </h2>
            <p className="lede">{how.lede}</p>
          </div>

          {/* Interactive step list: responds instantly on press, synced 1:1 with the stage */}
          <ol className="hw-rail" role="tablist" aria-label={how.eyebrow} onKeyDown={onKeyDown}>
            {steps.map((step, idx) => {
              const isSelected = idx === active;
              return (
                <li key={step.title}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`hw-panel-${idx}`}
                    id={`hw-tab-${idx}`}
                    className={`hw-step-btn${isSelected ? " is-active" : ""}`}
                    onClick={() => animateTo(idx)}
                  >
                    <span className="hw-step-num" aria-hidden="true">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="hw-step-meta">
                      <strong>{step.title}</strong>
                      <span>{step.text}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Fluid, directly-draggable Apple-style card stage */}
        <div className="hw-right">
          <div className="hw-stage-shell">
            <div className="hw-stage-bar">
              <div className="hw-seg" role="group" aria-label={en ? "Step switcher" : "Selector de paso"}>
                <span
                  className="hw-seg-pill"
                  aria-hidden="true"
                  style={{ transform: `translate3d(${active * 100}%, 0, 0)` }}
                />
                {steps.map((step, idx) => (
                  <button
                    key={step.title}
                    type="button"
                    className={`hw-seg-btn${idx === active ? " is-active" : ""}`}
                    aria-pressed={idx === active}
                    onClick={() => animateTo(idx)}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </button>
                ))}
              </div>

              <div className="hw-nav-arrows">
                <button
                  type="button"
                  className="hw-arrow-btn"
                  aria-label={en ? "Previous step" : "Paso anterior"}
                  disabled={active === 0}
                  onClick={() => animateTo(active - 1)}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="hw-arrow-btn"
                  aria-label={en ? "Next step" : "Siguiente paso"}
                  disabled={active === count - 1}
                  onClick={() => animateTo(active + 1)}
                >
                  →
                </button>
              </div>
            </div>

            <div
              ref={stageRef}
              className={`hw-stage${dragging ? " is-dragging" : ""}`}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
            >
              <div ref={trackRef} className="hw-track">
                {steps.map((step, idx) => (
                  <article
                    key={step.title}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    role="tabpanel"
                    id={`hw-panel-${idx}`}
                    aria-labelledby={`hw-tab-${idx}`}
                    className="hw-card"
                  >
                    <div className="hw-card-top">
                      <span className="hw-card-count">
                        {String(idx + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                      </span>
                      <span className="hw-drag-hint">
                        {en ? "Drag or tap" : "Desliza o pulsa"}
                      </span>
                    </div>

                    <StepVisual index={idx} locale={locale} />

                    <div className="hw-card-body">
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
