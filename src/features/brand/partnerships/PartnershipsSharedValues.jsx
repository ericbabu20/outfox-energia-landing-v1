/**
 * B4. What we share — editorial split layout (heading left, numbered statements right).
 */
export function PartnershipsSharedValues({ shared }) {
  return (
    <section className="ab-section pt-shared-sec" id="valores" aria-labelledby="partnerships-shared-title">
      <div className="wrap">
        <div className="pt-shared-layout">
          <div className="pt-shared-head ab-fade">
            <h2 id="partnerships-shared-title">{shared.heading}</h2>
            <span className="pt-shared-rule" aria-hidden="true" />
            {shared.intro ? <p className="pt-shared-intro">{shared.intro}</p> : null}
          </div>

          <ol className="pt-shared-list">
            {shared.items.map((item, idx) => (
              <li key={item.id} className="pt-shared-row ab-fade">
                <span className="pt-shared-num" aria-hidden="true">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="pt-shared-copy">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
