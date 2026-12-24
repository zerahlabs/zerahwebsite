import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import CTABand from "@/components/shared/CTABand";
import { Section, ButtonLink } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import MAYAMockup from "@/components/products/MAYAMockup";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "MAYA — AI-powered business development workforce",
  description:
    "MAYA is an AI-powered business development workforce: prospect discovery, company research, lead qualification, personalised email outreach, follow-up coordination, inbound email classification and sales workflow automation.",
  alternates: { canonical: "/products/maya" },
  openGraph: {
    title: "MAYA — Let AI research, qualify and engage customers",
    description:
      "An AI-powered business development workforce that discovers prospects, researches companies, qualifies leads and runs personalised outreach.",
    url: `${SITE.url}/products/maya`,
  },
};

const WORKFLOW = [
  {
    n: "01",
    title: "Discover",
    body: "MAYA finds companies that match your ideal customer profile — across markets, directories and signals.",
  },
  {
    n: "02",
    title: "Research",
    body: "Each prospect is researched: who they are, what they buy, who to speak to and why now.",
  },
  {
    n: "03",
    title: "Qualify",
    body: "Leads are scored against your criteria, so your team only sees prospects worth a conversation.",
  },
  {
    n: "04",
    title: "Engage",
    body: "Personalised emails are drafted with the research built in — reviewed and approved by your team.",
  },
  {
    n: "05",
    title: "Follow up",
    body: "Sequences, reminders and reply handling keep every conversation moving without manual tracking.",
  },
  {
    n: "06",
    title: "Triage inbound",
    body: "Incoming mail is classified — hot leads, questions, noise — and routed to the right place.",
  },
];

const CAPABILITIES = [
  "Prospect discovery",
  "Company research",
  "Lead qualification",
  "Personalised email outreach",
  "Follow-up coordination",
  "Inbound email classification",
  "Sales workflow automation",
];

const mayaJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "MAYA",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  publisher: { "@id": `${SITE.url}/#organization` },
  description:
    "AI-powered business development workforce: prospect discovery, company research, lead qualification, personalised outreach, follow-up coordination and inbound email classification.",
  url: `${SITE.url}/products/maya`,
};

export default function MayaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mayaJsonLd) }}
      />

      <PageHero
        eyebrow="Product 02 · MAYA"
        title={
          <>
            Let AI research, qualify and{" "}
            <span className="serif-accent">engage</span> potential customers.
          </>
        }
        lede="MAYA is an AI-powered business development workforce. It discovers prospects, researches companies, qualifies leads and runs personalised outreach — while your team focuses on the conversations that close."
      />

      {/* Workflow */}
      <Section bare className="pb-4">
        <div className="shell">
          <Reveal>
            <p className="eyebrow mb-5">The MAYA workflow</p>
            <h2 className="h2 max-w-3xl">
              A business development team that never stops researching.
            </h2>
          </Reveal>

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WORKFLOW.map((step, i) => (
              <li key={step.n} className="h-full">
                <Reveal delay={(i % 3) * 70} className="h-full">
                  <article className="card h-full p-6">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-lime-deep">
                        {step.n}
                      </span>
                      <span aria-hidden="true" className="h-px flex-1 bg-paper-line" />
                    </div>
                    <h3 className="mt-4 text-[1.25rem] font-medium tracking-tight">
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

      {/* Capabilities + interface */}
      <Section className="pt-10">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
            <Reveal>
              <div>
                <p className="eyebrow mb-5">Capabilities</p>
                <ul className="space-y-3">
                  {CAPABILITIES.map((capability) => (
                    <li
                      key={capability}
                      className="flex items-start gap-3 border-b border-paper-line pb-3 text-[1rem] font-medium tracking-tight"
                    >
                      <Check
                        aria-hidden="true"
                        size={15}
                        strokeWidth={2.5}
                        className="mt-1 shrink-0 text-lime-deep"
                      />
                      {capability}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[0.925rem] leading-relaxed text-ink-soft">
                  Every outreach action can require human approval before it
                  leaves the building — MAYA works inside your permissions,
                  with a full activity log.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/contact" variant="primary" showArrow>
                    See MAYA in action
                  </ButtonLink>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div>
                <div className="mb-4 flex items-center justify-between gap-4">
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-mute">
                    Interface demonstration
                  </p>
                  <p className="text-[0.8rem] text-ink-mute">Sample data</p>
                </div>
                <MAYAMockup />
                <p className="mt-4 text-[0.875rem] leading-relaxed text-ink-mute">
                  Illustrative demonstration with sample data — not a screenshot
                  of a client deployment. Book a walkthrough to see MAYA
                  working against your own ideal customer profile.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Approvals principle */}
      <Section tone="dark" grid>
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <Reveal>
              <div>
                <p className="eyebrow mb-5">Human control</p>
                <h2 className="text-[clamp(1.8rem,3.6vw,2.8rem)] font-medium leading-tight tracking-[-0.03em]">
                  AI does the research.{" "}
                  <span className="text-lime">Your team does the talking.</span>
                </h2>
                <p className="mt-5 text-[1rem] leading-relaxed text-night-mute">
                  MAYA prepares prospects, drafts and classifies — but the
                  relationships stay yours. Approvals, sending rules and inbox
                  access are configured around how your sales process actually
                  works.
                </p>
                <LinkishNote />
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="border border-night-line bg-white/[0.025] p-6">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-night-mute">
                  A day with MAYA
                </p>
                <ul className="mt-5 space-y-4">
                  {[
                    "Morning: 42 new prospects researched and scored",
                    "Midday: 12 personalised drafts waiting for approval",
                    "Afternoon: replies classified — 3 hot, 9 nurture, rest filed",
                    "Always: follow-ups queued without anyone remembering to",
                  ].map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 border-b border-night-line pb-4 text-[0.95rem] leading-snug text-night-text/90 last:border-b-0 last:pb-0"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-lime"
                      />
                      {line}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-night-mute">
                  Illustrative day — volumes depend on your workflow
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <CTABand
        headline={
          <>
            What would your pipeline look like with{" "}
            <span className="serif-accent text-lime">MAYA</span> running it?
          </>
        }
        support="Show us your ideal customer profile. We'll demonstrate MAYA researching, qualifying and drafting against it — live."
      />
    </>
  );
}

function LinkishNote() {
  return (
    <p className="mt-8 flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-lime">
      <ArrowRight aria-hidden="true" size={14} />
      Defined permissions · approval gates · full activity log
    </p>
  );
}
