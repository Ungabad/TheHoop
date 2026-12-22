import { about, vision } from "@/lib/content";

export function AboutAndVision() {
  return (
    <section className="about-section section-space" id="about">
      <div className="page-shell about-grid">
        <div className="about-copy">
          <p className="eyebrow">A circle that makes room</p>
          <h2>Support that sees the whole person.</h2>
          <p>{about}</p>
          <a className="text-link" href="#programs">
            Explore our pathways <span aria-hidden="true">→</span>
          </a>
        </div>
        <aside className="vision-card" aria-labelledby="vision-title">
          <div className="vision-mark" aria-hidden="true">
            <span>✳</span>
          </div>
          <p className="eyebrow eyebrow-light">Our vision</p>
          <h3 id="vision-title">A future shaped by dignity and possibility.</h3>
          <p>{vision}</p>
          <div className="vision-rule" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
        </aside>
      </div>
    </section>
  );
}
