import Reveal from "@/components/ui/Reveal";
import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
};

/** Shared hero for inner pages. */
export default function PageHero({ eyebrow, title, lede }: PageHeroProps) {
  return (
    <section className="grid-bg relative border-b border-paper-line pb-14 pt-32 md:pb-16 md:pt-40">
      <div className="shell">
        <Reveal>
          <p className="eyebrow mb-5">{eyebrow}</p>
          <h1 className="max-w-4xl text-[clamp(2.35rem,5vw,4.15rem)] font-medium leading-[1.04] tracking-[-0.035em]">
            {title}
          </h1>
          {lede && (
            <p className="lede mt-6 max-w-2xl">{lede}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
