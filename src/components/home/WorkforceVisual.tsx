"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";

/* ------------------------------------------------------------------ Types */

type Status = "idle" | "working" | "done" | "waiting" | "review";

type Agent = {
  id: string;
  label: string;
  name: string;
  role: string;
};

type Step = {
  n: number;
  title: string;
  detail: string;
  /** agent id acting, or "hub" for the orchestration layer */
  actor: string;
  /** secondary agent flagged during this step */
  flag?: string;
  activeStatus: "working" | "waiting";
  duration: number;
};

/* ------------------------------------------------------------------- Data */

const AGENTS: Agent[] = [
  {
    id: "research",
    label: "Research",
    name: "Research Agent",
    role: "Gathers company, market and product information the task needs — in minutes, not hours.",
  },
  {
    id: "validation",
    label: "Validation",
    name: "Quality Validation Agent",
    role: "Checks facts, formats and business rules before anything is sent or saved.",
  },
  {
    id: "sales",
    label: "Sales",
    name: "Sales Agent",
    role: "Prepares personalised responses, quotes and follow-ups for every prospect.",
  },
  {
    id: "operations",
    label: "Operations",
    name: "Operations Agent",
    role: "Updates records and moves information between your inbox, spreadsheets and systems.",
  },
  {
    id: "finance",
    label: "Finance",
    name: "Finance Agent",
    role: "Processes invoices, reconciles entries and prepares recurring reports.",
  },
  {
    id: "documentation",
    label: "Documents",
    name: "Documentation Agent",
    role: "Drafts, files and organises correspondence, reports and business records.",
  },
  {
    id: "support",
    label: "Support",
    name: "Customer Support Agent",
    role: "Answers routine enquiries and routes anything unusual to the right person.",
  },
  {
    id: "analytics",
    label: "Analytics",
    name: "Analytics Agent",
    role: "Turns operational data into summaries, alerts and decision-ready reports.",
  },
  {
    id: "compliance",
    label: "Compliance",
    name: "Compliance Agent",
    role: "Flags activity that falls outside your policies, regulations or approval limits.",
  },
];

const ORCHESTRATOR: Agent = {
  id: "orchestrator",
  label: "Orchestration",
  name: "Orchestration Layer",
  role: "Assigns every task to the right agent, coordinates their outputs, enforces approvals and keeps an audit trail of each action.",
};

/** Ring positions: 9 agents evenly spaced on an ellipse around the hub. */
const RING = AGENTS.map((agent, i) => {
  const angle = ((-90 + i * 40) * Math.PI) / 180;
  return {
    ...agent,
    x: 50 + 36 * Math.cos(angle),
    y: 50 + 38 * Math.sin(angle),
  };
});

const STEPS: Step[] = [
  {
    n: 1,
    title: "A new business enquiry arrives",
    detail: "A buyer message lands in the shared sales inbox.",
    actor: "hub",
    activeStatus: "working",
    duration: 2400,
  },
  {
    n: 2,
    title: "Research agent collects relevant information",
    detail: "Company profile, product fit and buying signals are gathered.",
    actor: "research",
    activeStatus: "working",
    duration: 2900,
  },
  {
    n: 3,
    title: "Validation agent verifies the details",
    detail: "Contact details, requirements and business rules are checked.",
    actor: "validation",
    activeStatus: "working",
    duration: 2900,
  },
  {
    n: 4,
    title: "Sales agent prepares a personalised response",
    detail: "A tailored reply is drafted with the right offer and context.",
    actor: "sales",
    activeStatus: "working",
    duration: 3000,
  },
  {
    n: 5,
    title: "Manager checks permissions and approvals",
    detail: "Anything above policy limits waits for a human decision.",
    actor: "hub",
    flag: "compliance",
    activeStatus: "waiting",
    duration: 3500,
  },
  {
    n: 6,
    title: "The system updates the relevant business records",
    detail: "CRM, sheets and files are updated — no manual re-entry.",
    actor: "operations",
    activeStatus: "working",
    duration: 2700,
  },
  {
    n: 7,
    title: "Follow-up actions are scheduled",
    detail: "Next steps are queued, assigned and reminded automatically.",
    actor: "sales",
    activeStatus: "working",
    duration: 2800,
  },
];

