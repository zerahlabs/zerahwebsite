import ContactSection from "@/components/contact/ContactSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Book an AI business assessment",
  description:
    "Tell Zerah Labs how your business operates and identify the workflows that should no longer require repetitive manual work. Contact founder Jayasurya Mahadevan in Coimbatore — jayasuryamahadevan@gmail.com, +91 63800 87547.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Zerah Labs — Book an AI business assessment",
    description:
      "Tell us how your business operates. Let's identify the workflows that should no longer require repetitive manual work.",
  },
};

export default function ContactPage() {
  return <ContactSection />;
}
