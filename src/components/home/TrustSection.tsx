import {
  ArrowUpRight,
  Eye,
  KeyRound,
  MousePointerClick,
  RefreshCcw,
  ShieldCheck,
  Siren,
  UserCheck,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

const PRINCIPLES = [
  {
    icon: KeyRound,
    title: "Defined agent permissions",
    body: "Each agent can only reach the data and tools its job requires — nothing more.",
  },
  {
    icon: UserCheck,
    title: "Human approval for sensitive actions",
    body: "Sending, paying, publishing or deleting can wait for a named human to say yes.",
  },
  {
    icon: MousePointerClick,
    title: "Role-based access",
    body: "Your team sees and controls what their role allows. The AI workforce inherits the same rules.",
  },
  {
    icon: ShieldCheck,
    title: "Business data protection",
    body: "Your data stays within the boundaries agreed for your business and is handled on a need-to-know basis.",
  },
  {
    icon: Eye,
    title: "Activity monitoring",
    body: "Every action an agent takes is logged, so you can always see what happened and why.",
  },
  {
    icon: RefreshCcw,
    title: "Error handling",
    body: "Failures are caught, retried and escalated — never silently ignored.",
  },
  {
    icon: Siren,
    title: "Human escalation",
    body: "When an agent is unsure, the task routes to a person with the full context attached.",
  },
  {
    icon: ArrowUpRight,
    title: "Controlled integrations",
    body: "Connections to your systems are scoped, reviewed and can be switched off at any time.",
  },
];

export default function TrustSection() {
  return (
    <Section id="trust" tone="dark" grid>
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <SectionHeading
            eyebrow="Trust and control"
            title={
              <>
                Intelligent systems.{" "}
                <span className="text-lime">Human control.</span>
              </>
            }
          />
          <Reveal delay={80}>
            <p className="lede text-night-mute lg:pb-2">
              Business owners must trust a system before connecting it to real
              operations. Every AI workforce we deploy operates inside the
              permissions and policies your business defines.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((principle, i) => {
            const Icon = principle.icon;
            return (
              <Reveal key={principle.title} delay={(i % 4) * 60}>
                <article className="card h-full p-5">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center border border-night-line bg-white/[0.03] text-lime"
                  >
                    <Icon size={17} strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-4 text-[1rem] font-medium leading-snug tracking-tight">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-night-mute">
                    {principle.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <p className="mt-10 max-w-3xl border-t border-night-line pt-6 font-mono text-[0.6875rem] uppercase leading-relaxed tracking-[0.14em] text-night-mute">
            No invented certifications or audit badges — trust is engineered
            permission by permission, approval by approval, log by log.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
