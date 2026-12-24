/**
 * Central site configuration — company identity, navigation and
 * contact helpers used across every page.
 */

export const SITE = {
  name: "Zerah Labs",
  tagline: "Let AI work for you.",
  positioning: "We engineer AI-native businesses.",
  founder: "Jayasurya Mahadevan",
  founderRole: "Founder, Zerah Labs",
  email: "jayasuryamahadevan@gmail.com",
  phoneDisplay: "+91 63800 87547",
  phoneHref: "tel:+916380087547",
  whatsapp: "https://wa.me/916380087547",
  location: "Coimbatore, Tamil Nadu, India",
  /** Absolute site URL — set NEXT_PUBLIC_SITE_URL in the deployment environment. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://zerahlabs.com").replace(/\/$/, ""),
} as const;

export const NAV: ReadonlyArray<{ href: string; label: string }> = [
  { href: "/solutions", label: "Solutions" },
  { href: "/how-we-work", label: "How we work" },
  { href: "/products", label: "Products" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const PRIMARY_CTA = { href: "/contact", label: "Make my business AI-native" } as const;

/** Compose a prefilled email to the founder. */
export function mailtoHref(subject: string, body: string): string {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Compose a prefilled WhatsApp message to the founder. */
export function whatsappHref(message: string): string {
  return `${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
