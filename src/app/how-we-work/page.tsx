import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import ProcessSection from "@/components/shared/ProcessSection";
import ArchitectureSection from "@/components/shared/ArchitectureSection";
import EngagementSection from "@/components/home/EngagementSection";
import CTABand from "@/components/shared/CTABand";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "How we work — Forward Deployed AI Engineering",
  description:
    "Zerah Labs uses Forward Deployed Engineering: an engineer visits your workplace, maps your workflows and builds specialised AI agents around your existing operations — discover, map, identify, engineer, deploy, improve.",
  alternates: { canonical: "/how-we-work" },
};

const FDE_POINTS = [
  "An engineer visits your office, factory or workplace",
  "We speak with the owners, managers and employees doing the work",
  "We map real workflows — not process documents that drifted from reality",
  "We build around your existing software, data and permissions",
  "We stay involved through deployment, adoption and improvement",
];

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        title={
          <>
            We don't ask you to adapt to AI.{" "}
            <span className="serif-accent">We adapt AI to your business.</span>
          </>
        }
        lede="Our approach is called Forward Deployed Engineering: instead of handing you a questionnaire and a proposal, an engineer works from inside your operation until the system is part of it."
      />

      {/* What FDE means */}
      <Section bare className="pb-4">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden border border-paper-line">
                <Image
                  src="/images/fde-visit.jpg"
                  alt="An engineer observing shop-floor operations and taking notes with a manufacturing team"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-night/55 via-transparent to-transparent"
                />
                <p className="absolute bottom-4 left-4 right-4 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-night-text/90">
                  On site · observing the workflow before designing it
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div>
                <p className="eyebrow mb-5">Forward deployed engineering</p>
                <h2 className="text-[clamp(1.7rem,3.2vw,2.5rem)] font-medium leading-tight tracking-[-0.03em]">
                  An engineer who has seen the work builds differently.
                </h2>
                <p className="lede mt-5">
                  Anyone can automate a demo. Production systems fail when they
                  are designed around imagined workflows. So we start where the
                  work actually happens — with your people, your exceptions and
                  your edge cases.
                </p>
                <ul className="mt-7 space-y-3.5">
                  {FDE_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime text-ink"
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span className="text-[0.975rem] leading-snug text-ink-soft">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* The complete process */}
      <ProcessSection detailed className="pt-16" />

      {/* Technical architecture */}
      <ArchitectureSection />

      {/* Engagement model */}
      <EngagementSection />

      <CTABand
        headline={
          <>
            Bring an engineer into{" "}
            <span className="serif-accent text-lime">your operation.</span>
          </>
        }
        support="Start with an AI business assessment: we visit, we listen, and we show you the first workflow worth engineering."
      />
    </>
  );
}
