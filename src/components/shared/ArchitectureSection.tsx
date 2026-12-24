import {
  ArrowDown,
  BadgeCheck,
  Bot,
  CheckCircle2,
  Database,
  GitBranch,
  Inbox,
  ScrollText,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

const LAYERS = [
  {
    icon: Inbox,
    label: "Business request",
    body: "A customer, employee or system initiates a task — an enquiry, a report, a document, a decision.",
  },
  {
    icon: GitBranch,
    label: "Orchestration layer",
    body: "The orchestrator breaks the task into steps, assigns them to the right agents and coordinates their outputs.",
  },
  {
    icon: Bot,
    label: "Specialised AI agents",
    body: "Each agent has one responsibility and performs it well — research, validation, sales, finance, documentation and more.",
  },
  {
    icon: Database,
    label: "Business tools and data",
    body: "Agents work only through the tools you permit: your CRM, ERP, inbox, spreadsheets, databases and APIs.",
  },
  {
    icon: ShieldCheck,
    label: "Validation and human approval",
    body: "High-risk actions pause for human approval. Everything else is checked against your business rules automatically.",
  },
  {
    icon: CheckCircle2,
    label: "Completed business action",
    body: "The work is finished, recorded and logged — ready for your team to review at any time.",
  },
];

const PROPERTIES = [
  "Agents have specialised responsibilities",
  "An orchestrator assigns and coordinates tasks",
  "Agents collaborate and exchange structured outputs",
  "Agents access only permitted business tools",
  "Tasks run independently or as coordinated workflows",
  "High-risk operations can require human approval",
  "Every execution is logged and monitored",
];

const PROPERTY_NOTES = [
  "One job, done properly — instead of one chatbot doing everything.",
  "No task is left waiting because nobody knew who owned it.",
  "Agents pass structured results to each other, not free-form chatter.",
  "Permissions are configured per tool, per agent, per workflow.",
  "A single request can run one agent — or a chain of ten.",
  "Money, contracts and outbound actions can require a named human.",
  "An audit trail you can open when something needs explaining.",
];

export default function ArchitectureSection({ className = "" }: { className?: string }) {
  return (
    <Section id="architecture" tone="dark" grid className={className}>
      <div className="shell">
        <SectionHeading
          eyebrow="AI workforce architecture"
          title={
            <>
              One business. Multiple intelligent workers.{" "}
              <span className="text-lime">One coordinated system.</span>
            </>
          }
          lede="Reliability, task completion and measurable value come first. This is the architecture that makes an AI workforce behave like a workforce — coordinated, permissioned and accountable."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          {/* ---------------------------------------------------- the spine */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-[1.55rem] top-6 hidden w-px bg-night-line sm:block"
            >
              <span className="spine-pulse absolute -left-[3.5px] h-2 w-2 rounded-full bg-lime" />
            </div>

            <ol className="space-y-3">
              {LAYERS.map((layer, i) => {
                const Icon = layer.icon;
                return (
                  <Reveal key={layer.label} delay={i * 70}>
                    <li className="relative flex items-stretch gap-4">
                      <span
                        aria-hidden="true"
                        className="relative z-10 mt-1 flex h-12 w-12 shrink-0 items-center justify-center border border-night-line bg-night-raised text-lime"
                      >
                        <Icon size={18} strokeWidth={1.8} />
                      </span>
                      <div className="flex-1 border border-night-line bg-white/[0.025] p-4 transition-colors hover:border-lime/40 sm:p-5">
                        <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-night-mute">
                          {String(i + 1).padStart(2, "0")} · {layer.label}
                        </p>
                        <p className="mt-2 text-[0.95rem] leading-relaxed text-night-text/90">
                          {layer.body}
                        </p>
                      </div>
                      {i < LAYERS.length - 1 && (
                        <ArrowDown
                          aria-hidden="true"
                          size={14}
                          className="absolute -bottom-[0.85rem] left-[1.9rem] z-10 hidden text-night-mute sm:block"
                        />
                      )}
                    </li>
                  </Reveal>
                );
              })}
            </ol>
          </div>

          {/* -------------------------------------------------- properties */}
          <div className="lg:pt-2">
            <Reveal>
              <div className="flex items-center gap-3">
                <ScrollText size={16} className="text-lime" aria-hidden="true" />
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-night-mute">
                  What the architecture demonstrates
                </p>
              </div>

              <ul className="mt-6 space-y-4">
                {PROPERTIES.map((property, i) => (
                  <li
                    key={property}
                    className="border-b border-night-line pb-4 last:border-b-0"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-lime"
                      />
                      <div>
                        <p className="text-[0.95rem] font-medium leading-snug tracking-tight">
                          {property}
                        </p>
                        <p className="mt-1 text-[0.85rem] leading-relaxed text-night-mute">
                          {PROPERTY_NOTES[i]}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-8 border border-night-line bg-white/[0.025] p-5">
                <div className="flex items-center gap-2.5">
                  <Users size={15} className="text-lime" aria-hidden="true" />
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-night-mute">
                    Scale, without the gimmicks
                  </p>
                </div>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-night-text/85">
                  The architecture is designed to support hundreds or thousands
                  of specialised agents where a workflow genuinely demands it.
                  Scale is a design capability — not a claim about how many
                  agents any client runs today. What we optimise for is work
                  completed reliably, and value you can measure.
                </p>
                <p className="mt-4 flex items-center gap-2 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-lime">
                  <BadgeCheck size={13} aria-hidden="true" />
                  Logged · permissioned · human-approved where it matters
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
