import { Check } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

const DIFFERENCES = [
  "We understand operations before writing software.",
  "We work directly with the people doing the work.",
  "We develop solutions around existing systems.",
  "We build specialised AI agents rather than generic chatbots.",
  "We focus on production deployment, not prototypes.",
  "We measure actual business improvements.",
  "We stay involved during adoption and improvement.",
];

export default function WhySection() {
  return (
    <Section id="why">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Why Zerah Labs"
              title="We don't just advise businesses about AI. We build and deploy it."
            />
            <Reveal delay={100}>
              <figure className="mt-10 border-l-2 border-lime pl-6">
                <blockquote className="text-[clamp(1.25rem,2.4vw,1.7rem)] font-medium leading-snug tracking-tight">
                  “Your business already has the knowledge, people and
                  processes.{" "}
                  <span className="serif-accent">
                    We help you give them an intelligent AI workforce.
                  </span>
                  ”
                </blockquote>
              </figure>
            </Reveal>
          </div>

          <Reveal delay={60}>
            <ul className="border-t border-ink">
              {DIFFERENCES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 border-b border-paper-line py-4"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime text-ink"
                  >
                    <Check size={13} strokeWidth={2.8} />
                  </span>
                  <span className="text-[1.02rem] font-medium leading-snug tracking-tight">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
