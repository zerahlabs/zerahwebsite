import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Section";

const STAGES = [
  {
    n: "01",
    name: "Discover",
    body: "Understand operations and identify the first valuable AI opportunity.",
  },
  {
    n: "02",
    name: "Deploy",
    body: "Build, test and integrate the first AI workflow into daily operations.",
  },
  {
    n: "03",
    name: "Scale",
    body: "Expand the AI workforce into additional processes and departments.",
  },
];

export default function EngagementSection() {
  return (
    <Section id="engagement" className="border-t border-paper-line bg-paper-deep/40">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <SectionHeading
            eyebrow="Engagement model"
            title="Start with one workflow. Expand across the business."
          />
          <Reveal delay={80}>
            <p className="lede lg:pb-2">
              You do not transform a company in a single project. You prove one
              workflow, measure it, then expand — with the same engineering team
              throughout.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {STAGES.map((stage, i) => (
            <Reveal key={stage.n} delay={i * 90}>
              <article className="card relative h-full p-7">
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink-mute">
                  Stage {stage.n}
                </span>
                <h3 className="mt-3 text-[1.5rem] font-medium uppercase tracking-tight">
                  {stage.name}
                </h3>
                <p className="mt-3 text-[0.975rem] leading-relaxed text-ink-soft">
                  {stage.body}
                </p>
                {i < STAGES.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    size={18}
                    className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-ink-mute md:block"
                  />
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140}>
          <div className="mt-10 flex flex-col items-start gap-5 border border-ink bg-paper p-7 md:flex-row md:items-center md:justify-between md:p-9">
            <div>
              <h3 className="text-[1.3rem] font-medium tracking-tight">
                Book an AI Business Assessment
              </h3>
              <p className="mt-2 max-w-xl text-[0.975rem] leading-relaxed text-ink-soft">
                We assess your operations and identify where AI creates real
                value. Scope, effort and pricing are discussed around your
                business requirements — no fixed packages, no fabricated
                timelines.
              </p>
            </div>
            <ButtonLink href="/contact" variant="primary" showArrow className="shrink-0">
              Book an assessment
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
