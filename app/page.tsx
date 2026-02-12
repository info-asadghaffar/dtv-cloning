import SatelliteHero from "@/components/sections/SatelliteHero";
import PromotionBanner from "@/components/sections/PromotionBanner";
import SatelliteFeatures from "@/components/sections/SatelliteFeatures";
import ProductShowcase from "@/components/sections/ProductShowcase";
import ActionBanner from "@/components/sections/ActionBanner";
import SoftwareHero from "@/components/sections/SoftwareHero";
import MarketingBanner from "@/components/sections/MarketingBanner";
import MarketingFeatures from "@/components/sections/MarketingFeatures";
import PaymentSection from "@/components/sections/PaymentSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <SatelliteHero />
      <PromotionBanner />
      <SatelliteFeatures />
      <ProductShowcase />
      <ActionBanner />
      <SoftwareHero />
      <MarketingBanner />
      <MarketingFeatures />
      <PaymentSection />
    </main>
  );
}
