import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import ExportOSMockup from "@/components/products/ExportOSMockup";
import MAYAMockup from "@/components/products/MAYAMockup";

const EXPORT_OS_POINTS = [
  "Upload your product catalogue using Excel",
  "Country-wise demand, competitors and pricing",
  "HS codes, FTAs, duties and indicative import costs",
  "Verified importers and international distributors",
  "Personalised importer outreach — with email",
];

const MAYA_POINTS = [
  "Prospect discovery and company research",
  "Lead qualification against your criteria",
  "Personalised email outreach and follow-ups",
  "Inbound email classification",
  "Sales workflow automation",
];

type ProductsSectionProps = {
  /** Hide the section header (used when a PageHero already introduced the page). */
  withHeader?: boolean;
  className?: string;
};

export default function ProductsSection({
  withHeader = true,
  className = "",
}: ProductsSectionProps) {
  return (
    <Section id="products" className={className}>
      <div className="shell">
        {withHeader && (
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <SectionHeading
              eyebrow="Products built by Zerah Labs"
              title="Working products. Specific industries. Real interfaces."
            />
            <Reveal delay={80}>
              <p className="lede lg:pb-2">
                Alongside custom engineering, we build our own products —
                starting with the export and sales workflows Indian businesses
                know best.
              </p>
            </Reveal>
          </div>
        )}

        <div className="mt-14 space-y-6">
          {/* --------------------------------------------------- Export OS */}
          <Reveal>
            <article className="grid overflow-hidden border border-night-line bg-night lg:grid-cols-[1fr_1.15fr]">
              <div className="night p-7 md:p-9">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-night-mute">
                  Product 01
                </p>
                <h3 className="mt-3 text-[clamp(1.9rem,3.4vw,2.6rem)] font-medium tracking-[-0.03em] text-night-text">
                  Export OS
                </h3>
                <p className="mt-3 text-[1.05rem] leading-snug text-lime">
                  Discover where your products can sell, who is importing them
                  and what it takes to enter those markets.
                </p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-night-mute">
                  An AI-powered global export intelligence platform. Upload your
                  catalogue — Export OS researches demand, regulations,
                  competitors, importers and duties across international
                  markets.
                </p>
                <ul className="mt-6 space-y-2.5">
                  {EXPORT_OS_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[0.925rem] text-night-text/85"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-lime"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/products/export-os"
                  className="btn btn-primary mt-8 uppercase tracking-[0.07em] text-[0.8rem] font-semibold"
                >
                  Explore Export OS
                  <ArrowRight aria-hidden="true" size={16} strokeWidth={2.2} />
                </Link>
              </div>

              <div className="relative flex items-center bg-[#0a0c0b] p-4 md:p-6">
                <div className="w-full">
                  <ExportOSMockup />
                </div>
              </div>
            </article>
          </Reveal>

          {/* ------------------------------------------------------- MAYA */}
          <Reveal delay={80}>
            <article className="grid overflow-hidden border border-paper-line bg-white lg:grid-cols-[1.15fr_1fr]">
              <div className="order-2 border-t border-paper-line p-7 md:p-9 lg:order-1 lg:border-r lg:border-t-0">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink-mute">
                  Product 02
                </p>
                <h3 className="mt-3 text-[clamp(1.9rem,3.4vw,2.6rem)] font-medium tracking-[-0.03em]">
                  MAYA
                </h3>
                <p className="mt-3 text-[1.05rem] leading-snug text-lime-deep">
                  Let AI research, qualify and engage potential customers.
                </p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
                  An AI-powered business development workforce. MAYA discovers
                  prospects, researches companies, qualifies leads and runs
                  personalised outreach — then keeps the follow-ups moving.
                </p>
                <ul className="mt-6 space-y-2.5">
                  {MAYA_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[0.925rem] text-ink-soft"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-lime shadow-[inset_0_0_0_1px_rgba(0,0,0,0.2)]"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/products/maya"
                  className="btn btn-dark mt-8 uppercase tracking-[0.07em] text-[0.8rem] font-semibold"
                >
                  Explore MAYA
                  <ArrowRight aria-hidden="true" size={16} strokeWidth={2.2} />
                </Link>
              </div>

              <div className="order-1 flex items-center bg-paper-deep/50 p-4 md:p-6 lg:order-2">
                <div className="w-full">
                  <MAYAMockup />
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <p className="mt-6 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-mute">
            Interfaces shown are illustrative demonstrations with sample data —
            not screenshots of client deployments
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
