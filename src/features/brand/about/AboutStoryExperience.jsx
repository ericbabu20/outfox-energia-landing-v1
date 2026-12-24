/**
 * Colour for each milestone, keyed by the `id` in the i18n copy. `ink` is the AA-safe text tone of `color`.
 * Milestones without an entry here are left out.
 */
const MILESTONE_COLORS = {
  mission: { color: "#7100F1", ink: "#7100F1" },
  growth: { color: "#3590F3", ink: "#1F65B5" },
  spain: { color: "#1C7C54", ink: "#1C7C54" },
};

/**
 * Section 4: Our story — a simple roadmap. From 768px the milestones sit side by side on a horizontal line;
 * below that they stack down a vertical line. Styles: .ofx-tl and .ofx-rm in about.css.
 */
export function AboutStoryExperience({ story }) {
  const milestones = (story.milestones || []).filter((m) => MILESTONE_COLORS[m.id]);

  return (
    <section className="ofx-tl" id="historia" aria-labelledby="about-story-title">
      <div className="ofx-tl__inner">
        <header className="ofx-tl__head ab-fade">
          <p className="ofx-tl__eyebrow">{story.eyebrow}</p>
          <h2 className="ofx-tl__title" id="about-story-title">
            {story.heading}
          </h2>
          <p className="ofx-tl__lede">{story.text}</p>
        </header>

        <ol className="ofx-rm ab-fade">
          {milestones.map((m, i) => (
            <li
              key={m.id}
              className="ofx-rm__stop"
              style={{ "--c": MILESTONE_COLORS[m.id].color, "--c-ink": MILESTONE_COLORS[m.id].ink }}
            >
              <span className="ofx-rm__marker" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="ofx-rm__body">
                <p className="ofx-rm__when">{m.eyebrow}</p>
                <h3 className="ofx-rm__title">{m.title}</h3>
                <p className="ofx-rm__text">{m.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
