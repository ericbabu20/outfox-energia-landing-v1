import { Link } from "react-router";
import { A } from "../BrandHome";

/**
 * B5. Spain + CTA — purple (#7100F1) background, centred.
 * Primary button -> About Us; secondary button -> existing "Get your price" journey.
 */
export function PartnershipsSpainCta({ spainCta, locale }) {
  const aboutHref = locale === "en" ? "/sobre-nosotros?lang=en" : "/sobre-nosotros";

  return (
    <section className="ab-section pt-spain-sec" id="espana" aria-labelledby="partnerships-spain-title">
      <div className="wrap">
        <div className="pt-spain-inner ab-fade">
          <h2 id="partnerships-spain-title">{spainCta.heading}</h2>
          <p>{spainCta.text}</p>

          <div className="pt-spain-actions">
            <Link to={aboutHref} className="pt-btn-primary">
              {spainCta.primaryLabel}
            </Link>
            <A to="signup" locale={locale} className="pt-btn-secondary">
              {spainCta.secondaryLabel}
            </A>
          </div>
        </div>
      </div>
    </section>
  );
}
