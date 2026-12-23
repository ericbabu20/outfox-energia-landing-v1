/**
 * "How it works" section (#como-funciona).
 * The three steps as a journey: three cards joined by a dotted path, each with a 3D icon.
 * The last step is the dark card, because that is where the customer stops doing anything.
 */
const STEP_ICONS = ["/assets/how-email.jpg", "/assets/how-signup.jpg", "/assets/how-done.jpg"];

export function HowItWorksSection({ how, Title }) {
  return (
    <section className="sec hw-sec" id="como-funciona" aria-labelledby="hw-heading">
      <div className="wrap">
        <div className="sec-head hw-head">
          <h2 id="hw-heading">
            <Title parts={how.title} />
          </h2>
          <p className="lede">{how.lede}</p>
        </div>

        <ol className="hw-journey">
          {how.steps.map((step, idx) => (
            <li key={step.title} className={idx === how.steps.length - 1 ? "hw-stop hw-stop-last" : "hw-stop"}>
              <span className="hw-stop-num" aria-hidden="true">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="hw-stop-icon">
                <img src={STEP_ICONS[idx]} alt="" loading="lazy" decoding="async" />
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
