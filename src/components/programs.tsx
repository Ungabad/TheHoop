import { programs } from "@/lib/content";

export function Programs() {
  return (
    <section className="programs-section section-space" id="programs">
      <div className="page-shell">
        <div className="section-heading programs-heading">
          <div>
            <p className="eyebrow">A few ways we walk alongside</p>
            <h2>Pathways, built around people.</h2>
          </div>
          <span className="config-badge">
            <span aria-hidden="true" /> Program details in development
          </span>
        </div>
        <div className="program-grid">
          {programs.map((program) => (
            <article className="program-card" key={program.number}>
              <span className="program-number">{program.number}</span>
              <div>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
              </div>
              <span className="program-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
        <p className="programs-note">
          These are working pathway descriptions. Specific program offerings and
          eligibility are being finalized.
        </p>
      </div>
    </section>
  );
}
