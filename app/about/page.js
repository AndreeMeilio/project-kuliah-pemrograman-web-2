"use client";

import { motion } from "framer-motion";
import HeroAbout from "../components/about/HeroAbout";
import WhoWeAre from "../components/about/WhoWeAre";
import Achievements from "../components/about/Achievements";
import CoreValues from "../components/about/CoreValues";
import CTASection from "../components/about/CTASection";
import OriginStory from "../components/about/OriginStory";
import VisionMission from "../components/about/VisionMission";

export default function AboutPage() {
  return (
    <main className="about-page">
      <HeroAbout />
      <WhoWeAre />
      <OriginStory />
      <VisionMission />
      <Achievements />
      <CoreValues />
      <CTASection />
    </main>
  );
}
