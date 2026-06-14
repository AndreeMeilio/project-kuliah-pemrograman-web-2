"use client";

import WhoWeAre from "./components/home-page/WhoWeAre";
import HeroHome from "./components/home-page/HeroHome";
import TrustedPartners from "./components/home-page/TrustedPartners";
import SolutionsSection from "./components/home-page/Solutions";
import StatisticsSection from "./components/home-page/Statistics";
import TestimonialsSection from "./components/home-page/Testimonials";
import CTAButton from "./projects/components/CTASection";

export default function HomePage() {
  return (
    <main className="home-page">
      <HeroHome />
      <TrustedPartners />
      <WhoWeAre />
      <SolutionsSection />
      <StatisticsSection />
      <TestimonialsSection />
      <CTAButton />
    </main>
  );
}
