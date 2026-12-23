import { useEffect, useRef } from "react";
import { UpdatesSignupCard } from "./BrandHome";

/**
 * The "Get updates" form in a pop-up, opened from the header button.
 * A native <dialog>: keyboard focus stays inside while open and goes back to the button after.
 * Esc, the close button and a click on the dimmed backdrop all close it.
 * The inner .vx-root is what gives the card the same look as the band at the bottom of the page (light.css).
 */
export function UpdatesDialog({ open, onClose, copy, locale }) {
  const ref = useRef(null);
  const en = locale === "en";

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog.querySelector('input[type="email"]')?.focus();
    }
    if (!open && dialog.open) dialog.close();
    document.documentElement.classList.toggle("gx-dialog-open", open);
    return () => document.documentElement.classList.remove("gx-dialog-open");
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="gx-updates-dialog"
      aria-labelledby="gx-updates-dialog-title"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      }}
      onClick={(event) => {
        // A click on the dimmed backdrop lands on the <dialog> itself, not on the card inside it.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="vx-root gx-updates-dialog-body">
        <button type="button" className="gx-updates-dialog-close" aria-label={en ? "Close" : "Cerrar"} onClick={onClose}>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        {open ? (
          <UpdatesSignupCard
            copy={copy}
            locale={locale}
            idPrefix="popup-updates"
            source="updates-popup"
            headingId="gx-updates-dialog-title"
          />
        ) : null}
      </div>
    </dialog>
  );
}
