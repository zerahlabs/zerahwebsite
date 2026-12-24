import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

export default function FounderTeaser() {
  return (
    <Section id="founder" bare className="pb-24">
      <div className="shell">
        <Reveal>
          <div className="grid items-center gap-8 border-t border-ink pt-12 lg:grid-cols-[auto_1fr_auto] lg:gap-10">
            <div
              aria-hidden="true"
              className="flex h-24 w-24 items-center justify-center bg-ink font-mono text-3xl font-medium tracking-tight text-lime"
            >
              JM
            </div>

            <div>
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink-mute">
                Founder and company story
              </p>
              <p className="mt-3 text-[clamp(1.4rem,2.6vw,1.9rem)] font-medium leading-snug tracking-tight">
                {SITE.founder} — {SITE.founderRole}
              </p>
              <p className="mt-3 max-w-2xl text-[1rem] leading-relaxed text-ink-soft">
                Zerah Labs was built around a simple belief: businesses should
                spend their time making decisions, serving customers and
                growing — not manually coordinating every repetitive task. We
                work at the intersection of AI agents, systems engineering and
                business process transformation.
              </p>
            </div>

            <Link href="/about" className="btn btn-ghost shrink-0">
              Read our story
              <ArrowRight aria-hidden="true" size={16} strokeWidth={2.2} />
            </Link>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
