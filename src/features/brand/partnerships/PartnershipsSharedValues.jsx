function SharedIcon({ name }) {
  if (name === "team") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="16.5" cy="9.5" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.9" />
        <path
          d="M3.5 19c.6-3.1 2.9-4.8 5.5-4.8s4.9 1.7 5.5 4.8M14.5 19c.4-2.1 1.8-3.4 3.8-3.4 1.4 0 2.5.6 3.2 1.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (name === "ambition") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M5 17 10 12l3 3 6-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 8h4v4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 20.4s-7.5-4.8-7.5-10.3A4.3 4.3 0 0 1 8.8 5.8c1.5 0 2.6.8 3.2 1.8.6-1 1.7-1.8 3.2-1.8a4.3 4.3 0 0 1 4.3 4.3c0 5.5-7.5 10.3-7.5 10.3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * B4. What we share — light lavender background, three tiles with purple circle icons.
 */
export function PartnershipsSharedValues({ shared }) {
  return (
    <section className="ab-section pt-shared-sec" id="valores" aria-labelledby="partnerships-shared-title">
      <div className="wrap">
        <div className="pt-shared-head ab-fade">
          <h2 id="partnerships-shared-title">{shared.heading}</h2>
        </div>

        <div className="pt-shared-grid">
          {shared.items.map((item) => (
            <article key={item.id} className="pt-shared-card ab-fade">
              <span className="pt-shared-ico" aria-hidden="true">
                <SharedIcon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
