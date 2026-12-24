import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import CTABand from "@/components/shared/CTABand";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { SITE, mailtoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "About — Jayasurya Mahadevan, founder of Zerah Labs",
  description:
    "Zerah Labs was built around a simple belief: businesses should spend their time making decisions, serving customers and growing — not manually coordinating every repetitive task. Founded by Jayasurya Mahadevan in Coimbatore, Tamil Nadu.",
  alternates: { canonical: "/about" },
};

const BELIEFS = [
  {
    title: "Operations before software",
    body: "We map how the work actually happens before writing a line of code.",
  },
  {
    title: "Deployed, not demonstrated",
    body: "Production is the only environment that counts. Prototypes don't return hours.",
  },
  {
    title: "Specialists, not generalists",
    body: "Agents with one defined job behave like a workforce. General chatbots don't.",
  },
  {
    title: "Human control by default",
    body: "Permissions, approvals and activity logs are part of the build, not an afterthought.",
  },
  {
    title: "Measured in hours returned",
    body: "Value is counted in work completed and hours freed — not demos shown.",
  },
  {
    title: "Local roots, global reach",
    body: "Built in Coimbatore for Indian MSMEs — engineered to work for businesses anywhere.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            We engineer{" "}
            <span className="serif-accent">AI-native</span> businesses.
          </>
        }
        lede="Zerah Labs is an AI engineering and business transformation company. We make businesses AI-native by building specialised AI workforces around their actual operations."
      />

      {/* Philosophy */}
      <Section bare className="pb-4">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <div>
                <p className="eyebrow">Our philosophy</p>
                <h2 className="mt-5 text-[clamp(1.7rem,3.2vw,2.4rem)] font-medium leading-tight tracking-[-0.03em]">
                  Why Zerah Labs exists
                </h2>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="space-y-6 text-[1.05rem] leading-relaxed text-ink-soft">
                <p className="text-[clamp(1.15rem,2vw,1.4rem)] font-medium leading-snug tracking-tight text-ink">
                  We believe businesses should not have to increase their
                  workforce and operational complexity every time they grow.
                </p>
                <p>
                  A large part of business operations consists of repetitive
                  research, communication, documentation, validation,
                  coordination and data processing. These activities can
                  increasingly be handled by specialised AI agents working
                  together.
                </p>
                <p>
                  Zerah Labs helps businesses transition from manual processes
                  to intelligent, AI-powered operations. We do not simply sell
                  software or ready-made automation packages. We understand how
                  a company works, identify its operational bottlenecks and
                  engineer AI systems around its existing people, processes and
                  software.
                </p>
                <p className="font-medium text-ink">
                  Our goal is to make AI a working part of the organisation.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Founder */}
      <Section>
        <div className="shell">
          <Reveal>
            <div className="grid items-start gap-10 border-t border-ink pt-12 lg:grid-cols-[auto_1fr] lg:gap-14">
              <div
                aria-hidden="true"
                className="flex h-32 w-32 items-center justify-center bg-ink font-mono text-4xl font-medium tracking-tight text-lime"
              >
                JM
              </div>

              <div>
                <p className="eyebrow">Founder</p>
                <h2 className="mt-5 text-[clamp(1.7rem,3.2vw,2.4rem)] font-medium leading-tight tracking-[-0.03em]">
                  {SITE.founder}
                  <span className="block text-[1rem] font-normal tracking-normal text-ink-mute">
                    {SITE.founderRole} · {SITE.location}
                  </span>
                </h2>

                <div className="mt-6 max-w-2xl space-y-5 text-[1.02rem] leading-relaxed text-ink-soft">
                  <p>
                    Zerah Labs was built around a simple belief: businesses
                    should spend their time making decisions, serving customers
                    and growing — not manually coordinating every repetitive
                    task.
                  </p>
                  <p>
                    The company focuses on applying AI engineering to real
                    business operations. We work at the intersection of AI
                    agents, systems engineering and business process
                    transformation.
                  </p>
                </div>

                <ul className="mt-8 flex flex-wrap gap-3">
                  <li>
                    <a
                      href={mailtoHref(
                        "Hello Zerah Labs",
                        `Hello ${SITE.founder},\n\nI'd like to talk about making my business AI-native.\n\nCompany:\nIndustry:\n`
                      )}
                      className="btn btn-ghost py-2.5! px-4! text-sm"
                    >
                      <Mail size={15} aria-hidden="true" />
                      {SITE.email}
                    </a>
                  </li>
                  <li>
                    <a href={SITE.phoneHref} className="btn btn-ghost py-2.5! px-4! text-sm">
                      <Phone size={15} aria-hidden="true" />
                      {SITE.phoneDisplay}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Beliefs */}
      <Section tone="dark" grid>
        <div className="shell">
          <Reveal>
            <p className="eyebrow mb-5">How we work</p>
            <h2 className="h2 max-w-3xl">Six beliefs that shape every build.</h2>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BELIEFS.map((belief, i) => (
              <Reveal key={belief.title} delay={(i % 3) * 70}>
                <article className="card h-full p-6">
                  <span className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-lime">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-[1.1rem] font-medium leading-snug tracking-tight">
                    {belief.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-night-mute">
                    {belief.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Location */}
      <Section>
        <div className="shell">
          <Reveal>
            <div className="grid gap-8 border border-paper-line bg-paper-deep/50 p-8 md:grid-cols-[auto_1fr] md:items-center md:gap-12 md:p-10">
              <span
                aria-hidden="true"
                className="flex h-14 w-14 items-center justify-center border border-ink text-ink"
              >
                <MapPin size={22} strokeWidth={1.8} />
              </span>
              <div>
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink-mute">
                  Where we work
                </p>
                <h2 className="mt-3 text-[clamp(1.4rem,2.6vw,2rem)] font-medium tracking-tight">
                  Coimbatore, Tamil Nadu, India
                </h2>
                <p className="mt-3 max-w-2xl text-[1rem] leading-relaxed text-ink-soft">
                  One of India's great manufacturing and export hubs — which is
                  exactly why we build here. We work on site with businesses
                  across Tamil Nadu and remotely with companies anywhere in the
                  world.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <CTABand
        headline={
          <>
            Work with a team that builds what it{" "}
            <span className="serif-accent text-lime">advises.</span>
          </>
        }
      />
    </>
  );
}
