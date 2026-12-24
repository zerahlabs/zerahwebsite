import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import ProductsSection from "@/components/home/ProductsSection";
import CTABand from "@/components/shared/CTABand";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Products — Export OS and MAYA",
  description:
    "Products built by Zerah Labs: Export OS, an AI-powered global export intelligence platform, and MAYA, an AI-powered business development workforce that researches, qualifies and engages potential customers.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title={
          <>
            Products engineered for{" "}
            <span className="serif-accent">specific industries</span> — not
            generic dashboards.
          </>
        }
        lede="Alongside custom client engineering, Zerah Labs builds its own products — starting with the export and sales workflows Indian businesses know best."
      />

      <ProductsSection withHeader={false} className="pt-14" />

      {/* Demonstration note */}
      <Section bare className="pb-6">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col gap-5 border border-ink p-7 md:flex-row md:items-center md:justify-between md:p-9">
              <div>
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink-mute">
                  See them running
                </p>
                <p className="mt-3 max-w-2xl text-[1.05rem] leading-relaxed text-ink-soft">
                  Both products are demonstrated live, on your data, during an
                  assessment. The interfaces above are illustrative
                  demonstrations with sample data — not screenshots of client
                  deployments.
                </p>
              </div>
              <a
                href="/contact"
                className="btn btn-dark shrink-0 uppercase tracking-[0.07em] text-[0.8rem] font-semibold"
              >
                Request a walkthrough
              </a>
            </div>
          </Reveal>
        </div>
      </Section>

      <CTABand
        headline={
          <>
            Curious what your catalogue would reveal on{" "}
            <span className="serif-accent text-lime">Export OS</span>?
          </>
        }
        support="Share a sample product list and we'll walk you through the research it produces — markets, importers, duties and entry requirements."
      />
    </>
  );
}
