import { IntakeForm } from "@/components/intake-form";

export function IntakeSection() {
  return (
    <section className="intake-section section-space" id="intake">
      <div className="page-shell">
        <div className="intake-heading">
          <p className="eyebrow eyebrow-light">Start with a conversation</p>
          <h2>There is room for you here.</h2>
          <p>
            Whether you are looking for support, referring someone, or hoping to
            contribute, we would be glad to hear from you.
          </p>
        </div>
        <div className="intake-layout">
          <IntakeForm />
          <aside className="intake-aside">
            <span className="aside-number">01 — 03</span>
            <h3>Trust takes time. Reaching out can be a first step.</h3>
            <p>
              Share only what feels comfortable. We ask for a few details so our
              team can understand how to follow up.
            </p>
            <div className="privacy-note">
              <span aria-hidden="true">✳</span>
              <p>
                <strong>Your privacy matters.</strong> Please do not include
                sensitive personal, legal, or health details in this form. This
                preview does not send or store submissions.
              </p>
            </div>
            <a className="aside-email" href="mailto:hello@thehoop.org">
              hello@thehoop.org <span aria-hidden="true">↗</span>
            </a>
            <small>TODO: Confirm this contact email before launch.</small>
          </aside>
        </div>
      </div>
    </section>
  );
}
