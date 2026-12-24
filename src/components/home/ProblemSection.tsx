import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

const SCENARIOS = [
  {
    label: "Sales",
    text: "Employees spend hours searching for prospects, researching companies and preparing individual emails.",
  },
  {
    label: "Operations",
    text: "Employees manually transfer information between spreadsheets, documents and software.",
  },
  {
    label: "Finance",
    text: "Teams process invoices, reconcile records and prepare repetitive reports.",
  },
  {
    label: "Exports",
    text: "Export managers manually research foreign markets, buyers, import duties, country regulations and competitors.",
  },
  {
    label: "Customer operations",
    text: "Enquiries remain unanswered, follow-ups get missed and information becomes scattered.",
  },
  {
    label: "Management",
    text: "Owners depend on employees to collect information, prepare reports and coordinate everyday activities.",
  },
];

export default function ProblemSection() {
  return (
    <Section id="problem" className="border-t border-paper-line">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <SectionHeading
            eyebrow="The hidden cost"
            title="Your employees have better things to do."
          />
          <Reveal delay={80}>
            <p className="lede lg:pb-2">
              Underneath every growing company is a layer of work nobody applied
              for — searching, copying, chasing, re-checking. It rarely appears
              on a job description, but it quietly consumes the working hours
              your best people have.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SCENARIOS.map((scenario, i) => (
            <Reveal key={scenario.label} delay={i * 60}>
              <article className="card flex h-full flex-col p-6">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink-mute">
                  {scenario.label}
                </p>
                <div
                  aria-hidden="true"
                  className="my-4 h-px w-10 bg-lime shadow-[inset_0_0_0_1px_rgba(0,0,0,0.15)]"
                />
                <p className="text-[0.975rem] leading-relaxed text-ink-soft">
                  {scenario.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Full-bleed editorial band with the closing statement */}
      <Reveal className="mt-16 md:mt-20">
        <div className="relative h-[clamp(300px,42vw,460px)] w-full overflow-hidden">
          <Image
            src="/images/factory-operations.jpg"
            alt="A manufacturing team coordinating production paperwork on the shop floor"
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority={false}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-night via-night/80 to-night/40"
          />
          <div className="absolute inset-0 flex items-center">
            <div className="shell">
              <Reveal>
                <p className="max-w-2xl text-[clamp(1.45rem,3vw,2.35rem)] font-medium leading-snug tracking-tight text-night-text">
                  Your company may be spending{" "}
                  <span className="text-lime">hundreds of working hours</span>{" "}
                  on tasks that can be performed or assisted by AI.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
