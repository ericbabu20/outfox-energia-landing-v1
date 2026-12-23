import { Link } from "react-router";
import { consentCopy } from "../../content/updatesConsent";
import { privacyHref } from "../../lib/routes";

/** The consent tickbox under a "Get updates" email form. Wording: src/content/updatesConsent.js. */
export function UpdatesConsent({ id, locale, checked, invalid, errorId, onChange, className }) {
  const copy = consentCopy(locale);
  return (
    <div className={className}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        aria-invalid={invalid}
        aria-describedby={invalid ? errorId : undefined}
        onChange={(event) => onChange(event.target.checked)}
      />
      <label htmlFor={id}>
        {copy.before}
        <Link to={privacyHref(locale)}>{copy.link}</Link>
        {copy.after}
      </label>
    </div>
  );
}
