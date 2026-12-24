import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

type Step = {
  n: string;
  title: string;
  body: string;
  outcome: string;
};

const STEPS: Step[] = [
  {
    n: "01",
    title: "Discover",
    body: "We visit your workplace and understand how the business operates. We speak with owners, managers and employees, and learn the existing processes, bottlenecks and software.",
    outcome: "An honest picture of how work actually happens",
  },
  {
    n: "02",
    title: "Map",
    body: "We map the workflow from start to finish — identifying repetitive activities, unnecessary handoffs, duplicated information and delays.",
    outcome: "A workflow map with the time-sinks marked",
  },
  {
    n: "03",
    title: "Identify",
    body: "We identify where AI can make the biggest difference. Every process is evaluated for feasibility, cost, risk and measurable business value.",
    outcome: "Ranked opportunities, sized by real value",
  },
  {
    n: "04",
    title: "Engineer",
    body: "We build specialised agents, orchestration systems, APIs, databases and integrations — selecting the right architecture for each workflow.",
    outcome: "Working systems, built for your environment",
  },
  {
    n: "05",
    title: "Deploy",
    body: "We connect the AI systems to your existing operations. We test them with real business data, define permissions and configure human approvals.",
    outcome: "A live workflow with approvals in place",
  },
  {
    n: "06",
    title: "Improve",
    body: "We measure actual results, monitor performance and continuously improve the deployed systems as your business changes.",
    outcome: "Measured results and continuous improvement",
  },
];

type ProcessSectionProps = {
  detailed?: boolean;
  className?: string;
};

export default function ProcessSection({
  detailed = false,
  className = "",
}: ProcessSectionProps) {
  return (
    <Section id="approach" className={className}>
      <div className="shell">
        <SectionHeading
          eyebrow="Forward deployed engineering"
          title="We don't ask you to adapt to AI. We adapt AI to your business."
          lede={
            <>
              Forward Deployed Engineering means an engineer from Zerah Labs
              works from inside your operation — on site, with your people — to
              understand the work before designing a single system.
            </>
          }
        />

        <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.n} className="h-full">
              <Reveal delay={(i % 3) * 80} className="h-full">
                <article className="card flex h-full flex-col p-6 md:p-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink-mute">
                      Step {step.n}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-paper-line"
                    />
                  </div>
                  <h3 className="mt-4 text-[1.4rem] font-medium uppercase tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">
                    {step.body}
                  </p>
                  {detailed && (
                    <p className="mt-5 border-t border-paper-line pt-4 font-mono text-[0.6875rem] uppercase leading-relaxed tracking-[0.1em] text-lime-deep">
                      Outcome · {step.outcome}
                    </p>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={120}>
          <figure className="mt-16 max-w-4xl border-t border-ink pt-8">
            <blockquote className="text-[clamp(1.35rem,2.8vw,2.05rem)] font-medium leading-snug tracking-tight">
              “Our objective is not to build the maximum number of agents. Our
              objective is to{" "}
              <span className="serif-accent">automate the maximum amount of useful work</span>{" "}
              reliably.”
            </blockquote>
            <figcaption className="mt-4 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-mute">
              How Zerah Labs measures engineering success
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </Section>
  );
}
