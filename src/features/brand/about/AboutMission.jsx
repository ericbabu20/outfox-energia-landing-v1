function MissionIcon({ name }) {
  if (name === "prices") {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M14.5 9.2a3.5 3.5 0 1 0 0 5.6M8.5 10.8h4.5M8.5 13.2h4.5" />
      </svg>
    );
  }
  if (name === "people") {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="9" cy="8.5" r="3" />
        <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
        <circle cx="16.5" cy="9.5" r="2.2" />
        <path d="M16.5 14.2c2.1 0 3.7 1.3 4.2 3.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20.5s-7.5-4.8-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.9c0 5.4-7.5 10.2-7.5 10.2Z" />
    </svg>
  );
}

/**
 * Section 8: Our mission.
 * Centred section on Outfox purple (#7100F1), large white heading, supporting copy,
 * and three icon + word value pairs.
 */
export function AboutMission({ mission }) {
  return (
    <section className="ab-section ab-mission-sec" id="mision" aria-labelledby="about-mission-title">
      <div className="wrap">
        <div className="ab-mission-inner ab-fade">
          <span className="ab-eyebrow ab-eyebrow-white">{mission.eyebrow}</span>
          <h2 id="about-mission-title">{mission.heading}</h2>
          <p className="ab-mission-text">{mission.text}</p>
          <ul className="ab-mission-values">
            {mission.values.map((val) => (
              <li key={val.id} className="ab-mission-value">
                <span className="ab-mission-ico">
                  <MissionIcon name={val.icon} />
                </span>
                <span>{val.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
