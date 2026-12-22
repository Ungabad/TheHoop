import Image from "next/image";
import { AboutAndVision } from "@/components/about-and-vision";
import { IntakeSection } from "@/components/intake-section";
import { Programs } from "@/components/programs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Values } from "@/components/values";
import { mission, organization } from "@/lib/content";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner page-shell">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-light">
                Community-rooted support · {organization.serviceArea}
              </p>
              <h1 id="hero-title">
                Every path forward
                <span> begins with belonging.</span>
              </h1>
              <p className="hero-intro">
                Culturally responsive support for pathways to healing, stability,
                and opportunity across King County.
              </p>
              <p className="hero-mission">{mission}</p>
              <div className="hero-actions">
                <a className="button button-gold" href="#intake">
                  Refer a Youth / Seek Support
                  <span aria-hidden="true">↗</span>
                </a>
                <a className="button button-outline" href="#intake">
                  Partner With Us
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
              <p className="hero-note">
                A welcoming place for youth, young adults, adults, and families.
              </p>
            </div>
            <div className="hero-art" aria-label="The Hoop emblem artwork">
              <div className="art-frame">
                <span className="art-kicker">ROOTED IN RELATIONSHIP</span>
                <Image
                  src="/hoop-emblem.svg"
                  alt="The Hoop emblem: a circular hoop with four earth-toned quadrants, a central four-directions medallion, and a feather."
                  width={340}
                  height={390}
                  priority
                />
                <span className="art-caption">A circle of care. A way forward.</span>
              </div>
              <span className="art-orbit orbit-one" aria-hidden="true" />
              <span className="art-orbit orbit-two" aria-hidden="true" />
            </div>
          </div>
          <div className="hero-bottom page-shell" aria-hidden="true">
            <span>Listen</span>
            <i />
            <span>Connect</span>
            <i />
            <span>Restore</span>
            <i />
            <span>Grow</span>
          </div>
        </section>

        <AboutAndVision />
        <Values />
        <Programs />
        <IntakeSection />
      </main>
      <SiteFooter />
    </>
  );
}
