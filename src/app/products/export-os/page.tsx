import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import CTABand from "@/components/shared/CTABand";
import { Section, ButtonLink } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import ExportOSMockup from "@/components/products/ExportOSMockup";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Export OS — AI-powered global export intelligence",
  description:
    "Export OS is an AI-powered global export intelligence platform. Upload your product catalogue using Excel and research international demand, competitors, HS codes, FTAs, customs duties, importers and distributors — then run personalised importer outreach.",
  alternates: { canonical: "/products/export-os" },
  openGraph: {
    title: "Export OS — Discover where your products can sell",
    description:
      "Upload your Excel catalogue. Export OS researches demand, importers, duties and regulations across international markets.",
    url: `${SITE.url}/products/export-os`,
  },
};

const STEPS = [
  {
    n: "01",
    title: "Upload your catalogue",
    body: "Drop in your product list as Excel. Export OS reads it and prepares every product for international research.",
  },
  {
    n: "02",
    title: "Research every market",
    body: "Country-wise demand, international competitors, pricing and market positioning — continuous, not one-off.",
  },
  {
    n: "03",
    title: "Understand entry requirements",
    body: "HS codes, import and export regulations, Free Trade Agreements, customs duties and indicative import costs.",
  },
  {
    n: "04",
    title: "Find buyers and reach out",
    body: "Verified and potential importers, international distributors, and personalised importer outreach — with email built in.",
  },
];

const CAPABILITIES = [
  "Product demand across international markets",
  "Country-wise demand opportunities",
  "International competitors",
  "Product pricing and market positioning",
  "Import regulations",
  "Export regulations",
  "HS codes",
  "Free Trade Agreements",
  "Customs duties and indicative import costs",
  "Verified and potential importers",
  "International distributors",
  "Personalised importer outreach",
];

const exportOsJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Export OS",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  publisher: { "@id": `${SITE.url}/#organization` },
  description:
    "AI-powered global export intelligence platform: upload an Excel product catalogue and research international demand, importers, HS codes, FTAs and customs duties.",
  url: `${SITE.url}/products/export-os`,
};

export default function ExportOSPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(exportOsJsonLd) }}
      />

      <PageHero
        eyebrow="Product 01 · Export OS"
        title={
          <>
            Discover where your products can sell — and{" "}
            <span className="serif-accent">what it takes</span> to get there.
          </>
        }
        lede="Export OS is an AI-powered global export intelligence platform. Upload your product catalogue using Excel — it researches demand, competitors, regulations, duties and buyers across international markets."
      />

      {/* Editorial photo band */}
      <div className="relative h-[clamp(260px,36vw,420px)] w-full overflow-hidden">
        <Image
          src="/images/export-logistics.jpg"
          alt="Container terminal at dusk — goods prepared for international markets"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-night/85 via-night/45 to-transparent"
        />
        <div className="absolute inset-0 flex items-end pb-8">
          <div className="shell">
            <p className="max-w-xl font-mono text-[0.6875rem] uppercase leading-relaxed tracking-[0.16em] text-night-text/90">
              Built for manufacturers, exporters and trading companies —
              starting in Coimbatore, serving markets worldwide
            </p>
          </div>
        </div>
      </div>

      {/* How it works */}
      <Section>
        <div className="shell">
          <Reveal>
            <p className="eyebrow mb-5">How Export OS works</p>
            <h2 className="h2 max-w-3xl">
              From an Excel file to a market entry plan.
            </h2>
          </Reveal>

          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <li key={step.n} className="h-full">
                <Reveal delay={i * 80} className="h-full">
                  <article className="card h-full p-6">
                    <span className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-lime-deep">
                      Step {step.n}
                    </span>
                    <h3 className="mt-3 text-[1.15rem] font-medium leading-snug tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[0.925rem] leading-relaxed text-ink-soft">
                      {step.body}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Capabilities */}
      <Section tone="dark" grid>
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <Reveal>
              <div>
                <p className="eyebrow mb-5">What it researches</p>
                <h2 className="text-[clamp(1.8rem,3.6vw,2.8rem)] font-medium leading-tight tracking-[-0.03em]">
                  Every question you currently answer{" "}
                  <span className="text-lime">by hand.</span>
                </h2>
                <p className="mt-5 text-[1rem] leading-relaxed text-night-mute">
                  Export managers spend days researching foreign markets,
                  buyers, duties and regulations for a single opportunity.
                  Export OS does it continuously, across your whole catalogue.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/contact" variant="primary" showArrow>
                    Analyse my catalogue
                  </ButtonLink>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {CAPABILITIES.map((capability) => (
                  <li
                    key={capability}
                    className="flex items-start gap-2.5 border border-night-line bg-white/[0.025] px-4 py-3 text-[0.925rem] leading-snug text-night-text/90 transition-colors hover:border-lime/50"
                  >
                    <Check
                      aria-hidden="true"
                      size={14}
                      strokeWidth={2.5}
                      className="mt-0.5 shrink-0 text-lime"
                    />
                    {capability}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Interface demonstration */}
      <Section>
        <div className="shell">
          <Reveal>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-4">Interface demonstration</p>
                <h2 className="h3">Your catalogue → global opportunities</h2>
              </div>
              <p className="max-w-md text-[0.925rem] leading-relaxed text-ink-mute">
                Illustrative demonstration with sample data. Book a walkthrough
                to see Export OS running on your own product list.
              </p>
            </div>
            <ExportOSMockup />
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-6 max-w-3xl text-[0.9rem] leading-relaxed text-ink-mute">
              Ongoing importer research and email outreach are part of the
              platform where available — capabilities are demonstrated live
              during an assessment rather than described from a brochure.
            </p>
          </Reveal>
        </div>
      </Section>

      <CTABand
        headline={
          <>
            Where could your products sell{" "}
            <span className="serif-accent text-lime">next quarter</span>?
          </>
        }
        support="Send us your catalogue. We'll show you the markets, importers and duties Export OS finds — on a live walkthrough."
      />
    </>
  );
}