const COMPLETE_INDEX = STEPS.length; // 7 → all steps finished

const STATUS_META: Record<
  Exclude<Status, "idle">,
  { label: string; dot: string; chip: string }
> = {
  working: {
    label: "Working",
    dot: "bg-lime pulse-dot",
    chip: "border-lime/60 bg-lime/10 text-lime",
  },
  done: {
    label: "Completed",
    dot: "bg-[#8f9793]",
    chip: "border-night-line bg-white/5 text-night-text/85",
  },
  waiting: {
    label: "Waiting for approval",
    dot: "bg-amber",
    chip: "border-amber/60 bg-amber/10 text-amber",
  },
  review: {
    label: "Needs human review",
    dot: "bg-rust-bright",
    chip: "border-rust-bright/60 bg-rust-bright/10 text-rust-bright",
  },
};

/* -------------------------------------------------------------- Sub-pieces */

function StatusChip({ status }: { status: Status }) {
  if (status === "idle") {
    return (
      <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.14em] text-night-mute/60">
        Pending
      </span>
    );
  }
  const meta = STATUS_META[status];
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={meta.label}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        transition={{ duration: 0.18 }}
        className={`shrink-0 whitespace-nowrap rounded-full border px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] ${meta.chip}`}
      >
        {meta.label}
      </motion.span>
    </AnimatePresence>
  );
}

