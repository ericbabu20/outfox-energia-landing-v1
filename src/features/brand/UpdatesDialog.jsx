import { useEffect, useRef, useState } from "react";
import { updatesCopy } from "../../lib/i18n/updates";
import { UpdatesSignupCard } from "./BrandHome";

/**
 * Opens and closes the pop-up. `openFrom(element)` remembers the button that opened it,
 * so the keyboard focus goes back there afterwards.
 */
export function useUpdatesDialog() {
  const [open, setOpen] = useState(false);
  const openerRef = useRef(null);
  const openFrom = (element) => {
    openerRef.current = element;
    setOpen(true);
  };
  return { openFrom, dialogProps: { open, openerRef, onClose: () => setOpen(false) } };
}

/**
 * The "Get updates" form in a pop-up, opened from the "Get updates" buttons.
 * A native <dialog>: keyboard focus stays inside while open.
 * Esc, the close button and a click on the dimmed backdrop all close it.
 * The inner .vx-root is what gives the card the same look as the band at the bottom of the page (light.css).
 */
export function UpdatesDialog({ open, openerRef, onClose, locale }) {
  const ref = useRef(null);
  const en = locale === "en";
  const copy = updatesCopy(locale);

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
      onClose={() => {
        onClose();
        openerRef.current?.focus({ preventScroll: true });
      }}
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
            title={copy.popupTitle}
            text={copy.popupText}
            locale={locale}
            formLocation="popup"
            headingId="gx-updates-dialog-title"
          />
        ) : null}
      </div>
    </dialog>
  );
}
