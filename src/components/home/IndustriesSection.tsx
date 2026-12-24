import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

const INDUSTRIES = [
  {
    name: "Manufacturing",
    problem:
      "Production runs on coordination — between the floor, the store, quality and purchase.",
    workflows: [
      "Production coordination",
      "Quality documentation",
      "Inventory workflows",
      "Procurement support",
    ],
  },
  {
    name: "Exporters",
    problem:
      "New markets demand research most teams cannot do continuously.",
    workflows: [
      "Global demand research",
      "Importer discovery",
      "Export documentation",
      "Buyer communication",
    ],
  },
  {
    name: "Distribution",
    problem:
      "Order volume grows, but the paperwork behind it stays manual.",
    workflows: [
      "Order processing",
      "Sales coordination",
      "Dealer enquiries",
      "Reconciliation",
    ],
  },
  {
    name: "Real estate",
    problem:
      "Leads arrive constantly; most are researched and followed up by hand.",
    workflows: [
      "Lead research",
      "Qualification",
      "Enquiry follow-up",
      "Customer coordination",
    ],
  },
  {
    name: "Retail",
    problem:
      "Customer questions and store reporting consume hours every week.",
    workflows: [
      "Customer support",
      "Reporting",
      "Inventory workflows",
      "Operational routines",
    ],
  },
  {
    name: "Professional services",
    problem:
      "Expert time is spent on documents and scheduling, not on clients.",
    workflows: [
      "Document processing",
      "Research",
      "Scheduling",
      "Internal knowledge management",
    ],
  },
];

export default function IndustriesSection() {
  return (
    <Section id="industries" className="border-t border-paper-line">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <SectionHeading
            eyebrow="Industries"
            title="Practical AI, shaped around your industry."
          />
          <Reveal delay={80}>
            <p className="lede lg:pb-2">
              No two businesses run the same way. These are the workflows we
              typically find first in each industry — then we engineer around
              how your version of the work actually happens.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, i) => (
            <Reveal key={industry.name} delay={(i % 3) * 70}>
              <article className="card flex h-full flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[1.15rem] font-medium tracking-tight">
                    {industry.name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[0.6875rem] text-ink-mute"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-3 flex-1 text-[0.925rem] leading-relaxed text-ink-soft">
                  {industry.problem}
                </p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {industry.workflows.map((workflow) => (
                    <li key={workflow} className="chip">
                      {workflow}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-paper-line bg-paper-deep/50 p-6">
            <p className="max-w-xl text-[1rem] leading-relaxed text-ink-soft">
              Looking for your industry? We assess every business the same way —
              by the work that needs doing.
            </p>
            <Link href="/industries" className="btn btn-ghost shrink-0">
              See all industries
              <ArrowRight aria-hidden="true" size={16} strokeWidth={2.2} />
            </Link>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
