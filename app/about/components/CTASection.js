"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="cta-section">
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{ once: true }}
      >
        <span className="section-label">GET STARTED</span>

        <h2>Ready to Explore Historical Intelligence?</h2>

        <p>Discover how technology can unlock centuries of knowledge.</p>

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
    </section>
  );
}
