import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

type Capability = {
  letter: string;
  title: string;
  description: string;
  examples: string[];
};

const CAPABILITIES: Capability[] = [
  {
    letter: "A",
    title: "AI workforce engineering",
    description:
      "We design specialised AI agents that work together to execute business responsibilities — not a generic chatbot, but a team of digital workers with defined jobs.",
    examples: [
      "Research and intelligence agents",
      "Sales agents",
      "Lead generation agents",
      "Document processing agents",
      "Finance and reporting agents",
      "Operations agents",
      "Customer support agents",
      "Validation and quality-control agents",
    ],
  },
  {
    letter: "B",
    title: "Business process automation",
    description:
      "We identify repetitive tasks across departments and replace unnecessary manual execution with intelligent workflows.",
    examples: [
      "Invoice processing",
      "Data extraction",
      "Spreadsheet automation",
      "Document verification",
      "Order processing",
      "Internal reporting",
      "Task coordination",
      "Approval workflows",
    ],
  },
  {
    letter: "C",
    title: "AI sales & business development",
    description:
      "AI-powered systems that help businesses discover and acquire customers.",
    examples: [
      "Lead discovery",
      "Prospect research",
      "Lead qualification",
      "Personalised email generation",
      "Outreach orchestration",
      "Follow-up automation",
      "Inbox classification",
      "Sales intelligence",
    ],
  },
  {
    letter: "D",
    title: "Business research & intelligence",
    description:
      "AI systems that continuously research and analyse business information.",
    examples: [
      "Competitor intelligence",
      "Market research",
      "Product-demand analysis",
      "SEO audits",
      "AEO and GEO audits",
      "International importer research",
      "Country-specific trade regulations",
      "Business opportunity discovery",
    ],
  },
  {
    letter: "E",
    title: "AI integration & infrastructure",
    description:
      "Connect intelligence to the software your business already runs on.",
    examples: [
      "Existing ERPs",
      "CRMs",
      "Google Workspace",
      "Microsoft 365",
      "Spreadsheets",
      "Email systems",
      "Databases",
      "APIs",
      "Internal business applications",
    ],
  },
  {
    letter: "F",
    title: "Custom AI applications",
    description:
      "When off-the-shelf tools do not fit, we design and deploy AI-powered products around specific business requirements.",
    examples: [
      "Internal workflow tools",
      "AI-powered products",
      "Business-specific applications",
    ],
  },
];

export default function CapabilitiesSection() {
  const [featured, ...rest] = CAPABILITIES;

  return (
    <Section id="what-we-build">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <SectionHeading
            eyebrow="What we build"
            title="Capabilities organised around business outcomes."
          />
          <Reveal delay={80}>
            <p className="lede lg:pb-2">
              Not a menu of IT services. Every engagement starts from the work
              your business needs done, then engineers the agents, workflows and
              integrations that do it reliably.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {/* Featured — AI workforce engineering */}
          <Reveal className="lg:col-span-2">
            <article className="card night flex h-full flex-col border-night-line bg-night p-7 hover:border-lime/50 md:p-9">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-sm text-lime">
                  {featured.letter}
                </span>
                <h3 className="h3 text-night-text">{featured.title}</h3>
              </div>
              <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-night-mute">
                {featured.description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {featured.examples.map((example) => (
                  <li key={example} className="chip">
                    {example}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {rest.map((capability, i) => (
            <Reveal key={capability.letter} delay={(i % 3) * 70}>
              <article className="card flex h-full flex-col p-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-ink-mute">
                    {capability.letter}
                  </span>
                  <h3 className="text-[1.15rem] font-medium leading-snug tracking-tight">
                    {capability.title}
                  </h3>
                </div>
                <p className="mt-3 text-[0.925rem] leading-relaxed text-ink-soft">
                  {capability.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {capability.examples.map((example) => (
                    <li key={example} className="chip">
                      {example}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}

          {/* CTA cell */}
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col items-start justify-center border border-dashed border-line-strong bg-paper-deep/60 p-7 md:flex-row md:items-center md:justify-between md:gap-6 md:p-9">
              <div>
                <h3 className="text-[1.25rem] font-medium tracking-tight">
                  Not sure which workflow to start with?
                </h3>
                <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-ink-soft">
                  We assess your operations and identify the first workflow
                  worth automating — before any code is written.
                </p>
              </div>
              <Link
                href="/contact"
                className="btn btn-dark mt-5 shrink-0 md:mt-0"
              >
                Book an assessment
                <ArrowRight aria-hidden="true" size={16} strokeWidth={2.2} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
