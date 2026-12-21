import { FloatingDock } from "@/components/FloatingDock";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTABanner } from "@/components/sections/CTABanner";
import { ContactSection } from "@/components/sections/ContactSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { GeoAuditSection } from "@/components/sections/GeoAuditSection";
import { PickupAISection } from "@/components/sections/PickupAISection";

export default function HomePage() {
  return (
    <>
      <Header />
    <main tabIndex={-1} id="main-content" className="relative" role="main">
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <PickupAISection />
      <PortfolioSection featured />
      <GeoAuditSection />
      <AboutSection />
      <ProcessSection />
      <FAQSection />
      <CTABanner />
      <ContactSection />
    </main>
      <Footer />
      <FloatingDock />
    </>
  );
}
