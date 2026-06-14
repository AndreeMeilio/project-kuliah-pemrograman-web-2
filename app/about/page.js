"use client";

import { motion } from "framer-motion";
import HeroAbout from "./components/HeroAbout";
import WhoWeAre from "./components/WhoWeAre";
import Achievements from "./components/Achievements";
import CoreValues from "./components/CoreValues";
import CTASection from "./components/CTASection";
import OriginStory from "./components/OriginStory";
import VisionMission from "./components/VisionMission";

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
