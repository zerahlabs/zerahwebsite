"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import WorkforceVisual from "./WorkforceVisual";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
};

const trustLine = [
  "Built around your business",
  "Integrated with your systems",
  "Controlled by your team",
];

export default function Hero() {
  return (
    <section className="grid-bg relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="shell">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.p variants={item} className="eyebrow mb-6">
            AI engineering for real-world businesses
          </motion.p>

          <motion.h1 variants={item} className="display">
            Let AI Work For You.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-2xl text-[clamp(1.3rem,2.6vw,1.85rem)] font-medium leading-snug tracking-tight text-ink"
          >
            Your business has work to do. Give it an AI workforce.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-6 max-w-2xl space-y-4 text-[1.05rem] leading-relaxed text-ink-soft"
          >
            <p>
              We turn manual business operations into intelligent, AI-powered
              workflows.
            </p>
            <p>
              Our engineers work alongside your team, understand your operations
              and build specialised AI agents that research, communicate,
              process information and execute repetitive tasks.
            </p>
            <p className="font-medium text-ink">
              Start with one workflow. Scale into an AI-native business.
            </p>
          </motion.div>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="btn btn-primary uppercase tracking-[0.07em] text-[0.8rem] font-semibold"
            >
              Make my business AI-native
              <ArrowRight aria-hidden="true" size={16} strokeWidth={2.2} />
            </Link>
            <Link
              href="/solutions"
              className="btn btn-ghost uppercase tracking-[0.07em] text-[0.8rem] font-semibold"
            >
              Explore what we build
            </Link>
          </motion.div>

          <motion.ul
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5"
          >
            {trustLine.map((line) => (
              <li
                key={line}
                className="flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-mute"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 bg-lime shadow-[inset_0_0_0_1px_rgba(0,0,0,0.28)]"
                />
                {line}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 md:mt-20"
        >
          <WorkforceVisual />
        </motion.div>
      </div>
    </section>
  );
}
