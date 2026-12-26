"use client";

import { FormEvent, useState } from "react";

const intakeOptions = [
//  { id: "support", label: "Seek support", note: "For me or my family" },
//  { id: "partner", label: "Make a referral", note: "School or community partner" },
  { id: "volunteer", label: "Get involved", note: "Mentor, volunteer, or sponsor" },
] as const;

type IntakeType = (typeof intakeOptions)[number]["id"];

export function IntakeForm() {
  const [activeType, setActiveType] = useState<IntakeType>("support");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  function changeType(type: IntakeType) {
    setActiveType(type);
    setSubmitted(false);
  }

  return (
    <div className="intake-form-card">
      <div className="intake-tabs" role="tablist" aria-label="Choose how to connect">
        {intakeOptions.map((option, index) => (
          <button
            key={option.id}
            id={`tab-${option.id}`}
            type="button"
            role="tab"
            aria-selected={activeType === option.id}
            aria-controls="intake-panel"
            tabIndex={activeType === option.id ? 0 : -1}
            onClick={() => changeType(option.id)}
            onKeyDown={(event) => {
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
              event.preventDefault();
              const nextIndex =
                (index + (event.key === "ArrowRight" ? 1 : -1) + intakeOptions.length) %
                intakeOptions.length;
              const next = intakeOptions[nextIndex];
              changeType(next.id);
              document.getElementById(`tab-${next.id}`)?.focus();
            }}
          >
            <span>{option.label}</span>
            <small>{option.note}</small>
          </button>
        ))}
      </div>
      <div
        id="intake-panel"
        role="tabpanel"
        aria-labelledby={`tab-${activeType}`}
        className="form-panel"
      >
        <h3>
          {activeType === "support"
            ? "Tell us how we can support you."
            : activeType === "partner"
              ? "Connect with our community team."
              : "Help grow the circle."}
        </h3>
        <p className="form-description">
          {activeType === "support"
            ? "For youth, young adults, adults, parents, and family members."
            : activeType === "partner"
              ? "For King County schools, agencies, and community organizations."
              : "For people interested in mentoring, volunteering, or sponsorship."}
        </p>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Your name <span aria-hidden="true">*</span>
              <input name="name" autoComplete="name" required maxLength={100} />
            </label>
            <label>
              Email address <span aria-hidden="true">*</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
              />
            </label>
          </div>
          <div className="form-row">
            <label>
              Phone number <span className="optional">(optional)</span>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={30}
              />
            </label>
            {activeType === "partner" ? (
              <label>
                School or organization <span aria-hidden="true">*</span>
                <input name="organization" required maxLength={120} />
              </label>
            ) : activeType === "support" ? (
              <label>
                I am reaching out as
                <select name="relationship" defaultValue="self">
                  <option value="self">Myself</option>
                  <option value="parent-guardian">A parent or guardian</option>
                  <option value="family">A family member</option>
                  <option value="other">Something else</option>
                </select>
              </label>
            ) : (
              <label>
                I am interested in
                <select name="interest" defaultValue="mentoring">
                  <option value="mentoring">Mentoring</option>
                  <option value="volunteering">Volunteering</option>
                  <option value="sponsorship">Sponsorship</option>
                  <option value="other">Another way to help</option>
                </select>
              </label>
            )}
          </div>
          <label>
            Preferred way to reach you
            <select name="contact-method" defaultValue="email">
              <option value="email">Email</option>
              <option value="phone">Phone</option>
              <option value="either">Either is fine</option>
            </select>
          </label>
          <label>
            Anything else you would like us to know?
            <textarea
              name="message"
              rows={3}
              maxLength={1000}
              placeholder="Please avoid sensitive personal, legal, or health details."
            />
          </label>
          <div className="form-submit-row">
            <button className="button button-dark" type="submit">
              Send an inquiry <span aria-hidden="true">↗</span>
            </button>
            <span className="required-note">* Required</span>
          </div>
          {submitted && (
            <p className="form-status" role="status">
              Your information is complete, but this preview form is not
              connected and nothing has been sent. Please email{" "}
              <a href="mailto:hello@thehoop.org">hello@thehoop.org</a> to reach
              The Hoop.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
