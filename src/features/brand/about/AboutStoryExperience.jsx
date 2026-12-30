import { comingSoonLabel, ourStoryMilestones } from "../../../lib/i18n/ourStory";
import { storyIcons } from "./storyIcons";

export function AboutStoryExperience({ story, locale }) {
  const last = ourStoryMilestones.length - 1;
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

        <ol className="ofx-tl__steps" role="list">
          {ourStoryMilestones.map((item, index) => (
            <li className="ofx-step" key={item.id} style={{ "--rise": index / Math.max(1, last) }}>
              <div className="ofx-step__date">
                <StoryYear year={item.year[locale]} />
                <span className="ofx-step__icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={storyIcons[item.icon]} />
                  </svg>
                </span>
              </div>
              <div className="ofx-step__copy">
                {item.current && <span className="ofx-step__soon">{comingSoonLabel[locale]}</span>}
                <h3 className="ofx-step__title">{item.title[locale]}</h3>
                <p className="ofx-step__text">{item.text[locale]}</p>
              </div>
              <span className="ofx-step__stem" aria-hidden="true" />
              {index < last && (
                <svg className="ofx-step__link" viewBox="0 0 36 14" fill="currentColor" aria-hidden="true">
                  <path d="M0 0h9l6 7-6 7H0l6-7zm11 0h9l6 7-6 7h-9l6-7zm11 0h9l5 7-5 7h-9l6-7z" />
                </svg>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// Keep the draft marker visible without shrinking the year itself.
function StoryYear({ year }) {
  const marker = "[PLACEHOLDER] ";
  const draft = year.startsWith(marker);
  return (
    <span className="ofx-step__year">
      {draft && <small>{marker}</small>}
      {draft ? year.slice(marker.length) : year}
    </span>
  );
}
