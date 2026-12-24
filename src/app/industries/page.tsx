import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import CTABand from "@/components/shared/CTABand";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Industries — AI solutions for manufacturers, exporters and MSMEs",
  description:
    "Practical AI workflows for manufacturing, exporters, distribution, real estate, retail and professional services — production coordination, global demand research, order processing, lead qualification and document automation.",
  alternates: { canonical: "/industries" },
};

const INDUSTRIES = [
  {
    name: "Manufacturing",
    problem:
      "Production runs on coordination — between the floor, the store, quality and purchase. When one department waits on another, the whole line feels it.",
    workflows: [
      "Production coordination",
      "Quality documentation",
      "Inventory workflows",
      "Procurement",
    ],
    ai: "Agents that chase status updates between departments, prepare quality documentation from shop-floor data, flag stock shortfalls before they stop production, and assemble purchase requests from your reorder rules.",
  },
  {
    name: "Exporters",
    problem:
      "Every new market demands research — demand, buyers, duties, regulations — that no export manager can do continuously across a full catalogue.",
    workflows: [
      "Global demand research",
      "Importer discovery",
      "Export documentation",
      "Buyer communication",
    ],
    ai: "Continuous market and importer research, documentation drafted from order data, duty and regulation checks per destination, and buyer correspondence tracked to completion. See Export OS.",
  },
  {
    name: "Distribution",
    problem:
      "Order volume grows, but the paperwork behind it stays manual — entries, confirmations, reconciliations and dealer queries all compete for the same hours.",
    workflows: [
      "Order processing",
      "Sales coordination",
      "Dealer enquiries",
      "Reconciliation",
    ],
    ai: "Orders captured from email or WhatsApp and entered automatically, dealer enquiries answered with stock and pricing, and daily reconciliation between purchase orders, invoices and payments prepared for review.",
  },
  {
    name: "Real estate",
    problem:
      "Leads arrive constantly from portals, listings and referrals — most are researched, qualified and followed up by hand, if at all.",
    workflows: [
      "Lead research",
      "Qualification",
      "Enquiry follow-up",
      "Customer coordination",
    ],
    ai: "Lead enrichment from public sources, qualification against budget, location and timeline, immediate follow-up on every new enquiry, and site-visit scheduling coordinated with your agents.",
  },
  {
    name: "Retail",
    problem:
      "Customer questions, store reporting and inventory routines consume hours every week — hours that never reach the customer.",
    workflows: [
      "Customer support",
      "Reporting",
      "Inventory",
      "Operational workflows",
    ],
    ai: "Customer enquiries answered across channels with human escalation for exceptions, daily sales and inventory reports assembled automatically, reorder triggers monitored, and repetitive store routines handled end to end.",
  },
  {
    name: "Professional services",
    problem:
      "Expert time is spent on documents, research and scheduling — not on the clients who pay for it.",
    workflows: [
      "Document processing",
      "Research",
      "Scheduling",
      "Internal knowledge",
    ],
    ai: "Documents drafted from templates and matter data, research prepared before every client meeting, scheduling coordinated automatically, and internal knowledge made searchable across your own files.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={
          <>
            Practical AI, shaped around{" "}
            <span className="serif-accent">your industry.</span>
          </>
        }
        lede="We don't claim one solution fits every business. These are the workflows we typically find first in each industry — then we engineer around how your version of the work actually happens."
      />

      <Section bare>
        <div className="shell">
          <div className="divide-y divide-paper-line border-b border-paper-line">
            {INDUSTRIES.map((industry, i) => (
              <Reveal key={industry.name} delay={40}>
                <article className="grid gap-8 py-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-16">
                  <div>
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[0.6875rem] text-lime-deep">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-[clamp(1.6rem,3vw,2.3rem)] font-medium leading-tight tracking-[-0.025em]">
                        {industry.name}
                      </h2>
                    </div>
                    <p className="mt-5 max-w-lg text-[1rem] leading-relaxed text-ink-soft">
                      {industry.problem}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-mute">
                      Typical workflows we find first
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {industry.workflows.map((workflow) => (
                        <li key={workflow} className="chip">
                          {workflow}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-6 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-mute">
                      How AI helps
                    </p>
                    <p className="mt-3 flex items-start gap-2.5 text-[0.975rem] leading-relaxed text-ink-soft">
                      <Check
                        aria-hidden="true"
                        size={15}
                        strokeWidth={2.5}
                        className="mt-1 shrink-0 text-lime-deep"
                      />
                      {industry.ai}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 flex flex-col gap-4 border border-paper-line bg-paper-deep/50 p-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl text-[1rem] leading-relaxed text-ink-soft">
                Don't see your industry? The assessment is the same: we map the
                work, find the repetitive layer and engineer around it.
              </p>
              <Link href="/contact" className="btn btn-dark shrink-0">
                Book an assessment
                <ArrowRight aria-hidden="true" size={16} strokeWidth={2.2} />
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      <CTABand
        headline={
          <>
            Which workflows eat{" "}
            <span className="serif-accent text-lime">your week</span>?
          </>
        }
        support="Tell us your industry and your bottlenecks. We'll show you which ones an AI workforce can take over first."
      />
    </>
  );
}
