import { HeroSection } from "@/components/sections/hero";
import { PartnersSection } from "@/components/sections/partners-section";
import { ServicesSection } from "@/components/sections/services-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { RoutesSection } from "@/components/sections/routes-section";
import { StatsSection } from "@/components/sections/stats-section";
import { ProcessSection } from "@/components/sections/process-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { QuoteSection } from "@/components/sections/quote-section";
import { CTASection } from "@/components/sections/cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PartnersSection />
      <ServicesSection />
      <FeaturesSection />
      <RoutesSection />
      <StatsSection />
      <ProcessSection />
      <TestimonialsSection />
      <QuoteSection />
      <CTASection />
    </>
  );
}
