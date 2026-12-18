import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

const STORAGE_KEY = "outfox_cookie_consent";

const copy = {
  es: {
    ariaLabel: "Preferencias de cookies",
    title: "Usamos cookies",
    bodyBefore: "Como la mayoría de los sitios web, Outfox Energía utiliza cookies para mejorar tu experiencia. Lee nuestra ",
    policyLabel: "Política de Cookies",
    bodyAfter: " para más información.",
    policyHref: "/es/privacidad",
    decline: "Rechazar",
    accept: "Aceptar cookies",
  },
  en: {
    ariaLabel: "Cookie preferences",
    title: "We use cookies",
    bodyBefore: "Like most websites, Outfox Energía uses cookies to improve your experience. Read our ",
    policyLabel: "Cookie Policy",
    bodyAfter: " for more information.",
    policyHref: "/en/privacy",
    decline: "Decline",
    accept: "Accept cookies",
  },
};

function readStoredConsent() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/**
 * First-visit cookie consent banner shown on initial page load across the site.
 * Stores "accepted" or "declined" in localStorage so it only prompts once.
 */
export function CookieBanner() {
  const { pathname, search } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!readStoredConsent()) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const isEn = pathname === "/en" || pathname.startsWith("/en/") || new URLSearchParams(search).get("lang") === "en";
  const t = copy[isEn ? "en" : "es"];

  const choose = (choice) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ choice, savedAt: new Date().toISOString() })
      );
    } catch {
      // Ignore storage failures in restricted browsing modes.
    }
    setVisible(false);
  };

  return (
    <aside className="ofx-cookie-banner" role="dialog" aria-live="polite" aria-label={t.ariaLabel}>
      <div className="ofx-cookie-inner">
        <div className="ofx-cookie-copy">
          <strong>{t.title}</strong>
          <p>
            {t.bodyBefore}
            <Link to={t.policyHref} className="ofx-cookie-link">
              {t.policyLabel}
            </Link>
            {t.bodyAfter}
          </p>
        </div>
        <div className="ofx-cookie-actions">
          <button type="button" className="ofx-cookie-btn ofx-cookie-decline" onClick={() => choose("declined")}>
            {t.decline}
          </button>
          <button type="button" className="ofx-cookie-btn ofx-cookie-accept" onClick={() => choose("accepted")}>
            {t.accept}
          </button>
        </div>
      </div>
    </aside>
  );
}
