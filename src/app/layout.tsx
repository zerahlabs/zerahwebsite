import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";

import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import MotionProvider from "@/components/MotionProvider";
import { SITE } from "@/lib/site";

const siteDescription =
  "Zerah Labs engineers AI-native businesses. We build specialised AI workforces around your actual operations — research, sales, operations, finance and documentation agents that work alongside your team. An AI automation company in Coimbatore, Tamil Nadu, India.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Zerah Labs — AI workforce engineering for real-world businesses",
    template: "%s — Zerah Labs",
  },
  description: siteDescription,
  keywords: [
    "AI automation company Coimbatore",
    "AI agent development India",
    "agentic AI solutions",
    "AI transformation for MSMEs",
    "business process automation",
    "AI workforce engineering",
    "AI automation for manufacturers",
    "AI solutions for exporters",
    "forward deployed AI engineering",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_IN",
    url: SITE.url,
    title: "Zerah Labs — Let AI work for you.",
    description:
      "We make businesses AI-native by building specialised AI workforces around their actual operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zerah Labs — Let AI work for you.",
    description:
      "We make businesses AI-native by building specialised AI workforces around their actual operations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f5f1",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/icon.svg`,
  description: siteDescription,
  email: SITE.email,
  telephone: "+916380087547",
  founder: {
    "@type": "Person",
    name: SITE.founder,
    jobTitle: "Founder",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Coimbatore",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE.email,
      telephone: "+916380087547",
      availableLanguage: ["en", "ta"],
      areaServed: "IN",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
