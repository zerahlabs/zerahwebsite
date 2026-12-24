import Hero from "@/components/home/Hero";
import ProblemSection from "@/components/home/ProblemSection";
import TransformationSection from "@/components/home/TransformationSection";
import CapabilitiesSection from "@/components/home/CapabilitiesSection";
import ProcessSection from "@/components/shared/ProcessSection";
import ArchitectureSection from "@/components/shared/ArchitectureSection";
import ProductsSection from "@/components/home/ProductsSection";
import IndustriesSection from "@/components/home/IndustriesSection";
import TrustSection from "@/components/home/TrustSection";
import ProofSection from "@/components/home/ProofSection";
import WhySection from "@/components/home/WhySection";
import EngagementSection from "@/components/home/EngagementSection";
import FounderTeaser from "@/components/home/FounderTeaser";
import CTABand from "@/components/shared/CTABand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <TransformationSection />
      <CapabilitiesSection />
      <ProcessSection />
      <ArchitectureSection />
      <ProductsSection />
      <IndustriesSection />
      <TrustSection />
      <ProofSection />
      <WhySection />
      <EngagementSection />
      <FounderTeaser />
      <CTABand />
    </>
  );
}
