import { HeroSection } from "@/components/sections/HeroSection";
import { SignatureStatementSection } from "@/components/sections/SignatureStatementSection";
import { BenefitShowcase } from "@/components/sections/BenefitShowcase";
import { PurchaseZone } from "@/components/sections/PurchaseZone";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <SignatureStatementSection />
      <BenefitShowcase />
      <PurchaseZone />
    </main>
  );
}
