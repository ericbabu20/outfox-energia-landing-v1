import { useId, useLayoutEffect, useRef } from "react";

const KEYS = { ArrowDown: 1, ArrowUp: -1, Home: "first", End: "last" };

/**
 * The questions as an accordion. `groups` is [{ id, title, hidden, items }]; a `hidden` title is only for screen readers.
 * The parent owns `openKeys`; `onToggle(item, open)` asks it to change. The arrow keys, Home and End move between questions.
 */
export function FaqAccordion({ groups, openKeys, onToggle, locale, t }) {
  const ref = useRef(null);
  const pressed = useRef(null);

  // Opening a question closes the one above it. Keep the pressed question where it was on the screen.
  useLayoutEffect(() => {
    if (!pressed.current) return;
    const { button, top } = pressed.current;
    pressed.current = null;
    window.scrollBy({ top: button.getBoundingClientRect().top - top, behavior: "instant" });
  }, [openKeys]);

  const onKeyDown = (event) => {
    const move = KEYS[event.key];
    if (!move || !event.target.matches("[data-faq-button]")) return;
    event.preventDefault();
    const buttons = [...ref.current.querySelectorAll("[data-faq-button]")];
    const current = buttons.indexOf(event.target);
    const next =
      move === "first" ? 0 : move === "last" ? buttons.length - 1 : (current + move + buttons.length) % buttons.length;
    buttons[next].focus();
  };

  return (
    <div ref={ref} className="fq-list" onKeyDown={onKeyDown}>
      {groups.map((group) => (
        <section key={group.id} className="fq-group" aria-labelledby={`faq-group-${group.id}`}>
          <h2 id={`faq-group-${group.id}`} className={group.hidden ? "ab-sr" : undefined}>
            {group.title}
          </h2>
          {group.items.map((item) => (
            <FaqEntry
              key={item.key}
              item={item}
              open={openKeys.includes(item.key)}
              locale={locale}
              t={t}
              onToggle={(event, open) => {
                pressed.current = { button: event.currentTarget, top: event.currentTarget.getBoundingClientRect().top };
                onToggle(item, open);
              }}
            />
          ))}
        </section>
      ))}
    </div>
  );
}

function FaqEntry({ item, open, locale, t, onToggle }) {
  const id = useId();
  const { source } = item;
  const sourceUrl = typeof source?.url === "object" ? source.url[locale] : source?.url;

  return (
    <div id={item.slug[locale]} className={`fq-item${open ? " is-open" : ""}`}>
      <h3>
        <button
          type="button"
          id={`${id}-button`}
          data-faq-button=""
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={(event) => onToggle(event, !open)}
        >
          {item.question[locale]}
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </h3>
      <div id={`${id}-panel`} className="fq-panel" role="region" aria-labelledby={`${id}-button`}>
        <div className="fq-panel-in">
          <p className="fq-answer">{item.answer[locale]}</p>
          {source ? (
            <p className="fq-source">
              {t.source}{" "}
              {sourceUrl ? (
                <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
                  {source.label[locale]}
                  <span className="ab-sr"> {t.newTab}</span>
                </a>
              ) : (
                source.label[locale]
              )}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
