import { ABOUT_EMAIL_CAPTURE } from "../../../config/about";
import { A } from "../BrandHome";
import { UpdatesForm } from "../UpdatesForm";

/**
 * Section 9: Closing CTA block.
 * - ABOUT_EMAIL_CAPTURE === false (default): single primary button linking to "Get your price".
 * - ABOUT_EMAIL_CAPTURE === true: the shared email sign-up form.
 */
export function AboutClosingCta({ closing, locale }) {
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
            {ABOUT_EMAIL_CAPTURE ? <UpdatesForm locale={locale} formLocation="closing" /> : null}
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
