"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Minus } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";

const PAIRS: Array<{ before: string; after: string }> = [
  { before: "Manual data entry", after: "AI-assisted data processing" },
  {
    before: "Repetitive email communication",
    after: "Automated communication workflows",
  },
  {
    before: "Employees researching competitors individually",
    after: "Continuous market and competitor research",
  },
  {
    before: "Reports prepared manually",
    after: "Reports generated from connected information",
  },
  {
    before: "Information scattered across applications",
    after: "Centralised business knowledge",
  },
  {
    before: "Tasks waiting for human coordination",
    after: "AI agents coordinating routine tasks",
  },
  {
    before: "Business decisions delayed by unavailable information",
    after: "Employees handling decisions, exceptions and higher-value work",
  },
];

export default function TransformationSection() {
  const [mode, setMode] = useState<"before" | "after">("before");
  const [touched, setTouched] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  /* Demo the transformation once when the section first appears. */
  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReduced || typeof IntersectionObserver === "undefined") {
      return;
    }
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = window.setTimeout(() => {
            setMode((m) => (m === "before" ? "after" : m));
          }, 1100);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) window.clearTimeout(timer);
    };
  }, [prefersReduced]);

  const choose = (next: "before" | "after") => {
    setTouched(true);
    setMode(next);
  };

  return (
    <Section id="transformation" tone="dark" grid className="overflow-hidden">
      <div className="shell">
        <SectionHeading
          eyebrow="The transformation"
          title={
            <>
              From a traditional business to an{" "}
              <span className="serif-accent text-lime">AI-native</span>{" "}
              business.
            </>
          }
          lede={
            <>
              Growth usually means more people managing more process. It does
              not have to. An AI workforce absorbs the repetitive layer of work
              — and grows with the business, one workflow at a time.
            </>
          }
        />

        <div ref={rootRef} className="mt-12 max-w-4xl">
          {/* Segmented control */}
          <div
            role="group"
            aria-label="Compare traditional and AI-native operations"
            className="inline-flex rounded-full border border-night-line bg-night-raised p-1"
          >
            {(["before", "after"] as const).map((value) => {
              const active = mode === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => choose(value)}
                  aria-pressed={active}
                  className={[
                    "rounded-full px-5 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em] transition-colors",
                    active
                      ? value === "after"
                        ? "bg-lime text-ink"
                        : "bg-night-text text-night"
                      : "text-night-mute hover:text-night-text",
                  ].join(" ")}
                >
                  {value === "before" ? "Before — manual" : "After — AI-native"}
                </button>
              );
            })}
          </div>

          {/* Comparison rows */}
          <ul className="mt-8 border-t border-night-line">
            {PAIRS.map((pair, i) => {
              const showAfter = mode === "after";
              return (
                <li
                  key={pair.before}
                  className="ba-row border-b border-night-line"
                >
                  {/* BEFORE layer */}
                  <div
                    aria-hidden={showAfter}
                    className="ba-layer"
                    style={{
                      opacity: showAfter ? 0 : 1,
                      transform: showAfter ? "translateX(-14px)" : "none",
                      transitionDelay: `${(PAIRS.length - i) * 35}ms`,
                      pointerEvents: showAfter ? "none" : "auto",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-night-line text-night-mute"
                    >
                      <Minus size={13} />
                    </span>
                    <span className="text-[0.975rem] leading-snug text-night-mute">
                      {pair.before}
                    </span>
                  </div>

                  {/* AFTER layer */}
                  <div
                    aria-hidden={!showAfter}
                    className="ba-layer"
                    style={{
                      opacity: showAfter ? 1 : 0,
                      transform: showAfter ? "none" : "translateX(14px)",
                      transitionDelay: `${i * 45}ms`,
                      pointerEvents: showAfter ? "auto" : "none",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime text-ink"
                    >
                      <Check size={14} strokeWidth={2.6} />
                    </span>
                    <span className="text-[0.975rem] font-medium leading-snug text-night-text">
                      {pair.after}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="mt-5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-night-mute">
            Toggle to compare · the same seven activities, re-engineered
          </p>
        </div>

        {/* Illustrative quote */}
        <figure className="mt-16 max-w-3xl border-l-2 border-lime pl-6 md:mt-20 md:pl-8">
          <blockquote className="text-[clamp(1.5rem,3.2vw,2.4rem)] font-medium leading-snug tracking-tight">
            “What if{" "}
            <span className="serif-accent text-lime">100 hours</span> of
            repetitive work could become one hour of human review?”
          </blockquote>
          <figcaption className="mt-4 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-night-mute">
            Illustrative possibility — not a guaranteed Zerah Labs result
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
