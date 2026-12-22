import Image from "next/image";
import { organization } from "@/lib/content";

const footerLinks = [
  { href: "#about", label: "Our approach" },
  { href: "#values", label: "Our values" },
  { href: "#programs", label: "Pathways" },
  { href: "#intake", label: "Get involved" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#main" aria-label="The Hoop home">
              <Image src="/hoop-emblem.svg" alt="" width={58} height={58} aria-hidden="true" />
              <span>
                <strong>The Hoop</strong>
                <small>Connection. Care. Possibility.</small>
              </span>
            </a>
            <p>
              Community-rooted support for people and families across{" "}
              {organization.serviceArea}.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="footer-nav">
            <h2>Explore</h2>
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </nav>
          <div className="footer-contact">
            <h2>Keep in touch</h2>
            <a href={`mailto:${organization.email}`}>{organization.email}</a>
            <small>TODO: Verify email and add phone/address if appropriate.</small>
            <p>Serving King County, Washington</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} The Hoop. All rights reserved.</p>
          <p id="accessibility">
            <a href="#accessibility">Accessibility, privacy & inclusion</a>
          </p>
          <p className="footer-todo">
            TODO: Publish approved accessibility, privacy, and non-discrimination
            statements. Contact hello@thehoop.org to request an alternate format
            or share an accessibility concern.
          </p>
        </div>
      </div>
    </footer>
  );
}
