"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="home-cta">
      <motion.div
        className="cta-content"
        initial={{
          opacity: 0,
          y: 50,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
      >
        <span className="section-label">START YOUR JOURNEY</span>

        <h2>Ready to Explore History in a New Way?</h2>

        <p>
          Discover how artificial intelligence, historical expertise, and
          digital innovation can unlock new perspectives on Renaissance heritage
          and cultural preservation.
        </p>

        <div className="cta-buttons">
          <Link href="/projects" className="cta-primary">
            Explore Projects
            <ArrowRight size={18} />
          </Link>

          <Link href="/contact" className="cta-secondary">
            Contact Us
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
