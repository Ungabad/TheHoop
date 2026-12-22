import { values } from "@/lib/content";

export function Values() {
  return (
    <section className="values-section section-space" id="values">
      <div className="page-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">What we carry with us</p>
            <h2>Guided by care.<br />Grounded in possibility.</h2>
          </div>
          <p>
            Our values shape how we show up—with each other, with families, and
            with every person who comes through the circle.
          </p>
        </div>
        <div className="values-grid">
          {values.map((value) => (
            <article className="value-card" key={value.name}>
              <div className={`value-symbol accent-${value.accent}`} aria-hidden="true">
                <span>{value.symbol}</span>
              </div>
              <h3>{value.name}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
