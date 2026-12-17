import { ImagePlaceholder } from "../ImagePlaceholder";

/**
 * Section 5: Real people who help you.
 * Image left (with caption chip underneath), copy right.
 */
export function AboutSupportSection({ support }) {
  return (
    <section className="ab-section ab-support-sec" id="atencion" aria-labelledby="about-support-title">
      <div className="wrap">
        <div className="ab-split ab-fade">
          <div className="ab-split-media ab-support-media">
            <div className="ab-ring-frame">
              <ImagePlaceholder {...support.image} />
            </div>
            <p className="ab-caption-chip">{support.captionChip}</p>
          </div>
          <div className="ab-split-copy">
            <span className="ab-eyebrow">{support.eyebrow}</span>
            <h2 id="about-support-title">{support.heading}</h2>
            <p>{support.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
