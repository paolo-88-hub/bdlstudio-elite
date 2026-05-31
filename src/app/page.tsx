import { HeroSection }       from "@/components/sections/HeroSection";
import { ServicesPreview }   from "@/components/sections/ServicesPreview";
import { PortfolioSection }  from "@/components/sections/PortfolioSection";
import { BeforeAfterSection} from "@/components/sections/BeforeAfterSection";
import { ELearningPreview }  from "@/components/sections/ELearningPreview";
import { ReviewPreview }     from "@/components/sections/ReviewPreview";
import { PartnersSection }   from "@/components/sections/PartnersSection";
import { CTASection }        from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <PortfolioSection />
      <BeforeAfterSection />
      <ELearningPreview />
      <ReviewPreview />
      <PartnersSection />
      <CTASection />
    </>
  );
}
