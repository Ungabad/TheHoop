import Image from "next/image";

const links = [
  { href: "#about", label: "Our approach" },
  { href: "#values", label: "What guides us" },
  { href: "#programs", label: "Pathways" },
  { href: "#intake", label: "Get involved" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner page-shell">
        <a className="brand" href="#main" aria-label="The Hoop home">
          <Image
            src="/hoop-emblem.svg"
            alt=""
            width={44}
            height={44}
            aria-hidden="true"
          />
          <span>
            <strong>The Hoop</strong>
            <small>Connection. Care. Possibility.</small>
          </span>
        </a>
        <nav className="primary-nav" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a className="nav-cta" href="#intake">
            Find support <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
