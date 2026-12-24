import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

/* ------------------------------------------------------------------ Section */

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Render on the dark "night" surface. */
  tone?: "light" | "dark";
  /** Apply the subtle technical grid backdrop. */
  grid?: boolean;
  /** Remove default vertical padding (sections manage their own). */
  bare?: boolean;
};

export function Section({
  id,
  children,
  className = "",
  tone = "light",
  grid = false,
  bare = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={[
        tone === "dark" ? "night bg-night text-night-text" : "",
        grid ? "grid-bg" : "",
        bare ? "" : "section",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </section>
  );
}

/* ----------------------------------------------------------- SectionHeading */

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  className?: string;
  /** Render the heading inside a Reveal. */
  reveal?: boolean;
  as?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  className = "",
  reveal = true,
  as: Tag = "h2",
}: SectionHeadingProps) {
  const body = (
    <div
      className={[
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {eyebrow && (
        <p className={`eyebrow ${align === "center" ? "justify-center" : ""} mb-5`}>
          {eyebrow}
        </p>
      )}
      <Tag className="h2">{title}</Tag>
      {lede && <p className="lede mt-6">{lede}</p>}
    </div>
  );

  return reveal ? <Reveal>{body}</Reveal> : body;
}

/* -------------------------------------------------------------- ButtonLink */

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "dark" | "ghost";
  className?: string;
  showArrow?: boolean;
  external?: boolean;
  onClick?: () => void;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  showArrow = false,
  external = false,
  onClick,
}: ButtonLinkProps) {
  const cls = `btn btn-${variant} ${className}`;
  const content = (
    <>
      {children}
      {showArrow && <ArrowRight aria-hidden="true" size={16} strokeWidth={2.2} />}
    </>
  );

  if (external || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("http")) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cls} onClick={onClick}>
      {content}
    </Link>
  );
}
