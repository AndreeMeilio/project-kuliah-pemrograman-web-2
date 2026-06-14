"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroAbout() {
  return (
    <section className="about-hero">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="section-label">ABOUT US</span>

        <h1>Where Renaissance Genius Meets Modern Technology</h1>
        <br />

        <p>
          We transform centuries of historical knowledge into intelligent
          digital experiences through software engineering, data analytics, and
          artificial intelligence.
        </p>

        <div className="cta-buttons">
          <Link href="/contact" className="primary-btn">
            Contact Us
            <ArrowRight size={18} />
          </Link>

          <Link href="/projects" className="secondary-btn">
            Our Projects
          </Link>
        </div>
      </motion.div>

      <motion.div
        className="hero-image"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <img src="/images/about-hero.jpg" alt="Renaissance" />
      </motion.div>
    </section>
  );
}
