import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { SITE, whatsappHref } from "@/lib/site";

type CTABandProps = {
  headline?: React.ReactNode;
  support?: React.ReactNode;
};

const defaultHeadline = (
  <>
    What would your business look like with an{" "}
    <span className="serif-accent text-lime">AI workforce</span>?
  </>
);

const defaultSupport =
  "Tell us how your business operates. Let's identify the workflows that should no longer require repetitive manual work.";

export default function CTABand({ headline = defaultHeadline, support = defaultSupport }: CTABandProps) {
  return (
    <section className="night grid-bg border-t border-night-line bg-night text-night-text">
      <div className="shell section">
        <Reveal>
          <div className="max-w-3xl">
            <p className="eyebrow mb-5">Start the conversation</p>
            <h2 className="text-[clamp(2rem,4.6vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.03em]">
              {headline}
            </h2>
            <p className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-night-mute">
              {support}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="btn btn-primary uppercase tracking-[0.07em] text-[0.8rem] font-semibold"
              >
                Book an AI business assessment
                <ArrowRight aria-hidden="true" size={16} strokeWidth={2.2} />
              </Link>
              <a
                href={whatsappHref(
                  `Hello ${SITE.founder}, I'd like to talk about making my business AI-native.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost uppercase tracking-[0.07em] text-[0.8rem] font-semibold"
              >
                Contact the founder
              </a>
            </div>

            <p className="mt-7 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-night-mute">
              {SITE.founder} · {SITE.phoneDisplay} · {SITE.email}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
