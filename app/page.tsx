import Hero from "@/components/Hero";
import BentoGridFeatures from "@/components/BentoGridFeatures";
import StatsSection from "@/components/StatsSection";
import TechnologySection from "@/components/TechnologySection";
import LifestyleSection from "@/components/LifestyleSection";
import SocialProof from "@/components/SocialProof";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsSection />
      <BentoGridFeatures />
      <TechnologySection />
      <SocialProof />
      <LifestyleSection />
      <CTASection />
    </>
  );
}
