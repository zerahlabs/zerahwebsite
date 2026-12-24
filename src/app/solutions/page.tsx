import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import CTABand from "@/components/shared/CTABand";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Solutions — AI workforce engineering, automation and intelligence",
  description:
    "What Zerah Labs builds: AI workforce engineering, business process automation, AI sales systems, business research and intelligence, AI integration with existing software, and custom AI applications.",
  alternates: { canonical: "/solutions" },
};

type Solution = {
  letter: string;
  title: string;
  body: string;
  examples: string[];
};

const SOLUTIONS: Solution[] = [
  {
    letter: "A",
    title: "AI workforce engineering",
    body: "We design specialised AI agents that work together to execute business responsibilities. Each agent has a defined job, defined permissions and a defined way of handing work back — so the team behaves like a workforce, not a collection of chatbots.",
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
    body: "We identify repetitive tasks across departments and replace unnecessary manual execution with intelligent workflows — starting where the hours are being lost, not where the technology is most exciting.",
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
    body: "AI-powered systems that help businesses discover and acquire customers — from the first signal of a prospect to the follow-up that keeps the conversation alive.",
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
    body: "AI systems that continuously research and analyse business information — so market movement, competitor action and regulatory change reach your desk as a summary, not as homework.",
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
    body: "Intelligence is only useful where your data lives. We connect AI systems to the software your business already runs — with scoped permissions, monitoring and clean failure handling.",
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
    body: "When off-the-shelf tools do not fit the way your business works, we design and deploy AI-powered products around specific requirements — internal workflow tools, customer-facing applications and everything between.",
    examples: [
      "Internal workflow tools",
      "AI-powered products",
      "Business-specific applications",
      "Agent system design",
    ],
  },
];

const INTEGRATIONS = [
  "Existing ERPs",
  "CRMs",
  "Google Workspace",
  "Microsoft 365",
  "Spreadsheets",
  "Email systems",
  "Databases",
  "APIs",
  "Internal business applications",
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title={
          <>
            AI systems built around how your business{" "}
            <span className="serif-accent">actually works.</span>
          </>
        }
        lede="Six capability areas, one outcome: an AI workforce that takes real work off your team's desk — engineered around your processes, your software and your people."
      />

      <Section bare className="pb-6">
        <div className="shell">
          <div className="divide-y divide-paper-line border-b border-paper-line">
            {SOLUTIONS.map((solution, i) => (
              <Reveal key={solution.letter} delay={40}>
                <article className="grid gap-6 py-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16 lg:py-16">
                  <div>
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-sm text-lime-deep">
                        {solution.letter}
                      </span>
                      <h2 className="text-[clamp(1.6rem,3vw,2.3rem)] font-medium leading-tight tracking-[-0.025em]">
                        {solution.title}
                      </h2>
                    </div>
                    <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-ink-soft">
                      {solution.body}
                    </p>
                    {i === 0 && (
                      <Link
                        href="/how-we-work"
                        className="mt-6 inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-ink underline decoration-lime decoration-2 underline-offset-4 transition-colors hover:text-lime-deep"
                      >
                        How we deploy it — forward deployed engineering
                        <ArrowRight aria-hidden="true" size={15} />
                      </Link>
                    )}
                  </div>

                  <div>
                    <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-mute">
                      What this looks like
                    </p>
                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {solution.examples.map((example) => (
                        <li
                          key={example}
                          className="flex items-start gap-2.5 border border-paper-line bg-white/50 px-3.5 py-2.5 text-[0.9rem] leading-snug text-ink-soft transition-colors hover:border-ink"
                        >
                          <Check
                            aria-hidden="true"
                            size={14}
                            className="mt-0.5 shrink-0 text-lime-deep"
                            strokeWidth={2.5}
                          />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Integrations strip */}
      <Section className="pt-10">
        <div className="shell">
          <Reveal>
            <div className="border border-paper-line bg-paper-deep/50 p-7 md:p-9">
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink-mute">
                AI integration & infrastructure
              </p>
              <h2 className="mt-3 max-w-2xl text-[clamp(1.4rem,2.6vw,2rem)] font-medium tracking-tight">
                Works with the software you already run — no rip-and-replace.
              </h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {INTEGRATIONS.map((integration) => (
                  <li key={integration} className="chip">
                    {integration}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <CTABand
        headline={
          <>
            Which of these costs your team the{" "}
            <span className="serif-accent text-lime">most hours</span>?
          </>
        }
        support="Show us your operations and we'll map where an AI workforce creates value first — before any commitment."
      />
    </>
  );
}
