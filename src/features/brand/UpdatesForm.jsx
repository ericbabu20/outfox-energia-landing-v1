import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router";
import { isValidEmail, saveUpdatesSignup, updatesSignupRecord } from "../../content/updatesSignup";
import { updatesCopy } from "../../lib/i18n/updates";
import { privacyHref } from "../../lib/routes";

/** The class names of each look: "band" is the form on white (light.css), "hero" the pill over the video (glow.css). */
const looks = {
  band: {
    form: "ctaband-form",
    consent: "ctaband-consent",
    notice: "ctaband-notice",
    error: "ctaband-note ctaband-err",
    sent: "ctaband-note ctaband-ok",
  },
  hero: {
    form: "gx-hero-form gx-fade",
    consent: "gx-hero-consent",
    notice: "gx-hero-notice",
    error: "gx-hero-email-msg gx-hero-email-err",
    sent: "gx-hero-email-msg gx-hero-email-ok",
  },
};

/**
 * The email sign-up form. Every place that asks for an email uses this one, so the words are always the same
 * (src/lib/i18n/updates.js). The news box is optional and always starts unticked.
 * `formLocation` is sent with the sign-up: "popup", "header", "closing" or "blog".
 */
export function UpdatesForm({ locale, formLocation, look = "band", style }) {
  const copy = updatesCopy(locale);
  const classes = looks[look];
  const id = useId();
  const [email, setEmail] = useState("");
  const [newsConsent, setNewsConsent] = useState(false);
  const [status, setStatus] = useState("idle");
  const sentRef = useRef(null);
  const errorRef = useRef(null);
  const invalid = status === "invalid";
  const sent = status === "sent";

  // The button that had the focus is gone once the form is sent, so the focus moves to the message in its place.
  useEffect(() => {
    if (sent) sentRef.current?.focus({ preventScroll: true });
  }, [sent]);

  // On a small phone the pop-up is taller than the screen, so bring the error into view.
  useEffect(() => {
    if (invalid) errorRef.current?.scrollIntoView({ block: "nearest" });
  }, [invalid]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setStatus("invalid");
      return;
    }
    saveUpdatesSignup(updatesSignupRecord({ email, newsConsent, formLocation, locale }));
    setStatus("sent");
  };

  const emailField = (
    <>
      <label className={look === "hero" ? "gx-sr" : "sr-only"} htmlFor={`${id}-email`}>
        {copy.emailLabel}
      </label>
      <input
        id={`${id}-email`}
        type="email"
        autoComplete="email"
        placeholder={copy.placeholder}
        value={email}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-error ${id}-notice` : `${id}-notice`}
        onChange={(event) => {
          setEmail(event.target.value);
          setStatus("idle");
        }}
      />
    </>
  );

  return (
    <>
      {sent ? null : (
        <form className={classes.form} style={style} onSubmit={handleSubmit} noValidate>
          {look === "hero" ? (
            <div className="gx-hero-email">
              <span className="gx-hero-email-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="3" vectorEffect="non-scaling-stroke" />
                  <path d="m3 7 9 6 9-6" vectorEffect="non-scaling-stroke" />
                </svg>
              </span>
              {emailField}
              <button type="submit" className="gx-hero-email-btn">
                {copy.button}
              </button>
            </div>
          ) : (
            <>
              {emailField}
              <button type="submit" className="ctaband-submit">
                <span>{copy.button}</span>
                <span className="ctaband-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </>
          )}
          <div className={classes.consent}>
            <input
              id={`${id}-news`}
              type="checkbox"
              checked={newsConsent}
              onChange={(event) => setNewsConsent(event.target.checked)}
            />
            <label htmlFor={`${id}-news`}>{copy.newsConsent}</label>
          </div>
          <p id={`${id}-notice`} className={classes.notice}>
            {copy.noticeBefore}
            <Link to={privacyHref(locale)}>{copy.noticeLink}</Link>
            {copy.noticeAfter}
          </p>
        </form>
      )}
      {/* Always on the page, so screen readers announce the message when it appears. */}
      <div aria-live="polite">
        {invalid ? (
          <p ref={errorRef} id={`${id}-error`} className={classes.error}>
            {copy.invalidEmail}
          </p>
        ) : null}
        {sent ? (
          <p ref={sentRef} tabIndex={-1} className={classes.sent} style={{ outline: "none" }}>
            {copy.sent}
          </p>
        ) : null}
      </div>
    </>
  );
}
