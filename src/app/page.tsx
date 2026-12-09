import AiAdvantageSection from "@/components/ai-advantage-section";
import AlliancesSection from "@/components/alliances-section";
import ContactSection from "@/components/contact-section";
import GlobalPresenceSection from "@/components/global-presence-section";
import Hero from "@/components/hero";
import IndustriesSection from "@/components/industries-section";
import InstitutesSlider from "@/components/institutes-slider";
import ServicesSection from "@/components/services-section";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <AiAdvantageSection />
      <InstitutesSlider />
      <ServicesSection />
      <IndustriesSection />
      <GlobalPresenceSection />
      <AlliancesSection />
      <ContactSection />
    </main>
  );
}
