import Link from "next/link";
import { ArrowRight, MonitorPlay, ScrollText } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

const EXPORT_FLOW = [
  "Upload Excel catalogue",
  "Research global demand",
  "Shortlist importers",
  "Draft outreach",
];

const MAYA_FLOW = [
  "Discover prospects",
  "Research companies",
  "Qualify & score",
  "Personalised outreach",
  "Follow-up & inbox triage",
];

const CASE_TEMPLATE = [
  "Business problem",
  "Previous manual workflow",
  "What Zerah Labs built",
  "How the new workflow operates",
  "Time or cost saved",
  "Measurement period",
];

export default function ProofSection() {
  return (
    <Section id="proof" className="border-t border-paper-line">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <SectionHeading
            eyebrow="Proof of work"
            title="Built around real business problems."
          />
          <Reveal delay={80}>
            <p className="lede lg:pb-2">
              We show working systems, not stock screenshots. Today that means
              live product demonstrations — client case studies follow as
              deployments complete, published only with permission and genuine
              evidence.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {/* Export OS workflow */}
          <Reveal className="lg:col-span-1">
            <article className="card flex h-full flex-col p-6">
              <div className="flex items-center gap-2.5">
                <MonitorPlay size={16} className="text-lime-deep" aria-hidden="true" />
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-mute">
                  Export OS workflow
                </p>
              </div>
              <ol className="mt-5 flex-1 space-y-3">
                {EXPORT_FLOW.map((step, i) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-ink bg-paper font-mono text-[10px]">
                      {i + 1}
                    </span>
                    <span className="text-[0.95rem] font-medium tracking-tight">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
              <Link
                href="/products/export-os"
                className="mt-6 inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-lime-deep underline decoration-lime/60 underline-offset-4 transition-colors hover:text-ink"
              >
                Open product page
                <ArrowRight aria-hidden="true" size={15} />
              </Link>
            </article>
          </Reveal>

          {/* MAYA workflow */}
          <Reveal delay={70}>
            <article className="card flex h-full flex-col p-6">
              <div className="flex items-center gap-2.5">
                <MonitorPlay size={16} className="text-lime-deep" aria-hidden="true" />
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-mute">
                  MAYA workflow
                </p>
              </div>
              <ol className="mt-5 flex-1 space-y-3">
                {MAYA_FLOW.map((step, i) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-ink bg-paper font-mono text-[10px]">
                      {i + 1}
                    </span>
                    <span className="text-[0.95rem] font-medium tracking-tight">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
              <Link
                href="/products/maya"
                className="mt-6 inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-lime-deep underline decoration-lime/60 underline-offset-4 transition-colors hover:text-ink"
              >
                Open product page
                <ArrowRight aria-hidden="true" size={15} />
              </Link>
            </article>
          </Reveal>

          {/* Case study structure */}
          <Reveal delay={140}>
            <article className="card night flex h-full flex-col border-night-line bg-night p-6 hover:border-lime/50">
              <div className="flex items-center gap-2.5">
                <ScrollText size={16} className="text-lime" aria-hidden="true" />
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-night-mute">
                  How we document results
                </p>
              </div>
              <p className="mt-4 text-[0.9rem] leading-relaxed text-night-mute">
                Every future case study follows the same structure — so results
                can be checked, not just claimed:
              </p>
              <ul className="mt-4 flex-1 space-y-2.5">
                {CASE_TEMPLATE.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 border-b border-night-line pb-2.5 text-[0.925rem] text-night-text/90 last:border-b-0"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 bg-lime"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-col gap-4 border border-paper-line bg-paper-deep/50 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[1rem] leading-relaxed text-ink-soft">
              No invented logos, testimonials or deployment numbers. Until
              evidence is publishable, we demonstrate the systems live — on real
              workflows, with you watching.
            </p>
            <Link href="/contact" className="btn btn-dark shrink-0">
              Request a live walkthrough
              <ArrowRight aria-hidden="true" size={16} strokeWidth={2.2} />
            </Link>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
