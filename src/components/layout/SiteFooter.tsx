import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { NAV, SITE } from "@/lib/site";

const exploreLinks = [
  { href: "/solutions", label: "Solutions" },
  { href: "/how-we-work", label: "How we work" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const productLinks = [
  { href: "/products", label: "All products" },
  { href: "/products/export-os", label: "Export OS" },
  { href: "/products/maya", label: "MAYA" },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="night border-t border-night-line bg-night text-night-text">
      <div className="shell section-tight">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div>
            <Logo onDark />
            <p className="mt-5 max-w-xs text-[1.35rem] font-medium leading-snug tracking-tight">
              Let AI work <span className="serif-accent text-lime">for you.</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-night-mute">
              We engineer AI-native businesses — specialised AI workforces built
              around how your company actually operates.
            </p>
            <p className="mt-5 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-night-mute">
              {SITE.location}
            </p>
          </div>

          <nav aria-label="Explore">
            <h2 className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-night-mute">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-night-text/85 transition-colors hover:text-lime"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Products">
            <h2 className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-night-mute">
              Products
            </h2>
            <ul className="mt-4 space-y-2.5">
              {productLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-night-text/85 transition-colors hover:text-lime"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-night-mute">
              Contact
            </h2>
            <p className="mt-4 text-sm">
              <span className="block text-night-text">{SITE.founder}</span>
              <span className="block text-night-mute">{SITE.founderRole}</span>
            </p>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-night-text/85 transition-colors hover:text-lime"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.phoneHref}
                  className="text-night-text/85 transition-colors hover:text-lime"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
            </ul>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost mt-5 py-2! px-4! text-sm"
            >
              WhatsApp the founder
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-night-line pt-6 text-[0.78rem] text-night-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-[0.14em]">
            We engineer AI-native businesses
          </p>
        </div>
      </div>
    </footer>
  );
}
