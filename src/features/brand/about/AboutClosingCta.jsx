import { useState } from "react";
import { Link } from "react-router";
import { ABOUT_EMAIL_CAPTURE } from "../../../config/about";
import { privacyHref } from "../../../lib/routes";
import { A } from "../BrandHome";

/**
 * Section 9: Closing CTA block.
 * - ABOUT_EMAIL_CAPTURE === false (default): single primary button linking to "Get your price".
 * - ABOUT_EMAIL_CAPTURE === true: email input + "Avísame / Notify me" button + privacy consent checkbox.
 */
export function AboutClosingCta({ closing, locale }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim() || !consent) return;
    // TODO: wire email capture to production waitlist backend before enabling ABOUT_EMAIL_CAPTURE
    setSubmitted(true);
  };

  return (
    <section className="ab-closing-sec" aria-labelledby="about-closing-title">
      <div className="wrap">
        <div className={`ab-closing ab-fade${ABOUT_EMAIL_CAPTURE ? " ab-closing-capture" : ""}`}>
          <img
            src="/assets/fox-blink.webp"
            alt={closing.foxAlt}
            width="108"
            height="108"
            loading="lazy"
            decoding="async"
            className="ab-closing-fox"
          />
          <div className="ab-closing-copy">
            <h2 id="about-closing-title">{closing.heading}</h2>
            <p>{closing.text}</p>

            {ABOUT_EMAIL_CAPTURE ? (
              submitted ? (
                <p className="ab-capture-ok" role="status">
                  {closing.submittedMessage}
                </p>
              ) : (
                <form className="ab-capture-form" onSubmit={handleSubmit}>
                  <div className="ab-capture-row">
                    <label htmlFor="ab-notify-email" className="ab-sr">
                      {closing.emailLabel}
                    </label>
                    <input
                      id="ab-notify-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={closing.emailPlaceholder}
                      className="ab-capture-input"
                    />
                    <button type="submit" className="ab-closing-btn">
                      {closing.notifyButton}
                    </button>
                  </div>
                  <label className="ab-capture-consent">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                    />
                    <span>
                      {closing.consentPrefix}
                      <Link to={privacyHref(locale)}>{closing.consentLink}</Link>
                      {closing.consentSuffix}
                    </span>
                  </label>
                </form>
              )
            ) : null}
          </div>

          {!ABOUT_EMAIL_CAPTURE ? (
            <A className="ab-closing-btn" to="signup" locale={locale}>
              {closing.ctaLabel}
            </A>
          ) : null}
        </div>
      </div>
    </section>
  );
}