function LegendDot({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-2 w-2 shrink-0 rounded-full ${className}`}
    />
  );
}

/* ------------------------------------------------------------------ Main */

export default function WorkforceVisual() {
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [stepIndex, setStepIndex] = useState(0);
  const [running, setRunning] = useState(true);
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  /* Static final state for reduced-motion users. */
  useEffect(() => {
    if (prefersReduced) {
      setStepIndex(COMPLETE_INDEX);
      setRunning(false);
    }
  }, [prefersReduced]);

  /* Auto-pause when the diagram scrolls out of view. */
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* Step timer — advances the workflow while running and on screen. */
  useEffect(() => {
    if (!running || !visible || prefersReduced) return;
    const delay =
      stepIndex < COMPLETE_INDEX ? STEPS[stepIndex].duration : 2800;
    const timer = setTimeout(() => {
      setStepIndex((i) => (i < COMPLETE_INDEX ? i + 1 : 0));
    }, delay);
    return () => clearTimeout(timer);
  }, [stepIndex, running, visible, prefersReduced]);

  const currentStep = stepIndex < COMPLETE_INDEX ? STEPS[stepIndex] : null;

  const statusOfStep = (i: number): Status => {
    if (i < stepIndex) return "done";
    if (i === stepIndex) return STEPS[i].activeStatus;
    return "idle";
  };

  const statusOfAgent = (id: string): Status => {
    if (currentStep) {
      if (currentStep.actor === id) return currentStep.activeStatus;
      if (currentStep.flag === id) return "review";
    }
    const passed = STEPS.slice(0, Math.min(stepIndex, COMPLETE_INDEX));
    if (passed.some((s) => s.actor === id || s.flag === id)) return "done";
    return "idle";
  };

  const hubStatus: Status = currentStep
    ? currentStep.actor === "hub"
      ? currentStep.activeStatus
      : stepIndex > 0
        ? "done"
        : "idle"
    : "done";

  const completedCount = Math.min(stepIndex, COMPLETE_INDEX);
  const progress = (completedCount / COMPLETE_INDEX) * 100;

  const selectedAgent =
    selected && selected !== ORCHESTRATOR.id
      ? AGENTS.find((a) => a.id === selected) ?? null
      : null;
  const caption = selectedAgent ?? ORCHESTRATOR;

  const toggleSelect = (id: string) =>
    setSelected((s) => (s === id ? null : id));

  const handleReplay = () => {
    if (prefersReduced) {
      setStepIndex((i) => (i < COMPLETE_INDEX ? i + 1 : 0));
      return;
    }
    setStepIndex(0);
    setRunning(true);
  };

  const dotFor = (status: Status) => {
    switch (status) {
      case "working":
        return "bg-lime pulse-dot";
      case "done":
        return "bg-[#8f9793]";
      case "waiting":
        return "bg-amber";
      case "review":
        return "bg-rust-bright";
      default:
        return "bg-[#4a5150]";
    }
  };

  const nodeClass = (status: Status) => {
    switch (status) {
      case "working":
        return "border-lime/70 bg-lime/10 text-night-text node-working";
      case "done":
        return "border-night-line bg-night-raised text-night-text/90";
      case "waiting":
        return "border-amber/60 bg-amber/10 text-amber";
      case "review":
        return "border-rust-bright/60 bg-rust-bright/10 text-rust-bright";
      default:
        return "border-night-line bg-night-raised text-night-mute";
    }
  };

  const lineFor = (status: Status) => {
    switch (status) {
      case "working":
      case "waiting":
      case "review":
        return { stroke: "#c6f24e", className: "flow-line", width: 1.6 };
      case "done":
        return { stroke: "#565f5b", className: "", width: 1 };
      default:
        return { stroke: "#2a2e2c", className: "", width: 1 };
    }
  };

  return (
    <div
      ref={rootRef}
      className="night relative overflow-hidden border border-night-line bg-night text-night-text"
    >
      {/* ---------------------------------------------------- panel header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-night-line px-4 py-4 sm:px-5">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-lime blink"
          />
          <div>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-night-mute">
              AI workforce · interactive demonstration
            </p>
            <p className="mt-0.5 text-[0.95rem] font-medium tracking-tight">
              A new business enquiry, handled end to end
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!prefersReduced && (
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              aria-label={running ? "Pause workflow" : "Play workflow"}
              className="inline-flex items-center gap-1.5 rounded-full border border-night-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-night-mute transition-colors hover:border-lime/60 hover:text-lime"
            >
              {running ? <Pause size={12} /> : <Play size={12} />}
              {running ? "Pause" : "Play"}
            </button>
          )}
          <button
            type="button"
            onClick={handleReplay}
            aria-label={
              prefersReduced ? "Advance to next step" : "Replay workflow"
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-night-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-night-mute transition-colors hover:border-lime/60 hover:text-lime"
          >
            {prefersReduced ? <SkipForward size={12} /> : <RotateCcw size={12} />}
            {prefersReduced ? "Next step" : "Replay"}
          </button>
        </div>
      </div>

      {/* progress */}
      <div className="h-0.5 w-full bg-night-line" aria-hidden="true">
        <div
          className="h-0.5 bg-lime transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="grid gap-6 p-4 sm:p-5 lg:grid-cols-[1.55fr_1fr] lg:gap-8">
        {/* ------------------------------------------------------ diagram */}
        <div className="min-w-0">
          <div className="wf-stage px-1 py-2 sm:px-4">
            {/* SVG connections (sm+ only) */}
            <svg
              className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="wf-halo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#c6f24e" stopOpacity="0.10" />
                  <stop offset="100%" stopColor="#c6f24e" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="50" cy="50" r="22" fill="url(#wf-halo)" />
              {RING.map((agent) => {
                const line = lineFor(statusOfAgent(agent.id));
                return (
                  <line
                    key={agent.id}
                    x1="50"
                    y1="50"
                    x2={agent.x}
                    y2={agent.y}
                    stroke={line.stroke}
                    strokeWidth={line.width}
                    className={line.className}
                    vectorEffect="non-scaling-stroke"
                    style={{ transition: "stroke 0.4s ease" }}
                  />
                );
              })}
            </svg>

            {/* hub */}
            <div className="wf-hub">
              <div className="mx-auto mb-[-1px] flex w-fit items-center gap-1.5 border border-b-0 border-night-line bg-night px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.16em] text-lime">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-lime pulse-dot"
                />
                Orchestration layer
              </div>
              <button
                type="button"
                onClick={() => toggleSelect(ORCHESTRATOR.id)}
                aria-pressed={selected === ORCHESTRATOR.id}
                aria-label={`${ORCHESTRATOR.name}: ${ORCHESTRATOR.role}`}
                className={`block w-full rounded-sm border bg-night-raised p-3.5 text-left transition-colors ${
                  selected === ORCHESTRATOR.id
                    ? "border-lime"
                    : "border-night-line hover:border-night-mute/60"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-night-mute">
                    Business operations
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${dotFor(hubStatus)}`}
                  />
                </div>
                <p className="mt-1.5 text-[0.95rem] font-medium leading-tight tracking-tight">
                  Requests, records
                  <br />& decisions
                </p>
                <p className="mt-1.5 text-[10.5px] leading-snug text-night-mute">
                  Routes tasks · coordinates agents · keeps the audit trail
                </p>
              </button>
            </div>

            {/* agent nodes */}
            {RING.map((agent) => {
              const status = statusOfAgent(agent.id);
              const isSelected = selected === agent.id;
              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => toggleSelect(agent.id)}
                  aria-pressed={isSelected}
                  aria-label={`${agent.name}: ${agent.role}`}
                  className="wf-node"
                  style={{ "--x": `${agent.x}%`, "--y": `${agent.y}%` } as CSSProperties}
                >
                  <span
                    className={`flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-1.5 text-[10px] font-medium tracking-tight transition-colors sm:gap-2 sm:px-3 sm:py-2 sm:text-[11.5px] ${
                      nodeClass(status)
                    } ${isSelected ? "border-lime! ring-1 ring-lime/40" : ""}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotFor(status)}`}
                    />
                    {agent.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* caption */}
          <div className="mt-4 min-h-[4.25rem] border-t border-night-line pt-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={caption.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-lime">
                  {caption.name}
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-night-mute">
                  {caption.role}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* legend */}
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {(Object.keys(STATUS_META) as Array<Exclude<Status, "idle">>).map(
              (key) => (
                <li
                  key={key}
                  className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-night-mute"
                >
                  <LegendDot className={STATUS_META[key].dot.replace(" pulse-dot", "")} />
                  {STATUS_META[key].label}
                </li>
              )
            )}
          </ul>
        </div>

        {/* --------------------------------------------------- step list */}
        <div className="min-w-0 lg:border-l lg:border-night-line lg:pl-7">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-night-mute">
              Workflow
            </p>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-night-mute">
              {completedCount}/{COMPLETE_INDEX} complete
            </p>
          </div>

          <ol className="space-y-1.5">
            {STEPS.map((step, i) => {
              const status = statusOfStep(i);
              const isActive = i === stepIndex;
              const isDone = i < stepIndex;
              return (
                <li
                  key={step.n}
                  className={[
                    "rounded-sm border px-3 py-2.5 transition-all duration-300",
                    isActive
                      ? "border-lime/60 bg-lime/[0.07]"
                      : isDone
                        ? "border-night-line bg-white/[0.02]"
                        : "border-night-line/70 opacity-55",
                  ].join(" ")}
                  aria-current={isActive ? "step" : undefined}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 font-mono text-[10px] tracking-wider ${
                        isActive ? "text-lime" : "text-night-mute"
                      }`}
                    >
                      {String(step.n).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-medium leading-snug tracking-tight">
                        {step.title}
                      </p>
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden text-[12px] leading-snug text-night-mute"
                          >
                            <span className="mt-1 block">{step.detail}</span>
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                    <StatusChip status={status} />
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="mt-4 border-t border-night-line pt-4 text-[11.5px] leading-relaxed text-night-mute">
            {prefersReduced
              ? "Showing the completed workflow. Use “Next step” to walk through it."
              : "Watch one enquiry move through nine specialised agents — research, validation, sales, approvals and records — without a single manual handoff."}
          </p>
        </div>
      </div>
    </div>
  );
}
