import { CustomerStorySection } from "@/templates/landing-page/sections";
import { FeatureSection } from "@/templates/landing-page/sections";
import { SupportSection } from "@/templates/landing-page/sections";
import { CallToAction } from "@/templates/landing-page/sections";
import { HeroSection } from "@/templates/landing-page/sections";

export const LandingPage = () => {
  return (
    <article className="flex flex-col gap-10 md:gap-20">
      <HeroSection />
      <FeatureSection />
      <SupportSection />
      <CustomerStorySection />
      <CallToAction />
    </article>
  );
};
