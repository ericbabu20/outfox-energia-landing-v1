import { isAboutPreviewEnv } from "../../../config/about";

/**
 * Section 4: Our story: the UK experience + row of 3 stat tiles.
 * Tiles marked `placeholder: true` are hidden in production builds so nothing unapproved goes live.
 */
export function AboutStoryExperience({ story }) {
  const visibleStats = isAboutPreviewEnv
    ? story.stats
    : story.stats.filter((item) => !item.placeholder);

  return (
    <section className="ab-section ab-story-sec" id="historia" aria-labelledby="about-story-title">
      <div className="wrap">
        <div className="ab-story-head ab-fade">
          <span className="ab-eyebrow">{story.eyebrow}</span>
          <h2 id="about-story-title">{story.heading}</h2>
          <p>{story.text}</p>
        </div>

        {visibleStats.length > 0 ? (
          <div className="ab-stats ab-fade" data-count={visibleStats.length}>
            {visibleStats.map((stat) => (
              <div
                key={stat.id}
                className={`ab-stat${stat.placeholder ? " ab-stat-placeholder" : ""}`}
              >
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
