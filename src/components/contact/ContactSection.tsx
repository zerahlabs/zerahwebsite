import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import ContactForm from "./ContactForm";
import Reveal from "@/components/ui/Reveal";
import { SITE, mailtoHref, whatsappHref } from "@/lib/site";

const NEXT_STEPS = [
  {
    n: "01",
    title: "A personal reply",
    body: "Your enquiry reaches the founder directly — not an automated sequence.",
  },
  {
    n: "02",
    title: "A short conversation",
    body: "We discuss how your business runs and which workflows cost you the most hours.",
  },
  {
    n: "03",
    title: "An assessment",
    body: "If there is a fit, we assess your first workflow and scope the deployment around your requirements.",
  },
];

export default function ContactSection() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell us how your business{" "}
            <span className="serif-accent">operates.</span>
          </>
        }
        lede="Let's identify the workflows that should no longer require repetitive manual work. One short form — it reaches Jayasurya personally."
      />

      <section className="section">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
            <div>
              <Reveal>
                <ContactForm />
              </Reveal>
            </div>

            <aside className="space-y-5" aria-label="Contact details">
              <Reveal delay={80}>
                <div className="border border-ink bg-ink p-6 text-night-text">
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-night-mute">
                    Contact directly
                  </p>
                  <p className="mt-4 text-[1.35rem] font-medium tracking-tight">
                    {SITE.founder}
                  </p>
                  <p className="text-[0.9rem] text-night-mute">
                    {SITE.founderRole}
                  </p>
                  <ul className="mt-5 space-y-3 text-[0.95rem]">
                    <li>
                      <a
                        href={`mailto:${SITE.email}`}
                        className="flex items-center gap-3 text-night-text transition-colors hover:text-lime"
                      >
                        <Mail size={15} aria-hidden="true" className="text-lime" />
                        {SITE.email}
                      </a>
                    </li>
                    <li>
                      <a
                        href={SITE.phoneHref}
                        className="flex items-center gap-3 text-night-text transition-colors hover:text-lime"
                      >
                        <Phone size={15} aria-hidden="true" className="text-lime" />
                        {SITE.phoneDisplay}
                      </a>
                    </li>
                    <li className="flex items-center gap-3 text-night-text">
                      <MapPin size={15} aria-hidden="true" className="text-lime" />
                      {SITE.location}
                    </li>
                  </ul>
                  <a
                    href={whatsappHref(
                      `Hello ${SITE.founder}, I'd like to talk about making my business AI-native.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary mt-6 w-full uppercase tracking-[0.07em] text-[0.8rem] font-semibold"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    WhatsApp the founder
                  </a>
                </div>
              </Reveal>

              <Reveal delay={140}>
                <div className="border border-paper-line bg-white/60 p-6">
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink-mute">
                    What happens next
                  </p>
                  <ol className="mt-5 space-y-5">
                    {NEXT_STEPS.map((step) => (
                      <li key={step.n} className="flex gap-4">
                        <span className="font-mono text-[0.6875rem] text-lime-deep">
                          {step.n}
                        </span>
                        <div>
                          <p className="text-[0.975rem] font-medium tracking-tight">
                            {step.title}
                          </p>
                          <p className="mt-1 text-[0.875rem] leading-relaxed text-ink-soft">
                            {step.body}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="border border-paper-line bg-paper-deep/50 p-6">
                  <p className="text-[0.95rem] leading-relaxed text-ink-soft">
                    Prefer to write yourself? Send your enquiry to{" "}
                    <a
                      href={mailtoHref(
                        "AI Business Assessment",
                        "Hello Jayasurya,\n\nI'd like to book an AI business assessment.\n\nCompany:\nIndustry:\nLocation:\nProcesses I'd like to automate:\n"
                      )}
                      className="font-medium text-ink underline decoration-lime underline-offset-4"
                    >
                      {SITE.email}
                    </a>{" "}
                    or call{" "}
                    <a
                      href={SITE.phoneHref}
                      className="font-medium text-ink underline decoration-lime underline-offset-4"
                    >
                      {SITE.phoneDisplay}
                    </a>
                    .
                  </p>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
